// Start-up and hook latency on the real CLI and the real host wiring. Zero dependencies.
//   bun perf-audit/bench/bench-runtime.ts [--n 20] [--only cli,claude,kiro,kiro-ide,copilot] [--native <aidlc binary>] [--out dir]
// Every sample is one whole process (spawn to exit), so it is a warm-disk process start;
// "first" is the first sample of a scenario in this run. Run it on a quiet machine.
// p95/p99 are nearest-rank; with fewer than 100 samples p99 equals max, and it is reported so.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript, type ScopeHost } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const N = Math.max(1, Number(arg("n", "20"))); // results are quotable from 15 up; the sample count is in every output file
const only = new Set(arg("only", "cli,claude,kiro,kiro-ide,copilot").split(","));
const native = arg("native", "") ? resolve(arg("native", "")) : null;
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
mkdirSync(out, { recursive: true });
type HostKey = "claude" | "kiro" | "kiro-ide" | "copilot";
type Channel = "bun" | "native";

interface Sample { ms: number; rss: number; cpu: number; code: number }
interface Result { group: string; channel: Channel | "baseline"; state: string; scenario: string; n: number; first: number; min: number; p50: number; p95: number; p99: number; max: number; mean: number; stdev: number; cpu_p50: number; peak_rss_mb: number; exit: number[]; command: string }
const results: Result[] = [];
const round = (n: number) => Math.round(n * 10) / 10;
const rank = (sorted: number[], p: number) => sorted[Math.min(sorted.length - 1, Math.ceil(p * sorted.length) - 1)]!;

