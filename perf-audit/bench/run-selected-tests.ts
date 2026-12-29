// Deterministic selected-test runner for the Phase-0 baseline.
//
// Runs each selected file through the repository's official runner with
// --no-llm, captures wall time and the runner summary, copies verbose logs
// into perf-audit/local-raw/tests/<tag>/, and writes
// perf-audit/results/tests-<tag>.{json,md}.
//
// Usage:
//   bun perf-audit/bench/run-selected-tests.ts
//   PERF_CI_TAG=ubuntu-latest bun perf-audit/bench/run-selected-tests.ts
//   bun perf-audit/bench/run-selected-tests.ts --only "t-kiro|kiro-ide"

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const REPO_ROOT = join(import.meta.dir, "..", "..");
const RESULTS_DIR = join(REPO_ROOT, "perf-audit", "results");
const TAG = process.env.PERF_CI_TAG ?? process.env.PERF_TEST_TAG ?? "local";
const OUT_DIR = join(REPO_ROOT, "perf-audit", "local-raw", "tests", TAG);

interface SelectedTest {
  tier: "unit" | "integration";
  file: string;
}

// Chosen to cover Kiro, Kiro IDE, Copilot, usage, guard matrix, and
// representative scope runs without running the whole suite. Files excluded
// for duration (see results/tests-<tag>.md) stay covered by full-suite CI.
const SELECTED: SelectedTest[] = [
  { tier: "unit", file: "t-kiro-hooks-off.test.ts" },
  { tier: "unit", file: "t-kiro-hook-exit-code.test.ts" },
  { tier: "unit", file: "t-kiro-ide-hook-front-gate.test.ts" },
  { tier: "unit", file: "t147-kiro-hook-adapter.test.ts" },
  { tier: "unit", file: "t250-copilot-adapter-security.test.ts" },
  { tier: "unit", file: "t-copilot-directive-budget.test.ts" },
  { tier: "unit", file: "t267-usage.test.ts" },
  { tier: "unit", file: "t271-usage-tracking-kill-switch.test.ts" },
  { tier: "integration", file: "t-scope-host-kiro.test.ts" },
  { tier: "integration", file: "t-scope-host-copilot.test.ts" },
  { tier: "integration", file: "t-scope-host-kiro-ide.test.ts" },
  { tier: "integration", file: "t-scope-run-express.test.ts" },
  { tier: "integration", file: "t-scope-run-feature.test.ts" },
  { tier: "integration", file: "t-guard-matrix-composed.test.ts" },
];

interface Summary {
  result: string;
  passLine: string | null;
  failLine: string | null;
  testFiles: number | null;
  failedFiles: number | null;
  totalAssertions: number | null;
  failedAssertions: number | null;
  executedTestCases: number | null;
  skippedTestCases: number | null;
  skippedFiles: number | null;
}

interface TestResult {
  tier: string;
  file: string;
  status: "PASS" | "FAIL" | "TIMEOUT" | "ERROR";
  exitCode: number | null;
  signal: string | null;
  wallMs: number;
  wallSeconds: number;
  command: string[];
  summary: Summary;
  stdoutLog: string;
  runnerLogs: string | null;
  stdoutTail: string[];
  errorMessage: string | null;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseNumber(text: string, label: string): number | null {
  const match = text.match(new RegExp(`^${label}: (\\d+)$`, "m"));
  return match ? Number(match[1]) : null;
}

function parseSummary(stdout: string): Summary {
  const resultMatch = stdout.match(/^RESULT: (\w+)$/m);
  const passMatch = stdout.match(/^\s*(\d+ pass)$/m);
  const failMatch = stdout.match(/^\s*(\d+ fail)$/m);
  return {
    result: resultMatch ? resultMatch[1] : "UNKNOWN",
    passLine: passMatch ? passMatch[1] : null,
    failLine: failMatch ? failMatch[1] : null,
    testFiles: parseNumber(stdout, "Test files"),
    failedFiles: parseNumber(stdout, "Failed files"),
    totalAssertions: parseNumber(stdout, "Total assertions"),
    failedAssertions: parseNumber(stdout, "Failed assertions"),
    executedTestCases: parseNumber(stdout, "Executed test cases"),
    skippedTestCases: parseNumber(stdout, "Skipped test cases"),
    skippedFiles: parseNumber(stdout, "Skipped files"),
  };
}

function listLogDirs(): Set<string> {
  const dir = join(REPO_ROOT, "tests", "logs");
  if (!existsSync(dir)) return new Set();
  return new Set(
    readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(dir, entry.name)),
  );
}

