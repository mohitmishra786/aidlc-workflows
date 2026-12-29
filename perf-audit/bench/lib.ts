// Shared helpers for the Phase 0 deterministic performance audit.
// All evidence is written under perf-audit/local-raw/; nothing here edits core/, harness/, or scripts/.

import { spawnSync } from "node:child_process";
import {
  appendFileSync,
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const BENCH_DIR = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(BENCH_DIR, "..", "..");
export const AUDIT_ROOT = join(REPO_ROOT, "perf-audit");
export const RAW = join(AUDIT_ROOT, "local-raw");
export const FIXTURE_ROOT = join(RAW, "fixtures", "work");
export const RESULTS = join(AUDIT_ROOT, "results");
export const LOGS = join(RAW, "logs");
export const PROFILES = join(RAW, "profiles");
export const TRACES = join(RAW, "traces");
export const REPORTS = join(RAW, "reports");
export const TEST_LOGS = join(RAW, "tests");
export const BIN_DIR = join(RAW, "bin");

export const DEFAULT_SPACE = "default";
export const DEFAULT_INTENT_UUID = "00000000-0000-7000-8000-000000000001";
export const DEFAULT_RECORD_DIR = `fixture-${DEFAULT_INTENT_UUID.replace(/-/g, "").slice(-16)}`;
export const FIXTURE_CLONE_ID = "fixturecloneid01";
export const STAGE_FIXTURE = join(REPO_ROOT, "tests", "fixtures", "state-brownfield-feature.md");
export const AUDIT_FIXTURE = join(REPO_ROOT, "tests", "fixtures", "audit-sample.md");

export type Harness = "claude" | "kiro" | "copilot";
export const HARNESSES: Harness[] = ["claude", "kiro", "copilot"];
export const HARNESS_DIR: Record<Harness, string> = {
  claude: ".claude",
  kiro: ".kiro",
  copilot: ".aidlc",
};

export function ensureDirs(): void {
  for (const dir of [RAW, FIXTURE_ROOT, RESULTS, LOGS, PROFILES, TRACES, REPORTS, TEST_LOGS, BIN_DIR]) {
    mkdirSync(dir, { recursive: true });
  }
}

export function stamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

export function writeJson(path: string, value: unknown): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

export function rawPath(...segments: string[]): string {
  return join(RAW, ...segments);
}

export function reportPath(name: string): string {
  return join(RESULTS, name);
}

export function writeReport(name: string, content: string): void {
  mkdirSync(RESULTS, { recursive: true });
  writeFileSync(join(RESULTS, name), content);
}

export function appendJsonl(path: string, rows: unknown[]): void {
  mkdirSync(dirname(path), { recursive: true });
  if (rows.length === 0) return;
  appendFileSync(path, `${rows.map((row) => JSON.stringify(row)).join("\n")}\n`);
}

export function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf-8")) as T;
}

export function bytesOf(path: string): number {
  return statSync(path).size;
}

export function walkFiles(root: string, predicate: (path: string) => boolean = () => true): string[] {
  const out: string[] = [];
  if (!existsSync(root)) return out;
  const stack = [root];
  while (stack.length > 0) {
    const dir = stack.pop()!;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile() && predicate(full)) out.push(full);
    }
  }
  return out.sort();
}

export interface RunSample {
  ms: number;
  status: number;
  stdout: string;
  stderr: string;
  maxRssBytes?: number;
}

export interface CommandSpec {
  argv: string[];
  cwd: string;
  env?: Record<string, string | undefined>;
  input?: string;
  timeoutMs?: number;
}

export function cleanEnv(extra: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith("AIDLC_") || key === "CLAUDE_PROJECT_DIR" || key === "AWS_AIDLC_DEFAULT_SCOPE") {
      delete env[key];
    }
  }
  for (const [key, value] of Object.entries(extra)) {
    if (value === undefined) delete env[key];
    else env[key] = value;
  }
  return env;
}

