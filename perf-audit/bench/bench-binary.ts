// Native binary compile + hyperfine comparison vs Bun copy channel + Bun CPU/heap profiles.
// Evidence: perf-audit/local-raw/bin/native, local-raw/logs/hyperfine-*, local-raw/profiles/*,
//           local-raw/reports/binary-profiles.json, perf-audit/results/native-and-profiles.md

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import {
  BIN_DIR,
  cleanEnv,
  cloneFixture,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  ensureDirs,
  LOGS,
  PROFILES,
  projectHookEnv,
  rawPath,
  REPO_ROOT,
  removeFixture,
  round,
  runOnce,
  walkFiles,
  writeJson,
  writeReport,
} from "./lib.ts";

const BUN = process.execPath;

function run(argv: string[], cwd: string, env: NodeJS.ProcessEnv, timeout = 300_000, input?: string) {
  return spawnSync(argv[0], argv.slice(1), { cwd, env, encoding: "utf-8", timeout, input });
}

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function copyTree(src: string, dest: string): void {
  mkdirSync(join(dest, ".."), { recursive: true });
  if (process.platform === "darwin") {
    const res = spawnSync("cp", ["-cR", src, dest], { encoding: "utf-8" });
    if (res.status === 0) return;
  }
  cpSync(src, dest, { recursive: true });
}

interface HyperfineV2Result {
  command: string;
  name: string;
  measurements: Array<{
    time_wall_clock: { value: number; unit: string };
    time_cpu?: { value: number };
    memory_peak_resident?: { value: number };
    exit_code?: number;
  }>;
  summary: Record<string, { mean?: number; median?: number; stddev?: number; min?: number; max?: number } | number | string>;
}

function secondsToMs(value: number | undefined): number | undefined {
  return value === undefined ? undefined : round(value * 1000, 3);
}

function parseHyperfineResults(parsed: { results?: unknown[] }): Array<Record<string, unknown>> {
  return (parsed.results ?? []).map((raw) => {
    const r = raw as Partial<HyperfineV2Result> & Record<string, any>;
    // hyperfine 2.x export schema.
    if (r.summary && r.measurements) {
      const wall = r.summary.time_wall_clock as { mean?: number; median?: number; stddev?: number; min?: number; max?: number } | undefined;
      const cpu = r.summary.time_cpu as { mean?: number } | undefined;
      const sys = r.summary.time_system as { mean?: number } | undefined;
      const usr = r.summary.time_user as { mean?: number } | undefined;
      const rss = r.summary.memory_peak_resident as { mean?: number; median?: number } | undefined;
      const times = r.measurements.map((m) => round(m.time_wall_clock.value * 1000, 3));
      return {
        name: r.name,
        command: r.command,
        mean: secondsToMs(wall?.mean),
        median: secondsToMs(wall?.median),
        stddev: secondsToMs(wall?.stddev),
        min: secondsToMs(wall?.min),
        max: secondsToMs(wall?.max),
        user: secondsToMs(usr?.mean),
        system: secondsToMs(sys?.mean),
        cpuMean: secondsToMs(cpu?.mean),
        rssMeanBytes: rss?.mean,
        rssMedianBytes: rss?.median,
        exitCodes: r.measurements.map((m) => m.exit_code),
        times,
      };
    }
    // hyperfine 1.x export schema.
    return {
      name: r.name,
      command: r.command,
      mean: round(r.mean * 1000, 3),
      median: round(r.median * 1000, 3),
      stddev: round(r.stddev * 1000, 3),
      min: round(r.min * 1000, 3),
      max: round(r.max * 1000, 3),
      user: round(r.user * 1000, 3),
      system: round(r.system * 1000, 3),
      times: (r.times ?? []).map((t: number) => round(t * 1000, 3)),
    };
  });
}