function copyRunnerLogs(before: Set<string>, destination: string): string | null {
  const dir = join(REPO_ROOT, "tests", "logs");
  if (!existsSync(dir)) return null;
  const added = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(dir, entry.name))
    .filter((path) => !before.has(path));
  if (added.length === 0) return null;
  const target = join(destination, "runner-logs");
  mkdirSync(target, { recursive: true });
  for (const source of added) {
    cpSync(source, join(target, basename(source)), {
      recursive: true,
    });
    rmSync(source, { recursive: true, force: true });
  }
  return relative(REPO_ROOT, target);
}

function runOne(test: SelectedTest): TestResult {
  const name = test.file.replace(/\.test\.ts$/, "");
  const testOutDir = join(OUT_DIR, name);
  mkdirSync(testOutDir, { recursive: true });
  const argv = [
    process.execPath,
    "tests/run-tests.ts",
    `--${test.tier}`,
    "--filter",
    `^${escapeRegex(test.file)}$`,
    "--no-llm",
    "--verbose",
  ];
  const before = listLogDirs();
  const started = performance.now();
  const res = spawnSync(argv[0], argv.slice(1), {
    cwd: REPO_ROOT,
    encoding: "utf-8",
    timeout: 2_400_000,
    maxBuffer: 128 * 1024 * 1024,
    env: { ...process.env, FORCE_COLOR: "0", NO_COLOR: "1" },
  });
  const wallMs = performance.now() - started;
  const stdout = typeof res.stdout === "string" ? res.stdout : "";
  const stderr = typeof res.stderr === "string" ? res.stderr : "";
  const stdoutPath = join(testOutDir, "stdout.log");
  writeFileSync(stdoutPath, `${stdout}\n--- STDERR ---\n${stderr}`, "utf-8");
  const runnerLogs = copyRunnerLogs(before, testOutDir);
  const summary = parseSummary(stdout);
  const timedOut = res.error != null && (res.error as NodeJS.ErrnoException).code === "ETIMEDOUT";
  const status: TestResult["status"] = timedOut
    ? "TIMEOUT"
    : res.status === 0 && summary.result === "PASS"
      ? "PASS"
      : res.status === 0 && summary.result === "UNKNOWN"
        ? "PASS"
        : "FAIL";
  return {
    tier: test.tier,
    file: test.file,
    status,
    exitCode: res.status,
    signal: res.signal,
    wallMs: Math.round(wallMs),
    wallSeconds: Math.round(wallMs / 10) / 100,
    command: argv.slice(1),
    summary,
    stdoutLog: relative(REPO_ROOT, stdoutPath),
    runnerLogs,
    stdoutTail: stdout.trim().split("\n").slice(-25),
    errorMessage: res.error?.message ?? null,
  };
}