export function runOnce(spec: CommandSpec): RunSample {
  const started = performance.now();
  const res = spawnSync(spec.argv[0], spec.argv.slice(1), {
    cwd: spec.cwd,
    env: spec.env ?? cleanEnv(),
    input: spec.input ?? "",
    encoding: "utf-8",
    timeout: spec.timeoutMs ?? 120_000,
    maxBuffer: 64 * 1024 * 1024,
  });
  const ms = performance.now() - started;
  return {
    ms,
    status: res.status ?? -1,
    stdout: typeof res.stdout === "string" ? res.stdout : "",
    stderr: typeof res.stderr === "string" ? res.stderr : String(res.error ?? ""),
  };
}

export function runTimedRss(spec: CommandSpec): RunSample {
  const timeBin = existsSync("/usr/bin/time") ? "/usr/bin/time" : null;
  if (timeBin === null || process.platform === "win32") return runOnce(spec);
  const flag = process.platform === "darwin" ? "-l" : "-v";
  const started = performance.now();
  const res = spawnSync(timeBin, [flag, ...spec.argv], {
    cwd: spec.cwd,
    env: spec.env ?? cleanEnv(),
    input: spec.input ?? "",
    encoding: "utf-8",
    timeout: spec.timeoutMs ?? 120_000,
    maxBuffer: 64 * 1024 * 1024,
  });
  const ms = performance.now() - started;
  const stderr = typeof res.stderr === "string" ? res.stderr : "";
  let maxRssBytes: number | undefined;
  if (process.platform === "darwin") {
    const match = stderr.match(/^\s*(\d+)\s+maximum resident set size/m);
    if (match) maxRssBytes = Number(match[1]);
  } else {
    const match = stderr.match(/Maximum resident set size \(kbytes\):\s*(\d+)/);
    if (match) maxRssBytes = Number(match[1]) * 1024;
  }
  return {
    ms,
    status: res.status ?? -1,
    stdout: typeof res.stdout === "string" ? res.stdout : "",
    stderr,
    maxRssBytes,
  };
}

export interface Stats {
  n: number;
  min: number;
  mean: number;
  p50: number;
  p95: number;
  p99: number;
  max: number;
  stdev: number;
}

export function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return Number.NaN;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(p * sorted.length) - 1));
  return sorted[index];
}

export function summarize(samples: number[]): Stats {
  const sorted = [...samples].sort((a, b) => a - b);
  const n = sorted.length;
  const mean = n === 0 ? Number.NaN : sorted.reduce((a, b) => a + b, 0) / n;
  const variance = n <= 1 ? 0 : sorted.reduce((acc, x) => acc + (x - mean) ** 2, 0) / (n - 1);
  return {
    n,
    min: sorted[0] ?? Number.NaN,
    mean,
    p50: percentile(sorted, 0.5),
    p95: percentile(sorted, 0.95),
    p99: percentile(sorted, 0.99),
    max: sorted[n - 1] ?? Number.NaN,
    stdev: Math.sqrt(variance),
  };
}

