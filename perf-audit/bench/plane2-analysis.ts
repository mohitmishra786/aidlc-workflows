// Plane-2 deterministic analysis: directive prompt-cache prefix hazards and
// per-harness token-usage ledger production. No live model or network call.
// Evidence: perf-audit/local-raw/reports/plane2.json + perf-audit/results/plane2.md

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  cloneFixture,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  ensureDirs,
  type Harness,
  HARNESSES,
  projectEngineArgv,
  projectHookEnv,
  rawPath,
  readJson,
  removeFixture,
  REPO_ROOT,
  round,
  runOnce,
  writeJson,
  writeReport,
} from "./lib.ts";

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

function commonPrefix(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  let i = 0;
  while (i < n && a.charCodeAt(i) === b.charCodeAt(i)) i++;
  return i;
}

function readPayloadFixture(harness: "kiro" | "copilot"): Record<string, Record<string, unknown>> {
  return readJson<Record<string, Record<string, unknown>>>(
    join(REPO_ROOT, "tests", "fixtures", `${harness}-hook-payloads`, "payloads.json"),
  );
}

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(p));
    else if (entry.isFile()) out.push(p);
  }
  return out.sort();
}

function countOccurrences(text: string, needle: string): number {
  let count = 0;
  let index = 0;
  while ((index = text.indexOf(needle, index)) >= 0) {
    count++;
    index += needle.length;
  }
  return count;
}

interface DirectiveRow {
  harness: Harness;
  scope: string;
  stage: string;
  hop: number;
  bytes: number;
  status: number;
  stdout: string;
}

function cacheAnalysis(payloads: Record<string, any>): Record<string, unknown> {
  const rows = readFileSync(rawPath("reports", "directives.jsonl"), "utf-8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line) as DirectiveRow);
  const scopes = payloads.scopes as Record<string, string[]>;
  const prefixes: Array<Record<string, unknown>> = [];
  for (const harness of HARNESSES) {
    for (const scope of Object.keys(scopes)) {
      const firstHops = rows
        .filter((r) => r.harness === harness && r.scope === scope && r.hop === 0)
        .sort((a, b) => scopes[scope].indexOf(a.stage) - scopes[scope].indexOf(b.stage));
      const pairs = [];
      for (let i = 1; i < firstHops.length; i++) {
        const prev = firstHops[i - 1];
        const cur = firstHops[i];
        const chars = commonPrefix(prev.stdout, cur.stdout);
        pairs.push({
          from: prev.stage,
          to: cur.stage,
          commonPrefixChars: chars,
          commonPrefixBytes: Buffer.byteLength(cur.stdout.slice(0, chars), "utf-8"),
          shorterBytes: cur.bytes,
          pct: round((chars / Math.min(prev.stdout.length, cur.stdout.length)) * 100, 2),
        });
      }
      let globalLcp = firstHops.length > 0 ? firstHops[0].stdout : "";
      for (const row of firstHops) {
        const n = commonPrefix(globalLcp, row.stdout);
        globalLcp = globalLcp.slice(0, n);
      }
      const firstKeys: Record<string, number> = {};
      const hashes = new Set<string>();
      for (const row of firstHops) {
        hashes.add(Bun.hash(row.stdout).toString(16));
        try {
          const parsed = JSON.parse(row.stdout) as Record<string, unknown>;
          const firstKey = Object.keys(parsed)[0] ?? "(none)";
          firstKeys[firstKey] = (firstKeys[firstKey] ?? 0) + 1;
        } catch {
          firstKeys["(parse-error)"] = (firstKeys["(parse-error)"] ?? 0) + 1;
        }
      }
      const sortedPairs = [...pairs].sort((a, b) => b.commonPrefixChars - a.commonPrefixChars);
      prefixes.push({
        harness,
        scope,
        firstHops: firstHops.length,
        uniqueFirstHops: hashes.size,
        firstKeys,
        globalLongestCommonPrefixChars: globalLcp.length,
        globalLongestCommonPrefixBytes: Buffer.byteLength(globalLcp, "utf-8"),
        globalLongestCommonPrefixPreview: globalLcp.slice(0, 80),
        adjacentPairs: pairs.length,
        medianCommonPrefixChars: pairs.length
          ? [...pairs].sort((a, b) => a.commonPrefixChars - b.commonPrefixChars)[Math.floor(pairs.length / 2)].commonPrefixChars
          : 0,
        maxCommonPrefixChars: sortedPairs[0]?.commonPrefixChars ?? 0,
        maxPairExample: sortedPairs[0] ?? null,
        minPairExample: sortedPairs.at(-1) ?? null,
        pairs,
      });
    }
  }
  return {
    startupPayload: payloads.startupPayload,
    ruleBundles: payloads.ruleBundles,
    prefixes,
  };
}

function buildKiroPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): Record<string, unknown> {
  const withCwd = (key: string, extra: Record<string, unknown> = {}): Record<string, unknown> => {
    const value = fixtures[key];
    if (!value) throw new Error(`missing kiro payload fixture ${key}`);
    return { ...value, cwd: proj, session_id: KIRO_SESSION, transcript_path: join(proj, "transcript.jsonl"), ...extra };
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
    case "state-transition-guard":
      return withCwd("preToolUse_shell", {
        tool_input: { __tool_use_purpose: "Run the step AI-DLC named", command: "echo hello" },
      });
    case "review-freeze":
      return withCwd("preToolUse_shell", {
        tool_name: "write",
        tool_tags: ["write", "@builtin"],
        tool_input: { __tool_use_purpose: "Write the stage's file", command: "create", path: join(proj, "src", "app.ts"), content: "x\n" },
      });
    case "deliver-stage-rules":
    case "plan-approval-guard":
      return withCwd("preToolUse_invoke_sub_agent");
    case "audit-and-sensors":
      return withCwd("postToolUse_write", {
        tool_name: "write",
        tool_tags: ["write", "@builtin"],
        tool_input: { __tool_use_purpose: "Write the stage's file", command: "create", path: doc, content: "# Requirements\n" },
        tool_response: { items: [{ Text: `Successfully created ${doc} (3 lines).` }] },
      });
    case "rebuild-stage-graph":
      return withCwd("postToolUse_shell", {
        tool_input: { __tool_use_purpose: "Run the step AI-DLC named", command: "echo hello" },
      });
    case "sync-workflow-state":
      return withCwd("postToolUse_todo_complete");
    case "log-subagent":
      return withCwd("postToolUse_subagent");
    case "continue-workflow":
      return withCwd("stop", { assistant_response: "DONE" });
    default:
      throw new Error(`unknown kiro target ${target}`);
  }
}

