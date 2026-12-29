# Phase 0 local master report

Branch: `perf/phase0-local-bench`, created clean from `main` at
`4a1e9e7092e19b3e3e39ee83441846257695c0e9`. Phase 0 changed no production
code (`core/`, `harness/`, and `scripts/` untouched); additions are under
`perf-audit/` and `.github/workflows/perf-baseline.yml` only.

## Guardrails and scope

- **Plane 0/1/3 local deterministic baseline only.** No live model request,
  no `claude` CLI invocation, no nested `opencode` session, no network model
  call was made in the benchmarks. The optional `agy` control trial was
  separately allowed and is recorded below; `agy` was not wired into AI-DLC.
- **All reported numbers have saved raw evidence under `perf-audit/local-raw/`**
  and scripts under `perf-audit/bench/`; summaries are under `perf-audit/results/`.
- **Local Bun version:** 1.5.0. **CI Bun pin:** 1.4.4. They are recorded
  separately; no cross-version equivalence is claimed.
- No production change, no upstream push, no posted issue, no security
  vulnerability was committed. Issue drafts live only in
  `perf-audit/03-GITHUB-ISSUES-PACK/`.
- Local machine: macOS Darwin 25.6.0 arm64, Apple M4, 16 GB RAM
  (`17179869184` bytes); git 2.56.0; `hyperfine` 2.0.0; Claude CLI 2.1.355
  present; `kiro-cli`, `kiro`, and `copilot` absent locally; API keys unset.
- Local artifacts were produced on 2026-12-29/30 UTC; workflow `perf-baseline.yml`
  pins Bun 1.4.4 on `ubuntu-latest`, `macos-latest`, and `windows-latest`,
  triggers only on `workflow_dispatch` and `push` to `perf/*`, and never uses
  `pull_request_target`.

## Build, check, and static inventory

`bun install --frozen-lockfile` completed with 177 packages. `bun run check`
(`bun scripts/package.ts && bun scripts/package.ts --check && bun run typecheck && bun run lint`)
exited 0 in **371.828 s wall**, max RSS **3,298,361,344 bytes** (~3.07 GiB;
`perf-audit/local-raw/logs/bun-run-check.log`, `.timing`). Package output was
deterministic across two builds. Biome checked 1,952 files, applied no fixes,
and reported **83 infos**, no failures. Source inventory from
`perf-audit/results/payloads.md`: core tools 140 files / 12,606,664 B,
hooks 20 / 840,509 B, protocols 18 / 443,375 B, stages 33 / 312,567 B,
skills 24 / 372,177 B, knowledge 61 / 519,230 B, agents 14 / 132,895 B.

Static import graph (`perf-audit/results/imports.md`,
`perf-audit/local-raw/reports/imports.json`): **161 unique reachable modules**,
**13,449,487 bytes** source across 21 entries (dispatcher + 20 hooks). The
largest static closure is `core/hooks/aidlc-sync-workflow-state.ts` at
**8,189,251 bytes / 97 modules**; `aidlc-session-start.ts` is 7,215,751 B / 87
modules; `aidlc-continue-workflow.ts` is 7,155,048 B / 79 modules. Largest
single module: `core/tools/aidlc-lib.ts` at 1,709,825 B.

## Deterministic payload and directive sweep

228 stage-runs, 294 directives, **0 failures** across Claude/Kiro/Copilot ×
express/feature/enterprise (`perf-audit/results/payloads.md`,
`perf-audit/local-raw/reports/{payloads.json,directives.jsonl}`).

| Harness | Scope | Stages | Directives | Steering hops | Mean B | p50 B | p95 B | Max B | Budget B | Over budget |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| claude | express | 10 | 10 | 0 | 16,673.6 | 18,063 | 24,599 | 24,599 | 28,672 | 0 |
| claude | feature | 33 | 34 | 1 | 18,048.1 | 19,027 | 21,448 | 21,617 | 28,672 | 0 |
| claude | enterprise | 33 | 34 | 1 | 18,372.6 | 19,589 | 21,959 | 22,142 | 28,672 | 0 |
| kiro | express | 10 | 10 | 0 | 16,886.2 | 18,506 | 24,560 | 24,560 | 28,672 | 0 |
| kiro | feature | 33 | 34 | 1 | 18,392.3 | 19,476 | 21,875 | 22,042 | 28,672 | 0 |
| kiro | enterprise | 33 | 34 | 1 | 18,708.2 | 20,020 | 22,370 | 22,551 | 28,672 | 0 |
| copilot | express | 10 | 16 | 6 | 10,525.6 | 9,746 | 15,935 | 15,935 | 19,000 | 0 |
| copilot | feature | 33 | 61 | 28 | 10,176.1 | 9,833 | 12,413 | 14,646 | 19,000 | 0 |
| copilot | enterprise | 33 | 61 | 28 | 10,354.5 | 9,925 | 12,914 | 14,645 | 19,000 | 0 |

