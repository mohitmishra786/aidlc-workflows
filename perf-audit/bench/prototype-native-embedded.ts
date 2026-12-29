#!/usr/bin/env bun
// Prototype measurement for the compiled binary. Everything it builds lives in a temporary folder; no repository file changes.
//   bun perf-audit/bench/prototype-native-embedded.ts [--n 10] [--out dir] [--work dir]
// One Kiro CLI shell call (the four registered preToolUse commands) on four builds of the same source:
//   shipped            : today's flags, adapters and core hooks loaded as TypeScript from runtime/, guards as child engines
//   splitting          : shipped source, `--splitting` added
//   splitting+bytecode : shipped source, `--splitting --minify --bytecode --format=esm`
//   embedded+group     : splitting+bytecode, the Kiro adapter and its four guards bundled into the binary, run by one command in one process
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, PersonScript, type ScopeHost } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const n = Number(arg("n", "10"));
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
const work = resolve(arg("work", mkdtempSync(join(tmpdir(), "aidlc-embedded-"))));
mkdirSync(out, { recursive: true }); mkdirSync(join(work, "runtime"), { recursive: true });
for (const h of ["claude", "kiro"]) cpSync(join(repo, "dist-release", h), join(work, "runtime", h), { recursive: true, force: true });

// ---- the embedded source tree: the packaged Claude dispatcher plus the Kiro adapter beside the same engine files ----
const src = join(work, "src");
cpSync(join(repo, "dist-release", "claude", ".claude"), join(src, ".claude"), { recursive: true, force: true });
const swap = (text: string, from: string, to: string) => { if (!text.includes(from)) throw new Error(`prototype patch found nothing for: ${from}`); return text.replace(from, to); };
{
  let s = readFileSync(join(repo, "dist-release", "kiro", ".kiro", "hooks", "aidlc-kiro-adapter.ts"), "utf8");
  const a = s.indexOf('if (target === "state-transition-guard") {'), b = s.indexOf('if (target === "deliver-stage-rules") {');
  s = s.slice(0, a) + s.slice(a, b).replaceAll("Bun.spawnSync(", "await coreHere(").replace(/process\.exit\((\d)\)/g, "return $1") + s.slice(b);
  s = swap(s, "} from \"../tools/aidlc-lib.ts\";", "  collectHookOutput,\n} from \"../tools/aidlc-lib.ts\";");
  s = swap(s, "export async function run(\n", `const CORE: Record<string, () => Promise<{ run(input: string): number | Promise<number> }>> = {
  "state-transition-guard": () => import("./aidlc-state-transition-guard.ts") as never,
  "review-freeze": () => import("./aidlc-review-freeze.ts") as never,
  "plan-approval-guard": () => import("./aidlc-plan-approval-guard.ts") as never,
  "reviewer-scope": () => import("./aidlc-reviewer-scope.ts") as never,
};
async function coreHere(command: string[], opts: { stdin: Buffer }) {
  const mod = await CORE[command[command.length - 1]!.replace(/^.*aidlc-|\\.ts$/g, "")]!();
  const here = await collectHookOutput(() => mod.run(opts.stdin.toString("utf-8")));
  return { exitCode: here.code, stdout: Buffer.from(here.stdout), stderr: Buffer.from(here.stderr) };
}
export async function run(target: string, input: string, extraArgs: string[] = []): Promise<number> {
  if (target !== "guard-shell") return runOne(target, input, extraArgs);
  for (const guard of ["state-transition-guard", "guard-tool-call", "review-freeze", "plan-approval-guard"]) {
    const r = await collectHookOutput(() => runOne(guard, input, extraArgs));
    if (r.stderr) process.stderr.write(r.stderr);
    if (r.code === 2) return 2;
  }
  return 0;
}
async function runOne(\n`);
  writeFileSync(join(src, ".claude", "hooks", "aidlc-kiro-adapter.ts"), s);
  const d = join(src, ".claude", "tools", "aidlc.ts");
  writeFileSync(d, swap(readFileSync(d, "utf8"), "const mod = await import(pathToFileURL(action.path).href);\n    hookTrace(\"adapter-import-end\");", "const mod = await (action.harness === \"kiro\" ? import(\"../hooks/aidlc-kiro-adapter.ts\") : import(pathToFileURL(action.path).href));\n    hookTrace(\"adapter-import-end\");"));
}

