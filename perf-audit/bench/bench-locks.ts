// Local macOS filesystem/lock/git-metadata microbenchmarks.
// Evidence: perf-audit/local-raw/reports/locks.json + perf-audit/results/locks.md

import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  acquireAuditLock,
  activeSpace,
  gitCommonDirectory,
  gitMetadataDirectory,
  intentsDir,
  listIntentDirs,
  mainCheckoutOfWorktree,
  releaseAuditLock,
  spaceRecordRoot,
  writeBufferAtomic,
  writeFileAtomic,
} from "../../dist/claude/.claude/tools/aidlc-locks.ts";
import {
  benchCommand,
  cleanEnv,
  cloneFixture,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  ensureDirs,
  projectHookEnv,
  rawPath,
  removeFixture,
  REPO_ROOT,
  round,
  runOnce,
  summarize,
  writeJson,
  writeReport,
} from "./lib.ts";

function measure(name: string, iterations: number, fn: (i: number) => void): Record<string, unknown> {
  const samples: number[] = [];
  for (let i = 0; i < 5; i++) fn(i); // warmup
  const started = performance.now();
  let failures = 0;
  for (let i = 0; i < iterations; i++) {
    const t = performance.now();
    try {
      fn(i);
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
    opsPerSec: round(iterations / (total / 1000), 1),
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
  const generatedAt = new Date().toISOString();
  const template = createFixtureProject("claude", { stage: "requirements-analysis", scope: "feature", name: "locks-template" });
  const proj = rawPath("fixtures", "work", `locks-${Date.now()}`);
  cloneFixture(template, proj);
  removeFixture(template);

  const gitProj = rawPath("fixtures", "work", `locks-git-${Date.now()}`);
  cloneFixture(proj, gitProj);
  const gitInit = spawnSync("git", ["init", "-q", "-b", "main"], { cwd: gitProj, encoding: "utf-8" });
  const gitCommit = (() => {
    writeFileSync(join(gitProj, "README.md"), "# locks fixture\n");
    spawnSync("git", ["add", "-A"], { cwd: gitProj });
    return spawnSync("git", ["-c", "user.name=Audit", "-c", "user.email=audit@example.invalid", "commit", "-q", "-m", "fixture"], {
      cwd: gitProj,
      encoding: "utf-8",
    });
  })();

  const inProcess: Array<Record<string, unknown>> = [];
  try {
    inProcess.push(
      measure("acquireAuditLock + releaseAuditLock", 200, () => {
        const ok = acquireAuditLock(proj, 0, 1);
        if (!ok) throw new Error("lock not acquired");
        releaseAuditLock(proj);
      }),
    );
    const small = "x".repeat(1024);
    const medium = "x".repeat(64 * 1024);
    const large = "x".repeat(1024 * 1024);
    const target = join(proj, "atomic-bench.tmp");
    inProcess.push(measure("writeFileAtomic 1 KiB", 200, () => writeFileAtomic(target, small)));
    inProcess.push(measure("writeFileAtomic 64 KiB", 100, () => writeFileAtomic(target, medium)));
    inProcess.push(measure("writeFileAtomic 1 MiB", 30, () => writeFileAtomic(target, large)));
    inProcess.push(measure("writeBufferAtomic 64 KiB", 100, () => writeBufferAtomic(target, Buffer.from(medium))));
    inProcess.push(measure("fs.writeFileSync 1 KiB (baseline)", 200, () => writeFileSync(target, small)));
    inProcess.push(measure("fs.readFileSync 1 KiB (baseline)", 200, () => readFileSync(target, "utf-8")));
    inProcess.push(measure("activeSpace", 1000, () => activeSpace(proj)));
    inProcess.push(measure("intentsDir", 1000, () => intentsDir(proj)));
    inProcess.push(measure("spaceRecordRoot", 1000, () => spaceRecordRoot(proj)));
    inProcess.push(measure("listIntentDirs", 200, () => listIntentDirs(proj)));
    inProcess.push(measure("gitMetadataDirectory (no .git)", 500, () => gitMetadataDirectory(proj)));
    inProcess.push(measure("mainCheckoutOfWorktree (no .git)", 500, () => mainCheckoutOfWorktree(proj)));
    inProcess.push(measure("gitMetadataDirectory (git repo)", 500, () => gitMetadataDirectory(gitProj)));
    inProcess.push(
      measure("gitCommonDirectory + mainCheckoutOfWorktree (git repo)", 500, () => {
        const dir = gitMetadataDirectory(gitProj);
        if (dir === null) throw new Error("no git dir");
        gitCommonDirectory(dir);
        mainCheckoutOfWorktree(gitProj);
      }),
    );

    // External git rev-parse measurements.
    const gitRevParseInRepo = benchCommand(
      { argv: ["git", "rev-parse", "--git-dir"], cwd: gitProj, env: cleanEnv() },
      30,
      { warmup: 2 },
    );
    const gitRevParseNoRepo = benchCommand(
      { argv: ["git", "rev-parse", "--git-dir"], cwd: proj, env: cleanEnv() },
      30,
      { warmup: 2 },
    );
    const gitVersion = benchCommand({ argv: ["git", "--version"], cwd: proj, env: cleanEnv() }, 20, { warmup: 2 });

    // Compare representative engine directive timing with/without .git.
    const projectHookEnvProj = projectHookEnv(proj);
    const nextPlain = benchCommand(
      {
        argv: [process.execPath, join(proj, ".claude", "tools", "aidlc-orchestrate.ts"), "next", "--project-dir", proj],
        cwd: proj,
        env: projectHookEnvProj,
      },
      12,
      { warmup: 1 },
    );
    const nextGit = benchCommand(
      {
        argv: [process.execPath, join(gitProj, ".claude", "tools", "aidlc-orchestrate.ts"), "next", "--project-dir", gitProj],
        cwd: gitProj,
        env: projectHookEnv(gitProj),
      },
      12,
      { warmup: 1 },
    );

    const report = {
      generatedAt,
      bun: process.versions.bun,
      platform: process.platform,
      arch: process.arch,
      filesystem: {
        cwd: REPO_ROOT,
        temp: rawPath("fixtures", "work"),
        apfsProbe: "mount shows apfs (local, journaled) on /",
      },
      gitFixture: {
        initStatus: gitInit.status,
        commitStatus: gitCommit.status,
        gitVersion: gitCommit.status === 0 ? "see gitVersion benchmark" : "unknown",
      },
      inProcess,
      subprocess: {
        "git rev-parse --git-dir (git repo)": {
          status: gitRevParseInRepo.status,
          stats: gitRevParseInRepo.stats,
          rssBytes: gitRevParseInRepo.rss?.maxRssBytes,
          statuses: gitRevParseInRepo.samples.map((s) => s.status),
          stdout: gitRevParseInRepo.samples[0]?.stdout.trim(),
        },
        "git rev-parse --git-dir (no repo)": {
          status: gitRevParseNoRepo.status,
          stats: gitRevParseNoRepo.stats,
          rssBytes: gitRevParseNoRepo.rss?.maxRssBytes,
          statuses: gitRevParseNoRepo.samples.map((s) => s.status),
          stderr: gitRevParseNoRepo.samples[0]?.stderr.trim(),
        },
        "git --version": {
          status: gitVersion.status,
          stats: gitVersion.stats,
          rssBytes: gitVersion.rss?.maxRssBytes,
          stdout: gitVersion.samples[0]?.stdout.trim(),
        },
      },
      nextDirectiveGitComparison: {
        plain: {
          stats: nextPlain.stats,
          statuses: nextPlain.samples.map((s) => s.status),
          stdoutBytes: Buffer.byteLength(nextPlain.samples[0]?.stdout ?? ""),
          rssBytes: nextPlain.rss?.maxRssBytes,
        },
        gitRepo: {
          stats: nextGit.stats,
          statuses: nextGit.samples.map((s) => s.status),
          stdoutBytes: Buffer.byteLength(nextGit.samples[0]?.stdout ?? ""),
          rssBytes: nextGit.rss?.maxRssBytes,
        },
      },
    };
    writeJson(rawPath("reports", "locks.json"), report);

    const lines: string[] = [];
    lines.push("# Locks, atomic writes, git metadata, and filesystem microbenchmarks");
    lines.push("");
    lines.push(`Generated: ${generatedAt} — Bun ${process.versions.bun}, ${process.platform}/${process.arch}, APFS local volume.`);
    lines.push("");
    lines.push("## In-process (dist/claude tools)");
    lines.push("");
    lines.push("| Operation | Iterations | Failures | Total ms | ops/s | Mean ms | p50 ms | p95 ms | Max ms |");
    lines.push("|---|---:|---:|---:|---:|---:|---:|---:|---:|");
    for (const row of inProcess as Array<Record<string, any>>) {
      lines.push(
        `| ${row.name} | ${row.iterations} | ${row.failures} | ${row.totalMs} | ${row.opsPerSec} | ${row.perOpMs.mean} | ${row.perOpMs.p50} | ${row.perOpMs.p95} | ${row.perOpMs.max} |`,
      );
    }
    lines.push("");
    lines.push("## External git subprocess (spawnSync via /usr/bin/time)");
    lines.push("");
    lines.push("| Command | n | p50 ms | p95 ms | max ms | Max RSS KiB | Status |");
    lines.push("|---|---:|---:|---:|---:|---:|---|");
    const sub = report.subprocess as Record<string, any>;
    for (const [name, d] of Object.entries(sub)) {
      lines.push(
        `| ${name} | ${d.stats.n} | ${round(d.stats.p50, 1)} | ${round(d.stats.p95, 1)} | ${round(d.stats.max, 1)} | ${d.rssBytes ? Math.round(d.rssBytes / 1024) : ""} | ${[...new Set(d.statuses)].join(",")} |`,
      );
    }
    lines.push("");
    lines.push("## `next` directive with and without `.git`");
    lines.push("");
    lines.push("| Fixture | n | p50 ms | p95 ms | max ms | Output bytes | Status |");
    lines.push("|---|---:|---:|---:|---:|---:|---|");
    lines.push(
      `| no .git | ${report.nextDirectiveGitComparison.plain.stats.n} | ${round(report.nextDirectiveGitComparison.plain.stats.p50, 1)} | ${round(report.nextDirectiveGitComparison.plain.stats.p95, 1)} | ${round(report.nextDirectiveGitComparison.plain.stats.max, 1)} | ${report.nextDirectiveGitComparison.plain.stdoutBytes} | ${[...new Set(report.nextDirectiveGitComparison.plain.statuses)].join(",")} |`,
    );
    lines.push(
      `| git repo | ${report.nextDirectiveGitComparison.gitRepo.stats.n} | ${round(report.nextDirectiveGitComparison.gitRepo.stats.p50, 1)} | ${round(report.nextDirectiveGitComparison.gitRepo.stats.p95, 1)} | ${round(report.nextDirectiveGitComparison.gitRepo.stats.max, 1)} | ${report.nextDirectiveGitComparison.gitRepo.stdoutBytes} | ${[...new Set(report.nextDirectiveGitComparison.gitRepo.statuses)].join(",")} |`,
    );
    lines.push("");
    writeReport("locks.md", `${lines.join("\n")}\n`);
    console.log(`locks: ${inProcess.length} in-process rows`);
  } finally {
    removeFixture(proj);
    removeFixture(gitProj);
  }
}

main();