Startup instruction payload (root instruction + skill bundle + rules + extra):
Claude 109,115 B (24,617 + 82,749 + 1,749 + 0), Kiro 101,101 B
(8,173 + 90,806 + 0 + 2,122), Copilot 111,991 B
(26,356 + 85,635 + 0 + 0). First-hop prefix stability is reported in the
Plane-2 section below.

## Runtime and hook timings (local, Bun 1.5.0, macOS arm64)

Source: `perf-audit/results/runtime.md`, `perf-audit/local-raw/reports/runtime.json`.
Hooks/adapters: 10 timed runs each after one warmup; scope `next`: 8 runs;
CLI: 10–20 runs; RSS from one `/usr/bin/time` run.

### Baseline and CLI

| Benchmark | p50 ms | mean ms | p95 ms | max ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---|---:|
| `bun --version` | 5.128 | 5.341 | 6.269 | 6.638 | 8.1 | 0×20 | 6 |
| `bun noop.ts` | 7.242 | 7.502 | 7.987 | 11.733 | 8.7 | 0×20 | 0 |
| `claude --version` | 15.813 | 16.103 | 17.548 | 17.779 | 22.7 | 0×20 | 30 |
| `claude --help` | 16.136 | 16.301 | 17.253 | 17.494 | 22.1 | 0×20 | 1,454 |
| `claude doctor --json` | 210.798 | 211.149 | 214.389 | 214.389 | 75.2 | 1×10 | 8,206 |

### Claude hooks (p50 ms; full table in `runtime.md`)

Active: `fold-usage` 42.022; `guard-tool-call` 38.950;
`deliver-stage-rules` 45.643; `record-human-turn` **564.263**;
`session-start` 90.051; `session-end` 34.797; `write-audit-log` 35.778;
`run-sensors` 39.499; `rebuild-stage-graph` 35.033;
`sync-workflow-state` 63.134; `validate-state` 42.751;
`log-subagent` 41.944; `continue-workflow` 168.388;
`plan-approval-guard` 46.837; `review-freeze` 35.724;
`reviewer-scope` 34.982; `state-transition-guard` 35.503;
`statusline` 21.394. Idle: `fold-usage` 40.712;
`guard-tool-call` 38.865; `session-start` 91.069;
`continue-workflow` 43.276.

### Kiro adapter (p50 ms)

Active: `session-start` 117.886; `verb-intercept` **618.285**;
`guard-tool-call` 40.409; `state-transition-guard` 70.936;
`review-freeze` 68.594; `deliver-stage-rules` 87.570;
`plan-approval-guard` 94.777 (status 2×10, expected denial);
`audit-and-sensors` 109.262; `rebuild-stage-graph` 68.915;
`sync-workflow-state` 40.168; `log-subagent` 76.132;
`continue-workflow` 196.633. Idle: `session-start` 123.889;
`verb-intercept` 80.670; `continue-workflow` 77.061.

### Copilot adapter (p50 ms)

Active: `session-start` 125.555; `record-human-turn` **623.105**;
`guard-tool-call` 60.694; `post-tool-write` 99.939;
`post-tool-bash` 61.588; `validate-state` 67.634;
`subagent-start` 31.434; `log-subagent` 67.296;
`continue-workflow` 77.151. Idle: `session-start` 125.886;
`record-human-turn` 71.959; `continue-workflow` 67.738.

Copilot `session-start` active output is 6,742 B vs idle 220 B (an earlier
first probe printed 16,546 B in the run log, not part of the timed table).

### Scope `next` directives (p50 ms, stdout bytes)

Claude: express 128.412 ms / 18,063 B; feature 130.431 / 18,565;
enterprise 130.166 / 18,564. Kiro: express 130.706 / 18,506;
feature 134.969 / 18,998; enterprise 131.147 / 18,997.
Copilot: express 127.024 / 8,995; feature 129.126 / 8,995;
enterprise 129.914 / 8,995.

### Locks, atomic writes, and git metadata

