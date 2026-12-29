#!/usr/bin/env bun
// Bun CPU and heap profiles of the slowest commands and hooks, children included (flags travel in BUN_OPTIONS).
//   bun perf-audit/bench/profile-hot.ts [--out dir]
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const out = resolve(arg("out", join(repo, "perf-audit/raw/profiles"))); mkdirSync(out, { recursive: true });
const project = (name: string) => { const p = (name === "claude" ? createScopeProject("code") : createHostProject(name as "kiro", "code")) as any; new AgentStandIn(p.host, new PersonScript(p.host), {}).begin("build the todo work", ["--scope", "express"]); return p; };
const c = project("claude"), k = project("kiro"), i = project("kiro-ide");
const bun = (p: any, leaf: string) => [process.execPath, ...p.host.bunWords().slice(1), `${leaf}/tools/aidlc.ts`];
const cl = bun(c, ".claude");
const jobs: { id: string; p: any; argv: string[]; stdin: string; env: any }[] = [
  { id: "claude-doctor", p: c, argv: [...cl, "doctor"], stdin: "", env: c.host.env },
  { id: "claude-orchestrate-next", p: c, argv: [...cl, "engine", "orchestrate", "next"], stdin: "", env: c.host.env },
  { id: "claude-stop-continue-workflow", p: c, argv: [...cl, "engine", "hook", "continue-workflow"], stdin: JSON.stringify({ session_id: c.host.session, cwd: c.proj, hook_event_name: "Stop", stop_hook_active: false }), env: c.host.env },
  { id: "kiro-ide-pretooluse-shell", p: i, argv: [...bun(i, ".kiro"), "engine", "adapter", "kiro-ide", "guard-tool-call"], stdin: JSON.stringify(i.host.payload("PreToolUse", { tool_name: "execute_bash", tool_input: { command: "ls", cwd: i.proj } })), env: i.host.hookEnv() },
  { id: "kiro-userpromptsubmit-verb-intercept", p: k, argv: [...bun(k, ".kiro"), "engine", "adapter", "kiro", "verb-intercept"], stdin: JSON.stringify(k.host.payload("userPromptSubmit", { prompt: "please add a test" })), env: k.host.hookEnv() },
  { id: "kiro-pretooluse-plan-approval-guard", p: k, argv: [...bun(k, ".kiro"), "engine", "adapter", "kiro", "plan-approval-guard"], stdin: JSON.stringify(k.host.payload("preToolUse", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls" } })), env: k.host.hookEnv() },
];
const index: any[] = [];
for (const j of jobs) for (const kind of ["cpu", "heap"] as const) {
  const dir = mkdtempSync(join(tmpdir(), `perf-${kind}-`));
  const flags = kind === "cpu" ? `--cpu-prof --cpu-prof-md --cpu-prof-interval=500 --cpu-prof-dir=${dir}` : `--heap-prof-md --heap-prof-dir=${dir}`;
  const p = Bun.spawnSync(j.argv, { cwd: j.p.proj, env: { ...j.env, BUN_OPTIONS: flags }, stdin: Buffer.from(j.stdin), stdout: "pipe", stderr: "pipe" });
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).sort() : [];
  for (const [n, f] of files.entries()) {
    let text = readFileSync(join(dir, f), "utf8").replaceAll(j.p.proj, "<project>").replaceAll(repo, "<repo>");
    // A heap report goes on to dump every string in memory, environment included: keep only its summaries.
    if (kind === "heap") text = text.slice(0, Math.max(0, text.indexOf("\n## GC Roots")));
    const name = `${j.id}.${kind}.${n + 1}.md`;
    writeFileSync(join(out, name), text); index.push({ job: j.id, kind, file: name, bytes: text.length, exit: p.exitCode });
  }
  if (files.length === 0) index.push({ job: j.id, kind, file: null, exit: p.exitCode, stderr: p.stderr.toString().slice(0, 300) });
}
cleanupScopeProjects();
writeFileSync(join(out, "profiles-index.json"), `${JSON.stringify({ bun: Bun.version, platform: process.platform, index }, null, 1)}\n`);
console.log(index.map((x) => `${x.job} ${x.kind} ${x.file} ${x.bytes} exit ${x.exit} ${x.stderr ?? ""}`).join("\n"));