const guards = ["state-transition-guard", "guard-tool-call", "review-freeze", "plan-approval-guard"];
const bc = ["--splitting", "--minify", "--bytecode", "--format=esm"];
const builds: { name: string; entry: string; flags: string[]; targets: string[]; file?: string; bytes?: number }[] = [
  { name: "shipped", entry: join(repo, "dist-release/claude/.claude/tools/aidlc.ts"), flags: [], targets: guards },
  { name: "splitting", entry: join(repo, "dist-release/claude/.claude/tools/aidlc.ts"), flags: ["--splitting"], targets: guards },
  { name: "splitting+bytecode", entry: join(repo, "dist-release/claude/.claude/tools/aidlc.ts"), flags: bc, targets: guards },
  { name: "embedded+group, splitting only", entry: join(src, ".claude/tools/aidlc.ts"), flags: ["--splitting"], targets: ["guard-shell"] },
  { name: "embedded+group", entry: join(src, ".claude/tools/aidlc.ts"), flags: bc, targets: ["guard-shell"] },
];
const failures: string[] = [];
for (const [i, b] of builds.entries()) {
  const file = join(work, `aidlc-${i}${process.platform === "win32" ? ".exe" : ""}`);
  const p = Bun.spawnSync([process.execPath, "build", b.entry, "--compile", "--no-compile-autoload-dotenv", "--no-compile-autoload-bunfig", ...b.flags, "--outfile", file], { cwd: repo, stdout: "pipe", stderr: "pipe" });
  if (p.exitCode === 0 && existsSync(file)) { b.file = file; b.bytes = Bun.file(file).size; } else failures.push(`${b.name}: ${p.stderr.toString().replaceAll(work, "<work>").replaceAll(repo, "<repo>").slice(0, 500)}`);
}

const { proj, host } = createHostProject("kiro", "code") as { proj: string; host: any };
new AgentStandIn(host as ScopeHost, new PersonScript(host as ScopeHost), {}).begin("build the todo work", ["--scope", "express"]);
cpSync(join(repo, "dist-release", "kiro"), proj, { recursive: true, force: true });
const payload = (command: string) => Buffer.from(JSON.stringify(host.payload("preToolUse", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command } })));
const call = (b: (typeof builds)[number], command: string) => {
  let ms = 0, code = 0, err = "";
  for (const t of b.targets) {
    const s = Bun.nanoseconds();
    const p = Bun.spawnSync([b.file!, "engine", "adapter", "kiro", t], { cwd: proj, env: { ...host.hookEnv(), BUN_RUNTIME_TRANSPILER_CACHE_PATH: join(work, `cache-${builds.indexOf(b)}`) }, stdin: payload(command), stdout: "pipe", stderr: "pipe" });
    ms += (Bun.nanoseconds() - s) / 1e6;
    if (p.exitCode !== 0) { code = p.exitCode ?? -1; err = p.stderr.toString(); break; }
  }
  return { ms, code, err };
};
const ready = builds.filter((b) => b.file);
const times = new Map<string, number[]>(ready.map((b) => [b.name, []]));
for (let i = 0; i <= n; i++) for (const b of ready) { const r = call(b, "ls -la"); if (i > 0) times.get(b.name)!.push(r.ms); }
const round = (x: number) => Math.round(x * 10) / 10;
const rank = (a: number[], q: number) => round([...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.ceil(q * a.length) - 1)]!);
const rows = ready.map((b) => { const t = times.get(b.name)!; return { build: b.name, flags: b.flags.join(" "), bytes: b.bytes, commands: b.targets.length, n, min: round(Math.min(...t)), p50: rank(t, 0.5), p95: rank(t, 0.95) }; });
const clean = (s: string) => s.replaceAll(proj, "<project>").replaceAll(work, "<work>").replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>").trim();
const verdicts = ["ls -la", "bun test", "echo x > aidlc/.aidlc-engine/sessions/foo.json", "rm .kiro/hooks/aidlc-review-freeze.ts", "printf x | tee aidlc/.aidlc-sessions/s.json"].map((command) => { const v = ready.map((b) => call(b, command)); return { command, codes: v.map((x) => x.code), same_text: new Set(v.map((x) => clean(x.err))).size === 1, text: clean(v[0]!.err).slice(0, 120), last_text: clean(v.at(-1)!.err).slice(0, 120) }; });
cleanupScopeProjects();
const doc = { bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), rows, verdicts, failures };
writeFileSync(join(out, "prototype-native-embedded.json"), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(doc, null, 1));