`perf-audit/results/locks.md`, `perf-audit/local-raw/reports/locks.json`:
`acquireAuditLock + releaseAuditLock` mean 1.5984 ms, p50 1.5652 ms over 200
iterations. `writeFileAtomic` 1 KiB mean 0.1022 ms; 64 KiB 0.1092 ms;
1 MiB 0.5241 ms; raw `writeFileSync` 1 KiB 0.0150 ms. `listIntentDirs` mean
0.0271 ms; in-process `gitMetadataDirectory` 0.0019–0.0021 ms; external
`git rev-parse --git-dir` p50 3.6 ms; `git --version` p50 3.4 ms. `next`
directive with vs without `.git`: p50 129 vs 130 ms, 18,565 B output, status 0.

## Root cause of the active record-human-turn latency

`perf-audit/results/read-retry.md`, `perf-audit/local-raw/reports/read-retry.json`,
`perf-audit/local-raw/profiles/child-human-turn/`:

- `readAtomicReplacedFileNoFollowOrThrow(existing)` mean 0.0221 ms, p50 0.0213 ms.
- `readAtomicReplacedFileNoFollowOrThrow(missing)` mean 164.039 ms, p50 165.0079 ms, p95 166.7025 ms (8 retries, 140 ms of `sleepSync`).
- Single-attempt missing read mean 0.0052 ms, p50 0.0045 ms; `existsSync(missing)` mean 0.0014 ms, p50 0.0013 ms.
- Active `record-human-turn` child CPU profile: 89.3% / 468.0 ms in `sleepSync`, three absent plan-approval runtime reads (~162.8, ~157.6, ~147.6 ms).
- Hook-level consequence: Claude active `record-human-turn` 564.263 ms p50; Copilot active 623.105 ms vs idle 71.959 ms; Kiro active `verb-intercept` 618.285 ms vs idle 80.670 ms.

Full finding: `LOCAL-BUGS-AND-ANOMALIES.md` Bug 1.

## Native binary, hyperfine, and Bun profiles

Source: `perf-audit/results/native-and-profiles.md`,
`perf-audit/local-raw/reports/binary-profiles.json`,
`perf-audit/local-raw/logs/hyperfine-*`, `perf-audit/local-raw/profiles/`.

- Native binary 147,339,858 B (140.51 MiB), SHA-256 `5c8fda802d7d8dca7ab2f2b27c6885efa0aac2141ba081f5a5da3a8225174b72`; compile wall 78.7 ms (saved report; earlier log entry 233.4 ms); distributions staged: claude, codex, copilot, cursor, kiro, kiro-ide, opencode.
- Hyperfine medians (Bun copy → native; native/copy): `--version` 16.585 → 68.601 ms (0.24×); `guard-tool-call` 40.356 → 94.082 (0.43×); `session-start` 92.123 → 150.872 (0.61×); `record-human-turn` 578.428 → 693.167 (0.83×); `continue-workflow` 168.307 → 229.445 (0.73×); `next` directive 174.179 → 161.342 (1.08×); `next` direct orchestrate 154.213 → 162.074 (0.95×).
- Peak RSS means: version 22.7 → 39.9 MiB; guard 41.4 → 51.8; session-start 55.2 → 64.3; record-human-turn 44.9 → 54.4; continue-workflow 83.4 → 75.5; next 90.9 → 82.4; direct-orchestrate 90.7 → 81.8.
- 8 Bun CPU/heap profile sets saved: `next-claude-code-generation`, `copilot-continue-requirements-analysis`, `hook-record-human-turn`, `hook-session-start`, `hook-continue-workflow`, `hook-run-sensors`, `kiro-adapter-continue-workflow`, `copilot-adapter-post-tool-write`.

## Plane-2 deterministic analysis

Source: `perf-audit/results/plane2.md`, `perf-audit/local-raw/reports/plane2.json`.

### Directive prefix / prompt-cache hazard

First-hop directives are all unique per harness+scope; global longest common
prefix is **2–14 characters** (express 14; feature/enterprise 2). Adjacent
stage median common prefix is **23–33 characters** (max 33–44), i.e.
~0.13–0.32% of the shorter output; first keys alternate `narration`/`kind`.
Rule bundles vary 4–5 per scope. This is a deterministic byte-prefix
analysis; live cache behavior was not measured. Ready-to-run deferred live
A/B commands are saved at `perf-audit/results/live-ab-commands.md` and were
not executed.

### Token-usage ledger production

