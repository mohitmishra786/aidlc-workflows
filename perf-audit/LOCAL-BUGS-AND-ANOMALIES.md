# Local bugs and anomalies (Phase 0)

Generated for the Phase-0 local audit on branch `perf/phase0-local-bench`
(clean base `4a1e9e7092e19b3e3e39ee83441846257695c0e9`, no production code
changes). Local measurements: Bun 1.5.0, macOS Darwin 25.6.0 arm64, Apple M4,
16 GB RAM. CI measurements use Bun 1.4.4 on GitHub-hosted Linux/macOS/Windows
and are reported separately in `LOCAL-MASTER-REPORT.md`.

No uncovered security vulnerability was identified in this deterministic
audit. Security-only notes, if any, stay out of committed files per the
audit guardrail.

## Bug 1 — Absent plan-approval runtime JSON pays ~140–165 ms per read (high impact)

**Where:** `core/tools/aidlc-locks.ts` `readAtomicReplacedFileNoFollowOrThrow`
via `core/tools/aidlc-lib.ts` `readPlanApprovalRuntimeJson` and callers
(`readPlanApprovalLegacyRecoveryChallenge`, `readProtectedQuestion`,
`readPlanApprovalChallenge`).

**What happens:** The atomic reader retries `ENOENT` eight times with
`Bun.sleepSync(5 * attempt)`, a `5 * (1 + ... + 7) = 140 ms` sleep on every
genuinely absent file. On an active workflow fixture, `record-human-turn`
performs three absent plan-approval runtime reads, producing ~468 ms of
`sleepSync` inside a single hook invocation.

**Measured evidence (`perf-audit/results/read-retry.md`,
`perf-audit/local-raw/reports/read-retry.json`):**

- Existing file atomic read: mean 0.0221 ms, p50 0.0213 ms (200 iterations).
- Missing file atomic read: mean 164.039 ms, p50 165.0079 ms, p95 166.7025 ms, max 166.7025 ms (10 iterations).
- Single-attempt missing read: mean 0.0052 ms, p50 0.0045 ms (500 iterations).
- `existsSync` on missing path: mean 0.0014 ms, p50 0.0013 ms (5,000 iterations).
- Child CPU profile of active `record-human-turn`: `sleepSync` 89.3% / 468.0 ms; stacks: legacy recovery challenge ~162.8 ms, protected question ~157.6 ms, plan-approval challenge ~147.6 ms (`perf-audit/local-raw/profiles/child-human-turn/`).

**Hook-level impact (`perf-audit/results/runtime.md`):**

| Hook/adapter | Active p50 ms | Idle p50 ms |
|---|---:|---:|
| Claude `record-human-turn` | 564.263 | not separately measured |
| Copilot adapter `record-human-turn` | 623.105 | 71.959 |
| Kiro adapter `verb-intercept` | 618.285 | 80.670 |

The idle Copilot and Kiro baselines show the same hook without the active
plan-approval reads at ~72–81 ms.

**CI reproduction (`perf-baseline.yml`, run 52607482943, Bun 1.4.4):** The
same active-vs-idle gap reproduced on all three OSes in
`perf-audit/results/ci-summary.md` / `perf-audit/local-raw/ci/<os>/bench.json`:

| Hook/adapter | Active p50 ms (macOS / Linux / Windows) | Idle p50 ms (macOS / Linux / Windows) |
|---|---|---|
| Claude `record-human-turn` | 1,398.522 / 524.527 / 710.359 | 127.239 / 88.212 / 223.863 |
| Kiro `verb-intercept` | 1,400.355 / 570.998 / 727.349 | 143.874 / 133.228 / 239.809 |
| Copilot `record-human-turn` | 1,396.495 / 556.258 / 679.101 | 178.301 / 115.720 / 175.044 |

Absolute times differ by runner hardware, but active is ~5–10× idle on every
runner, and all three OSes pass the benchmark with exit 0. This is
correlational CI confirmation, not a CI profile; the causal profile was
taken locally on Bun 1.5.0.

**Assessment:** New bug, no matching upstream issue found. Suggested fix is
to fast-path genuinely absent optional runtime JSON (for example
`existsSync` before the atomic retry, or an optional reader that does not
retry `ENOENT`); keep the retry for real replacement races
(`FILE_CHANGED_DURING_READ` and the observed `<path> (deleted)` transient).
Draft: `03-GITHUB-ISSUES-PACK/01-record-human-turn-missing-file-retry.md`.

## Anomaly 2 — Kiro and Copilot never produce the token-usage ledger

**Evidence:** `perf-audit/results/plane2.md`, `perf-audit/local-raw/reports/plane2.json`.