export function round(value: number, digits = 2): number {
  if (!Number.isFinite(value)) return value;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

// Runs one warmup pass, then `runs` timed samples; one separate `/usr/bin/time` sample gives peak RSS.
export function benchCommand(
  spec: CommandSpec,
  runs = 20,
  options: { warmup?: number; firstRunCold?: boolean } = {},
): {
  samples: RunSample[];
  stats: Stats;
  rss?: { maxRssBytes: number; ms: number };
  coldMs?: number;
  warmupStatus?: number;
} {
  const warmup = options.warmup ?? 1;
  let coldMs: number | undefined;
  let warmupStatus: number | undefined;
  if (options.firstRunCold) {
    const first = runOnce(spec);
    coldMs = first.ms;
    warmupStatus = first.status;
  }
  for (let i = options.firstRunCold ? 1 : 0; i < warmup; i++) {
    const res = runOnce(spec);
    warmupStatus = res.status;
  }
  const samples: RunSample[] = [];
  for (let i = 0; i < runs; i++) samples.push(runOnce(spec));
  const stats = summarize(samples.map((s) => s.ms));
  const rssSample = runTimedRss(spec);
  return {
    samples,
    stats,
    rss: rssSample.maxRssBytes === undefined ? undefined : { maxRssBytes: rssSample.maxRssBytes, ms: rssSample.ms },
    coldMs,
    warmupStatus,
  };
}

export interface ScopeGrid {
  [scope: string]: { stages: Record<string, string> };
}

export function scopeGrid(): ScopeGrid {
  return readJson<ScopeGrid>(join(REPO_ROOT, "dist", "claude", ".claude", "tools", "data", "scope-grid.json"));
}

export function stageSlugs(): string[] {
  const raw = readJson<
    Array<{ slug: string }> | { stages: Array<{ slug: string }> }
  >(join(REPO_ROOT, "dist", "claude", ".claude", "tools", "data", "stage-graph.json"));
  return (Array.isArray(raw) ? raw : raw.stages).map((stage) => stage.slug);
}

const STAGE_LINE = /^- \[[ x-]\] ([a-z0-9-]+) \u2014 (EXECUTE|SKIP)$/gm;

function phaseForStage(stage: string): "INITIALIZATION" | "IDEATION" | "INCEPTION" | "CONSTRUCTION" | "OPERATION" {
  const index = stageSlugs().indexOf(stage);
  if (index < 3) return "INITIALIZATION";
  if (index < 10) return "IDEATION";
  if (index < 19) return "INCEPTION";
  if (index < 26) return "CONSTRUCTION";
  return "OPERATION";
}

// Build a state file at `stage` for `scope`, following tests/unit/t-copilot-directive-budget.test.ts
// (which pins stock memory and every stage's delivery) but marking out-of-scope stages SKIP.
export function stateAt(scope: string, stage: string): string {
  const grid = scopeGrid()[scope];
  if (!grid) throw new Error(`unknown scope ${scope}`);
  const stages = stageSlugs();
  const at = stages.indexOf(stage);
  if (at < 0) throw new Error(`unknown stage ${stage}`);
  const executeStages = stages.filter((slug) => grid.stages[slug] === "EXECUTE");
  const base = readFileSync(STAGE_FIXTURE, "utf-8");
  const lines = base.split("\n").map((line) => {
    const match = STAGE_LINE.exec(line);
    STAGE_LINE.lastIndex = 0;
    if (!match) return line;
    const slug = match[1];
    const inScope = grid.stages[slug] === "EXECUTE";
    const index = stages.indexOf(slug);
    const mark = !inScope ? " " : index < at ? "x" : index === at ? "-" : " ";
    const label = inScope ? "EXECUTE" : "SKIP";
    return `- [${mark}] ${slug} \u2014 ${label}`;
  });
  const phaseStatus = (phase: string): string => {
    const current = phaseForStage(stage);
    const order = ["INITIALIZATION", "IDEATION", "INCEPTION", "CONSTRUCTION", "OPERATION"];
    const idx = order.indexOf(phase);
    const atIdx = order.indexOf(current);
    if (idx < atIdx) return "Verified";
    if (idx === atIdx) return "Active";
    return "Pending";
  };
  let content = lines.join("\n");
  content = content.replace(/^- \*\*Project\*\*: .*$/m, `- **Project**: ${scope} fixture at ${stage}`);
  content = content.replace(/^- \*\*Scope\*\*: .*$/m, `- **Scope**: ${scope}`);
  content = content.replace(/^- \*\*Stages to Execute\*\*: .*$/m, `- **Stages to Execute**: ${executeStages.map((s) => `${s}`).join(", ")}`);
  content = content.replace(/^- \*\*Stages to Skip\*\*: .*$/m, `- **Stages to Skip**: none`);
  content = content.replace(/^- \*\*Total Stages\*\*: .*$/m, `- **Total Stages**: ${executeStages.length}`);
  content = content.replace(/^- \*\*Completed\*\*: .*$/m, `- **Completed**: ${executeStages.filter((s) => stages.indexOf(s) < at).length}`);
  content = content.replace(/^- \*\*In Progress\*\*: .*$/m, `- **In Progress**: ${stage}`);
  for (const phase of ["Initialization", "Ideation", "Inception", "Construction", "Operation"]) {
    const upper = phase.toUpperCase();
    content = content.replace(new RegExp(`^- \\*\\*${phase}\\*\\*: .*$`, "m"), `- **${phase}**: ${phaseStatus(upper)}`);
  }
  const phaseNames: Record<string, string> = {
    INITIALIZATION: "INITIALIZATION",
    IDEATION: "IDEATION",
    INCEPTION: "INCEPTION",
    CONSTRUCTION: "CONSTRUCTION",
    OPERATION: "OPERATION",
  };
  const currentPhase = phaseForStage(stage);
  content = content.replace(/^- \*\*Lifecycle Phase\*\*: .*$/m, `- **Lifecycle Phase**: ${phaseNames[currentPhase]}`);
  content = content.replace(/^- \*\*Current Stage\*\*: .*$/m, `- **Current Stage**: ${stage}`);
  const nextStage = executeStages.find((s) => stages.indexOf(s) > at) ?? stage;
  content = content.replace(/^- \*\*Next Stage\*\*: .*$/m, `- **Next Stage**: ${nextStage}`);
  content = content.replace(/^- \*\*Status\*\*: .*$/m, `- **Status**: Running`);
  content = content.replace(/^- \*\*Last Updated\*\*: .*$/m, `- **Last Updated**: 2026-01-01T00:00:00Z`);
  content = content.replace(/^- \*\*Last Completed Stage\*\*: .*$/m, `- **Last Completed Stage**: ${stages[Math.max(0, at - 1)]}`);
  content = content.replace(/^- \*\*Next Action\*\*: .*$/m, `- **Next Action**: Run ${stage}`);
  content = content.replace(/^- \*\*Pending Artifacts\*\*: .*$/m, `- **Pending Artifacts**: none`);
  return `${content}\n`;
}

export function seedWorkspaceShell(proj: string, space = DEFAULT_SPACE): void {
  const intentsDir = join(proj, "aidlc", "spaces", space, "intents");
  mkdirSync(join(proj, "aidlc", "spaces", space, "memory"), { recursive: true });
  mkdirSync(join(intentsDir, DEFAULT_RECORD_DIR), { recursive: true });
  for (const sub of ["sessions", "units"]) mkdirSync(join(proj, "aidlc", ".aidlc-engine", sub), { recursive: true });
  writeFileSync(join(proj, "aidlc", ".aidlc-engine", ".gitignore"), "*\n");
  writeFileSync(join(proj, "aidlc", ".aidlc-engine", "clone-id"), `${FIXTURE_CLONE_ID}\n`);
  writeFileSync(join(proj, "aidlc", ".aidlc-engine", "sessions", "no-git-said"), "2026-01-01T00:00:00Z\n");
  writeFileSync(join(proj, "aidlc", "active-space"), `${space}\n`);
  writeFileSync(join(intentsDir, "active-intent"), `${DEFAULT_RECORD_DIR}\n`);
  writeFileSync(
    join(intentsDir, "intents.json"),
    `${JSON.stringify([
      {
        uuid: DEFAULT_INTENT_UUID,
        slug: DEFAULT_RECORD_DIR.replace(/-[0-9a-f]+$/, ""),
        dirName: DEFAULT_RECORD_DIR,
        status: "in-flight",
      },
    ], null, 2)}\n`,
  );
}

export interface FixtureOptions {
  stage?: string;
  scope?: string;
  audit?: boolean;
  git?: boolean;
  name?: string;
}

export function copyHarnessTree(harness: Harness): string {
  return join(REPO_ROOT, "dist", harness);
}

export function createFixtureProject(harness: Harness, options: FixtureOptions = {}): string {
  ensureDirs();
  const dir = mkdtempSync(join(FIXTURE_ROOT, `${harness}-${options.name ?? options.stage ?? "noop"}-`));
  const proj = realpathSync(dir);
  cpSync(copyHarnessTree(harness), proj, { recursive: true });
  seedWorkspaceShell(proj);
  if (options.stage) {
    const statePath = join(proj, "aidlc", "spaces", DEFAULT_SPACE, "intents", DEFAULT_RECORD_DIR, "aidlc-state.md");
    mkdirSync(dirname(statePath), { recursive: true });
    writeFileSync(statePath, stateAt(options.scope ?? "feature", options.stage));
    if (options.audit !== false) {
      const auditDir = join(dirname(statePath), "audit");
      mkdirSync(auditDir, { recursive: true });
      copyFileSync(AUDIT_FIXTURE, join(auditDir, "fixture-host-fixturecloneid01.md"));
    }
  }
  if (options.git) {
    const git = spawnSync("git", ["init", "-q", "-b", "main"], { cwd: proj, encoding: "utf-8" });
    if (git.status !== 0) throw new Error(`git init failed: ${git.stderr}`);
    writeFileSync(join(proj, "README.md"), "# fixture\n");
    spawnSync("git", ["add", "-A"], { cwd: proj });
    spawnSync("git", ["-c", "user.name=Audit", "-c", "user.email=audit@example.invalid", "commit", "-q", "-m", "fixture"], { cwd: proj });
  }
  return proj;
}

export function removeFixture(proj: string): void {
  try {
    rmSync(proj, { recursive: true, force: true });
  } catch {
    /* best effort */
  }
}

// Fast copy-on-write clone of a prepared fixture when the platform supports it.
export function cloneFixture(template: string, dest: string): void {
  if (process.platform === "darwin") {
    const res = spawnSync("cp", ["-cR", template, dest], { encoding: "utf-8" });
    if (res.status === 0) return;
  } else if (process.platform === "linux") {
    const res = spawnSync("cp", ["-a", "--reflink=auto", template, dest], { encoding: "utf-8" });
    if (res.status === 0) return;
  }
  cpSync(template, dest, { recursive: true });
}

export function rel(path: string): string {
  return relative(REPO_ROOT, path);
}

export function projectEngineArgv(proj: string, harness: Harness, args: string[]): string[] {
  const dir = HARNESS_DIR[harness];
  const tools = join(proj, dir, "tools");
  return [process.execPath, "--config=" + join(tools, "aidlc-bunfig.toml"), "--no-env-file", join(tools, "aidlc.ts"), ...args];
}

export function projectOrchestrateArgv(proj: string, harness: Harness, args: string[]): string[] {
  const dir = HARNESS_DIR[harness];
  return [process.execPath, join(proj, dir, "tools", "aidlc-orchestrate.ts"), ...args, "--project-dir", proj];
}

export function projectHookEnv(proj: string, extra: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  return cleanEnv({
    CLAUDE_PROJECT_DIR: proj,
    AIDLC_PROJECT_DIR: proj,
    ...extra,
  });
}

export function harnessWiring(harness: Harness, proj: string): unknown {
  if (harness === "claude") return readJson(join(proj, ".claude", "settings.json"));
  if (harness === "kiro") return readJson(join(proj, ".kiro", "agents", "aidlc.json"));
  return readJson(join(proj, ".github", "hooks", "aidlc.json"));
}

export function hookPayload(harness: Harness, event: string, proj: string, extra: Record<string, unknown> = {}): string {
  const base: Record<string, unknown> =
    harness === "claude"
      ? { session_id: "11111111-1111-4111-8111-111111111111", cwd: proj, transcript_path: join(proj, "transcript.jsonl") }
      : harness === "kiro"
        ? { cwd: proj, session_id: "0c11a000-0000-4000-8000-000000000001" }
        : { session_id: "c0b11070-0000-4000-8000-000000000001", cwd: proj, timestamp: "2026-01-01T00:00:00.000Z" };
  return JSON.stringify({ ...base, hook_event_name: event, ...extra });
}

export function tmpProjectFor(harness: Harness): string {
  return join(tmpdir(), `aidlc-audit-${harness}-${Date.now()}-${Math.random().toString(16).slice(2)}`);
}