Static wiring: `fold-usage` occurrences = Claude settings 2; Kiro agent config
0; Copilot hook config 0; adapter files 0. Runtime lifecycle trace with a
Claude-format transcript present: Claude positive control wrote
`usage-ledger.json` (5,628 B, schemaVersion 3), Kiro (12 adapter targets,
1 expected exit 2) and Copilot (9 targets, all exit 0) did not. This matches
the documented Claude-only limitation; details in
`LOCAL-BUGS-AND-ANOMALIES.md` Anomaly 2.

### Optional `agy` bare-agent control

`agy` 1.6.5 was installed at `/opt/homebrew/bin/agy`; `agy usage` succeeded
(Gemini Models limits visible), so one minimal control run was made in an
empty `/tmp/aidlc-bench-fixture` (not wired into AI-DLC): `agy -p "Reply
with exactly: READY" --output-format json --disable-slash-commands`. Result:
status SUCCESS, response `READY`, duration_seconds 3.088257, 1 turn,
17,966 input tokens, 30 output, 28 thinking, total 17,996; `/usr/bin/time -l`
wall 9.67 s, max RSS 275,480,576 bytes. Logs:
`perf-audit/local-raw/logs/agy-probe.log`,
`agy-control-trial.log`, `agy-control-out.json`, `agy-control-time.txt`.

## Selected deterministic tests (local)

Source: `perf-audit/results/tests-local.md` / `.json`; verbose logs under
`perf-audit/local-raw/tests/local/`.

**14/14 selected files passed** in **981.6 s** total wall time on Bun 1.5.0
(macOS arm64): 8 unit files and 6 integration files, **339 assertions, 0
failed assertions, 0 skipped cases**.

| Tier | Test file | Status | Wall s | Cases | Assertions |
|---|---|---|---:|---:|---:|
| unit | `t-kiro-hooks-off.test.ts` | PASS | 7.57 | 9 | 9 |
| unit | `t-kiro-hook-exit-code.test.ts` | PASS | 7.37 | 3 | 3 |
| unit | `t-kiro-ide-hook-front-gate.test.ts` | PASS | 18.17 | 32 | 32 |
| unit | `t147-kiro-hook-adapter.test.ts` | PASS | 48.95 | 97 | 97 |
| unit | `t250-copilot-adapter-security.test.ts` | PASS | 60.65 | 74 | 74 |
| unit | `t-copilot-directive-budget.test.ts` | PASS | 115.57 | 38 | 38 |
| unit | `t267-usage.test.ts` | PASS | 7.32 | 73 | 73 |
| unit | `t271-usage-tracking-kill-switch.test.ts` | PASS | 6.15 | 4 | 4 |
| integration | `t-scope-host-kiro.test.ts` | PASS | 122.65 | 1 | 1 |
| integration | `t-scope-host-copilot.test.ts` | PASS | 101.87 | 1 | 1 |
| integration | `t-scope-host-kiro-ide.test.ts` | PASS | 129.88 | 1 | 1 |
| integration | `t-scope-run-express.test.ts` | PASS | 38.66 | 1 | 1 |
| integration | `t-scope-run-feature.test.ts` | PASS | 204.35 | 1 | 1 |
| integration | `t-guard-matrix-composed.test.ts` | PASS | 112.45 | 4 | 4 |

Excluded from the selected run for duration (still run by full-suite CI):
`t249-copilot-adapter.test.ts` (~957 s), `t-guard-matrix-classic.test.ts`
(~1030 s), `t-guard-matrix-plan-edit.test.ts` (~479 s),
`t-scope-run-enterprise.test.ts` (~566 s), and the live/e2e tiers. The
portable CI benchmark script was also sanity-run locally on Bun 1.5.0
(`PERF_CI_TAG=local-ci bun perf-audit/bench/bench-ci.ts`, 35 entries,
`perf-audit/local-raw/ci/local-ci/bench.{json,md}`, log
`perf-audit/local-raw/logs/bench-ci-local.log`).

## Three-OS CI parity (Bun 1.4.4)

