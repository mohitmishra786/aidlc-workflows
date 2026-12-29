// Microbenchmark of the atomic-read retry boundary on an absent file.
// Root-cause evidence for active record-human-turn / Kiro verb-intercept wait:
// readAtomicReplacedFileNoFollowOrThrow retries ENOENT 8 times (5ms*attempt).
// Evidence: perf-audit/local-raw/reports/read-retry.json + perf-audit/results/read-retry.md

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  readAtomicReplacedFileNoFollowOrThrow,
  readRegularFileNoFollowOrThrow,
} from "../../dist/claude/.claude/tools/aidlc-locks.ts";
import {
  ensureDirs,
  rawPath,
  removeFixture,
  round,
  summarize,
  writeJson,
  writeReport,
} from "./lib.ts";

function measure(name: string, iterations: number, fn: () => void): Record<string, unknown> {
  const samples: number[] = [];
  for (let i = 0; i < 3; i++) fn();
  const started = performance.now();
  let failures = 0;
  for (let i = 0; i < iterations; i++) {
    const t = performance.now();
    try {
      fn();
    } catch {
      failures++;
    }
    samples.push(performance.now() - t);
  }
  const total = performance.now() - started;
  const stats = summarize(samples);
  return {
    name,
    iterations,
    failures,
    totalMs: round(total, 2),
    perOpMs: {
      min: round(stats.min, 4),
      mean: round(stats.mean, 4),
      p50: round(stats.p50, 4),
      p95: round(stats.p95, 4),
      max: round(stats.max, 4),
    },
  };
}

function main(): void {
  ensureDirs();
  const dir = rawPath("fixtures", "work", `read-retry-${Date.now()}`);
  const existing = join(dir, "existing.json");
  const missing = join(dir, "missing.json");
  mkdirSync(dir, { recursive: true });
  writeFileSync(existing, JSON.stringify({ version: 1, pad: "x".repeat(2048) }));
  removeFixture(missing);

  const rows: Array<Record<string, unknown>> = [];
  rows.push(
    measure("readAtomicReplacedFileNoFollowOrThrow(existing)", 200, () => {
      readAtomicReplacedFileNoFollowOrThrow(existing, "existing");
    }),
  );
  rows.push(
    measure("readAtomicReplacedFileNoFollowOrThrow(missing) [retries ENOENT]", 10, () => {
      try {
        readAtomicReplacedFileNoFollowOrThrow(missing, "missing");
      } catch {
        /* expected absent */
      }
    }),
  );
  rows.push(
    measure("readRegularFileNoFollowOrThrow(missing) [single attempt]", 500, () => {
      try {
        readRegularFileNoFollowOrThrow(missing, "missing");
      } catch {
        /* expected absent */
      }
    }),
  );
  rows.push(
    measure("existsSync(missing)", 5000, () => {
      existsSync(missing);
    }),
  );

  const generatedAt = new Date().toISOString();
  const bun = Bun.version;
  writeJson(rawPath("reports", "read-retry.json"), {
    generatedAt,
    bun,
    platform: `${process.platform}/${process.arch}`,
    rows,
  });

  const lines: string[] = [];
  lines.push("# Atomic-read missing-file retry microbenchmark");
  lines.push("");
  lines.push(`Generated: ${generatedAt} — Bun ${bun}, ${process.platform}/${process.arch}.`);
  lines.push("");
  lines.push("Source boundary: `readAtomicReplacedFileNoFollowOrThrow` in `core/tools/aidlc-locks.ts` (materialized in `dist/claude/.claude/tools/aidlc-locks.ts`).");
  lines.push("");
  lines.push("| Operation | Iterations | Mean ms | p50 ms | p95 ms | Max ms |");
  lines.push("|---|---:|---:|---:|---:|---:|");
  for (const row of rows) {
    const per = row.perOpMs as Record<string, number>;
    lines.push(
      `| ${row.name} | ${row.iterations} | ${per.mean} | ${per.p50} | ${per.p95} | ${per.max} |`,
    );
  }
  lines.push("");
  lines.push("The 8-attempt backoff sum is 5*(1+2+3+4+5+6+7) = 140 ms per genuinely absent file.");
  lines.push("A Bun CPU profile of active `record-human-turn` shows 3 absent plan-approval runtime reads (~468 ms of `sleepSync`):");
  lines.push("");
  lines.push("- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readPlanApprovalLegacyRecoveryChallenge` (~162.8 ms)");
  lines.push("- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readProtectedQuestion` (~157.6 ms)");
  lines.push("- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readPlanApprovalChallenge` (~147.6 ms)");
  lines.push("");
  lines.push("Evidence: `perf-audit/local-raw/profiles/child-human-turn/*.cpuprofile` and `*.md`.");
  lines.push("");
  writeReport("read-retry.md", lines.join("\n"));
  console.log(JSON.stringify({ generatedAt, bun, rows }, null, 2));
}

main();
