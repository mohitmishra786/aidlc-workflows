#!/usr/bin/env bun
// Builds the same engine with several flag sets and two Bun versions, then times them in turn on one machine.
//   bun size-ci/bench.ts --bun150 <path to bun 1.5.0> [--n 25] [--out dir] [--only name,name]
// Run it with Bun 1.4.4 (the repository's pin). Needs dist-release/ (bun scripts/package.ts).
import { cpSync, chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { createHostProject } from "../tests/harness/scope-hosts.ts";
import { createScopeProject, AgentStandIn, cleanupScopeProjects, PersonScript, type ScopeHost } from "../tests/harness/scope-run.ts";
const arg = (k: string, d: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1]! : d; };
const repo = resolve(import.meta.dir, ".."), n = Number(arg("n", "25")), out = resolve(arg("out", "out"));
const work = mkdtempSync(join(tmpdir(), "aidlc-size-bench-")), exe = process.platform === "win32" ? ".exe" : "";
mkdirSync(out, { recursive: true });
const B150 = arg("bun150", ""), B144 = process.execPath, S = ["--splitting"], BC = ["--bytecode", "--format=esm"];
const all: Record<string, [string, string[]]> = {
  base: [B144, S], "min": [B144, [...S, "--minify"]], "bc": [B144, [...S, ...BC]], "min-bc": [B144, [...S, "--minify", ...BC]], "bc-names": [B144, [...S, "--minify-syntax", "--minify-whitespace", ...BC]],
  "150": [B150, S], "150-trim": [B150, [...S, "--trim"]], "150-trim-min": [B150, [...S, "--trim", "--minify"]], "150-trim-min-bc": [B150, [...S, "--trim", "--minify", ...BC]], "150-trim-min-bc-order": [B150, [...S, "--trim", "--minify", ...BC]], "150-aot": [B150, ["--aot", "--trim", "--aot-allow-code-from-disk"]],
};
const only = arg("only", ""); const variants = Object.entries(all).filter(([k, [b]]) => b && (!only || only.split(",").includes(k)));
const clean = { ...process.env } as Record<string, string>; delete clean.BUN_OPTIONS; delete clean.BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE;
// The release layout: the runtime trees sit beside the program.
const layout = (name: string) => { const d = join(work, name); mkdirSync(d, { recursive: true }); for (const h of ["claude", "kiro-ide"]) cpSync(join(repo, "dist-release", h), join(d, "runtime", h), { recursive: true }); return join(d, `aidlc${exe}`); };
const built: any[] = [], ready: [string, string][] = [];
function build(name: string, bun: string, flags: string[]) {
  const file = layout(name), t = Bun.nanoseconds();
  const p = Bun.spawnSync([bun, "build", join(repo, "dist-release/claude/.claude/tools/aidlc.ts"), "--compile", "--no-compile-autoload-dotenv", "--no-compile-autoload-bunfig", ...flags, "--outfile", file], { cwd: repo, env: clean, stdout: "pipe", stderr: "pipe" });
  const secs = (Bun.nanoseconds() - t) / 1e9, ok = p.exitCode === 0 && existsSync(file);
  const row: any = { name, flags: flags.map((f) => f.replace(/=.*[\\/]/, "=")), exit: p.exitCode, seconds: +secs.toFixed(2), bytes: ok ? statSync(file).size : 0, gzip: ok ? gzipSync(readFileSync(file), { level: 9 }).length : 0, error: ok ? null : p.stderr.toString().slice(-500) };
  if (ok && process.platform === "darwin") { const c = Bun.spawnSync(["codesign", "-v", file]); row.codesign = c.exitCode === 0 ? "valid" : c.stderr.toString().trim(); }
  built.push(row); if (ok) ready.push([name, file]); return ok ? file : null;
}
// A chat with an express workflow under way, in Claude Code's tree.
const { proj, host } = createScopeProject("code") as any;
new AgentStandIn(host as ScopeHost, new PersonScript(host as ScopeHost), {}).begin("build the todo work", ["--scope", "express"]);
cpSync(join(repo, "dist-release", "claude"), proj, { recursive: true, force: true });
const env = { ...host.env } as Record<string, string>; delete env.BUN_OPTIONS; delete env.BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE;
const hook = (event: string, tool: string, input: unknown, extra = {}) => JSON.stringify({ session_id: host.session, cwd: proj, hook_event_name: event, transcript_path: join(proj, "..", "none.jsonl"), tool_name: tool, tool_input: input, ...extra });
// Kiro IDE's hook after every shell command: the front gate skips it while the record is unchanged.
// A project just set up, with no work in it yet.
const idle = createScopeProject("code") as any; cpSync(join(repo, "dist-release", "claude"), idle.proj, { recursive: true, force: true });
const idleEnv = { ...idle.host.env } as Record<string, string>; delete idleEnv.BUN_OPTIONS; delete idleEnv.BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE; const IDLE = "engine orchestrate next (no work yet)";
const where = (label: string) => (label === GATED ? { cwd: ide.proj, env: ideEnv } : label === IDLE ? { cwd: idle.proj, env: idleEnv } : { cwd: proj, env });
const ide = createHostProject("kiro-ide", "code") as any;
new AgentStandIn(ide.host, new PersonScript(ide.host), {}).begin("build the todo work", ["--scope", "express"]);
cpSync(join(repo, "dist-release", "kiro-ide"), ide.proj, { recursive: true, force: true });
const ideEnv = { ...ide.host.hookEnv() } as Record<string, string>; delete ideEnv.BUN_OPTIONS; delete ideEnv.BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE;
const ideShell = process.platform === "win32" ? "execute_pwsh" : "execute_bash";
const GATED = "hook sync-workflow-state (front gate skips it)";
const cases: [string, string[], string][] = [
  [GATED, ["engine", "adapter", "kiro-ide", "sync-workflow-state"], JSON.stringify(ide.host.payload("PostToolUse", { tool_name: ideShell, tool_input: {}, tool_response: "Output:\nx\n\nExit Code: 0" }))],
  ["--version", ["--version"], ""],
  ["hook guard-tool-call (shell)", ["engine", "hook", "guard-tool-call"], hook("PreToolUse", "Bash", { command: "ls -la" })],
  ["hook guard-tool-call (write)", ["engine", "hook", "guard-tool-call"], hook("PreToolUse", "Write", { file_path: join(proj, "src", "x.ts"), content: "export {}\n" })],
  ["hook write-audit-log (after a write)", ["engine", "hook", "write-audit-log"], hook("PostToolUse", "Write", { file_path: join(proj, "src", "x.ts"), content: "x\n" }, { tool_response: { type: "create", filePath: join(proj, "src", "x.ts") } })],
  ["engine orchestrate next", ["engine", "orchestrate", "next"], ""],
  [IDLE, ["engine", "orchestrate", "next"], ""],
  ["doctor", ["doctor", "--json"], ""],
];
for (const [name, [bun, flags]] of variants) {
  if (!name.endsWith("-order")) { build(name, bun, flags); continue; }
  const first = ready.find(([k]) => k === name.replace("-order", ""))?.[1]; if (!first) continue;
  const orders = cases.filter(([l]) => l !== "doctor").map(([, args, stdin], i) => { const f = join(work, `o${i}.order`); Bun.spawnSync([first, ...args], { cwd: proj, env: { ...env, BUN_BYTECODE_ORDER_OUT: f }, stdin: Buffer.from(stdin) }); return f; }).filter(existsSync);
  build(name, bun, [...flags, `--bytecode-order=${orders.join(",")}`]); built.at(-1).orders = orders.length;
}
const rank = (s: number[], p: number) => s[Math.min(s.length - 1, Math.ceil(p * s.length) - 1)]!, r1 = (x: number) => Math.round(x * 10) / 10;
const S2 = new Map<string, { ms: number[]; rss: number[]; exits: Set<number>; out: Set<string> }>();
const get = (k: string) => S2.get(k) ?? S2.set(k, { ms: [], rss: [], exits: new Set(), out: new Set() }).get(k)!;
const norm = (s: string, file: string) => s.replaceAll(JSON.stringify(file).slice(1, -1), "<aidlc>").replaceAll(file, "<aidlc>").replaceAll(JSON.stringify(work).slice(1, -1), "<work>").replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>").replace(/<work>[\\/]+[\w-]+/g, "<work>/v").replace(/\b\d+(\.\d+)? ?ms\b/g, "<ms>");
function once(label: string, name: string, file: string, args: string[], stdin: string, keep: boolean) {
  const t = Bun.nanoseconds();
  const p = Bun.spawnSync([file, ...args], { cwd: where(label).cwd, env: { ...where(label).env, BUN_RUNTIME_TRANSPILER_CACHE_PATH: join(work, `cache-${name}`) }, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
  const ms = (Bun.nanoseconds() - t) / 1e6, s = get(`${label}|${name}`);
  s.exits.add(p.exitCode ?? -1); s.out.add(Bun.hash(norm(p.stdout.toString(), file)).toString(16)); if (keep) { s.ms.push(ms); s.rss.push(Number(p.resourceUsage?.maxRSS ?? 0)); }
}
// The gate's mark holds only when the record has been quiet for 5 seconds, so each binary writes its own after a pause.
await Bun.sleep(6500); once(GATED, "warm", ready[0]![1], cases[0]![1], cases[0]![2], false); S2.delete(`${GATED}|warm`);
for (let i = 0; i <= n; i++) for (const [label, args, stdin] of cases) { if (label === "doctor" && i > Math.min(n, 10)) continue; for (const [name, file] of i % 2 ? [...ready].reverse() : ready) once(label, name, file, args, stdin, i > 0); }
// The first start of a file the machine has never run: a fresh copy each time (antivirus and signature checks see a new file).
for (let i = 0; i < Math.min(n, 10); i++) for (const [name, file] of i % 2 ? [...ready].reverse() : ready) {
  const d = join(work, `first-${i}-${name}`); mkdirSync(d); const f = join(d, `aidlc${exe}`); writeFileSync(f, Buffer.concat([readFileSync(file)])); chmodSync(f, 0o755);
  once("first start of a new file, --version", name, f, ["--version"], "", true); rmSync(d, { recursive: true, force: true });
}
// Linux: a child inherits the parent's peak across exec, so its own peak is read from /proc.
const peaks: Record<string, number> = {};
if (process.platform === "linux") for (const [label, args, stdin] of cases) for (const [name, file] of ready) {
  const all: number[] = []; for (let k = 0; k < 3; k++) { const p = Bun.spawn([file, ...args], { ...where(label), stdin: Buffer.from(stdin), stdout: "ignore", stderr: "ignore" }); let peak = 0, done = false; p.exited.then(() => { done = true; });
    while (!done) { try { peak = Math.max(peak, Number(/VmHWM:\s+(\d+)/.exec(readFileSync(`/proc/${p.pid}/status`, "utf8"))?.[1] ?? 0) / 1024); } catch { /* gone */ } await Bun.sleep(1); } all.push(peak); }
  peaks[`${label}|${name}`] = r1(all.sort((a, b) => a - b)[1]!);
}
const rows = [...S2].map(([k, s]) => { const [scenario, variant] = k.split("|"); const ms = [...s.ms].sort((a, b) => a - b), rss = [...s.rss].sort((a, b) => a - b); return { scenario, variant, n: ms.length, min: r1(ms[0]!), p50: r1(rank(ms, 0.5)), p95: r1(rank(ms, 0.95)), peak_mb: peaks[k] ?? (process.platform === "linux" ? null : r1(rank(rss, 0.5) / 2 ** 20)), exit: [...s.exits], outputs: s.out.size, same_output_as_base: [...s.out].some((h) => S2.get(`${scenario}|base`)?.out.has(h)) }; });
// How much of the time goes to git, which each command starts as a child process.
const git: Record<string, any> = {}; for (const [label, args, stdin] of cases) { const f = join(work, `trace-${cases.findIndex(([l]) => l === label)}`); Bun.spawnSync([ready[0]![1], ...args], { ...where(label), env: { ...where(label).env, GIT_TRACE2_EVENT: f }, stdin: Buffer.from(stdin) });
  const ends = existsSync(f) ? readFileSync(f, "utf8").split("\n").filter((l) => l.includes('"event":"exit"')).map((l) => Number(/"t_abs":([\d.]+)/.exec(l)?.[1] ?? 0) * 1000) : []; git[label] = { calls: ends.length, ms: r1(ends.reduce((a, b) => a + b, 0)) }; }
const bare = Array.from({ length: 10 }, () => { const s = Bun.nanoseconds(); Bun.spawnSync(["git", "--version"]); return (Bun.nanoseconds() - s) / 1e6; }).sort((a, b) => a - b)[5]!; git["git --version, whole process"] = { calls: 1, ms: r1(bare) };
const doc = { git, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, cores: cpus().length, date: new Date().toISOString(), n, built, rows };
writeFileSync(join(out, "bench.json"), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(git));
console.log(built.map((b) => `${b.name}\t${b.bytes}\t${b.gzip}\t${b.seconds}s\t${b.codesign ?? ""}\t${b.error ?? ""}`).join("\n"));
console.log(rows.map((r) => `${r.scenario.padEnd(40)} ${r.variant!.padEnd(22)} p50 ${r.p50}\tp95 ${r.p95}\tpeak ${r.peak_mb}\texit ${r.exit}\tsame ${r.same_output_as_base}`).join("\n"));
cleanupScopeProjects(); rmSync(work, { recursive: true, force: true });
