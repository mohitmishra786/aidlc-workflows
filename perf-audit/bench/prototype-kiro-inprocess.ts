#!/usr/bin/env bun
// Prototype measurement. It patches a COPY of the installed Kiro CLI tree in a temporary project; no repository file changes.
//   bun perf-audit/bench/prototype-kiro-inprocess.ts [--n 15] [--native <aidlc>] [--out dir]
// A shipped       : the four registered preToolUse shell commands, each guard starting its core hook as a child.
// B in-process    : the same four commands, guards run through the repository's own runHookHere().
// C one command   : a single registration that runs the four guards in order in one process and stops at the first refusal.
// The same payloads go through all three, and exit code and refusal text are compared, so a faster path that judges differently shows.
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, PersonScript, type ScopeHost } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const n = Number(arg("n", "15"));
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
mkdirSync(out, { recursive: true });

function project(): { proj: string; host: any } {
  const { proj, host } = createHostProject("kiro", "code") as { proj: string; host: any };
  new AgentStandIn(host as ScopeHost, new PersonScript(host as ScopeHost), {}).begin("build the todo work", ["--scope", "express"]);
  return { proj, host };
}
function patch(proj: string): void {
  const file = join(proj, ".kiro", "hooks", "aidlc-kiro-adapter.ts");
  let s = readFileSync(file, "utf8");
  const replace = (from: string | RegExp, to: string) => { const next = s.replace(from, to); if (next === s) throw new Error(`prototype patch found nothing for ${from}`); s = next; };
  const from = s.indexOf('if (target === "state-transition-guard") {'), to = s.indexOf('if (target === "deliver-stage-rules") {');
  if (from < 0 || to < from) throw new Error("adapter layout changed");
  let guards = s.slice(from, to);
  const spawns = guards.split("Bun.spawnSync(").length - 1;
  guards = guards.replaceAll("Bun.spawnSync(", "await coreHere(").replace(/process\.exit\((\d)\)/g, "return $1");
  s = s.slice(0, from) + guards + s.slice(to);
  replace("} from \"../tools/aidlc-lib.ts\";", "  runHookHere, collectHookOutput,\n} from \"../tools/aidlc-lib.ts\";");
  replace("export async function run(\n", `async function coreHere(command: string[], opts: { stdin: Buffer; env?: Record<string, string | undefined> }) {
  const last = command[command.length - 1]!;
  const file = last.endsWith(".ts") ? last : join(HOOKS_DIR, \`aidlc-\${last}.ts\`);
  const pins: Record<string, string> = {};
  for (const k of ["AIDLC_PROJECT_DIR", "CLAUDE_PROJECT_DIR"]) { const v = opts.env?.[k]; if (v !== undefined && v !== process.env[k]) pins[k] = v; }
  const here = await runHookHere(file, opts.stdin.toString("utf-8"), pins);
  if (here === null) return Bun.spawnSync(command, { ...opts, stdout: "pipe", stderr: "pipe" } as never) as unknown as { exitCode: number; stdout: Buffer; stderr: Buffer };
  return { exitCode: here.code, stdout: Buffer.from(here.stdout), stderr: Buffer.from(here.stderr) };
}
const SHELL_GUARDS = ["state-transition-guard", "guard-tool-call", "review-freeze", "plan-approval-guard"];
export async function run(target: string, input: string, extraArgs: string[] = []): Promise<number> {
  if (target !== "guard-shell") return runOne(target, input, extraArgs);
  for (const guard of SHELL_GUARDS) {
    const r = await collectHookOutput(() => runOne(guard, input, extraArgs));
    if (r.stdout) process.stdout.write(r.stdout);
    if (r.stderr) process.stderr.write(r.stderr);
    if (r.code === 2) return 2;
  }
  return 0;
}
async function runOne(
`);
  writeFileSync(file, s);
  const dispatcher = join(proj, ".kiro", "tools", "aidlc.ts");
  const text = readFileSync(dispatcher, "utf8");
  // The dispatcher keeps a closed list of adapter targets: admit the prototype's one beside guard-tool-call.
  const next = text.replaceAll('"guard-tool-call",', '"guard-tool-call", "guard-shell",');
  if (next !== text) writeFileSync(dispatcher, next);
  if (spawns !== 4) throw new Error(`expected 4 guard spawns, saw ${spawns}`);
}