function buildCopilotPayload(
  proj: string,
  target: string,
  fixtures: Record<string, Record<string, unknown>>,
): Record<string, unknown> {
  const withProj = (key: string, extra: Record<string, unknown> = {}): Record<string, unknown> => {
    const value = fixtures[key];
    if (!value) throw new Error(`missing copilot payload fixture ${key}`);
    return { ...value, cwd: proj, transcript_path: join(proj, "transcript.jsonl"), ...extra };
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
        transcript_path: join(proj, "transcript.jsonl"),
        tool_name: "Write",
        tool_input: { path: doc, file_text: "# Requirements\n" },
        tool_result: { result_type: "success", text_result_for_llm: `Created file ${doc}` },
      };
    case "post-tool-bash":
      return withProj("postToolUse_bash", {
        session_id: COPILOT_SESSION,
        tool_input: { command: "echo hello" },
        tool_result: { result_type: "success", text_result_for_llm: "hello\n<shellId: 0 completed with exit code 0>" },
      });
    case "validate-state":
      return {
        hook_event_name: "PreCompact",
        session_id: COPILOT_SESSION,
        timestamp: "2026-01-01T00:00:00.000Z",
        cwd: proj,
        transcript_path: join(proj, "transcript.jsonl"),
        trigger: "manual",
        custom_instructions: "",
      };
    case "subagent-start":
      return withProj("subagentStart", {
        sessionId: COPILOT_SESSION,
        timestamp: 1767225600000,
        agentName: "aidlc-developer-agent",
        agentDisplayName: "aidlc-developer-agent",
        agentDescription: "The aidlc-developer-agent.",
      });
    case "log-subagent":
      return withProj("subagentStop", { session_id: COPILOT_SESSION });
    case "continue-workflow":
      return withProj("stop", { session_id: COPILOT_SESSION, stop_hook_active: false });
    default:
      throw new Error(`unknown copilot target ${target}`);
  }
}

