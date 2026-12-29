#!/usr/bin/env bun
// What a team overlay costs: the same three moments on one project shape, with overlay content added a kind at a time.
//   bun perf-audit/bench/bench-overlay.ts [--n 10] [--out dir]
// Overlay files go only into temporary projects: team knowledge, team rules, extra scope files (graph recompiled),
// the first-party example plugin plugins/test-pro composed by `engine plugin sync`, and one sensor fired by hand.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const n = Number(arg("n", "10"));
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime"))); mkdirSync(out, { recursive: true });
const round = (x: number) => Math.round(x * 10) / 10;
const rank = (a: number[], q: number) => round([...a].sort((x, y) => x - y)[Math.max(0, Math.ceil(q * a.length) - 1)]!);
type P = { proj: string; host: any };
const tool = (p: P, args: string[]) => [process.execPath, ...p.host.bunWords().slice(1), ".claude/tools/aidlc.ts", ...args];
const exec = (p: P, args: string[], stdin = "", env: Record<string, string> = {}) => { const t = Bun.nanoseconds(); const r = Bun.spawnSync(tool(p, args), { cwd: p.proj, env: { ...p.host.env, ...env }, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" }); return { ms: (Bun.nanoseconds() - t) / 1e6, code: r.exitCode, out: r.stdout.toString(), err: r.stderr.toString() }; };
const io = (p: P, args: string[], stdin = "") => { const dir = mkdtempSync(join(tmpdir(), "perf-io-")); exec(p, args, stdin, { BUN_OPTIONS: `--preload ${join(import.meta.dir, "io-preload.ts").replaceAll("\\", "/")}`, PERF_AUDIT_IO_DIR: dir }); const f = join(dir, "io.ndjson"); const l = existsSync(f) ? readFileSync(f, "utf8").trim().split("\n").map((x) => JSON.parse(x)) : []; rmSync(dir, { recursive: true, force: true }); return { processes: l.length, reads: l.reduce((t, x) => t + (x.count.readFileSync ?? 0), 0), read_bytes: l.reduce((t, x) => t + x.read_bytes, 0) }; };
const doc = (kb: number, title: string) => `# ${title}\n\n${"A team convention written in ordinary words so that the file has a realistic size and shape.\n".repeat(Math.ceil((kb * 1024) / 91))}`;
const space = (p: P) => join(p.proj, "aidlc", "spaces", "default");
const overlays: { name: string; before?: (p: P) => string | void }[] = [
  { name: "none" },
  { name: "25 team knowledge files, 2 KB each", before: (p) => { const d = join(space(p), "knowledge", "aidlc-shared"); mkdirSync(d, { recursive: true }); for (let i = 0; i < 25; i++) writeFileSync(join(d, `org-${i}.md`), doc(2, `Org ${i}`)); } },
  { name: "200 team knowledge files, 2 KB each", before: (p) => { const d = join(space(p), "knowledge", "aidlc-shared"); mkdirSync(d, { recursive: true }); for (let i = 0; i < 200; i++) writeFileSync(join(d, `org-${i}.md`), doc(2, `Org ${i}`)); } },
  { name: "10 KB of team rules", before: (p) => writeFileSync(join(space(p), "memory", "team.md"), doc(10, "Team")) },
  { name: "50 KB of team rules", before: (p) => writeFileSync(join(space(p), "memory", "team.md"), doc(50, "Team")) },
  { name: "50 extra scope files, graph recompiled", before: (p) => { const d = join(p.proj, ".claude", "scopes"); const src = readFileSync(join(d, "aidlc-poc.md"), "utf8"); for (let i = 0; i < 50; i++) writeFileSync(join(d, `aidlc-org${i}.md`), src.replace(/^name: .*$/m, `name: org${i}`).replace(/^runner: .*$/m, "runner: false")); const r = exec(p, ["engine", "graph", "compile"]); return `graph compile exit ${r.code} in ${round(r.ms)} ms ${r.err.slice(0, 200)}`; } },
  { name: "plugin test-pro composed", before: (p) => { const root = join(p.proj, "..", "plugin-src"); cpSync(join(repo, "dist", "plugins", "test-pro", "claude"), root, { recursive: true, force: true }); const r = exec(p, ["engine", "plugin", "sync", "--harness-dir", ".claude", "--plugin-root", root]); const again = exec(p, ["engine", "plugin", "sync", "--harness-dir", ".claude", "--plugin-root", root]); return `first sync exit ${r.code} in ${round(r.ms)} ms; repeat sync exit ${again.code} in ${round(again.ms)} ms ${r.err.slice(0, 200)}`; } },
];
const rows: any[] = [];
for (const o of overlays) {
  const p = createScopeProject("code") as P;
  const note = o.before?.(p) ?? "";
  new AgentStandIn(p.host, new PersonScript(p.host), {}).begin("build the todo work", ["--scope", "express"]);
  const hook = (event: string, extra: object) => JSON.stringify({ session_id: p.host.session, cwd: p.proj, hook_event_name: event, ...extra });
  const cases: [string, string[], string][] = [
    ["engine orchestrate next", ["engine", "orchestrate", "next"], ""],
    ["hook guard-tool-call (Bash)", ["engine", "hook", "guard-tool-call"], hook("PreToolUse", { tool_name: "Bash", tool_input: { command: "ls" } })],
    ["hook session-start", ["engine", "hook", "session-start"], hook("SessionStart", { source: "startup" })],
  ];
  for (const [label, args, stdin] of cases) {
    exec(p, args, stdin); const ms: number[] = []; let last = exec(p, args, stdin);
    for (let i = 0; i < n; i++) { last = exec(p, args, stdin); ms.push(last.ms); }
    const named = label.startsWith("engine") ? (last.out.match(/[^"\s]+\.md/g) ?? []) : [];
    rows.push({ overlay: o.name, scenario: label, n, p50: rank(ms, 0.5), p95: rank(ms, 0.95), exit: last.code, stdout_bytes: Buffer.byteLength(last.out), files_named: new Set(named).size, ...io(p, args, stdin), note });
  }
}
// One sensor, fired the way the write hook fires it.
{
  const p = createScopeProject("code") as P;
  new AgentStandIn(p.host, new PersonScript(p.host), {}).begin("build the todo work", ["--scope", "express"]);
  mkdirSync(join(p.proj, "src"), { recursive: true }); writeFileSync(join(p.proj, "src", "a.ts"), "export const a = 1;\n");
  for (const id of ["linter", "type-check"]) {
    const args = ["engine", "sensor", "fire", id, "--stage", "code-generation", "--output-path", "src/a.ts"];
    let last = exec(p, args); const ms: number[] = []; for (let i = 0; i < n; i++) { last = exec(p, args); ms.push(last.ms); }
    rows.push({ overlay: "one sensor", scenario: `engine sensor fire ${id}`, n, p50: rank(ms, 0.5), p95: rank(ms, 0.95), exit: last.code, stdout_bytes: last.out.length, files_named: 0, ...io(p, args), note: (last.out + last.err).replaceAll(p.proj, "<project>").slice(0, 200) });
  }
}
cleanupScopeProjects();
writeFileSync(join(out, "overlay.json"), `${JSON.stringify({ bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), rows }, null, 1)}\n`);
for (const r of rows) console.log([r.overlay, r.scenario, r.p50, r.p95, `exit ${r.exit}`, `${r.stdout_bytes} B`, `${r.files_named} files`, `${r.processes} procs`, `${r.reads} reads`, `${r.read_bytes} B read`, r.note].join(" | "));
