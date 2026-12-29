// Deterministic runtime benchmark: Bun startup, CLI startup, hook dispatch on
// Claude/Kiro/Copilot, scope/next cost, and RSS. Evidence under
// perf-audit/local-raw/reports/runtime.json and perf-audit/results/runtime.md.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  AUDIT_FIXTURE,
  benchCommand,
  cloneFixture,
  type CommandSpec,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  ensureDirs,
  type Harness,
  HARNESSES,
  projectEngineArgv,
  projectHookEnv,
  projectOrchestrateArgv,
  rawPath,
  readJson,
  removeFixture,
  REPO_ROOT,
  round,
  runOnce,
  stateAt,
  summarize,
  writeJson,
  writeReport,
} from "./lib.ts";

const BUN = process.execPath;
const HOOK_RUNS = 10;
const SCOPE_RUNS = 8;

const TRANSCRIPT_ROW = JSON.stringify({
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
});

const CLAUDE_SESSION = "11111111-1111-4111-8111-111111111111";
const KIRO_SESSION = "0c11a000-0000-4000-8000-000000000001";
const COPILOT_SESSION = "c0b11070-0000-4000-8000-000000000001";

type Entry = {
  name: string;
  group: string;
  harness?: string;
  scope?: string;
  kind: string;
  argv: string[];
  cwd: string;
  runs: number;
  statusCounts: Record<string, number>;
  exitCodes: number[];
  stats: ReturnType<typeof summarize>;
  rss?: { maxRssBytes: number; ms: number };
  coldMs?: number;
  stdoutBytes: number;
  stderrBytes: number;
  stdoutPreview: string;
  stderrPreview: string;
  samplesMs: number[];
};

function summarizeEntry(
  name: string,
  group: string,
  kind: string,
  spec: CommandSpec,
  runs: number,
  options: { harness?: string; scope?: string; warmup?: number } = {},
): Entry {
  const result = benchCommand(spec, runs, { warmup: options.warmup ?? 1 });
  const statusCounts: Record<string, number> = {};
  for (const sample of result.samples) {
    const key = String(sample.status);
    statusCounts[key] = (statusCounts[key] ?? 0) + 1;
  }
  const last = result.samples[result.samples.length - 1];
  const stats = result.stats;
  return {
    name,
    group,
    ...(options.harness ? { harness: options.harness } : {}),
    ...(options.scope ? { scope: options.scope } : {}),
    kind,
    argv: spec.argv,
    cwd: spec.cwd,
    runs,
    statusCounts,
    exitCodes: result.samples.map((s) => s.status),
    stats: {
      n: stats.n,
      min: round(stats.min, 3),
      mean: round(stats.mean, 3),
      p50: round(stats.p50, 3),
      p95: round(stats.p95, 3),
      p99: round(stats.p99, 3),
      max: round(stats.max, 3),
      stdev: round(stats.stdev, 3),
    },
    ...(result.rss ? { rss: { maxRssBytes: result.rss.maxRssBytes, ms: round(result.rss.ms, 3) } } : {}),
    ...(result.coldMs !== undefined ? { coldMs: round(result.coldMs, 3) } : {}),
    stdoutBytes: Buffer.byteLength(last?.stdout ?? "", "utf-8"),
    stderrBytes: Buffer.byteLength(last?.stderr ?? "", "utf-8"),
    stdoutPreview: (last?.stdout ?? "").slice(0, 300),
    stderrPreview: (last?.stderr ?? "").slice(0, 300),
    samplesMs: result.samples.map((s) => round(s.ms, 3)),
  };
}

function readPayloadFixture(harness: "kiro" | "copilot"): Record<string, Record<string, unknown>> {
  return readJson<Record<string, Record<string, unknown>>>(
    join(REPO_ROOT, "tests", "fixtures", `${harness}-hook-payloads`, "payloads.json"),
  );
}

