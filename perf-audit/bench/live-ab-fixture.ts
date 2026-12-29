// Deterministic fixture preparation for the deferred live A/B commands in
// perf-audit/results/live-ab-commands.md. It only copies dist/<harness> and
// writes fixture state; it never invokes a model CLI.
//
// Usage: bun perf-audit/bench/live-ab-fixture.ts <harness> [scope] [stage]
// Prints the absolute fixture path on stdout.

import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import {
  cloneFixture,
  createFixtureProject,
  ensureDirs,
  removeFixture,
  REPO_ROOT,
} from "./lib.ts";

const harness = process.argv[2];
const scope = process.argv[3] ?? "feature";
const stage = process.argv[4] ?? "requirements-analysis";
if (harness !== "claude" && harness !== "kiro" && harness !== "copilot") {
  console.error("usage: bun perf-audit/bench/live-ab-fixture.ts <claude|kiro|copilot> [scope] [stage]");
  process.exit(2);
}
ensureDirs();
const dest = join(REPO_ROOT, "perf-audit", "local-raw", "live-fixtures", `${harness}-${scope}-${stage}`);
if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
const template = createFixtureProject(harness, { stage, scope, name: "live-ab-template" });
try {
  cloneFixture(template, dest);
} finally {
  removeFixture(template);
}
if (process.argv.includes("--git")) {
  spawnSync("git", ["init", "-q", "-b", "main"], { cwd: dest });
  spawnSync("git", ["add", "-A"], { cwd: dest });
  spawnSync("git", ["-c", "user.name=Audit", "-c", "user.email=audit@example.invalid", "commit", "-q", "-m", "fixture"], { cwd: dest });
}
process.stdout.write(`${dest}\n`);