function runHyperfine(
  name: string,
  commands: Array<{ name: string; command: string }>,
  cwd: string,
  env: NodeJS.ProcessEnv,
  runs = 25,
  warmup = 3,
): { jsonPath: string; mdPath: string; results: Array<Record<string, unknown>>; status: number; stderr: string } {
  const jsonPath = join(LOGS, `hyperfine-${name}.json`);
  const mdPath = join(LOGS, `hyperfine-${name}.md`);
  const args = ["--shell=default", "--warmup", String(warmup), "--runs", String(runs), "--export-json", jsonPath, "--export-markdown", mdPath];
  for (const c of commands) args.push("--command-name", c.name, c.command);
  const res = spawnSync("hyperfine", args, { cwd, env, encoding: "utf-8", timeout: 600_000 });
  writeFileSync(join(LOGS, `hyperfine-${name}.stdout.log`), res.stdout ?? "");
  writeFileSync(join(LOGS, `hyperfine-${name}.stderr.log`), res.stderr ?? "");
  let parsed: { results?: unknown[] } = {};
  try {
    parsed = JSON.parse(readFileSync(jsonPath, "utf-8")) as { results?: unknown[] };
  } catch {
    /* recorded status/stderr below */
  }
  const results = parseHyperfineResults(parsed);
  return { jsonPath, mdPath, results, status: res.status ?? -1, stderr: res.stderr ?? "" };
}

interface ProfileRun {
  name: string;
  description: string;
  argv: string[];
  cwd: string;
  input?: string;
  status: number;
  ms: number;
  files: string[];
  mdExcerpt: Record<string, string>;
  stdoutBytes: number;
  stderrPreview: string;
}