function once(argv: string[], cwd: string, env: NodeJS.ProcessEnv, stdin: string): Sample {
  const t = Bun.nanoseconds();
  const p = Bun.spawnSync(argv, { cwd, env: env as Record<string, string>, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
  const ms = (Bun.nanoseconds() - t) / 1e6;
  const usage = p.resourceUsage;
  // Bun reports maxRSS in bytes. On Linux a child inherits the parent's high-water mark across exec, so there the value
  // is replaced by a sampled VmHWM (peakRss below); macOS and Windows report the child's own peak.
  return { ms, rss: Number(usage?.maxRSS ?? 0), cpu: Number(usage?.cpuTime?.total ?? 0) / 1000, code: p.exitCode ?? -1 };
}
// Linux only: the process's own peak resident memory, read from /proc every 2 ms until it exits (its children not included).
async function peakRss(argv: string[], cwd: string, env: NodeJS.ProcessEnv, stdin: string): Promise<number> {
  const p = Bun.spawn(argv, { cwd, env: env as Record<string, string>, stdin: Buffer.from(stdin), stdout: "ignore", stderr: "ignore" });
  let peak = 0, done = false;
  p.exited.then(() => { done = true; });
  while (!done) {
    try { peak = Math.max(peak, Number(/VmHWM:\s+(\d+)/.exec(readFileSync(`/proc/${p.pid}/status`, "utf8"))?.[1] ?? 0) * 1024); } catch { /* gone */ }
    await Bun.sleep(2);
  }
  return peak;
}
async function measure(meta: Pick<Result, "group" | "channel" | "state" | "scenario">, argv: string[], cwd: string, env: NodeJS.ProcessEnv, stdin = "", before?: () => void): Promise<Result> {
  const samples: Sample[] = [];
  for (let i = 0; i < N; i++) { before?.(); samples.push(once(argv, cwd, env, stdin)); }
  const ms = samples.map((s) => s.ms).sort((a, b) => a - b);
  const peak = process.platform === "linux" ? await peakRss(argv, cwd, env, stdin) : Math.max(...samples.map((s) => s.rss));
  const mean = ms.reduce((a, b) => a + b, 0) / ms.length;
  const r: Result = {
    ...meta, n: N, first: round(samples[0]!.ms), min: round(ms[0]!), p50: round(rank(ms, 0.5)), p95: round(rank(ms, 0.95)), p99: round(rank(ms, 0.99)), max: round(ms.at(-1)!),
    mean: round(mean), stdev: round(Math.sqrt(ms.reduce((a, b) => a + (b - mean) ** 2, 0) / ms.length)),
    cpu_p50: round(rank(samples.map((s) => s.cpu).sort((a, b) => a - b), 0.5)),
    peak_rss_mb: round(peak / 1024 / 1024),
    exit: [...new Set(samples.map((s) => s.code))],
    command: argv.map((w) => (w === process.execPath ? "bun" : w === native ? "aidlc" : w)).join(" ").replaceAll(cwd, "<project>").slice(0, 220),
  };
  results.push(r);
  console.log(`${r.group.padEnd(9)} ${r.channel.padEnd(8)} ${r.state.padEnd(8)} ${r.scenario.padEnd(46)} p50 ${String(r.p50).padStart(7)}  p95 ${String(r.p95).padStart(7)}  max ${String(r.max).padStart(7)}  rss ${String(r.peak_rss_mb).padStart(6)} MB  exit ${r.exit}`);
  return r;
}

// ---- project fixtures: a real install, with or without a running express workflow ----
interface Fixture { proj: string; host: any }
function fixture(name: HostKey, active: boolean, channel: Channel): Fixture {
  const { proj, host } = name === "claude" ? createScopeProject("code") : createHostProject(name, "code");
  const h = host as any;
  if (active) new AgentStandIn(host as ScopeHost, new PersonScript(host as ScopeHost), {}).begin("build the todo work", ["--scope", "express"]);
  if (channel === "native") { cpSync(join(repo, "dist-release", name), proj, { recursive: true, force: true }); h.launcher = [native!]; }
  return { proj, host: h };
}

// Claude Code's own wiring, read from the shipped settings.json.
function claudeWired(proj: string, event: string, tool: string | null): string[] {
  const settings = JSON.parse(readFileSync(join(proj, ".claude", "settings.json"), "utf8")) as { hooks: Record<string, { matcher?: string; hooks: { command: string }[] }[]> };
  return (settings.hooks[event] ?? [])
    .filter((g) => tool === null || !g.matcher || g.matcher === "*" || new RegExp(`^(?:${g.matcher})$`).test(tool))
    .flatMap((g) => g.hooks.map((h) => h.command.replaceAll("$CLAUDE_PROJECT_DIR", proj.replaceAll("\\", "/"))));
}

interface Moment { label: string; event: string; tool: string | null; fields: Record<string, unknown> }
function moments(name: HostKey, proj: string): Moment[] {
  const src = join(proj, "src", "perf-audit.ts");
  if (name === "claude") return [
    { label: "shell before", event: "PreToolUse", tool: "Bash", fields: { tool_name: "Bash", tool_input: { command: "ls -la" } } },
    { label: "shell after", event: "PostToolUse", tool: "Bash", fields: { tool_name: "Bash", tool_input: { command: "ls -la" }, tool_response: { stdout: "x", stderr: "" } } },
    { label: "write before", event: "PreToolUse", tool: "Write", fields: { tool_name: "Write", tool_input: { file_path: src, content: "export {}\n" } } },
    { label: "write after", event: "PostToolUse", tool: "Write", fields: { tool_name: "Write", tool_input: { file_path: src, content: "export {}\n" }, tool_response: { type: "create", filePath: src } } },
    { label: "read before", event: "PreToolUse", tool: "Read", fields: { tool_name: "Read", tool_input: { file_path: src } } },
    { label: "read after", event: "PostToolUse", tool: "Read", fields: { tool_name: "Read", tool_input: { file_path: src }, tool_response: { file: "x" } } },
    { label: "prompt", event: "UserPromptSubmit", tool: null, fields: { prompt: "please add a test" } },
    { label: "stop", event: "Stop", tool: null, fields: { stop_hook_active: false } },
    { label: "session start", event: "SessionStart", tool: null, fields: { source: "startup" } },
  ];
  if (name === "kiro") {
    const shell = { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls -la" } };
    const write = { tool_name: "write", tool_tags: ["write", "@builtin"], tool_input: { command: "create", path: src, content: "export {}\n" } };
    const read = { tool_name: "read", tool_tags: ["read", "@builtin"], tool_input: { path: src } };
    return [
      { label: "shell before", event: "preToolUse", tool: "shell", fields: shell },
      { label: "shell after", event: "postToolUse", tool: "shell", fields: { ...shell, tool_response: { items: [{ Json: { exit_status: "exit status: 0", stdout: "x", stderr: "" } }] } } },
      { label: "write before", event: "preToolUse", tool: "write", fields: write },
      { label: "write after", event: "postToolUse", tool: "write", fields: { ...write, tool_response: { items: [{ Text: "Successfully created" }] } } },
      { label: "read before", event: "preToolUse", tool: "read", fields: read },
      { label: "prompt", event: "userPromptSubmit", tool: null, fields: { prompt: "please add a test" } },
      { label: "stop", event: "stop", tool: null, fields: { assistant_response: "Over to you." } },
      { label: "session start", event: "agentSpawn", tool: null, fields: {} },
    ];
  }
  if (name === "kiro-ide") {
    const shellTool = process.platform === "win32" ? "execute_pwsh" : "execute_bash";
    return [
      { label: "shell before", event: "PreToolUse", tool: shellTool, fields: { tool_name: shellTool, tool_input: { command: "ls -la", cwd: proj } } },
      { label: "shell after", event: "PostToolUse", tool: shellTool, fields: { tool_name: shellTool, tool_input: {}, tool_response: "Output:\nx\n\nExit Code: 0" } },
      { label: "write before", event: "PreToolUse", tool: "fs_write", fields: { tool_name: "fs_write", tool_input: { path: "src/perf-audit.ts", text: "export {}\n" } } },
      { label: "write after", event: "PostToolUse", tool: "fs_write", fields: { tool_name: "fs_write", tool_input: {}, tool_response: "Created the src/perf-audit.ts file." } },
      { label: "read before", event: "PreToolUse", tool: "read_file", fields: { tool_name: "read_file", tool_input: { path: "src/perf-audit.ts" } } },
      { label: "prompt", event: "UserPromptSubmit", tool: null, fields: { prompt: "please add a test" } },
      { label: "stop", event: "Stop", tool: null, fields: {} },
      { label: "session start", event: "SessionStart", tool: null, fields: {} },
    ];
  }
  return [
    { label: "shell before", event: "PreToolUse", tool: "Bash", fields: { tool_name: "Bash", tool_input: { command: "ls -la", description: "list" } } },
    { label: "shell after", event: "PostToolUse", tool: "Bash", fields: { tool_name: "Bash", tool_input: { command: "ls -la" }, tool_result: { result_type: "success", text_result_for_llm: "x\n<shellId: 0 completed with exit code 0>" } } },
    { label: "write before", event: "PreToolUse", tool: "Write", fields: { tool_name: "Write", tool_input: { path: src, file_text: "export {}\n" } } },
    { label: "write after", event: "PostToolUse", tool: "Write", fields: { tool_name: "Write", tool_input: { path: src, file_text: "export {}\n" }, tool_result: { result_type: "success", text_result_for_llm: "Created file" } } },
    { label: "read before", event: "PreToolUse", tool: "Read", fields: { tool_name: "Read", tool_input: { path: src } } },
    { label: "read after", event: "PostToolUse", tool: "Read", fields: { tool_name: "Read", tool_input: { path: src }, tool_result: { result_type: "success", text_result_for_llm: "x" } } },
    { label: "prompt", event: "UserPromptSubmit", tool: null, fields: { prompt: "please add a test" } },
    { label: "stop", event: "Stop", tool: null, fields: { stop_reason: "end_turn", stop_hook_active: false } },
    { label: "session start", event: "SessionStart", tool: null, fields: { source: "new" } },
  ];
}
interface Fan { host: HostKey; channel: Channel; state: string; moment: string; registered_processes: number; total_processes: number | null; p50_sum_ms: number; p50_max_ms: number; p95_sum_ms: number }
const fans: Fan[] = [];

/** All Bun processes one command really starts, children included, counted by the preload. */
function countProcesses(argv: string[], cwd: string, env: NodeJS.ProcessEnv, stdin: string): number | null {
  if (argv[0] !== process.execPath) return null; // a compiled binary takes no preload
  const dir = mkdtempSync(join(tmpdir(), "perf-count-"));
  const preload = join(import.meta.dir, "io-preload.ts").replaceAll("\\", "/");
  Bun.spawnSync(argv, { cwd, env: { ...env, BUN_OPTIONS: `--preload ${preload}`, PERF_AUDIT_IO_DIR: dir } as Record<string, string>, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
  const file = join(dir, "io.ndjson");
  const n = existsSync(file) ? readFileSync(file, "utf8").trim().split("\n").length : 0;
  rmSync(dir, { recursive: true, force: true });
  return n;
}

async function benchHost(name: HostKey, active: boolean, channel: Channel): Promise<void> {
  const { proj, host } = fixture(name, active, channel);
  const state = active ? "active" : "idle";
  for (const m of moments(name, proj)) {
    const lines: string[] = name === "claude" ? claudeWired(proj, m.event, m.tool) : host.wired(m.event, m.tool);
    const payload = name === "claude"
      ? { session_id: host.session, cwd: proj, hook_event_name: m.event, transcript_path: join(proj, "..", "none.jsonl"), ...m.fields }
      : host.payload(m.event, m.fields);
    const env: NodeJS.ProcessEnv = name === "claude" ? host.env : host.hookEnv();
    let sum = 0, slowest = 0, p95 = 0, total: number | null = 0;
    for (const line of lines) {
      const argv = host.argv(line) as string[];
      const target = /(?:adapter\.ts|adapter [a-z-]+|engine hook) ([a-z-]+)/.exec(line)?.[1] ?? line.slice(0, 40);
      const stdin = JSON.stringify(payload);
      const procs = countProcesses(argv, proj, env, stdin);
      total = total === null || procs === null ? null : total + procs;
      const r = await measure({ group: name, channel, state, scenario: `${m.label}: ${target}` }, argv, proj, env, stdin);
      sum += r.p50; p95 += r.p95; slowest = Math.max(slowest, r.p50);
    }
    fans.push({ host: name, channel, state, moment: m.label, registered_processes: lines.length, total_processes: total, p50_sum_ms: round(sum), p50_max_ms: round(slowest), p95_sum_ms: round(p95) });
  }
  if (name === "kiro-ide" && active && channel === "bun") {
    // The front gate: the first call leaves its .noop marks; the marks count once they are 5 s newer than what the hook read.
    const gate = (target: string) => [process.execPath, ...host.bunWords().slice(1), ".kiro/tools/aidlc.ts", "engine", "adapter", "kiro-ide", target];
    const env = host.hookEnv();
    const input = JSON.stringify(host.payload("PostToolUse", { tool_name: "execute_bash", tool_input: {}, tool_response: "Output:\nx\n\nExit Code: 0" }));
    await measure({ group: name, channel, state, scenario: "front gate off (AIDLC_HOOK_DEBUG): after-shell" }, gate("after-shell"), proj, { ...env, AIDLC_HOOK_DEBUG: "1" }, input);
    const age = () => {
      const old = new Date(Date.now() - 60_000);
      for (const f of new Bun.Glob("aidlc/**/*").scanSync({ cwd: proj, dot: true })) if (/(aidlc-state\.md|runtime-graph\.json|audit\/[^/]*\.md)$/.test(f.replaceAll("\\", "/"))) utimesSync(join(proj, f), old, old);
    };
    age();
    for (const t of ["rebuild-stage-graph", "sync-workflow-state"]) once(gate(t), proj, env, input);
    age();
    await measure({ group: name, channel, state, scenario: "front gate .noop skip: after-shell" }, gate("after-shell"), proj, env, input);
  }
}

// ---- the CLI ----
async function benchCli(): Promise<void> {
  const { proj, host } = fixture("claude", true, "bun");
  const env = host.env as NodeJS.ProcessEnv;
  const empty = join(mkdtempSync(join(tmpdir(), "perf-empty-")), "empty.ts");
  writeFileSync(empty, "export {};\n");
  const base = { group: "cli", state: "active" };
  await measure({ ...base, channel: "baseline", scenario: "bun, empty script" }, [process.execPath, empty], proj, env);
  await measure({ ...base, channel: "baseline", scenario: "git --version" }, ["git", "--version"], proj, env);
  const tools = join(proj, ".claude", "tools");
  const importOnly = (file: string) => { const f = join(empty, "..", `load-${file}`); writeFileSync(f, `import ${JSON.stringify(join(tools, file).replaceAll("\\", "/"))};\n`); return f; };
  await measure({ ...base, channel: "baseline", scenario: "import aidlc-lib.ts only" }, [process.execPath, importOnly("aidlc-lib.ts")], proj, env);
  await measure({ ...base, channel: "baseline", scenario: "import aidlc-orchestrate.ts only" }, [process.execPath, importOnly("aidlc-orchestrate.ts")], proj, env);
  const uncached = { ...env, BUN_RUNTIME_TRANSPILER_CACHE_PATH: "0" };
  await measure({ ...base, channel: "baseline", scenario: "import aidlc-lib.ts, transpiler cache off" }, [process.execPath, importOnly("aidlc-lib.ts")], proj, uncached);
  const bun = [process.execPath, ...host.bunWords().slice(1), ".claude/tools/aidlc.ts"];
  const commands: [string, string[]][] = [
    ["aidlc --version", ["--version"]], ["aidlc --status", ["--status"]], ["aidlc doctor", ["doctor"]],
    ["engine orchestrate next", ["engine", "orchestrate", "next"]],
  ];
  for (const [name, args] of commands) await measure({ ...base, channel: "bun", scenario: name }, [...bun, ...args], proj, env);
  await measure({ ...base, channel: "bun", scenario: "engine orchestrate next, transpiler cache off" }, [...bun, "engine", "orchestrate", "next"], proj, uncached);
  if (native) {
    cpSync(join(repo, "dist-release", "claude"), proj, { recursive: true, force: true });
    for (const [name, args] of commands) await measure({ ...base, channel: "native", scenario: name }, [native, ...args], proj, env);
  }
}

const started = Date.now();
if (only.has("cli")) await benchCli();
for (const name of ["claude", "kiro", "kiro-ide", "copilot"] as const) {
  if (!only.has(name)) continue;
  await benchHost(name, true, "bun");
  await benchHost(name, false, "bun");
  if (native) await benchHost(name, true, "native");
}
cleanupScopeProjects();
const cpus = require("node:os").cpus();
const tag = [...only].join("-") === "cli-claude-kiro-kiro-ide-copilot" ? "all" : [...only].join("-");
const doc = { bun: Bun.version, revision: Bun.revision, platform: process.platform, arch: process.arch, cpu: cpus[0]?.model, cores: cpus.length, n: N, bun_options: process.env.BUN_OPTIONS ?? null, native: native !== null, date: new Date().toISOString(), seconds: Math.round((Date.now() - started) / 1000), fanout: fans, results };
writeFileSync(join(out, `runtime-${tag}.json`), `${JSON.stringify(doc, null, 1)}\n`);
const md = [
  `# Runtime bench: ${process.platform}/${process.arch}, Bun ${Bun.version}, ${cpus.length} x ${cpus[0]?.model}`, "", `${N} samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.`, "",
  "## Processes and hook time per moment", "", "| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |", "|---|---|---|---|---:|---:|---:|---:|---:|",
  ...fans.map((f) => `| ${f.host} | ${f.channel} | ${f.state} | ${f.moment} | ${f.registered_processes} | ${f.total_processes ?? "not counted"} | ${f.p50_sum_ms} | ${f.p50_max_ms} | ${f.p95_sum_ms} |`), "",
  "## Every command", "", "| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |", "|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|",
  ...results.map((r) => `| ${r.group} | ${r.channel} | ${r.state} | ${r.scenario} | ${r.first} | ${r.min} | ${r.p50} | ${r.p95} | ${r.p99} | ${r.max} | ${r.cpu_p50} | ${r.peak_rss_mb} | ${r.exit.join(",")} |`),
];
writeFileSync(join(out, `runtime-${tag}.md`), `${md.join("\n")}\n`);
