# Atomic-read missing-file retry microbenchmark

Generated: 2026-12-29T20:23:28.879Z — Bun 1.5.0, darwin/arm64.

Source boundary: `readAtomicReplacedFileNoFollowOrThrow` in `core/tools/aidlc-locks.ts` (materialized in `dist/claude/.claude/tools/aidlc-locks.ts`).

| Operation | Iterations | Mean ms | p50 ms | p95 ms | Max ms |
|---|---:|---:|---:|---:|---:|
| readAtomicReplacedFileNoFollowOrThrow(existing) | 200 | 0.0221 | 0.0213 | 0.0257 | 0.0423 |
| readAtomicReplacedFileNoFollowOrThrow(missing) [retries ENOENT] | 10 | 164.039 | 165.0079 | 166.7025 | 166.7025 |
| readRegularFileNoFollowOrThrow(missing) [single attempt] | 500 | 0.0052 | 0.0045 | 0.0079 | 0.039 |
| existsSync(missing) | 5000 | 0.0014 | 0.0013 | 0.0016 | 0.0297 |

The 8-attempt backoff sum is 5*(1+2+3+4+5+6+7) = 140 ms per genuinely absent file.
A Bun CPU profile of active `record-human-turn` shows 3 absent plan-approval runtime reads (~468 ms of `sleepSync`):

- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readPlanApprovalLegacyRecoveryChallenge` (~162.8 ms)
- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readProtectedQuestion` (~157.6 ms)
- `readAtomicReplacedFileNoFollowOrThrow` <- `readPlanApprovalRuntimeJson` <- `readPlanApprovalChallenge` (~147.6 ms)

Evidence: `perf-audit/local-raw/profiles/child-human-turn/*.cpuprofile` and `*.md`.