function claudeHookPayload(
  proj: string,
  hook: string,
  transcript: string,
): { event: string; payload: Record<string, unknown> } {
  const base: Record<string, unknown> = {
    session_id: CLAUDE_SESSION,
    transcript_path: transcript,
    cwd: proj,
  };
  const readme = join(proj, "README.md");
  const notes = join(proj, "notes.txt");
  const src = join(proj, "src", "app.ts");
  const doc = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
  if (hook === "run-sensors") {
    mkdirSync(join(doc, ".."), { recursive: true });
    writeFileSync(doc, "# Requirements\n\n- R1: fixture requirement\n", "utf-8");
  }
  switch (hook) {
    case "fold-usage":
      return { event: "PreToolUse", payload: { ...base, hook_event_name: "PreToolUse", tool_name: "Read", tool_input: { file_path: readme } } };
    case "guard-tool-call":
    case "reviewer-scope":
      return { event: "PreToolUse", payload: { ...base, hook_event_name: "PreToolUse", tool_name: "Read", tool_input: { file_path: readme } } };
    case "deliver-stage-rules":
      return {
        event: "PreToolUse",
        payload: {
          ...base,
          hook_event_name: "PreToolUse",
          tool_name: "Task",
          tool_input: { description: "look around", prompt: "look around", subagent_type: "general-purpose" },
        },
      };
    case "plan-approval-guard":
      return {
        event: "PreToolUse",
        payload: { ...base, hook_event_name: "PreToolUse", tool_name: "Write", tool_input: { file_path: src, content: "x\n" } },
      };
    case "review-freeze":
      return {
        event: "PreToolUse",
        payload: {
          ...base,
          hook_event_name: "PreToolUse",
          tool_name: "Edit",
          tool_input: { file_path: src, old_string: "a", new_string: "b" },
        },
      };
    case "state-transition-guard":
      return {
        event: "PreToolUse",
        payload: { ...base, hook_event_name: "PreToolUse", tool_name: "Bash", tool_input: { command: "echo hello" } },
      };
    case "record-human-turn":
      return { event: "UserPromptSubmit", payload: { ...base, hook_event_name: "UserPromptSubmit", prompt: "continue" } };
    case "session-start":
      return { event: "SessionStart", payload: { ...base, hook_event_name: "SessionStart", source: "startup" } };
    case "session-end":
      return { event: "SessionEnd", payload: { ...base, hook_event_name: "SessionEnd", reason: "other" } };
    case "write-audit-log":
      return {
        event: "PostToolUse",
        payload: {
          ...base,
          hook_event_name: "PostToolUse",
          tool_name: "Write",
          tool_input: { file_path: notes, content: "hello\n" },
          tool_response: {},
        },
      };
    case "run-sensors":
      return {
        event: "PostToolUse",
        payload: {
          ...base,
          hook_event_name: "PostToolUse",
          tool_name: "Write",
          tool_input: { file_path: doc, content: "# Requirements\n\n- R1: fixture requirement\n" },
          tool_response: {},
        },
      };
    case "rebuild-stage-graph":
      return {
        event: "PostToolUse",
        payload: {
          ...base,
          hook_event_name: "PostToolUse",
          tool_name: "Bash",
          tool_input: { command: "echo hello" },
          tool_response: {},
        },
      };
    case "sync-workflow-state":
      return {
        event: "PostToolUse",
        payload: {
          ...base,
          hook_event_name: "PostToolUse",
          tool_name: "TaskUpdate",
          tool_input: { taskId: "1", status: "completed" },
          tool_response: {},
        },
      };
    case "validate-state":
      return {
        event: "PreCompact",
        payload: { ...base, hook_event_name: "PreCompact", trigger: "manual", custom_instructions: "" },
      };
    case "log-subagent":
      return {
        event: "SubagentStop",
        payload: { ...base, hook_event_name: "SubagentStop", agent_type: "aidlc-developer-agent", agent_id: "abc-123-def" },
      };
    case "continue-workflow":
      return { event: "Stop", payload: { ...base, hook_event_name: "Stop", stop_hook_active: false } };
    case "statusline":
      return { event: "statusline", payload: { ...base, session_id: CLAUDE_SESSION } };
    default:
      throw new Error(`unknown claude hook ${hook}`);
  }
}

function kiroPayloads(): Record<string, Record<string, unknown>> {
  return readPayloadFixture("kiro");
}

function kiroAdapterPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): { event: string; payload: Record<string, unknown> } {
  const withCwd = (key: string, extra: Record<string, unknown> = {}): Record<string, unknown> => {
    const value = fixtures[key];
    if (!value) throw new Error(`missing kiro payload fixture ${key}`);
    return { ...value, cwd: proj, session_id: KIRO_SESSION, ...extra };
  };
  const doc = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
  if (target === "audit-and-sensors") {
    mkdirSync(join(doc, ".."), { recursive: true });
    writeFileSync(doc, "# Requirements\n\n- R1: fixture requirement\n", "utf-8");
  }
  switch (target) {
    case "session-start":
      return { event: "agentSpawn", payload: withCwd("agentSpawn") };
    case "verb-intercept":
      return { event: "userPromptSubmit", payload: withCwd("userPromptSubmit", { prompt: "continue" }) };
    case "guard-tool-call":
    case "state-transition-guard":
      return {
        event: "preToolUse shell",
        payload: withCwd("preToolUse_shell", {
          tool_input: { __tool_use_purpose: "Run the step AI-DLC named", command: "echo hello" },
        }),
      };
    case "review-freeze":
      return {
        event: "preToolUse write",
        payload: withCwd("preToolUse_shell", {
          tool_name: "write",
          tool_tags: ["write", "@builtin"],
          tool_input: { __tool_use_purpose: "Write the stage's file", command: "create", path: join(proj, "src", "app.ts"), content: "x\n" },
        }),
      };
    case "deliver-stage-rules":
    case "plan-approval-guard":
      return { event: "preToolUse invoke_sub_agent", payload: withCwd("preToolUse_invoke_sub_agent") };
    case "audit-and-sensors":
      return {
        event: "postToolUse write",
        payload: withCwd("postToolUse_write", {
          tool_name: "write",
          tool_tags: ["write", "@builtin"],
          tool_input: { __tool_use_purpose: "Write the stage's file", command: "create", path: doc, content: "# Requirements\n" },
          tool_response: { items: [{ Text: `Successfully created ${doc} (3 lines).` }] },
        }),
      };
    case "rebuild-stage-graph":
      return {
        event: "postToolUse shell",
        payload: withCwd("postToolUse_shell", {
          tool_input: { __tool_use_purpose: "Run the step AI-DLC named", command: "echo hello" },
        }),
      };
    case "sync-workflow-state":
      return { event: "postToolUse todo_list", payload: withCwd("postToolUse_todo_complete") };
    case "log-subagent":
      return { event: "postToolUse subagent", payload: withCwd("postToolUse_subagent") };
    case "continue-workflow":
      return { event: "stop", payload: withCwd("stop", { assistant_response: "DONE" }) };
    default:
      throw new Error(`unknown kiro target ${target}`);
  }
}

function copilotAdapterPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): { event: string; payload: Record<string, unknown> } {
  const withProj = (key: string, extra: Record<string, unknown> = {}): Record<string, unknown> => {
    const value = fixtures[key];
    if (!value) throw new Error(`missing copilot payload fixture ${key}`);
    return { ...value, cwd: proj, ...extra };
  };
  const doc = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
  if (target === "post-tool-write") {
    mkdirSync(join(doc, ".."), { recursive: true });
    writeFileSync(doc, "# Requirements\n\n- R1: fixture requirement\n", "utf-8");
  }
  switch (target) {
    case "session-start":
      return { event: "SessionStart", payload: withProj("sessionStart", { session_id: COPILOT_SESSION }) };
    case "record-human-turn":
      return { event: "UserPromptSubmit", payload: withProj("userPromptSubmit", { session_id: COPILOT_SESSION, prompt: "continue" }) };
    case "guard-tool-call":
      return {
        event: "PreToolUse Bash",
        payload: withProj("preToolUse_bash", {
          session_id: COPILOT_SESSION,
          tool_input: { command: "echo hello", description: "Run echo" },
        }),
      };
    case "post-tool-write":
      return {
        event: "PostToolUse Write",
        payload: {
          hook_event_name: "PostToolUse",
          session_id: COPILOT_SESSION,
          timestamp: "2026-01-01T00:00:00.000Z",
          cwd: proj,
          tool_name: "Write",
          tool_input: { path: doc, file_text: "# Requirements\n" },
          tool_result: { result_type: "success", text_result_for_llm: `Created file ${doc}` },
        },
      };
    case "post-tool-bash":
      return {
        event: "PostToolUse Bash",
        payload: withProj("postToolUse_bash", {
          session_id: COPILOT_SESSION,
          tool_input: { command: "echo hello" },
          tool_result: { result_type: "success", text_result_for_llm: "hello\n<shellId: 0 completed with exit code 0>" },
        }),
      };
    case "validate-state":
      return {
        event: "PreCompact",
        payload: {
          hook_event_name: "PreCompact",
          session_id: COPILOT_SESSION,
          timestamp: "2026-01-01T00:00:00.000Z",
          cwd: proj,
          trigger: "manual",
          custom_instructions: "",
        },
      };
    case "subagent-start":
      return {
        event: "SubagentStart",
        payload: withProj("subagentStart", {
          sessionId: COPILOT_SESSION,
          timestamp: 1767225600000,
          agentName: "aidlc-developer-agent",
          agentDisplayName: "aidlc-developer-agent",
          agentDescription: "The aidlc-developer-agent.",
        }),
      };
    case "log-subagent":
      return { event: "SubagentStop", payload: withProj("subagentStop", { session_id: COPILOT_SESSION }) };
    case "continue-workflow":
      return {
        event: "Stop",
        payload: withProj("stop", { session_id: COPILOT_SESSION, stop_hook_active: false }),
      };
    default:
      throw new Error(`unknown copilot target ${target}`);
  }
}

