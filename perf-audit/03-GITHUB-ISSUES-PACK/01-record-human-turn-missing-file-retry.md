# [Bug]: Absent plan-approval runtime JSON costs ~165 ms per read through the retrying atomic reader

Status: local draft, not posted upstream.

## Summary

`readAtomicReplacedFileNoFollowOrThrow` retries bare `ENOENT` eight times
with `Bun.sleepSync(5 * attempt)`, which totals 140 ms of sleeping per
genuinely absent file. Active hooks call this reader through
`readPlanApprovalRuntimeJson` for optional plan-approval runtime files that
ordinarily do not exist. On a fresh active fixture this produces three
absent reads in one `record-human-turn` invocation, and the hook takes
~564–623 ms instead of the ~72–81 ms seen when the workflow is idle.

## Environment

- Local audit: Bun 1.5.0, macOS arm64 (Darwin 25.6.0), Apple M4, 16 GB RAM.
- Revision audited: `4a1e9e7092e19b3e3e39ee83441846257695c0e9` (`perf/phase0-local-bench`, clean `main` base); the audit added no production code changes.
- Reader: `core/tools/aidlc-locks.ts` (`readAtomicReplacedFileNoFollowOrThrow`), callers in `core/tools/aidlc-lib.ts` (`readPlanApprovalRuntimeJson` and its callers).

## Evidence

Microbenchmark from `perf-audit/bench/bench-read-retry.ts`
(`perf-audit/results/read-retry.md`, `perf-audit/local-raw/reports/read-retry.json`):

| Operation | Iterations | Mean ms | p50 ms | p95 ms | Max ms |
|---|---:|---:|---:|---:|---:|
| `readAtomicReplacedFileNoFollowOrThrow(existing)` | 200 | 0.0221 | 0.0213 | 0.0257 | 0.0423 |
| `readAtomicReplacedFileNoFollowOrThrow(missing)` | 10 | 164.039 | 165.0079 | 166.7025 | 166.7025 |
| `readRegularFileNoFollowOrThrow(missing)` (one attempt) | 500 | 0.0052 | 0.0045 | 0.0079 | 0.039 |
| `existsSync(missing)` | 5000 | 0.0014 | 0.0013 | 0.0016 | 0.0297 |

The backoff sum is `5 * (1 + 2 + 3 + 4 + 5 + 6 + 7) = 140 ms` per genuinely
absent file.

Active hook measurements from `perf-audit/results/runtime.md`
(`perf-audit/local-raw/reports/runtime.json`):

| Harness hook/adapter | Active p50 ms | Idle p50 ms |
|---|---:|---:|
| Claude `record-human-turn` | 564.263 | not separately measured (idle `continue-workflow` 43.276) |
| Copilot adapter `record-human-turn` | 623.105 | 71.959 |
| Kiro adapter `verb-intercept` | 618.285 | 80.670 |

A Bun CPU profile of active Claude `record-human-turn` shows 89.3% of child
CPU time (468.0 ms) in `sleepSync` across three absent plan-approval runtime
reads: `readPlanApprovalLegacyRecoveryChallenge` (~162.8 ms),
`readProtectedQuestion` (~157.6 ms), and `readPlanApprovalChallenge`
(~147.6 ms). Raw profile and markdown report:
`perf-audit/local-raw/profiles/child-human-turn/` (summary in
`perf-audit/results/read-retry.md`).

CI parity reproduction on Bun 1.4.4 (workflow run
https://github.com/mohitmishra786/aidlc-workflows/actions/runs/52607482943,
`perf-audit/results/ci-summary.md`) shows the same active-vs-idle pattern on
all three OSes:

| Hook/adapter | Active p50 ms (macOS / Linux / Windows) | Idle p50 ms (macOS / Linux / Windows) |
|---|---|---|
| Claude `record-human-turn` | 1,398.522 / 524.527 / 710.359 | 127.239 / 88.212 / 223.863 |
| Kiro `verb-intercept` | 1,400.355 / 570.998 / 727.349 | 143.874 / 133.228 / 239.809 |
| Copilot `record-human-turn` | 1,396.495 / 556.258 / 679.101 | 178.301 / 115.720 / 175.044 |

The CI run measured wall time only (no CPU profile); the profile above is
the local Bun 1.5.0 evidence for the cause.

## Steps to reproduce

```bash
cd /Users/chessman/Projects/Github/aidlc-workflows
bun perf-audit/bench/bench-read-retry.ts
bun perf-audit/bench/bench-runtime.ts   # rebuilds fixtures from dist/ and records hook timings
```

The microbenchmark uses the materialized `dist/claude/.claude/tools/aidlc-locks.ts`.
The hook benchmark builds active/idle fixtures from `dist/` and sends the
recorded hook payload shapes; no model call is made.

## Expected behaviour / suggested fix

Reading an optional runtime file that is simply not there should cost a
single failed stat/read, not 140 ms of synchronous sleep. Keep the retry
loop for real replacement races (`FILE_CHANGED_DURING_READ` and the observed
`<path> (deleted)` transient), but let optional JSON readers treat a
genuinely absent path as `null` cheaply, for example by gating the atomic
read on `existsSync` for `readPlanApprovalRuntimeJson` callers or by only
sleeping on `ENOENT` after the path has been observed to exist. The audit
makes no production change; this is a suggested direction.
