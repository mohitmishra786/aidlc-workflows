// Summarizes downloaded perf-baseline.yml artifacts into one cross-OS report.
//
// Expects artifacts extracted into perf-audit/local-raw/ci/<os>/ (bench.json,
// env.txt) and perf-audit/local-raw/tests/<os>/<test-name>/stdout.log.
// Writes perf-audit/results/ci-summary.{json,md}.

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./lib.ts";

const CI_DIR = join(REPO_ROOT, "perf-audit", "local-raw", "ci");
const TESTS_DIR = join(REPO_ROOT, "perf-audit", "local-raw", "tests");
const RESULTS_DIR = join(REPO_ROOT, "perf-audit", "results");

interface Stats {
  n: number;
  min: number;
  mean: number;
  p50: number;
  p95: number;
  max: number;
  stdev: number;
}

interface BenchEntry {
  name: string;
  group: string;
  runs: number;
  statusCounts: Record<string, number>;
  stats: Stats;
  stdoutBytes: number;
}

interface BenchFile {
  generatedAt: string;
  tag: string;
  bun: string;
  platform: string;
  nodePlatform: string;
  runs: number;
  entries: BenchEntry[];
}

interface TestSummary {
  name: string;
  status: string;
  result: string;
  testFiles: number | null;
  failedFiles: number | null;
  assertions: number | null;
  failedAssertions: number | null;
  cases: number | null;
  skippedCases: number | null;
  bunMs: number | null;
}

interface OsSummary {
  os: string;
  env: Record<string, string>;
  bench: BenchFile | null;
  tests: TestSummary[];
}

function readEnv(path: string): Record<string, string> {
  if (!existsSync(path)) return {};
  const env: Record<string, string> = {};
  for (const line of readFileSync(path, "utf-8").split(/\r?\n/)) {
    const idx = line.indexOf("=");
    if (idx > 0) env[line.slice(0, idx)] = line.slice(idx + 1);
  }
  return env;
}

function numberAfter(text: string, label: string): number | null {
  const match = text.match(new RegExp(`^${label}: (\\d+)$`, "m"));
  return match ? Number(match[1]) : null;
}

function parseTest(name: string, stdout: string): TestSummary {
  const resultMatch = stdout.match(/^RESULT: (\w+)$/m);
  const doneMatch = stdout.match(/^=== DONE \S+ \((\w+)\) ===$/m);
  const bunMatch = stdout.match(/^Ran \d+ tests across \d+ files?\. \[([\d.]+)ms\]$/m);
  return {
    name,
    status: doneMatch ? doneMatch[1] : "UNKNOWN",
    result: resultMatch ? resultMatch[1] : "UNKNOWN",
    testFiles: numberAfter(stdout, "Test files"),
    failedFiles: numberAfter(stdout, "Failed files"),
    assertions: numberAfter(stdout, "Total assertions"),
    failedAssertions: numberAfter(stdout, "Failed assertions"),
    cases: numberAfter(stdout, "Executed test cases"),
    skippedCases: numberAfter(stdout, "Skipped test cases"),
    bunMs: bunMatch ? Number(bunMatch[1]) : null,
  };
}