function main(): void {
  ensureDirs();
  const generatedAt = new Date().toISOString();

  const noopPath = join(REPO_ROOT, "perf-audit", "bench", "noop.ts");
  const entries: Entry[] = [];

  // Baseline runtime startup.
  entries.push(
    summarizeEntry(
      "bun --version",
      "baseline",
      "cli",
      { argv: [BUN, "--version"], cwd: REPO_ROOT, env: projectHookEnv(REPO_ROOT) },
      20,
    ),
  );
  entries.push(
    summarizeEntry(
      "bun noop.ts",
      "baseline",
      "cli",
      { argv: [BUN, noopPath], cwd: REPO_ROOT, env: projectHookEnv(REPO_ROOT) },
      20,
    ),
  );

  // Templates.
  const activeTemplates = new Map<Harness, string>();
  const idleTemplates = new Map<Harness, string>();
  for (const harness of HARNESSES) {
    activeTemplates.set(
      harness,
      createFixtureProject(harness, { stage: "requirements-analysis", scope: "feature", name: `bench-active-${harness}` }),
    );
    idleTemplates.set(harness, createFixtureProject(harness, { name: `bench-idle-${harness}` }));
  }

  const makeProject = (harness: Harness, topology: "active" | "idle", label: string): string => {
    const template = topology === "active" ? activeTemplates.get(harness)! : idleTemplates.get(harness)!;
    const dest = rawPath("fixtures", "work", `bench-${harness}-${label}-${Date.now()}-${Math.random().toString(16).slice(2)}`);
    cloneFixture(template, dest);
    if (topology === "idle") rmSync(join(dest, "aidlc"), { recursive: true, force: true });
    const transcript = join(dest, "transcript.jsonl");
    writeFileSync(transcript, `${TRANSCRIPT_ROW}\n`, "utf-8");
    return dest;
  };

  const kiroFixtures = kiroPayloads();
  const copilotFixtures = readPayloadFixture("copilot");

  // CLI startup benchmarks on a Claude active fixture.
  {
    const proj = makeProject("claude", "active", "cli");
    try {
      const env = projectHookEnv(proj);
      entries.push(
        summarizeEntry(
          "claude --version",
          "cli",
          "cli",
          { argv: projectEngineArgv(proj, "claude", ["--version"]), cwd: proj, env },
          20,
          { harness: "claude" },
        ),
      );
      entries.push(
        summarizeEntry(
          "claude --help",
          "cli",
          "cli",
          { argv: projectEngineArgv(proj, "claude", ["--help"]), cwd: proj, env },
          20,
          { harness: "claude" },
        ),
      );
      entries.push(
        summarizeEntry(
          "claude doctor --json",
          "cli",
          "cli",
          { argv: projectEngineArgv(proj, "claude", ["doctor", "--json"]), cwd: proj, env },
          10,
          { harness: "claude" },
        ),
      );
      // Check alternate status spellings without failing the run.
      for (const args of [["--status"], ["now"]]) {
        const res = runOnce({ argv: projectEngineArgv(proj, "claude", args), cwd: proj, env, timeoutMs: 30_000 });
        console.log(`probe claude ${args.join(" ")} status=${res.status} bytes=${res.stdout.length}`);
      }
    } finally {
      removeFixture(proj);
    }
  }

  // Hook benchmarks (active fixture).
  const claudeHooks = [
    "fold-usage",
    "guard-tool-call",
    "deliver-stage-rules",
    "record-human-turn",
    "session-start",
    "session-end",
    "write-audit-log",
    "run-sensors",
    "rebuild-stage-graph",
    "sync-workflow-state",
    "validate-state",
    "log-subagent",
    "continue-workflow",
    "plan-approval-guard",
    "review-freeze",
    "reviewer-scope",
    "state-transition-guard",
    "statusline",
  ];
  for (const hook of claudeHooks) {
    for (const topology of ["active", "idle"] as const) {
      if (topology === "idle" && !["fold-usage", "guard-tool-call", "session-start", "continue-workflow"].includes(hook)) continue;
      const proj = makeProject("claude", topology, `hook-${hook}`);
      try {
        const transcript = join(proj, "transcript.jsonl");
        const { event, payload } = claudeHookPayload(proj, hook, transcript);
        // For idle, remove the seeded state so the hook sees an empty project.
        if (topology === "idle") {
          // A fresh copy of the idle template has no state; claudeHookPayload only writes the doc.
        }
        const env = projectHookEnv(proj, { AIDLC_DISABLE_USAGE_TRACKING: "0" });
        const argv =
          hook === "statusline"
            ? projectEngineArgv(proj, "claude", ["engine", "statusline"])
            : projectEngineArgv(proj, "claude", ["engine", "hook", hook]);
        const entry = summarizeEntry(
          `claude hook ${hook} (${topology})`,
          "claude-hooks",
          "hook",
          { argv, cwd: proj, env, input: JSON.stringify(payload) },
          HOOK_RUNS,
          { harness: "claude" },
        );
        entries.push(entry);
        console.log(`${entry.name}: p50=${entry.stats.p50}ms max=${entry.stats.max}ms status=${JSON.stringify(entry.statusCounts)}`);
      } finally {
        removeFixture(proj);
      }
    }
  }

  const kiroTargets = [
    "session-start",
    "verb-intercept",
    "guard-tool-call",
    "state-transition-guard",
    "review-freeze",
    "deliver-stage-rules",
    "plan-approval-guard",
    "audit-and-sensors",
    "rebuild-stage-graph",
    "sync-workflow-state",
    "log-subagent",
    "continue-workflow",
  ];
  for (const target of kiroTargets) {
    for (const topology of ["active", "idle"] as const) {
      if (topology === "idle" && !["session-start", "verb-intercept", "continue-workflow"].includes(target)) continue;
      const proj = makeProject("kiro", topology, `adapter-${target}`);
      try {
        const { event, payload } = kiroAdapterPayload(proj, target, kiroFixtures);
        const env = projectHookEnv(proj, { KIRO_SESSION_ID: KIRO_SESSION });
        const entry = summarizeEntry(
          `kiro adapter ${target} (${topology})`,
          "kiro-adapter",
          "adapter",
          {
            argv: projectEngineArgv(proj, "kiro", ["engine", "adapter", "kiro", target]),
            cwd: proj,
            env,
            input: JSON.stringify(payload),
          },
          HOOK_RUNS,
          { harness: "kiro" },
        );
        entries.push(entry);
        console.log(`${entry.name}: p50=${entry.stats.p50}ms max=${entry.stats.max}ms status=${JSON.stringify(entry.statusCounts)}`);
      } finally {
        removeFixture(proj);
      }
    }
  }

  const copilotTargets = [
    "session-start",
    "record-human-turn",
    "guard-tool-call",
    "post-tool-write",
    "post-tool-bash",
    "validate-state",
    "subagent-start",
    "log-subagent",
    "continue-workflow",
  ];
  for (const composite of copilotTargets) {
    for (const topology of ["active", "idle"] as const) {
      if (topology === "idle" && !["session-start", "record-human-turn", "continue-workflow"].includes(composite)) continue;
      const target = composite === "post-tool-write" || composite === "post-tool-bash" ? "post-tool" : composite;
      const proj = makeProject("copilot", topology, `adapter-${composite}`);
      try {
        const { event, payload } = copilotAdapterPayload(proj, composite, copilotFixtures);
        const env = projectHookEnv(proj, { CLAUDE_PROJECT_DIR: proj, AIDLC_PROJECT_DIR: proj });
        const argv = [
          BUN,
          `--config=${join(proj, ".aidlc", "tools", "aidlc-bunfig.toml")}`,
          "--no-env-file",
          join(proj, ".aidlc", "hooks", "aidlc-copilot-adapter.ts"),
          target,
        ];
        const entry = summarizeEntry(
          `copilot adapter ${composite} (${topology})`,
          "copilot-adapter",
          "adapter",
          { argv, cwd: proj, env, input: JSON.stringify(payload) },
          HOOK_RUNS,
          { harness: "copilot" },
        );
        entries.push(entry);
        console.log(`${entry.name}: p50=${entry.stats.p50}ms max=${entry.stats.max}ms status=${JSON.stringify(entry.statusCounts)}`);
      } finally {
        removeFixture(proj);
      }
    }
  }

  // `next` directive generation by scope and harness.
  for (const harness of HARNESSES) {
    for (const scope of ["express", "feature", "enterprise"] as const) {
      const proj = makeProject(harness, "active", `scope-${scope}`);
      try {
        const recordDir = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR);
        // stateAt writes from the fixture; use lib helper by writing a new state via a temp snippet.
        mkdirSync(join(recordDir, "audit"), { recursive: true });
        writeFileSync(join(recordDir, "audit", "fixture-host-fixturecloneid01.md"), readFileSync(AUDIT_FIXTURE, "utf-8"));
        writeFileSync(join(recordDir, "aidlc-state.md"), stateAt(scope, "requirements-analysis"));
        const env = projectHookEnv(proj);
        const entry = summarizeEntry(
          `next directive ${harness}/${scope}`,
          "scope-next",
          "engine",
          {
            argv: projectOrchestrateArgv(proj, harness, ["next"]),
            cwd: proj,
            env,
          },
          SCOPE_RUNS,
          { harness, scope },
        );
        entries.push(entry);
        console.log(`${entry.name}: p50=${entry.stats.p50}ms stdout=${entry.stdoutBytes}B status=${JSON.stringify(entry.statusCounts)}`);
      } finally {
        removeFixture(proj);
      }
    }
  }

  for (const template of [...activeTemplates.values(), ...idleTemplates.values()]) removeFixture(template);

  const report = {
    generatedAt,
    environment: {
      bun: process.versions.bun,
      platform: process.platform,
      arch: process.arch,
      node: process.versions.node,
    },
    parameters: { hookRuns: HOOK_RUNS, scopeRuns: SCOPE_RUNS },
    entries,
  };
  writeJson(rawPath("reports", "runtime.json"), report);

  // Markdown summary
  const lines: string[] = [];
  lines.push("# Runtime and hook benchmark");
  lines.push("");
  lines.push(`Generated: ${generatedAt} — Bun ${process.versions.bun}, ${process.platform}/${process.arch}.`);
  lines.push("");
  lines.push(`Samples: hooks/adapter ${HOOK_RUNS} timed runs each (1 warmup), scope next ${SCOPE_RUNS}, CLI 10–20. RSS from one \`/usr/bin/time\` run.`);
  lines.push("");
  const groups = [...new Set(entries.map((e) => e.group))];
  for (const group of groups) {
    lines.push(`## ${group}`);
    lines.push("");
    lines.push("| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |");
    lines.push("|---|---:|---:|---:|---:|---:|---:|---|---:|");
    for (const e of entries.filter((x) => x.group === group)) {
      const rss = e.rss ? (e.rss.maxRssBytes / (1024 * 1024)).toFixed(1) : "";
      const statuses = Object.entries(e.statusCounts).map(([k, v]) => `${k}×${v}`).join(", ");
      lines.push(
        `| ${e.name} | ${e.stats.p50} | ${e.stats.mean} | ${e.stats.p95} | ${e.stats.max} | ${e.stats.min} | ${rss} | ${statuses} | ${e.stdoutBytes} |`,
      );
    }
    lines.push("");
  }
  writeReport("runtime.md", `${lines.join("\n")}\n`);
  console.log(`runtime: ${entries.length} benchmarks written`);
}

main();