- `fold-usage` wiring occurrences: Claude `dist/claude/.claude/settings.json` = 2; Kiro `dist/kiro/.kiro/agents/aidlc.json` = 0; Copilot `dist/copilot/.github/hooks/aidlc.json` = 0. Harness adapters contain 0.
- Runtime trace on active fixtures with a Claude-format `transcript.jsonl`:
  - Claude positive control (3 lifecycle steps): `usage-ledger.json` present, 5,628 bytes, schemaVersion 3, top-level keys `schemaVersion, cursors, totals, byStage, byModel, byAgent, workflows`, 1 cursor file.
  - Kiro (12 adapter targets, 1 expected denial exit 2 on `plan-approval-guard`): no `usage-ledger.json`; 10 other session files.
  - Copilot (9 adapter targets, all exit 0): no `usage-ledger.json`; 11 other session files.

**Assessment:** Documented limitation in `docs/reference/06-hooks-and-tools.md`
("Claude-only ... on Kiro/Codex/opencode no producer runs and the ledger
stays empty; every usage consumer degrades to no-data"). Related upstream
issues: #3998, #4126. Captured as a parity feature draft, not a new
regression: `03-GITHUB-ISSUES-PACK/02-kiro-copilot-usage-ledger-absent.md`.

## Anomaly 3 — Compiled native binary is slower than the Bun copy channel for hooks and startup

**Evidence:** `perf-audit/results/native-and-profiles.md`,
`perf-audit/local-raw/logs/hyperfine-*`, binary size 147,339,858 bytes
(140.51 MiB), SHA-256 `5c8fda802d7d8dca7ab2f2b27c6885efa0aac2141ba081f5a5da3a8225174b72`.

| Workload | Bun copy median ms | Native median ms | Native/copy | Bun RSS MiB | Native RSS MiB |
|---|---:|---:|---:|---:|---:|
| `--version` | 16.585 | 68.601 | 0.24× | 22.7 | 39.9 |
| hook `guard-tool-call` | 40.356 | 94.082 | 0.43× | 41.4 | 51.8 |
| hook `session-start` | 92.123 | 150.872 | 0.61× | 55.2 | 64.3 |
| hook `record-human-turn` | 578.428 | 693.167 | 0.83× | 44.9 | 54.4 |
| hook `continue-workflow` | 168.307 | 229.445 | 0.73× | 83.4 | 75.5 |
| `next` directive | 174.179 | 161.342 | 1.08× | 90.9 | 82.4 |
| `next` direct `orchestrate` | 154.213 | 162.074 | 0.95× | 90.7 | 81.8 |

**Assessment:** Context-specific macOS arm64 result under local Bun 1.5.0
(not measured on Windows/Linux or Bun 1.4.4). No root-cause profile of the
compiled binary was taken. Related closed RFC #722. Draft:
`03-GITHUB-ISSUES-PACK/03-native-binary-slower-than-copy-channel.md`.

## Anomaly 4 — First-hop directive JSON has almost no stage-to-stage prefix

**Evidence:** `perf-audit/results/payloads.md`, `perf-audit/results/plane2.md`,
`perf-audit/local-raw/reports/plane2.json`.

- 228 stage-runs / 294 directives across Claude, Kiro, Copilot × express, feature, enterprise; failures = 0.
- First-hop directives are all unique. Global longest common prefix across all first hops of a scope: 2–14 chars (14 in express, 2 in feature/enterprise).
- Adjacent-stage median common prefix: 23–33 chars (max 33–44); adjacent shared prefix is ~0.13–0.32% of shorter output.
- First JSON keys vary between `narration` and `kind`.
- Rule bundles: 4 distinct in express, 5 in feature/enterprise, per harness.
- Startup instruction payload: Claude 109,115 B, Kiro 101,101 B, Copilot 111,991 B.
- Directive budgets: 0 over budget; Claude/Kiro budget 28,672 B (observed max 24,599 B Claude / 24,560 B Kiro), Copilot budget 19,000 B (observed max 15,935 B).

**Assessment:** Deterministic byte-prefix analysis, not a measured live
prompt-cache hit/miss. If harnesses place directives in a cached prefix,
there is little stable leading text across stages. Folded into live A/B
commands (`perf-audit/results/live-ab-commands.md`, not executed) and related
to open RFC #4126. Draft: `03-GITHUB-ISSUES-PACK/04-directive-prefix-cache-hazard.md`.

## Observation 5 — `claude doctor --json` exits 1 on the audit fixture

`perf-audit/results/runtime.md` records `claude doctor --json` p50 210.798 ms,
exit code 1 (`ok:false`, "64 passed, 3 warnings, 1 failed") on the fixture
created from `dist/claude`. The full check list was not retained in the
runtime benchmark's 300-byte preview; treat this as an environment/fixture
observation, not a confirmed product bug. The `--status` probe exited 0 with
875 bytes, and `now` exited 2 as an unknown command probe.

## Non-findings checked

- Package output is deterministic across two independent builds (`bun scripts/package.ts --check`).
- `bun run check` exits 0 (see master report for wall time/RSS); Biome reports 83 infos and no failures.
- No directive in the 228-stage sweep exceeds its harness budget; `next` works with and without `.git` (p50 ~129–130 ms, 18,565 B output).
- Kiro `plan-approval-guard` exit 2 in the lifecycle trace is the expected denial for the fixture payload.