Workflow: `.github/workflows/perf-baseline.yml` ("Perf baseline (Phase 0)").
Run: **`52607482943`**, trigger `push`, branch `perf/phase0-local-bench`,
commit `37700b35cc58ac8416d19085733c02a6af7c0960`, created
2026-12-29T20:30:02Z, completed 2026-12-29T21:10:25Z, conclusion
**success**. URL:
[github.com/mohitmishra786/aidlc-workflows/actions/runs/52607482943](https://github.com/mohitmishra786/aidlc-workflows/actions/runs/52607482943).
Watch log: `perf-audit/local-raw/ci/run-watch.log`.

| Job | Runner | Conclusion | Job duration |
|---|---|---|---:|
| Baseline (ubuntu-latest) | Linux x64, `ubuntu26`, Node v24.24.0 | success | 19m54s |
| Baseline (windows-latest) | Windows x64, `win25-vs2026`, Node v22.24.0 | success | 37m43s |
| Baseline (macos-latest) | macOS arm64, `macos26`, Node v24.24.0 | success | 40m13s |

All three jobs ran checkout, setup Bun **1.4.4**, `bun install
--frozen-lockfile`, `bun scripts/package.ts`, runner-environment recording,
`bench-ci.ts` (35 entries, 5 timed runs each after 1 warmup), selected tests,
and artifact upload. All artifacts downloaded into
`perf-audit/local-raw/ci/<os>/` and `perf-audit/local-raw/tests/<os>/`;
machine-readable roll-up in `perf-audit/results/ci-summary.{json,md}`.
Raw per-OS benchmark tables: `perf-audit/local-raw/ci/<os>/bench.md` and
`bench.json`; env files: `perf-audit/local-raw/ci/<os>/env.txt`. No job
failed, no benchmark returned a nonzero status on any OS, and no retry or
workflow edit was needed.

### CI benchmark p50 ms (Bun 1.4.4, hosted runners)

Each cell is p50 ms (stdout bytes). The full 35-entry tables are in the raw
`bench.md` files per OS. Absolute values differ from the local Bun 1.5.0 /
Apple M4 measurements and across hosted runner hardware; compare active vs
idle and relative patterns within one runner, not across rows.

| Benchmark | macos-latest | ubuntu-latest | windows-latest |
|---|---:|---:|---:|
| `bun --version` | 5.130 (6 B) | 0.915 (6 B) | 5.719 (6 B) |
| `bun noop.ts` | 8.853 (0 B) | 2.359 (0 B) | 12.879 (0 B) |
| claude hook `fold-usage` (active) | 117.460 | 64.599 | 136.088 |
| claude hook `record-human-turn` (active) | 1,398.522 (348 B) | 524.527 (348 B) | 710.359 (348 B) |
| claude hook `record-human-turn` (idle) | 127.239 | 88.212 | 223.863 |
| claude hook `session-start` (active) | 216.087 (5,660 B) | 114.298 (5,660 B) | 187.310 (5,660 B) |
| claude hook `continue-workflow` (active) | 411.091 | 275.282 | 462.163 |
| claude hook `continue-workflow` (idle) | 96.321 | 70.718 | 139.646 |
| kiro adapter `session-start` (active) | 239.521 (2,757 B) | 176.811 (2,757 B) | 302.126 (2,757 B) |
| kiro adapter `verb-intercept` (active) | 1,400.355 (123 B) | 570.998 (123 B) | 727.349 (123 B) |
| kiro adapter `verb-intercept` (idle) | 143.874 | 133.228 | 239.809 |
| kiro adapter `continue-workflow` (active) | 449.024 | 337.748 | 566.620 |
| kiro adapter `continue-workflow` (idle) | 159.748 | 130.189 | 234.122 |
| copilot adapter `session-start` (active) | 296.004 (6,742 B) | 160.064 (6,742 B) | 259.963 (6,742 B) |
| copilot adapter `record-human-turn` (active) | 1,396.495 | 556.258 | 679.101 |
| copilot adapter `record-human-turn` (idle) | 178.301 | 115.720 | 175.044 |
| copilot adapter `continue-workflow` (active) | 209.120 | 126.838 | 220.961 |
| copilot adapter `continue-workflow` (idle) | 159.857 | 117.233 | 167.910 |
| next directive claude/express | 394.079 (18,565 B) | 210.869 (18,565 B) | 407.565 (18,565 B) |
| next directive kiro/feature | 332.941 (18,998 B) | 209.734 (18,998 B) | 390.553 (18,998 B) |
| next directive copilot/enterprise | 313.623 (8,995 B) | 206.686 (8,995 B) | 390.126 (8,995 B) |

The active-vs-idle gap on every OS reproduces the local `record-human-turn` /
`verb-intercept` finding: active is roughly 5–10× idle on the same runner
(Claude: 1,398.5 vs 127.2 ms macOS, 524.5 vs 88.2 ms Ubuntu, 710.4 vs 223.9
ms Windows; Kiro: 1,400.4 vs 143.9 ms macOS, 571.0 vs 133.2 ms Ubuntu, 727.3
vs 239.8 ms Windows; Copilot: 1,396.5 vs 178.3 ms macOS, 556.3 vs 115.7 ms
Ubuntu, 679.1 vs 175.0 ms Windows). All output byte counts match across OSes
for the same benchmark and match the local fixture outputs.

### CI selected deterministic tests (Bun 1.4.4)

All 14 selected test files passed on all three OSes: **14/14 per OS, 42/42
job test files total**, 339 assertions per OS, **0 failed assertions, 0
failed files**. Linux and macOS executed all 339 test cases; Windows executed
337 with 2 intentional skips (`test.skipIf(process.platform === "win32")` in
`tests/unit/t-kiro-ide-hook-front-gate.test.ts` for the two "linked audit
folder" symlink cases, which still counted in the 32 assertions for that
file).

| Test file | ubuntu-latest | macos-latest | windows-latest |
|---|---|---|---|
| `t-kiro-hooks-off.test.ts` | PASS (9/9) | PASS (9/9) | PASS (9/9) |
| `t-kiro-hook-exit-code.test.ts` | PASS (3/3) | PASS (3/3) | PASS (3/3) |
| `t-kiro-ide-hook-front-gate.test.ts` | PASS (32/32) | PASS (32/32) | PASS (30/32, 2 skipped) |
| `t147-kiro-hook-adapter.test.ts` | PASS (97/97) | PASS (97/97) | PASS (97/97) |
| `t250-copilot-adapter-security.test.ts` | PASS (74/74) | PASS (74/74) | PASS (74/74) |
| `t-copilot-directive-budget.test.ts` | PASS (38/38) | PASS (38/38) | PASS (38/38) |
| `t267-usage.test.ts` | PASS (73/73) | PASS (73/73) | PASS (73/73) |
| `t271-usage-tracking-kill-switch.test.ts` | PASS (4/4) | PASS (4/4) | PASS (4/4) |
| `t-scope-host-kiro.test.ts` | PASS (1/1) | PASS (1/1) | PASS (1/1) |
| `t-scope-host-copilot.test.ts` | PASS (1/1) | PASS (1/1) | PASS (1/1) |
| `t-scope-host-kiro-ide.test.ts` | PASS (1/1) | PASS (1/1) | PASS (1/1) |
| `t-scope-run-express.test.ts` | PASS (1/1) | PASS (1/1) | PASS (1/1) |
| `t-scope-run-feature.test.ts` | PASS (1/1) | PASS (1/1) | PASS (1/1) |
| `t-guard-matrix-composed.test.ts` | PASS (4/4) | PASS (4/4) | PASS (4/4) |

No OS-specific test failure was observed. The only cross-OS test difference
is the two intentional Windows symlink skips noted above. Per-OS test logs
are under `perf-audit/local-raw/tests/<os>/`; full runner logs copied from
the artifact are in each test's `runner-logs/` directory. The same selected
test set passed locally on Bun 1.5.0 (14/14, 981.6 s; section above).

## Bugs, anomalies, and issue pack

- Master findings: `perf-audit/LOCAL-BUGS-AND-ANOMALIES.md`.
- Local issue drafts (not posted): `perf-audit/03-GITHUB-ISSUES-PACK/`.
- Headline bug: absent plan-approval runtime JSON costs ~140–165 ms per read
  because the atomic reader retries `ENOENT` with synchronous backoff; this
  accounts for active `record-human-turn` at 564–623 ms vs ~72–81 ms idle.
- Documented parity gap: Kiro/Copilot usage ledger never written.
- Context-specific anomaly: compiled native binary slower than Bun copy for
  startup and hooks (only `next` faster).
- RFC input: directive JSON has almost no shared stage-to-stage prefix;
  live cache effect deferred.

## Limitations

- Live model A/B (Claude/Copilot/Kiro) was not executed; only ready-to-run
  commands are saved. `kiro-cli` and `copilot` were absent locally.
- Native binary was measured only on local macOS arm64 under Bun 1.5.0;
  Windows/Linux native behavior is not claimed.
- CI uses Bun 1.4.4 and hosted runners; local uses Bun 1.5.0 on Apple M4;
  absolute timings are not directly comparable across those environments.
- No production code changed; Phase 1 optimization is out of scope.