function writeReports(results: TestResult[]): void {
  mkdirSync(RESULTS_DIR, { recursive: true });
  const generatedAt = new Date().toISOString();
  const totalWallMs = results.reduce((n, r) => n + r.wallMs, 0);
  const payload = {
    generatedAt,
    tag: TAG,
    bun: Bun.version,
    platform: `${process.platform}/${process.arch}`,
    selection: SELECTED,
    totalWallMs,
    results,
  };
  writeFileSync(
    join(RESULTS_DIR, `tests-${TAG}.json`),
    `${JSON.stringify(payload, null, 2)}\n`,
    "utf-8",
  );

  const lines: string[] = [];
  lines.push(`# Selected deterministic tests (${TAG})`);
  lines.push("");
  lines.push(
    `Generated: ${generatedAt} — Bun ${Bun.version}, ${process.platform}/${process.arch}.`,
  );
  lines.push("");
  lines.push(
    `Total wall time across ${results.length} files: ${(totalWallMs / 1000).toFixed(1)} s.`,
  );
  lines.push("");
  lines.push("| Tier | Test file | Status | Wall s | Test files | Failed files | Cases | Assertions | Failed assertions | Skipped | Logs |");
  lines.push("|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|");
  for (const r of results) {
    const s = r.summary;
    lines.push(
      `| ${r.tier} | \`${r.file}\` | ${r.status} | ${r.wallSeconds.toFixed(2)} | ${s.testFiles ?? "-"} | ${s.failedFiles ?? "-"} | ${s.executedTestCases ?? "-"} | ${s.totalAssertions ?? "-"} | ${s.failedAssertions ?? "-"} | ${s.skippedTestCases ?? "-"} | \`${r.stdoutLog}\` |`,
    );
  }
  lines.push("");
  const failures = results.filter((r) => r.status !== "PASS");
  if (failures.length === 0) {
    lines.push("All selected test files passed.");
  } else {
    lines.push(`## Failures (${failures.length})`);
    lines.push("");
    for (const r of failures) {
      lines.push(`### ${r.file}`);
      lines.push("");
      lines.push(`- Status: ${r.status}, exit ${r.exitCode}, signal ${r.signal ?? "none"}`);
      if (r.errorMessage) lines.push(`- Error: ${r.errorMessage}`);
      lines.push("```");
      lines.push(...r.stdoutTail);
      lines.push("```");
      lines.push("");
    }
  }
  lines.push("");
  lines.push("## Selection notes");
  lines.push("");
  lines.push(
    "Files intentionally excluded from this selected run because of their weight in the repository's timing tables (they remain in full-suite CI): `t249-copilot-adapter.test.ts` (~957 s), `t-guard-matrix-classic.test.ts` (~1030 s), `t-guard-matrix-plan-edit.test.ts` (~479 s), `t-scope-run-enterprise.test.ts` (~566 s), and the live/e2e tiers.",
  );
  lines.push("");
  writeFileSync(join(RESULTS_DIR, `tests-${TAG}.md`), lines.join("\n"), "utf-8");
}

function main(): void {
  const onlyIndex = process.argv.indexOf("--only");
  const onlyPattern = onlyIndex >= 0 ? new RegExp(process.argv[onlyIndex + 1]) : null;
  const selected = onlyPattern
    ? SELECTED.filter((test) => onlyPattern.test(test.file))
    : SELECTED;
  mkdirSync(OUT_DIR, { recursive: true });
  const results: TestResult[] = [];
  for (const test of selected) {
    process.stdout.write(`Running ${test.tier} ${test.file} ... `);
    const result = runOne(test);
    results.push(result);
    const s = result.summary;
    process.stdout.write(
      `${result.status} (${result.wallSeconds.toFixed(1)} s, cases ${s.executedTestCases ?? "?"}, assertions ${s.totalAssertions ?? "?"}, failed ${s.failedAssertions ?? "?"})\n`,
    );
    writeReports(results);
  }
  writeReports(results);
  const failed = results.filter((result) => result.status !== "PASS");
  process.stdout.write(
    `Done: ${results.length - failed.length}/${results.length} passed, ${(results.reduce((n, r) => n + r.wallMs, 0) / 1000).toFixed(1)} s total.\n`,
  );
  if (failed.length > 0) process.exitCode = 1;
}

main();
