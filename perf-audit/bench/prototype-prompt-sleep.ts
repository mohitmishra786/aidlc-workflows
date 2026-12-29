#!/usr/bin/env bun
// Prototype measurement on a COPY of each installed tree in a temporary project; no repository file changes.
//   bun perf-audit/bench/prototype-prompt-sleep.ts [--n 15] [--out dir]
// readAtomicReplacedFileNoFollowOrThrow() (core/tools/aidlc-locks.ts) retries a missing file seven times with a growing sleep
// (5+10+...+35 = 140 ms). The prompt hook asks it for three files that normally do not exist.
// The prototype keeps every retry for "changed while reading" and gives a missing file one retry (5 ms) instead of seven.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../../tests/harness/scope-run.ts";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const n = Number(arg("n", "15"));
const out = resolve(arg("out", join(import.meta.dir, "..", "raw", "runtime"))); mkdirSync(out, { recursive: true });
const make = (name: string) => { const p = (name === "claude" ? createScopeProject("code") : createHostProject(name as "kiro", "code")) as any; new AgentStandIn(p.host, new PersonScript(p.host), {}).begin("build the todo work", ["--scope", "express"]); return p; };
const leaf: Record<string, string> = { claude: ".claude", kiro: ".kiro", "kiro-ide": ".kiro", copilot: ".aidlc" };
const target: Record<string, string[]> = { claude: ["hook", "record-human-turn"], kiro: ["adapter", "kiro", "verb-intercept"], "kiro-ide": ["adapter", "kiro-ide", "person-message"], copilot: ["adapter", "copilot", "record-human-turn"] };
const event: Record<string, string> = { claude: "UserPromptSubmit", kiro: "userPromptSubmit", "kiro-ide": "UserPromptSubmit", copilot: "UserPromptSubmit" };
const round = (x: number) => Math.round(x * 10) / 10;
const rank = (a: number[], q: number) => round([...a].sort((x, y) => x - y)[Math.max(0, Math.ceil(q * a.length) - 1)]!);
// Every message gets a random eight-digit id in the printed context: mask it before comparing.
const masked = (s: string) => s.replace(/\b[0-9a-f]{8}\b/g, "<id>");
const rows: any[] = [];
for (const name of ["claude", "kiro", "kiro-ide", "copilot"]) {
  const a = make(name), b = make(name);
  const file = join(b.proj, leaf[name]!, "tools", "aidlc-locks.ts");
  const text = readFileSync(file, "utf8"), from = "          attempt >= attempts) {";
  if (!text.includes(from)) throw new Error("prototype patch found nothing");
  writeFileSync(file, text.replace(from, "          attempt >= (code === \"ENOENT\" ? 2 : attempts)) {"));
  const run = (p: any, i: number) => {
    const payload = name === "claude" ? { session_id: p.host.session, cwd: p.proj, hook_event_name: event[name], prompt: `please add test ${i}` } : p.host.payload(event[name], { prompt: `please add test ${i}` });
    const t = Bun.nanoseconds();
    const r = Bun.spawnSync([process.execPath, ...p.host.bunWords().slice(1), `${leaf[name]}/tools/aidlc.ts`, "engine", ...target[name]!], { cwd: p.proj, env: name === "claude" ? p.host.env : p.host.hookEnv(), stdin: Buffer.from(JSON.stringify(payload)), stdout: "pipe", stderr: "pipe" });
    return { ms: (Bun.nanoseconds() - t) / 1e6, code: r.exitCode, out: r.stdout.toString() };
  };
  const ms: [number[], number[]] = [[], []]; const codes = new Set<number | null>(); let same = true;
  for (let i = 0; i <= n; i++) { const x = run(a, i), y = run(b, i); if (i > 0) { ms[0].push(x.ms); ms[1].push(y.ms); } codes.add(x.code).add(y.code); same &&= masked(x.out) === masked(y.out); }
  rows.push({ host: name, hook: target[name]!.join(" "), n, shipped_p50: rank(ms[0], 0.5), shipped_p95: rank(ms[0], 0.95), prototype_p50: rank(ms[1], 0.5), prototype_p95: rank(ms[1], 0.95), exit: [...codes], same_stdout_ids_masked: same });
}
cleanupScopeProjects();
const doc = { bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), rows };
writeFileSync(join(out, "prototype-prompt-sleep.json"), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(rows, null, 1));