function ledgerTrace(harness: Harness, fixture: string): Record<string, unknown> {
  const sessionPrefix = harness === "claude" ? CLAUDE_SESSION : harness === "kiro" ? KIRO_SESSION : COPILOT_SESSION;
  const payload = (event: string, extra: Record<string, unknown> = {}): string =>
    JSON.stringify({
      session_id: sessionPrefix,
      cwd: fixture,
      transcript_path: join(fixture, "transcript.jsonl"),
      hook_event_name: event,
      ...extra,
    });
  const steps: Array<Record<string, unknown>> = [];
  const record = (name: string, argv: string[], input: string, env: NodeJS.ProcessEnv): void => {
    const res = runOnce({ argv, cwd: fixture, env, input, timeoutMs: 120_000 });
    steps.push({
      name,
      argv: argv.map((part) => part.replaceAll(fixture, "<fixture>")),
      status: res.status,
      ms: round(res.ms, 2),
      stdoutBytes: Buffer.byteLength(res.stdout, "utf-8"),
      stderrBytes: Buffer.byteLength(res.stderr, "utf-8"),
      stdoutPreview: res.stdout.slice(0, 160),
      stderrPreview: res.stderr.slice(0, 160),
    });
  };

  writeFileSync(join(fixture, "transcript.jsonl"), `${TRANSCRIPT_ROW}\n`, "utf-8");

  if (harness === "claude") {
    const env = projectHookEnv(fixture);
    const hook = (name: string) => projectEngineArgv(fixture, "claude", ["engine", "hook", name]);
    record("session-start", hook("session-start"), payload("SessionStart", { source: "startup" }), env);
    record(
      "fold-usage",
      hook("fold-usage"),
      payload("PreToolUse", { tool_name: "Read", tool_input: { file_path: join(fixture, "README.md") } }),
      env,
    );
    record("continue-workflow", hook("continue-workflow"), payload("Stop", { stop_hook_active: false }), env);
  } else if (harness === "kiro") {
    const env = projectHookEnv(fixture, { KIRO_SESSION_ID: KIRO_SESSION });
    const fixtures = readPayloadFixture("kiro");
    const targets = [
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
    for (const target of targets) {
      record(
        `adapter:${target}`,
        projectEngineArgv(fixture, "kiro", ["engine", "adapter", "kiro", target]),
        JSON.stringify(buildKiroPayload(fixture, target, fixtures)),
        env,
      );
    }
  } else {
    const env = projectHookEnv(fixture, { CLAUDE_PROJECT_DIR: fixture, AIDLC_PROJECT_DIR: fixture });
    const fixtures = readPayloadFixture("copilot");
    const composites = [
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
    for (const composite of composites) {
      const target =
        composite === "post-tool-write" || composite === "post-tool-bash" ? "post-tool" : composite;
      const argv = [
        process.execPath,
        `--config=${join(fixture, ".aidlc", "tools", "aidlc-bunfig.toml")}`,
        "--no-env-file",
        join(fixture, ".aidlc", "hooks", "aidlc-copilot-adapter.ts"),
        target,
      ];
      record(
        `adapter:${composite}`,
        argv,
        JSON.stringify(buildCopilotPayload(fixture, composite, fixtures)),
        env,
      );
    }
  }

  const sessionsDir = join(fixture, "aidlc", ".aidlc-engine", "sessions");
  const files = walkFiles(sessionsDir).map((file) => ({
    path: relative(fixture, file),
    bytes: statSync(file).size,
  }));
  const ledgerPath = join(sessionsDir, "usage-ledger.json");
  let ledger: Record<string, unknown> | null = null;
  if (existsSync(ledgerPath)) {
    const raw = readFileSync(ledgerPath, "utf-8");
    const parsed = JSON.parse(raw) as Record<string, any>;
    ledger = {
      path: relative(fixture, ledgerPath),
      bytes: Buffer.byteLength(raw, "utf-8"),
      schemaVersion: parsed.schemaVersion ?? parsed.version ?? null,
      topLevelKeys: Object.keys(parsed),
      workflowKeys: parsed.workflows ? Object.keys(parsed.workflows) : [],
      sessionKeys: parsed.sessions ? Object.keys(parsed.sessions) : [],
      cursorFiles: parsed.cursors ? Object.keys(parsed.cursors) : [],
    };
  }
  return {
    harness,
    transcriptPathWritten: "transcript.jsonl",
    steps,
    sessionsFiles: files,
    usageLedgerExists: existsSync(ledgerPath),
    ledger,
  };
}

function wiringEvidence(): Record<string, unknown> {
  const files: Record<Harness, string> = {
    claude: join(REPO_ROOT, "dist", "claude", ".claude", "settings.json"),
    kiro: join(REPO_ROOT, "dist", "kiro", ".kiro", "agents", "aidlc.json"),
    copilot: join(REPO_ROOT, "dist", "copilot", ".github", "hooks", "aidlc.json"),
  };
  const out: Record<string, unknown> = {};
  for (const harness of HARNESSES) {
    const text = readFileSync(files[harness], "utf-8");
    out[harness] = {
      wiringFile: relative(REPO_ROOT, files[harness]),
      foldUsageOccurrences: countOccurrences(text, "fold-usage"),
      wireTextLength: text.length,
    };
  }
  // Confirm adapters have no fold-usage target either.
  const adapterEvidence: Record<string, unknown> = {};
  for (const harness of ["kiro", "copilot"] as const) {
    const root = harness === "kiro"
      ? join(REPO_ROOT, "dist", "kiro", ".kiro", "hooks")
      : join(REPO_ROOT, "dist", "copilot", ".aidlc", "hooks");
    const adapterFiles = walkFiles(root).filter((file) => file.includes("adapter"));
    adapterEvidence[harness] = adapterFiles.map((file) => ({
      file: relative(REPO_ROOT, file),
      foldUsageOccurrences: countOccurrences(readFileSync(file, "utf-8"), "fold-usage"),
    }));
  }
  out.adapterFiles = adapterEvidence;
  return out;
}

function main(): void {
  ensureDirs();
  const generatedAt = new Date().toISOString();
  const payloads = readJson<Record<string, any>>(rawPath("reports", "payloads.json"));
  const cache = cacheAnalysis(payloads);

  const wiring = wiringEvidence();
  const trace: Record<string, unknown> = {};
  const templateForHarness: Record<Harness, string> = {
    claude: createFixtureProject("claude", { stage: "requirements-analysis", scope: "feature", name: "plane2-template" }),
    kiro: createFixtureProject("kiro", { stage: "requirements-analysis", scope: "feature", name: "plane2-template" }),
    copilot: createFixtureProject("copilot", { stage: "requirements-analysis", scope: "feature", name: "plane2-template" }),
  };
  try {
    for (const harness of HARNESSES) {
      const fixture = rawPath("fixtures", "work", `plane2-${harness}-${Date.now()}`);
      cloneFixture(templateForHarness[harness], fixture);
      try {
        trace[harness] = ledgerTrace(harness, fixture);
        console.log(
          `usage trace ${harness}: ledger=${(trace[harness] as any).usageLedgerExists} steps=${(trace[harness] as any).steps.length}`,
        );
      } finally {
        removeFixture(fixture);
      }
    }
  } finally {
    for (const harness of HARNESSES) removeFixture(templateForHarness[harness]);
  }

  const report = {
    generatedAt,
    bun: Bun.version,
    platform: `${process.platform}/${process.arch}`,
    cache,
    usageWiring: wiring,
    usageTrace: trace,
  };
  writeJson(rawPath("reports", "plane2.json"), report);

  const lines: string[] = [];
  lines.push("# Plane-2 deterministic analysis");
  lines.push("");
  lines.push(`Generated: ${generatedAt} — Bun ${Bun.version}, ${process.platform}/${process.arch}. No live model or network call.`);
  lines.push("");
  lines.push("## Prompt-cache prefix hazards (first-hop `next` directives)");
  lines.push("");
  lines.push("A directive is the JSON stdout of `aidlc-orchestrate.ts next`. Prompt-cache reuse across stage turns requires an identical leading prefix.");
  lines.push("");
  lines.push("| Harness | Scope | First hops | Unique | First JSON key | Global LCP chars | Adjacent median prefix chars | Adjacent max chars |");
  lines.push("|---|---|---:|---:|---|---:|---:|---:|");
  for (const p of cache.prefixes as Array<Record<string, any>>) {
    lines.push(
      `| ${p.harness} | ${p.scope} | ${p.firstHops} | ${p.uniqueFirstHops} | ${Object.keys(p.firstKeys).join(", ")} | ${p.globalLongestCommonPrefixChars} | ${p.medianCommonPrefixChars} | ${p.maxCommonPrefixChars} |`,
    );
  }
  lines.push("");
  lines.push("Per-harness startup instruction payload (root instruction + skills + rules):");
  lines.push("");
  lines.push("| Harness | Root bytes | Skill bytes | Rules bytes | Extra bytes | Total bytes |");
  lines.push("|---|---:|---:|---:|---:|---:|");
  for (const harness of HARNESSES) {
    const s = (cache.startupPayload as any)[harness];
    const extra = (s.extra as Array<{ bytes: number }>).reduce((n, e) => n + e.bytes, 0);
    lines.push(
      `| ${harness} | ${s.rootInstruction.bytes} | ${s.skillBytes} | ${s.rulesBytes} | ${extra} | ${s.rootInstruction.bytes + s.skillBytes + s.rulesBytes + extra} |`,
    );
  }
  lines.push("");
  lines.push("Rule-bundle variety (first hop with `rules_content` present):");
  lines.push("");
  lines.push("| Harness/scope | First hops | Distinct rule-bundle hashes |");
  lines.push("|---|---:|---:|");
  for (const [key, value] of Object.entries(cache.ruleBundles as Record<string, any>)) {
    lines.push(`| ${key} | ${value.count} | ${Object.keys(value.hashes).length} |`);
  }
  lines.push("");
  lines.push("Full pair-level prefix records and startup payload details are in `perf-audit/local-raw/reports/plane2.json`.");
  lines.push("");
  lines.push("## Token-usage ledger production");
  lines.push("");
  lines.push("Static wiring check:");
  lines.push("");
  lines.push("| Harness | Wiring file | `fold-usage` occurrences |");
  lines.push("|---|---|---:|");
  for (const harness of HARNESSES) {
    const w = (wiring as any)[harness];
    lines.push(`| ${harness} | \`${w.wiringFile}\` | ${w.foldUsageOccurrences} |`);
  }
  lines.push("");
  lines.push("Runtime lifecycle trace (active fixture, Claude-format transcript present on disk):");
  lines.push("");
  lines.push("| Harness | Steps run | Nonzero exits | `usage-ledger.json` | Other session files |");
  lines.push("|---|---:|---:|---|---|");
  for (const harness of HARNESSES) {
    const t = (trace as any)[harness];
    const nonzero = (t.steps as Array<{ status: number }>).filter((s) => s.status !== 0);
    const others = (t.sessionsFiles as Array<{ path: string }>).filter((f) => !f.path.endsWith("usage-ledger.json"));
    lines.push(
      `| ${harness} | ${t.steps.length} | ${nonzero.length}${nonzero.length ? ` (${nonzero.map((s) => s.name).join(", ")})` : ""} | ${t.usageLedgerExists ? "present" : "absent"} | ${others.length} files |`,
    );
  }
  lines.push("");
  for (const harness of HARNESSES) {
    const t = (trace as any)[harness];
    if (t.usageLedgerExists) {
      lines.push(`- **${harness} positive control**: ledger bytes ${t.ledger.bytes}, schemaVersion ${t.ledger.schemaVersion}, top-level keys ${t.ledger.topLevelKeys.join(", ")}, cursor files ${t.ledger.cursorFiles.length}.`);
    } else {
      lines.push(`- **${harness}**: no \`usage-ledger.json\`; session files after ${t.steps.length} lifecycle hooks: ${(t.sessionsFiles as Array<{ path: string }>).map((f) => `\`${f.path}\``).join(", ") || "(none)"}.`);
    }
  }
  lines.push("");
  lines.push("Step-level statuses, argument vectors, and session file inventories are in `perf-audit/local-raw/reports/plane2.json`.");
  lines.push("");
  lines.push("Ready-to-run live A/B commands (deferred; not executed here) are saved in `perf-audit/results/live-ab-commands.md`.");
  lines.push("");
  writeReport("plane2.md", lines.join("\n"));
  console.log("plane2 report written");
}

main();
