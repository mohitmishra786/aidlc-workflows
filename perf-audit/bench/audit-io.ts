#!/usr/bin/env bun
// File, lock and child-process work behind each hot command, counted by io-preload.ts in every Bun process it starts.
//   bun perf-audit/bench/audit-io.ts [--out dir]
// Counts are exact for one run; the milliseconds inside them carry the wrapper's own cost and are not used as latency.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const out = resolve(arg("out", join(repo, "perf-audit/raw/profiles"))); mkdirSync(out, { recursive: true });
const preload = join(import.meta.dir, "io-preload.ts").replaceAll("\\", "/");
const rows: any[] = [];
for (const name of ["claude", "kiro", "kiro-ide", "copilot"] as const) {
  const { proj, host } = (name === "claude" ? createScopeProject("code") : createHostProject(name, "code")) as any;
  new AgentStandIn(host, new PersonScript(host), {}).begin("build the todo work", ["--scope", "express"]);
  const leaf = { claude: ".claude", kiro: ".kiro", "kiro-ide": ".kiro", copilot: ".aidlc" }[name];
  const bun = [process.execPath, ...host.bunWords().slice(1), `${leaf}/tools/aidlc.ts`];
  const src = join(proj, "src", "a.ts");
  const events: Record<string, [string, string | null, Record<string, unknown>][]> = {
    claude: [["PreToolUse", "Bash", { tool_name: "Bash", tool_input: { command: "ls" } }], ["PostToolUse", "Bash", { tool_name: "Bash", tool_input: { command: "ls" }, tool_response: { stdout: "" } }], ["PreToolUse", "Write", { tool_name: "Write", tool_input: { file_path: src, content: "x" } }], ["PostToolUse", "Write", { tool_name: "Write", tool_input: { file_path: src, content: "x" }, tool_response: {} }], ["UserPromptSubmit", null, { prompt: "please add a test" }], ["Stop", null, { stop_hook_active: false }]],
    kiro: [["preToolUse", "shell", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls" } }], ["postToolUse", "shell", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls" }, tool_response: {} }], ["preToolUse", "write", { tool_name: "write", tool_tags: ["write", "@builtin"], tool_input: { command: "create", path: src, content: "x" } }], ["postToolUse", "write", { tool_name: "write", tool_tags: ["write", "@builtin"], tool_input: { command: "create", path: src, content: "x" }, tool_response: {} }], ["userPromptSubmit", null, { prompt: "please add a test" }], ["stop", null, { assistant_response: "ok" }]],
    "kiro-ide": [["PreToolUse", "execute_bash", { tool_name: "execute_bash", tool_input: { command: "ls", cwd: proj } }], ["PreToolUse", "fs_write", { tool_name: "fs_write", tool_input: { path: "src/a.ts", text: "x" } }], ["UserPromptSubmit", null, { prompt: "please add a test" }], ["Stop", null, {}]],
    copilot: [["PreToolUse", "Bash", { tool_name: "Bash", tool_input: { command: "ls" } }], ["PostToolUse", "Bash", { tool_name: "Bash", tool_input: { command: "ls" }, tool_result: {} }], ["PreToolUse", "Write", { tool_name: "Write", tool_input: { path: src, file_text: "x" } }], ["PostToolUse", "Write", { tool_name: "Write", tool_input: { path: src, file_text: "x" }, tool_result: {} }], ["UserPromptSubmit", null, { prompt: "please add a test" }], ["Stop", null, { stop_reason: "end_turn", stop_hook_active: false }]],
  };
  const settings = name === "claude" ? JSON.parse(readFileSync(join(proj, ".claude/settings.json"), "utf8")).hooks : null;
  const wired = (event: string, tool: string | null): string[] => name !== "claude" ? host.wired(event, tool)
    : (settings[event] ?? []).filter((g: any) => tool === null || !g.matcher || g.matcher === "*" || new RegExp(`^(?:${g.matcher})$`).test(tool)).flatMap((g: any) => g.hooks.map((h: any) => h.command.replaceAll("$CLAUDE_PROJECT_DIR", proj.replaceAll("\\", "/"))));
  const run = (scenario: string, argv: string[], stdin: string, env: any) => {
    const dir = mkdtempSync(join(tmpdir(), "perf-io-"));
    const p = Bun.spawnSync(argv, { cwd: proj, env: { ...env, BUN_OPTIONS: `--preload ${preload}`, PERF_AUDIT_IO_DIR: dir }, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
    const file = join(dir, "io.ndjson");
    const procs = existsSync(file) ? readFileSync(file, "utf8").trim().split("\n").map((l) => JSON.parse(l)) : [];
    rows.push({ host: name, scenario, exit: p.exitCode, processes: procs.length, detail: procs.map((d) => JSON.parse(JSON.stringify(d).replaceAll(proj, "<project>").replaceAll(repo, "<repo>").replaceAll(process.execPath.replaceAll("\\", "\\\\"), "bun").replace(/[^" ]*[\\/](git|claude|codex)(?=[" ])/g, "$1"))) });
  };
  if (name === "claude") for (const [label, args] of [["aidlc --version", ["--version"]], ["aidlc --status", ["--status"]], ["aidlc doctor", ["doctor"]], ["engine orchestrate next", ["engine", "orchestrate", "next"]]] as [string, string[]][]) run(label, [...bun, ...args], "", host.env);
  for (const [event, tool, fields] of events[name]!) for (const line of wired(event, tool)) {
    const payload = name === "claude" ? { session_id: host.session, cwd: proj, hook_event_name: event, transcript_path: "/none.jsonl", ...fields } : host.payload(event, fields);
    const target = /(?:adapter\.ts|adapter [a-z-]+|engine hook) ([a-z-]+)/.exec(line)?.[1] ?? line.slice(0, 40);
    run(`${event}${tool ? ` ${tool}` : ""}: ${target}`, host.argv(line), JSON.stringify(payload), name === "claude" ? host.env : host.hookEnv());
  }
}
cleanupScopeProjects();
writeFileSync(join(out, "io-audit.json"), `${JSON.stringify({ bun: Bun.version, platform: process.platform, rows }, null, 1)}\n`);
console.log(JSON.stringify(rows.slice(0, 1), null, 1).slice(0, 3000)); console.log(rows.length);
