// Portable CI benchmark: designed for ubuntu-latest, macos-latest, and
// windows-latest with Bun 1.4.4 and no hyperfine / BSD `time -l` dependency.
//
// Writes perf-audit/local-raw/ci/<tag>/bench.{json,md}. Tag comes from
// PERF_CI_TAG (default "local-ci"), so the workflow's three OS artifacts stay
// separate when downloaded into perf-audit/local-raw/ci/.
//
// Deterministic only: fixtures from dist/, recorded hook payloads, no model.

import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  cleanEnv,
  cloneFixture,
  type CommandSpec,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  type Harness,
  projectEngineArgv,
  projectHookEnv,
  projectOrchestrateArgv,
  rawPath,
  readJson,
  removeFixture,
  REPO_ROOT,
  round,
  runOnce,
  summarize,
} from "./lib.ts";

const TAG = (process.env.PERF_CI_TAG ?? "local-ci").replace(/[^A-Za-z0-9._-]/g, "-");
const OUT_DIR = join(REPO_ROOT, "perf-audit", "local-raw", "ci", TAG);
const RUNS = Number(process.env.PERF_CI_RUNS ?? "5");

const CLAUDE_SESSION = "11111111-1111-4111-8111-111111111111";
const KIRO_SESSION = "0c11a000-0000-4000-8000-000000000001";
const COPILOT_SESSION = "c0b11070-0000-4000-8000-000000000001";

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

interface Entry {
  name: string;
  group: string;
  harness?: string;
  scope?: string;
  kind: string;
  runs: number;
  statusCounts: Record<string, number>;
  stats: {
    n: number;
    min: number;
    mean: number;
    p50: number;
    p95: number;
    max: number;
    stdev: number;
  };
  stdoutBytes: number;
  stderrBytes: number;
  samplesMs: number[];
  stdoutPreview: string;
  stderrPreview: string;
}

function measure(
  name: string,
  group: string,
  kind: string,
  spec: CommandSpec,
  options: { harness?: string; scope?: string; runs?: number } = {},
): Entry {
  const runs = options.runs ?? RUNS;
  const warmup = runOnce(spec);
  const samples = [];
  for (let i = 0; i < runs; i++) samples.push(runOnce(spec));
  const stats = summarize(samples.map((s) => s.ms));
  const statusCounts: Record<string, number> = {};
  for (const sample of samples) {
    const key = String(sample.status);
    statusCounts[key] = (statusCounts[key] ?? 0) + 1;
  }
  const last = samples[samples.length - 1];
  return {
    name,
    group,
    ...(options.harness ? { harness: options.harness } : {}),
    ...(options.scope ? { scope: options.scope } : {}),
    kind,
    runs,
    statusCounts,
    stats: {
      n: stats.n,
      min: round(stats.min, 3),
      mean: round(stats.mean, 3),
      p50: round(stats.p50, 3),
      p95: round(stats.p95, 3),
      max: round(stats.max, 3),
      stdev: round(stats.stdev, 3),
    },
    stdoutBytes: Buffer.byteLength(last?.stdout ?? "", "utf-8"),
    stderrBytes: Buffer.byteLength(last?.stderr ?? "", "utf-8"),
    samplesMs: samples.map((s) => round(s.ms, 3)),
    stdoutPreview: (last?.stdout ?? "").slice(0, 200),
    stderrPreview: (warmup.status !== 0 ? warmup.stderr : last?.stderr ?? "").slice(0, 200),
  };
}

function payloadFixture(harness: "kiro" | "copilot"): Record<string, Record<string, unknown>> {
  return readJson<Record<string, Record<string, unknown>>>(
    join(REPO_ROOT, "tests", "fixtures", `${harness}-hook-payloads`, "payloads.json"),
  );
}
function claudePayload(
  proj: string,
  hook: string,
  transcript: string,
): { event: string; payload: Record<string, unknown> } {
  const base: Record<string, unknown> = { session_id: CLAUDE_SESSION, transcript_path: transcript, cwd: proj };
  const readme = join(proj, "README.md");
  const doc = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR, "inception", "requirements-analysis", "requirements.md");
  if (hook === "run-sensors") {
    mkdirSync(join(doc, ".."), { recursive: true });
    writeFileSync(doc, "# Requirements\n\n- R1: fixture requirement\n", "utf-8");
  }
  switch (hook) {
    case "fold-usage":
    case "guard-tool-call":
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
    case "record-human-turn":
      return { event: "UserPromptSubmit", payload: { ...base, hook_event_name: "UserPromptSubmit", prompt: "continue" } };
    case "session-start":
      return { event: "SessionStart", payload: { ...base, hook_event_name: "SessionStart", source: "startup" } };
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
    case "continue-workflow":
      return { event: "Stop", payload: { ...base, hook_event_name: "Stop", stop_hook_active: false } };
    case "statusline":
      return { event: "statusline", payload: { ...base, session_id: CLAUDE_SESSION } };
    default:
      throw new Error(`unknown claude hook ${hook}`);
  }
}

function kiroPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): Record<string, unknown> {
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
      return withCwd("agentSpawn");
    case "verb-intercept":
      return withCwd("userPromptSubmit", { prompt: "continue" });
    case "guard-tool-call":
      return withCwd("preToolUse_shell", { tool_input: { __tool_use_purpose: "Run the step AI-DLC named", command: "echo hello" } });
    case "deliver-stage-rules":
      return withCwd("preToolUse_invoke_sub_agent");
    case "audit-and-sensors":
      return withCwd("postToolUse_write", {
        tool_name: "write",
        tool_tags: ["write", "@builtin"],
        tool_input: { __tool_use_purpose: "Write the stage's file", command: "create", path: doc, content: "# Requirements\n" },
        tool_response: { items: [{ Text: `Successfully created ${doc} (3 lines).` }] },
      });
    case "continue-workflow":
      return withCwd("stop", { assistant_response: "DONE" });
    default:
      throw new Error(`unknown kiro target ${target}`);
  }
}

function copilotPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): Record<string, unknown> {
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
      return withProj("sessionStart", { session_id: COPILOT_SESSION });
    case "record-human-turn":
      return withProj("userPromptSubmit", { session_id: COPILOT_SESSION, prompt: "continue" });
    case "guard-tool-call":
      return withProj("preToolUse_bash", {
        session_id: COPILOT_SESSION,
        tool_input: { command: "echo hello", description: "Run echo" },
      });
    case "post-tool-write":
      return {
        hook_event_name: "PostToolUse",
        session_id: COPILOT_SESSION,
        timestamp: "2026-01-01T00:00:00.000Z",
        cwd: proj,
        tool_name: "Write",
        tool_input: { path: doc, file_text: "# Requirements\n" },
        tool_result: { result_type: "success", text_result_for_llm: `Created file ${doc}` },
      };
    case "validate-state":
      return {
        hook_event_name: "PreCompact",
        session_id: COPILOT_SESSION,
        timestamp: "2026-01-01T00:00:00.000Z",
        cwd: proj,
        trigger: "manual",
        custom_instructions: "",
      };
    case "continue-workflow":
      return withProj("stop", { session_id: COPILOT_SESSION, stop_hook_active: false });
    default:
      throw new Error(`unknown copilot target ${target}`);
  }
}

function writeOutputs(entries: Entry[], generatedAt: string): void {
  mkdirSync(OUT_DIR, { recursive: true });
  const payload = {
    generatedAt,
    tag: TAG,
    bun: Bun.version,
    platform: `${process.platform}/${process.arch}`,
    nodePlatform: process.platform,
    runs: RUNS,
    entries,
  };
  writeFileSync(join(OUT_DIR, "bench.json"), `${JSON.stringify(payload, null, 2)}\n`, "utf-8");
  const lines: string[] = [];
  lines.push(`# CI benchmark (${TAG})`);
  lines.push("");
  lines.push(`Generated: ${generatedAt} — Bun ${Bun.version}, ${process.platform}/${process.arch}.`);
  lines.push("");
  lines.push(`Samples: ${RUNS} timed runs per case after one warmup. RSS is not measured in CI.`);
  lines.push("");
  const groups = [...new Set(entries.map((e) => e.group))];
  for (const group of groups) {
    lines.push(`## ${group}`);
    lines.push("");
    lines.push("| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |");
    lines.push("|---|---:|---:|---:|---:|---|---:|");
    for (const e of entries.filter((x) => x.group === group)) {
      const statuses = Object.entries(e.statusCounts)
        .map(([code, count]) => `${code}×${count}`)
        .join(", ");
      lines.push(
        `| ${e.name} | ${e.stats.p50} | ${e.stats.mean} | ${e.stats.p95} | ${e.stats.max} | ${statuses} | ${e.stdoutBytes} |`,
      );
    }
    lines.push("");
  }
  writeFileSync(join(OUT_DIR, "bench.md"), lines.join("\n"), "utf-8");
}

