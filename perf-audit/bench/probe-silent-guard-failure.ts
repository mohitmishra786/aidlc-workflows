#!/usr/bin/env bun
// What a person can see when a core guard crashes. The crash is planted in a COPY of the installed hook in a temporary project.
//   bun perf-audit/bench/probe-silent-guard-failure.ts [--out dir]
// Then doctor is asked, because its hook-drop line is the documented place for a hook that failed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const i = process.argv.indexOf("--out");
const out = resolve(i > 0 ? process.argv[i + 1]! : join(import.meta.dir, "..", "raw", "tests")); mkdirSync(out, { recursive: true });
const leaf: Record<string, string> = { kiro: ".kiro", "kiro-ide": ".kiro", copilot: ".aidlc" };
const events: Record<string, [string, string, Record<string, unknown>]> = {
  kiro: ["preToolUse", "review-freeze", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls" } }],
  "kiro-ide": ["PreToolUse", "guard-tool-call", { tool_name: "execute_bash", tool_input: { command: "ls" } }],
  copilot: ["PreToolUse", "guard-tool-call", { tool_name: "Bash", tool_input: { command: "ls" } }],
};
const rows: any[] = [];
for (const name of ["kiro", "kiro-ide", "copilot"]) {
  const { proj, host } = createHostProject(name as "kiro", "code") as any;
  new AgentStandIn(host, new PersonScript(host), {}).begin("build the todo work", ["--scope", "express"]);
  const hook = join(proj, leaf[name]!, "hooks", "aidlc-review-freeze.ts");
  writeFileSync(hook, readFileSync(hook, "utf8").replace(/export async function run\(input: string\): Promise<number> \{/, "$&\n  throw new Error(\"planted crash in review-freeze\");"));
  const [event, target, fields] = events[name]!;
  const bun = [process.execPath, ...host.bunWords().slice(1), `${leaf[name]}/tools/aidlc.ts`];
  const r = Bun.spawnSync([...bun, "engine", "adapter", name, target], { cwd: proj, env: host.hookEnv(), stdin: Buffer.from(JSON.stringify(host.payload(event, fields))), stdout: "pipe", stderr: "pipe" });
  const drops = [...new Bun.Glob("aidlc/**/hooks-health/*").scanSync({ cwd: proj, dot: true })].filter((f) => /drop/i.test(f)).map((f) => ({ file: f.split("/").slice(-1)[0], text: readFileSync(join(proj, f), "utf8").trim().slice(0, 300) }));
  const d = Bun.spawnSync([...bun, "doctor"], { cwd: proj, env: host.env, stdout: "pipe", stderr: "pipe" });
  const said = d.stdout.toString().split("\n").filter((l) => /planted|review-freeze.*(drop|fail|error)|drop/i.test(l)).map((l) => l.replaceAll(proj, "<project>").trim().slice(0, 260));
  rows.push({ host: name, call: `${event} -> ${target}`, exit: r.exitCode, call_goes_ahead: r.exitCode !== 2, stdout: r.stdout.toString().slice(0, 200), stderr: r.stderr.toString().replaceAll(proj, "<project>").slice(0, 300), drop_records: drops, doctor_exit: d.exitCode, doctor_lines: said });
}
cleanupScopeProjects();
writeFileSync(join(out, "silent-guard-failure.json"), `${JSON.stringify({ bun: Bun.version, platform: process.platform, rows }, null, 1)}\n`);
console.log(JSON.stringify(rows, null, 1));