function loadOs(os: string): OsSummary {
  const ciOs = join(CI_DIR, os);
  const benchPath = join(ciOs, "bench.json");
  const bench = existsSync(benchPath)
    ? (JSON.parse(readFileSync(benchPath, "utf-8")) as BenchFile)
    : null;
  const env = readEnv(join(ciOs, "env.txt"));
  const tests: TestSummary[] = [];
  const testsOs = join(TESTS_DIR, os);
  if (existsSync(testsOs)) {
    for (const entry of readdirSync(testsOs, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const stdoutPath = join(testsOs, entry.name, "stdout.log");
      if (!existsSync(stdoutPath)) continue;
      tests.push(parseTest(entry.name, readFileSync(stdoutPath, "utf-8")));
    }
  }
  tests.sort((a, b) => a.name.localeCompare(b.name));
  return { os, env, bench, tests };
}

function escapeCell(value: string): string {
  return value.replace(/\|/g, "\\|");
}

function entry(map: Map<string, BenchEntry>, name: string): BenchEntry | null {
  return map.get(name) ?? null;
}

function fmt(value: number | null | undefined, digits = 3): string {
  return value == null ? "-" : value.toFixed(digits);
}

function main(): void {
  const osNames = existsSync(CI_DIR)
    ? readdirSync(CI_DIR, { withFileTypes: true })
        .filter(
          (d) =>
            d.isDirectory() &&
            existsSync(join(CI_DIR, d.name, "bench.json")) &&
            existsSync(join(CI_DIR, d.name, "env.txt")),
        )
        .map((d) => d.name)
        .sort()
    : [];
  const summaries = osNames.map(loadOs);
  const generatedAt = new Date().toISOString();
  writeFileSync(
    join(RESULTS_DIR, "ci-summary.json"),
    `${JSON.stringify({ generatedAt, oses: summaries }, null, 2)}\n`,
    "utf-8",
  );

  const lines: string[] = [];
  lines.push("# Three-OS CI parity summary (Bun 1.4.4)");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push("");
  lines.push("Parsed from downloaded workflow artifacts under `perf-audit/local-raw/ci/` and `perf-audit/local-raw/tests/`.");
  lines.push("");

  lines.push("## Runner environments");
  lines.push("");
  lines.push("| OS tag | runner_os | runner_arch | runner_image | bun | git |");
  lines.push("|---|---|---|---|---|---|");
  for (const s of summaries) {
    const e = s.env;
    lines.push(
      `| ${s.os} | ${e.runner_os ?? "-"} | ${e.runner_arch ?? "-"} | ${e.runner_image ?? "-"} | ${e.bun ?? s.bench?.bun ?? "-"} | ${e.git ?? "-"} |`,
    );
  }
  lines.push("");

  lines.push("## Key benchmark p50 ms by OS");
  lines.push("");
  const keyNames = [
    "bun --version",
    "bun noop.ts",
    "claude hook fold-usage (active)",
    "claude hook record-human-turn (active)",
    "claude hook record-human-turn (idle)",
    "claude hook session-start (active)",
    "claude hook continue-workflow (active)",
    "claude hook continue-workflow (idle)",
    "kiro adapter session-start (active)",
    "kiro adapter verb-intercept (active)",
    "kiro adapter verb-intercept (idle)",
    "kiro adapter continue-workflow (active)",
    "kiro adapter continue-workflow (idle)",
    "copilot adapter session-start (active)",
    "copilot adapter record-human-turn (active)",
    "copilot adapter record-human-turn (idle)",
    "copilot adapter continue-workflow (active)",
    "copilot adapter continue-workflow (idle)",
    "next directive claude/express",
    "next directive kiro/feature",
    "next directive copilot/enterprise",
  ];
  const maps = summaries.map(
    (s) => new Map((s.bench?.entries ?? []).map((e) => [e.name, e] as const)),
  );
  lines.push(`| Benchmark | ${summaries.map((s) => s.os).join(" | ")} |`);
  lines.push(`|---|${summaries.map(() => "---:").join("|")}|`);
  for (const name of keyNames) {
    const cells = maps.map((m) => {
      const e = entry(m, name);
      if (!e) return "-";
      const statuses = Object.entries(e.statusCounts)
        .map(([code, count]) => `${code}×${count}`)
        .join(",");
      const nonZero = Object.keys(e.statusCounts).some((code) => code !== "0");
      return `${fmt(e.stats.p50)} (stdout ${e.stdoutBytes} B${nonZero ? `, status ${statuses}` : ""})`;
    });
    lines.push(`| ${escapeCell(name)} | ${cells.join(" | ")} |`);
  }
  lines.push("");

  lines.push("## Selected deterministic tests by OS");
  lines.push("");
  const testNames = [...new Set(summaries.flatMap((s) => s.tests.map((t) => t.name)))].sort();
  lines.push(`| Test | ${summaries.map((s) => s.os).join(" | ")} |`);
  lines.push(`|---|${summaries.map(() => "---").join("|")}|`);
  for (const name of testNames) {
    const cells = summaries.map((s) => {
      const t = s.tests.find((x) => x.name === name);
      if (!t) return "MISSING";
      return `${t.status} (cases ${t.cases ?? "-"}, assertions ${t.assertions ?? "-"}, failed ${t.failedAssertions ?? "-"}${t.bunMs != null ? `, bun ${fmt(t.bunMs, 0)} ms` : ""})`;
    });
    lines.push(`| \`${name}\` | ${cells.join(" | ")} |`);
  }
  lines.push("");

  lines.push("## Differences and failures");
  lines.push("");
  for (const s of summaries) {
    const failedTests = s.tests.filter((t) => t.status !== "PASS" || t.result !== "PASS");
    const nonZeroBench = (s.bench?.entries ?? []).filter((e) =>
      Object.keys(e.statusCounts).some((code) => code !== "0"),
    );
    lines.push(`### ${s.os}`);
    lines.push("");
    lines.push(
      `- Tests passed: ${s.tests.filter((t) => t.status === "PASS" && t.result === "PASS").length}/${s.tests.length}; failed: ${failedTests.length}.`,
    );
    lines.push(
      `- Benchmark entries with a nonzero status: ${nonZeroBench.length === 0 ? "none" : nonZeroBench.map((e) => `${e.name} (${Object.keys(e.statusCounts).join(",")})`).join("; ")}.`,
    );
    lines.push("");
  }

  writeFileSync(join(RESULTS_DIR, "ci-summary.md"), lines.join("\n"), "utf-8");
  console.log(`wrote ci-summary for ${summaries.length} OS tags`);
}

main();
