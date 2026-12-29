#!/usr/bin/env bun
// Prototype on a COPY of each installed tree in a temporary project; no repository file changes.
//   bun perf-audit/bench/prototype-status-import.ts [--n 15] [--out dir]
// aidlc-sync-workflow-state.ts imports aidlc-utility.ts at the top for two functions that most calls never reach.
// The prototype loads that module at the two places that use it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const n = Number(arg("n", "15")), out = resolve(arg("out", join(import.meta.dir, "..", "raw", "runtime"))); mkdirSync(out, { recursive: true });
const make = (name: string) => { const p = (name === "claude" ? createScopeProject("code") : createHostProject(name as "kiro-ide", "code")) as any; new AgentStandIn(p.host, new PersonScript(p.host), {}).begin("build the todo work", ["--scope", "express"]); return p; };
const rank = (a: number[], q: number) => Math.round([...a].sort((x, y) => x - y)[Math.max(0, Math.ceil(q * a.length) - 1)]! * 10) / 10;
const cases = [
  { host: "claude", leaf: ".claude", argv: ["hook", "sync-workflow-state"], what: "a task marked completed", payload: (p: any) => ({ session_id: p.host.session, cwd: p.proj, hook_event_name: "PostToolUse", tool_name: "TaskUpdate", tool_input: { taskId: "1", status: "completed" } }) },
  { host: "claude", leaf: ".claude", argv: ["hook", "sync-workflow-state"], what: "a task set in progress (needs the module)", payload: (p: any) => ({ session_id: p.host.session, cwd: p.proj, hook_event_name: "PostToolUse", tool_name: "TaskUpdate", tool_input: { taskId: "1", status: "in_progress", activeForm: "Reverse engineering [reverse-engineering]" } }) },
];
const rows: any[] = [];
for (const c of cases) {
  const a = make(c.host), b = make(c.host), file = join(b.proj, c.leaf, "hooks", "aidlc-sync-workflow-state.ts"), text = readFileSync(file, "utf8");
  const patched = text.replace('import { setStatus, statusSyncLeavesCursor } from "../tools/aidlc-utility.ts";', 'const utility = () => import("../tools/aidlc-utility.ts");')
    .replace("if (statusSyncLeavesCursor(", "if ((await utility()).statusSyncLeavesCursor(").replace("  setStatus(projectDir,", "  (await utility()).setStatus(projectDir,");
  if (patched.split("await utility()").length !== 3) throw new Error("prototype patch did not apply twice");
  writeFileSync(file, patched);
  const run = (p: any) => { const t = Bun.nanoseconds(); const r = Bun.spawnSync([process.execPath, ...p.host.bunWords().slice(1), `${c.leaf}/tools/aidlc.ts`, "engine", ...c.argv], { cwd: p.proj, env: p.host.env, stdin: Buffer.from(JSON.stringify(c.payload(p))), stdout: "pipe", stderr: "pipe" }); return { ms: (Bun.nanoseconds() - t) / 1e6, key: `${r.exitCode}|${r.stdout}` }; };
  const ms: [number[], number[]] = [[], []]; let same = true; const exits = new Set<string>();
  for (let i = 0; i <= n; i++) { const x = run(a), y = run(b); if (i) { ms[0].push(x.ms); ms[1].push(y.ms); } same &&= x.key === y.key; exits.add(x.key.split("|")[0]!); }
  rows.push({ host: c.host, call: c.what, n, shipped_p50: rank(ms[0], .5), shipped_p95: rank(ms[0], .95), prototype_p50: rank(ms[1], .5), prototype_p95: rank(ms[1], .95), exit: [...exits], same_output: same });
}
cleanupScopeProjects();
writeFileSync(join(out, "prototype-status-import.json"), `${JSON.stringify({ bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), rows }, null, 1)}\n`);
console.log(JSON.stringify(rows, null, 1));