const shipped = project(), proto = project();
patch(proto.proj);
const base = (p: { proj: string; host: any }) => [process.execPath, ...p.host.bunWords().slice(1), ".kiro/tools/aidlc.ts", "engine", "adapter", "kiro"];
const guards = ["state-transition-guard", "guard-tool-call", "review-freeze", "plan-approval-guard"];
const modes: { name: string; p: { proj: string; host: any }; targets: string[] }[] = [
  { name: "A shipped: 4 commands, guards as children", p: shipped, targets: guards },
  { name: "B 4 commands, guards in process", p: proto, targets: guards },
  { name: "C 1 command, 4 guards in process", p: proto, targets: ["guard-shell"] },
];
const payload = (p: { host: any }, command: string) => JSON.stringify(p.host.payload("preToolUse", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command } }));
const run = (p: { proj: string; host: any }, target: string, stdin: string, extra: Record<string, string> = {}) => {
  const t = Bun.nanoseconds();
  const r = Bun.spawnSync([...base(p), target], { cwd: p.proj, env: { ...p.host.hookEnv(), ...extra }, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
  return { ms: (Bun.nanoseconds() - t) / 1e6, code: r.exitCode, out: r.stdout.toString(), err: r.stderr.toString().replaceAll(p.proj, "<project>") };
};
const round = (x: number) => Math.round(x * 10) / 10;
const rank = (a: number[], q: number) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.ceil(q * a.length) - 1)]!;

// Processes really started, children included.
const processes = (p: { proj: string; host: any }, targets: string[]) => {
  const dir = mkdtempSync(join(tmpdir(), "perf-count-"));
  for (const t of targets) run(p, t, payload(p, "ls -la"), { BUN_OPTIONS: `--preload ${join(import.meta.dir, "io-preload.ts").replaceAll("\\", "/")}`, PERF_AUDIT_IO_DIR: dir });
  const f = join(dir, "io.ndjson"); const c = existsSync(f) ? readFileSync(f, "utf8").trim().split("\n").length : 0;
  rmSync(dir, { recursive: true, force: true }); return c;
};
const samples = new Map<string, { seq: number[]; slowest: number[] }>(modes.map((m) => [m.name, { seq: [], slowest: [] }]));
for (let i = 0; i <= n; i++) for (const m of modes) {
  const ms = m.targets.map((t) => run(m.p, t, payload(m.p, "ls -la")).ms);
  if (i > 0) { samples.get(m.name)!.seq.push(ms.reduce((a, b) => a + b, 0)); samples.get(m.name)!.slowest.push(Math.max(...ms)); }
}
const rows = modes.map((m) => { const s = samples.get(m.name)!; return { mode: m.name, commands: m.targets.length, processes: processes(m.p, m.targets), n, p50_total_ms: round(rank(s.seq, 0.5)), p95_total_ms: round(rank(s.seq, 0.95)), p50_slowest_ms: round(rank(s.slowest, 0.5)) }; });

// Same judgement? First refusal wins, in the registered order.
const commands = ["ls -la", "bun test", "aidlc --status", "rm -rf aidlc", "git commit -am x", "aidlc engine state approve",
  // The next five touch the runtime records and hooks that the guards protect, so a refusal has to come back.
  "echo x > aidlc/.aidlc-engine/sessions/foo.json", "echo x > .kiro/hooks/aidlc-review-freeze.ts", "rm .kiro/hooks/aidlc-review-freeze.ts", "printf x | tee aidlc/.aidlc-sessions/s.json", "sed -i s/a/b/ .kiro/hooks/aidlc-kiro-adapter.ts"];
const judge = (m: (typeof modes)[number], command: string) => { for (const t of m.targets) { const r = run(m.p, t, payload(m.p, command)); if (r.code !== 0) return { code: r.code, err: r.err.trim() }; } return { code: 0, err: "" }; };
const clean = (s: string) => s.replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>").replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, "<id>").replace(/\d{6,}-[\w-]+/g, "<record>");
const verdicts = commands.map((command) => { const v = modes.map((m) => judge(m, command)); return { command, codes: v.map((x) => x.code), same_code: new Set(v.map((x) => x.code)).size === 1, same_text: new Set(v.map((x) => clean(x.err))).size === 1, text: clean(v[0]!.err).slice(0, 160) }; });
cleanupScopeProjects();
const doc = { bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), rows, verdicts };
writeFileSync(join(out, "prototype-kiro-inprocess.json"), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(doc, null, 1));