function profileRun(
  name: string,
  description: string,
  args: string[],
  cwd: string,
  env: NodeJS.ProcessEnv,
  input?: string,
): ProfileRun {
  const dir = join(PROFILES, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const argv = [
    BUN,
    "--cpu-prof",
    "--cpu-prof-md",
    `--cpu-prof-dir=${dir}`,
    "--heap-prof",
    "--heap-prof-md",
    `--heap-prof-dir=${dir}`,
    ...args,
  ];
  const started = performance.now();
  const res = spawnSync(argv[0], argv.slice(1), {
    cwd,
    env,
    encoding: "utf-8",
    timeout: 300_000,
    input: input ?? "",
    maxBuffer: 64 * 1024 * 1024,
  });
  const ms = performance.now() - started;
  writeFileSync(join(LOGS, `profile-${name}.log`), `${res.stdout ?? ""}\n---STDERR---\n${res.stderr ?? ""}\n`);
  const files = existsSync(dir) ? readdirSync(dir).sort() : [];
  const mdExcerpt: Record<string, string> = {};
  for (const file of files) {
    if (!file.endsWith(".md")) continue;
    const text = readFileSync(join(dir, file), "utf-8");
    mdExcerpt[file] = text.length > 20_000 ? `${text.slice(0, 20_000)}\n…[truncated]` : text;
  }
  return {
    name,
    description,
    argv,
    cwd,
    ...(input ? { input: `${input.slice(0, 300)}${input.length > 300 ? "…" : ""}` } : {}),
    status: res.status ?? -1,
    ms: round(ms, 2),
    files,
    mdExcerpt,
    stdoutBytes: Buffer.byteLength(res.stdout ?? "", "utf-8"),
    stderrPreview: (res.stderr ?? "").slice(0, 400),
  };
}

function main(): void {
  ensureDirs();
  const generatedAt = new Date().toISOString();

  // 1. Compile the release native binary for the host platform.
  const nativeDir = join(BIN_DIR, "native");
  rmSync(nativeDir, { recursive: true, force: true });
  mkdirSync(nativeDir, { recursive: true });
  const binary = join(nativeDir, process.platform === "win32" ? "aidlc.exe" : "aidlc");
  const entry = join(REPO_ROOT, "dist-release", "claude", ".claude", "tools", "aidlc.ts");
  if (!existsSync(entry)) throw new Error(`missing ${entry}; run bun run check / bun scripts/package.ts first`);
  const compileStarted = performance.now();
  const compile = run(
    [
      BUN,
      "build",
      entry,
      "--compile",
      "--no-compile-autoload-dotenv",
      "--no-compile-autoload-bunfig",
      "--outfile",
      binary,
    ],
    REPO_ROOT,
    cleanEnv(),
  );
  const compileMs = performance.now() - compileStarted;
  writeFileSync(join(LOGS, "native-compile.log"), `${compile.stdout ?? ""}\n---STDERR---\n${compile.stderr ?? ""}\n`);
  if (compile.status !== 0 || !existsSync(binary)) {
    throw new Error(`native compile failed (status ${compile.status}): ${compile.stderr}`);
  }

  // Runtime distributions beside the executable: runtime/<distribution>/<harnessDir>.
  const runtimeRoot = join(nativeDir, "runtime");
  mkdirSync(runtimeRoot, { recursive: true });
  const releaseRoot = join(REPO_ROOT, "dist-release");
  const distributions = readdirSync(releaseRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  for (const distro of distributions) {
    copyTree(join(releaseRoot, distro), join(runtimeRoot, distro));
  }
  const binaryBytes = statSync(binary).size;
  const binarySha = sha256(binary);

  // 2. Fixture with payload files.
  const template = createFixtureProject("claude", {
    stage: "requirements-analysis",
    scope: "feature",
    name: "native-bench-template",
  });
  const proj = rawPath("fixtures", "work", `native-bench-${Date.now()}`);
  cloneFixture(template, proj);
  removeFixture(template);
  const benchDir = join(proj, "bench-payloads");
  mkdirSync(benchDir, { recursive: true });
  const transcript = join(proj, "transcript.jsonl");
  writeFileSync(
    transcript,
    `${JSON.stringify({
      uuid: "m1",
      timestamp: "2026-01-01T00:00:00.000Z",
      isSidechain: false,
      type: "assistant",
      message: {
        id: "msg_1",
        role: "assistant",
        model: "converse/us.anthropic.claude-opus-4-8",
        usage: {
          input_tokens: 10,
          output_tokens: 100,
          cache_creation_input_tokens: 0,
          cache_read_input_tokens: 0,
        },
      },
    })}\n`,
  );
  const claudeBase = {
    session_id: "11111111-1111-4111-8111-111111111111",
    transcript_path: transcript,
    cwd: proj,
  };
  const payloads: Record<string, string> = {
    "guard-tool-call": JSON.stringify({
      ...claudeBase,
      hook_event_name: "PreToolUse",
      tool_name: "Read",
      tool_input: { file_path: join(proj, "README.md") },
    }),
    "session-start": JSON.stringify({ ...claudeBase, hook_event_name: "SessionStart", source: "startup" }),
    "record-human-turn": JSON.stringify({ ...claudeBase, hook_event_name: "UserPromptSubmit", prompt: "continue" }),
    "continue-workflow": JSON.stringify({ ...claudeBase, hook_event_name: "Stop", stop_hook_active: false }),
    "fold-usage": JSON.stringify({
      ...claudeBase,
      hook_event_name: "PreToolUse",
      tool_name: "Read",
      tool_input: { file_path: join(proj, "README.md") },
    }),
    "run-sensors": JSON.stringify({
      ...claudeBase,
      hook_event_name: "PostToolUse",
      tool_name: "Write",
      tool_input: {
        file_path: join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md"),
        content: "# Requirements\n",
      },
      tool_response: {},
    }),
  };
  for (const [name, content] of Object.entries(payloads)) {
    writeFileSync(join(benchDir, `${name}.json`), content);
  }
  const sensorDoc = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
  mkdirSync(join(sensorDoc, ".."), { recursive: true });
  writeFileSync(sensorDoc, "# Requirements\n\n- R1\n");

  const env = projectHookEnv(proj, { CLAUDE_PROJECT_DIR: proj, AIDLC_PROJECT_DIR: proj, AIDLC_DISABLE_USAGE_TRACKING: "0" });

  // Sanity: native binary works with packaged runtime.
  const nativeVersion = runOnce({ argv: [binary, "--version"], cwd: proj, env, timeoutMs: 30_000 });
  const nativeGuard = runOnce({
    argv: [binary, "engine", "hook", "guard-tool-call"],
    cwd: proj,
    env,
    input: payloads["guard-tool-call"],
    timeoutMs: 30_000,
  });
  console.log(`native version: status=${nativeVersion.status} out=${nativeVersion.stdout.trim()} stderr=${nativeVersion.stderr.slice(0, 120)}`);
  console.log(`native guard: status=${nativeGuard.status} out=${nativeGuard.stdout.length} stderr=${nativeGuard.stderr.slice(0, 120)}`);
  if (nativeVersion.status !== 0 || nativeGuard.status !== 0) {
    throw new Error(`native binary sanity failed: version=${nativeVersion.status} guard=${nativeGuard.status}`);
  }

  // Detect the native next route shape.
  const nextCandidates: Array<{ label: string; argv: string[] }> = [
    { label: "aidlc next --project-dir", argv: [binary, "next", "--project-dir", proj] },
    { label: "aidlc engine next --project-dir", argv: [binary, "engine", "next", "--project-dir", proj] },
    { label: "aidlc engine orchestrate next --project-dir", argv: [binary, "engine", "orchestrate", "next", "--project-dir", proj] },
  ];
  let nativeNextArgv: string[] | null = null;
  let nativeNextLabel = "";
  for (const candidate of nextCandidates) {
    const res = runOnce({ argv: candidate.argv, cwd: proj, env, timeoutMs: 30_000 });
    console.log(`probe native next '${candidate.label}': status=${res.status} out=${res.stdout.slice(0, 60).replace(/\n/g, " ")} err=${res.stderr.slice(0, 80).replace(/\n/g, " ")}`);
    if (res.status === 0 && res.stdout.trim().startsWith("{")) {
      nativeNextArgv = candidate.argv;
      nativeNextLabel = candidate.label;
      break;
    }
  }

  // 3. Hyperfine comparisons.
  const hyperfineReport: Array<Record<string, unknown>> = [];
  const addHyperfine = (
    name: string,
    commands: Array<{ name: string; command: string }>,
    runs = 25,
    warmup = 3,
  ) => {
    const result = runHyperfine(name, commands, proj, env, runs, warmup);
    hyperfineReport.push({ name, runs, warmup, status: result.status, jsonPath: result.jsonPath, mdPath: result.mdPath, results: result.results, stderr: result.stderr.slice(0, 500) });
    console.log(`hyperfine ${name}: status=${result.status}`);
  };

  const bunHook = (hook: string) =>
    `bun --config=.claude/tools/aidlc-bunfig.toml --no-env-file .claude/tools/aidlc.ts engine hook ${hook} < bench-payloads/${hook}.json`;
  const nativeHook = (hook: string) => `${binary} engine hook ${hook} < bench-payloads/${hook}.json`;

  addHyperfine("version", [
    { name: "bun-copy", command: "bun --config=.claude/tools/aidlc-bunfig.toml --no-env-file .claude/tools/aidlc.ts --version" },
    { name: "native-binary", command: `${binary} --version` },
  ]);
  for (const hook of ["guard-tool-call", "session-start", "record-human-turn", "continue-workflow"]) {
    addHyperfine(`hook-${hook}`, [
      { name: "bun-copy", command: bunHook(hook) },
      { name: "native-binary", command: nativeHook(hook) },
    ]);
  }
  if (nativeNextArgv !== null) {
    const nextSub = nativeNextLabel === "aidlc next --project-dir"
      ? "next"
      : nativeNextLabel === "aidlc engine next --project-dir"
        ? "engine next"
        : "engine orchestrate next";
    addHyperfine("next-directive", [
      {
        name: "bun-copy",
        command: `bun --config="${join(proj, ".claude", "tools", "aidlc-bunfig.toml")}" --no-env-file "${join(proj, ".claude", "tools", "aidlc.ts")}" next --project-dir "${proj}"`,
      },
      {
        name: "native-binary",
        command: `"${binary}" ${nextSub} --project-dir "${proj}"`,
      },
    ], 20, 3);
    addHyperfine("next-directive-direct-orchestrate", [
      {
        name: "bun-copy-direct",
        command: `bun --config="${join(proj, ".claude", "tools", "aidlc-bunfig.toml")}" --no-env-file "${join(proj, ".claude", "tools", "aidlc-orchestrate.ts")}" next --project-dir "${proj}"`,
      },
      {
        name: "native-binary",
        command: `"${binary}" ${nextSub} --project-dir "${proj}"`,
      },
    ], 20, 3);
  }

  // 4. Profile representative commands with Bun CPU/heap profilers.
  const profileFixtures: string[] = [];
  const makeProfileFixture = (harness: "claude" | "kiro" | "copilot", stage: string, label: string): string => {
    const tpl = createFixtureProject(harness, { stage, scope: "feature", name: `profile-tpl-${label}` });
    const dest = rawPath("fixtures", "work", `profile-${label}-${Date.now()}`);
    cloneFixture(tpl, dest);
    removeFixture(tpl);
    profileFixtures.push(dest);
    writeFileSync(join(dest, "transcript.jsonl"), readFileSync(transcript, "utf-8"));
    return dest;
  };

  const profiles: ProfileRun[] = [];
  try {
    {
      const p = makeProfileFixture("claude", "code-generation", "next-codegen");
      const penv = projectHookEnv(p);
      profiles.push(
        profileRun(
          "next-claude-code-generation",
          "next directive at code-generation (Claude projection, feature scope)",
          [`--config=${join(p, ".claude", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".claude", "tools", "aidlc-orchestrate.ts"), "next", "--project-dir", p],
          p,
          penv,
        ),
      );
    }
    {
      const p = makeProfileFixture("copilot", "requirements-analysis", "next-copilot");
      const penv = projectHookEnv(p);
      const first = runOnce({
        argv: [BUN, join(p, ".aidlc", "tools", "aidlc-orchestrate.ts"), "next", "--project-dir", p],
        cwd: p,
        env: penv,
        timeoutMs: 60_000,
      });
      let receipt = "";
      try {
        const parsed = JSON.parse(first.stdout) as { receipt?: string };
        receipt = typeof parsed.receipt === "string" ? parsed.receipt : "";
      } catch {
        /* no receipt */
      }
      const contArgs = receipt
        ? ["--config=" + join(p, ".aidlc", "tools", "aidlc-bunfig.toml"), "--no-env-file", join(p, ".aidlc", "tools", "aidlc-orchestrate.ts"), "continue", receipt, "--project-dir", p]
        : ["--config=" + join(p, ".aidlc", "tools", "aidlc-bunfig.toml"), "--no-env-file", join(p, ".aidlc", "tools", "aidlc-orchestrate.ts"), "next", "--project-dir", p];
      profiles.push(
        profileRun(
          "copilot-continue-requirements-analysis",
          receipt
            ? "Copilot load-steering continuation for requirements-analysis (feature)"
            : "Copilot next at requirements-analysis (no receipt found)",
          contArgs,
          p,
          penv,
        ),
      );
    }
    {
      const p = makeProfileFixture("claude", "requirements-analysis", "hook-human-turn");
      const penv = projectHookEnv(p, { CLAUDE_PROJECT_DIR: p, AIDLC_PROJECT_DIR: p, AIDLC_DISABLE_USAGE_TRACKING: "0" });
      const input = readFileSync(join(p, "transcript.jsonl"), "utf-8");
      void input;
      const payload = JSON.stringify({
        session_id: "11111111-1111-4111-8111-111111111111",
        transcript_path: join(p, "transcript.jsonl"),
        cwd: p,
        hook_event_name: "UserPromptSubmit",
        prompt: "continue",
      });
      profiles.push(
        profileRun(
          "hook-record-human-turn",
          "Claude UserPromptSubmit record-human-turn",
          [`--config=${join(p, ".claude", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".claude", "tools", "aidlc.ts"), "engine", "hook", "record-human-turn"],
          p,
          penv,
          payload,
        ),
      );
    }
    {
      const p = makeProfileFixture("claude", "requirements-analysis", "hook-session-start");
      const penv = projectHookEnv(p, { CLAUDE_PROJECT_DIR: p, AIDLC_PROJECT_DIR: p, AIDLC_DISABLE_USAGE_TRACKING: "0" });
      const payload = JSON.stringify({
        session_id: "11111111-1111-4111-8111-111111111111",
        transcript_path: join(p, "transcript.jsonl"),
        cwd: p,
        hook_event_name: "SessionStart",
        source: "startup",
      });
      profiles.push(
        profileRun(
          "hook-session-start",
          "Claude SessionStart session-start",
          [`--config=${join(p, ".claude", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".claude", "tools", "aidlc.ts"), "engine", "hook", "session-start"],
          p,
          penv,
          payload,
        ),
      );
    }
    {
      const p = makeProfileFixture("claude", "requirements-analysis", "hook-continue");
      const penv = projectHookEnv(p, { CLAUDE_PROJECT_DIR: p, AIDLC_PROJECT_DIR: p, AIDLC_DISABLE_USAGE_TRACKING: "0" });
      const payload = JSON.stringify({
        session_id: "11111111-1111-4111-8111-111111111111",
        transcript_path: join(p, "transcript.jsonl"),
        cwd: p,
        hook_event_name: "Stop",
        stop_hook_active: false,
      });
      profiles.push(
        profileRun(
          "hook-continue-workflow",
          "Claude Stop continue-workflow",
          [`--config=${join(p, ".claude", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".claude", "tools", "aidlc.ts"), "engine", "hook", "continue-workflow"],
          p,
          penv,
          payload,
        ),
      );
    }
    {
      const p = makeProfileFixture("claude", "requirements-analysis", "hook-run-sensors");
      const penv = projectHookEnv(p, { CLAUDE_PROJECT_DIR: p, AIDLC_PROJECT_DIR: p, AIDLC_DISABLE_USAGE_TRACKING: "0" });
      const doc = join(p, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
      mkdirSync(join(doc, ".."), { recursive: true });
      writeFileSync(doc, "# Requirements\n\n- R1\n");
      const payload = JSON.stringify({
        session_id: "11111111-1111-4111-8111-111111111111",
        transcript_path: join(p, "transcript.jsonl"),
        cwd: p,
        hook_event_name: "PostToolUse",
        tool_name: "Write",
        tool_input: { file_path: doc, content: "# Requirements\n\n- R1\n" },
        tool_response: {},
      });
      profiles.push(
        profileRun(
          "hook-run-sensors",
          "Claude PostToolUse run-sensors on a requirements artifact",
          [`--config=${join(p, ".claude", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".claude", "tools", "aidlc.ts"), "engine", "hook", "run-sensors"],
          p,
          penv,
          payload,
        ),
      );
    }
    {
      const p = makeProfileFixture("kiro", "requirements-analysis", "kiro-continue");
      const penv = projectHookEnv(p, { KIRO_SESSION_ID: "0c11a000-0000-4000-8000-000000000001" });
      const payload = JSON.stringify({
        hook_event_name: "stop",
        cwd: p,
        session_id: "0c11a000-0000-4000-8000-000000000001",
        assistant_response: "DONE",
      });
      profiles.push(
        profileRun(
          "kiro-adapter-continue-workflow",
          "Kiro adapter stop / continue-workflow",
          [`--config=${join(p, ".kiro", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".kiro", "tools", "aidlc.ts"), "engine", "adapter", "kiro", "continue-workflow"],
          p,
          penv,
          payload,
        ),
      );
    }
    {
      const p = makeProfileFixture("copilot", "requirements-analysis", "copilot-post-tool");
      const penv = projectHookEnv(p, { CLAUDE_PROJECT_DIR: p, AIDLC_PROJECT_DIR: p });
      const doc = join(p, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
      mkdirSync(join(doc, ".."), { recursive: true });
      writeFileSync(doc, "# Requirements\n\n- R1\n");
      const payload = JSON.stringify({
        hook_event_name: "PostToolUse",
        session_id: "c0b11070-0000-4000-8000-000000000001",
        timestamp: "2026-01-01T00:00:00.000Z",
        cwd: p,
        tool_name: "Write",
        tool_input: { path: doc, file_text: "# Requirements\n" },
        tool_result: { result_type: "success", text_result_for_llm: `Created file ${doc}` },
      });
      profiles.push(
        profileRun(
          "copilot-adapter-post-tool-write",
          "Copilot shim PostToolUse Write (write-audit-log + run-sensors children)",
          [`--config=${join(p, ".aidlc", "tools", "aidlc-bunfig.toml")}`, "--no-env-file", join(p, ".aidlc", "hooks", "aidlc-copilot-adapter.ts"), "post-tool"],
          p,
          penv,
          payload,
        ),
      );
    }
  } finally {
    for (const p of profileFixtures) removeFixture(p);
    removeFixture(proj);
  }

  const report = {
    generatedAt,
    bun: process.versions.bun,
    platform: process.platform,
    arch: process.arch,
    native: {
      path: binary,
      bytes: binaryBytes,
      sha256: binarySha,
      compileMs: round(compileMs, 1),
      distributions,
      runtimeBytes: distributions.reduce((sum, d) => sum + walkFiles(join(runtimeRoot, d)).reduce((s, f) => s + statSync(f).size, 0), 0),
      nextRoute: nativeNextLabel || null,
      versionProbe: { status: nativeVersion.status, stdout: nativeVersion.stdout.trim() },
      guardProbe: { status: nativeGuard.status, stdoutBytes: nativeGuard.stdout.length },
    },
    hyperfine: hyperfineReport,
    profiles,
  };
  writeJson(rawPath("reports", "binary-profiles.json"), report);

  // Markdown summary.
  const lines: string[] = [];
  lines.push("# Native binary, hyperfine, and Bun profiles");
  lines.push("");
  lines.push(`Generated: ${generatedAt} — Bun ${process.versions.bun}, ${process.platform}/${process.arch}.`);
  lines.push("");
  lines.push("## Native binary");
  lines.push("");
  lines.push(`- Output: \`${binary}\``);
  lines.push(`- Size: **${binaryBytes.toLocaleString()} bytes** (${(binaryBytes / (1024 * 1024)).toFixed(2)} MiB)`);
  lines.push(`- SHA-256: \`${binarySha}\``);
  lines.push(`- Compile wall time: **${round(compileMs, 1)} ms**`);
  lines.push(`- Runtime distributions staged: ${distributions.join(", ")}`);
  lines.push(`- Native next route: ${nativeNextLabel || "(none matched)"}`);
  lines.push("");
  lines.push("## Hyperfine: Bun copy channel vs native binary");
  lines.push("");
  lines.push("| Comparison | Variant | Mean ms | Median ms | Min ms | Max ms | Stddev ms | RSS mean MiB |");
  lines.push("|---|---|---:|---:|---:|---:|---:|---:|");
  for (const bench of hyperfineReport) {
    const results = bench.results as Array<Record<string, any>>;
    for (const r of results) {
      const rss = typeof r.rssMeanBytes === "number" ? (r.rssMeanBytes / (1024 * 1024)).toFixed(1) : "";
      lines.push(
        `| ${bench.name} | ${r.name} | ${r.mean} | ${r.median} | ${r.min} | ${r.max} | ${r.stddev} | ${rss} |`,
      );
    }
    if (results.length === 2) {
      const a = results.find((r) => r.name === "bun-copy") as Record<string, number> | undefined;
      const b = results.find((r) => r.name === "native-binary") as Record<string, number> | undefined;
      if (a && b) {
        const ratio = (a.median / b.median).toFixed(2);
        lines.push(`| ${bench.name} | **native-binary vs bun-copy (median)** | **${ratio}×** | | | | | |`);
      }
    }
  }
  lines.push("");
  lines.push("Raw hyperfine JSON/Markdown files are under `perf-audit/local-raw/logs/hyperfine-*`.");
  lines.push("");
  lines.push("## Bun CPU / heap profiles");
  lines.push("");
  lines.push("| Profile | Status | Wall ms | Generated files |");
  lines.push("|---|---:|---:|---|");
  for (const p of profiles) {
    lines.push(`| ${p.name} | ${p.status} | ${p.ms} | ${p.files.join(", ") || "(none)"} |`);
  }
  lines.push("");
  lines.push("Profile markdown summaries are stored in `perf-audit/local-raw/profiles/<profile>/*.md`; raw JSON profiles are beside them.");
  lines.push("");
  writeReport("native-and-profiles.md", `${lines.join("\n")}\n`);
  console.log(`binary profiles written: ${hyperfineReport.length} hyperfine sets, ${profiles.length} profiles`);
}

main();