function main(): void {
  const generatedAt = new Date().toISOString();
  if (!existsSync(join(REPO_ROOT, "dist", "claude", ".claude", "tools", "aidlc.ts"))) {
    throw new Error("dist/ is missing; run `bun scripts/package.ts` before bench-ci.ts");
  }
  const entries: Entry[] = [];
  const noopPath = join(REPO_ROOT, "perf-audit", "bench", "noop.ts");

  entries.push(
    measure("bun --version", "baseline", "cli", { argv: [process.execPath, "--version"], cwd: REPO_ROOT, env: cleanEnv() }),
    measure("bun noop.ts", "baseline", "script", { argv: [process.execPath, noopPath], cwd: REPO_ROOT, env: cleanEnv() }),
  );

  const templates = new Map<Harness, string>();
  for (const harness of ["claude", "kiro", "copilot"] as Harness[]) {
    templates.set(
      harness,
      createFixtureProject(harness, { stage: "requirements-analysis", scope: "feature", name: "ci-template" }),
    );
  }
  const makeProject = (harness: Harness, topology: "active" | "idle", label: string): string => {
    const dest = rawPath("fixtures", "work", `ci-${harness}-${label}-${Date.now()}-${Math.random().toString(16).slice(2)}`);
    cloneFixture(templates.get(harness)!, dest);
    if (topology === "idle") rmSync(join(dest, "aidlc"), { recursive: true, force: true });
    writeFileSync(join(dest, "transcript.jsonl"), `${TRANSCRIPT_ROW}\n`, "utf-8");
    return dest;
  };

  const kiroFixtures = payloadFixture("kiro");
  const copilotFixtures = payloadFixture("copilot");

  try {
    // Claude hooks.
    for (const [hook, topologies] of [
      ["fold-usage", ["active", "idle"]],
      ["guard-tool-call", ["active"]],
      ["deliver-stage-rules", ["active"]],
      ["record-human-turn", ["active", "idle"]],
      ["session-start", ["active", "idle"]],
      ["run-sensors", ["active"]],
      ["continue-workflow", ["active", "idle"]],
      ["statusline", ["active"]],
    ] as Array<[string, Array<"active" | "idle">]>) {
      for (const topology of topologies) {
        const proj = makeProject("claude", topology, `hook-${hook}-${topology}`);
        try {
          const transcript = join(proj, "transcript.jsonl");
          const { payload } = claudePayload(proj, hook, transcript);
          const argv =
            hook === "statusline"
              ? projectEngineArgv(proj, "claude", ["engine", "statusline"])
              : projectEngineArgv(proj, "claude", ["engine", "hook", hook]);
          entries.push(
            measure(
              `claude hook ${hook} (${topology})`,
              "claude-hooks",
              "hook",
              { argv, cwd: proj, env: projectHookEnv(proj, { AIDLC_DISABLE_USAGE_TRACKING: "0" }), input: JSON.stringify(payload) },
              { harness: "claude" },
            ),
          );
        } finally {
          removeFixture(proj);
        }
      }
    }

    // Kiro adapter targets.
    for (const [target, topologies] of [
      ["session-start", ["active", "idle"]],
      ["verb-intercept", ["active", "idle"]],
      ["guard-tool-call", ["active"]],
      ["deliver-stage-rules", ["active"]],
      ["audit-and-sensors", ["active"]],
      ["continue-workflow", ["active", "idle"]],
    ] as Array<[string, Array<"active" | "idle">]>) {
      for (const topology of topologies) {
        const proj = makeProject("kiro", topology, `adapter-${target}-${topology}`);
        try {
          const payload = kiroPayload(proj, target, kiroFixtures);
          entries.push(
            measure(
              `kiro adapter ${target} (${topology})`,
              "kiro-adapter",
              "adapter",
              {
                argv: projectEngineArgv(proj, "kiro", ["engine", "adapter", "kiro", target]),
                cwd: proj,
                env: projectHookEnv(proj, { KIRO_SESSION_ID: KIRO_SESSION }),
                input: JSON.stringify(payload),
              },
              { harness: "kiro" },
            ),
          );
        } finally {
          removeFixture(proj);
        }
      }
    }

    // Copilot adapter targets.
    for (const [target, topologies] of [
      ["session-start", ["active", "idle"]],
      ["record-human-turn", ["active", "idle"]],
      ["guard-tool-call", ["active"]],
      ["post-tool-write", ["active"]],
      ["validate-state", ["active"]],
      ["continue-workflow", ["active", "idle"]],
    ] as Array<[string, Array<"active" | "idle">]>) {
      for (const topology of topologies) {
        const proj = makeProject("copilot", topology, `adapter-${target}-${topology}`);
        try {
          const payload = copilotPayload(proj, target, copilotFixtures);
          const argv = [
            process.execPath,
            `--config=${join(proj, ".aidlc", "tools", "aidlc-bunfig.toml")}`,
            "--no-env-file",
            join(proj, ".aidlc", "hooks", "aidlc-copilot-adapter.ts"),
            target === "post-tool-write" ? "post-tool" : target,
          ];
          entries.push(
            measure(
              `copilot adapter ${target} (${topology})`,
              "copilot-adapter",
              "adapter",
              {
                argv,
                cwd: proj,
                env: projectHookEnv(proj, { CLAUDE_PROJECT_DIR: proj, AIDLC_PROJECT_DIR: proj }),
                input: JSON.stringify(payload),
              },
              { harness: "copilot" },
            ),
          );
        } finally {
          removeFixture(proj);
        }
      }
    }

    // Scope next directives.
    for (const [harness, scope] of [
      ["claude", "express"],
      ["kiro", "feature"],
      ["copilot", "enterprise"],
    ] as Array<[Harness, string]>) {
      const proj = makeProject(harness, "active", `next-${scope}`);
      try {
        entries.push(
          measure(
            `next directive ${harness}/${scope}`,
            "scope-next",
            "next",
            {
              argv: projectOrchestrateArgv(proj, harness, ["next"]),
              cwd: proj,
              env: projectHookEnv(proj),
            },
            { harness, scope },
          ),
        );
      } finally {
        removeFixture(proj);
      }
    }
  } finally {
    for (const template of templates.values()) removeFixture(template);
  }

  writeOutputs(entries, generatedAt);
  console.log(`wrote ${entries.length} CI benchmark entries to ${OUT_DIR}`);
}

main();
