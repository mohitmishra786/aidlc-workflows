# Selected deterministic tests (local)

Generated: 2026-12-29T20:29:10.207Z — Bun 1.5.0, darwin/arm64.

Total wall time across 3 files: 33.1 s.

| Tier | Test file | Status | Wall s | Test files | Failed files | Cases | Assertions | Failed assertions | Skipped | Logs |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| unit | `t-kiro-hooks-off.test.ts` | PASS | 7.57 | 1 | 0 | 9 | 9 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-hooks-off/stdout.log` |
| unit | `t-kiro-hook-exit-code.test.ts` | PASS | 7.37 | 1 | 0 | 3 | 3 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-hook-exit-code/stdout.log` |
| unit | `t-kiro-ide-hook-front-gate.test.ts` | PASS | 18.17 | 1 | 0 | 32 | 32 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-ide-hook-front-gate/stdout.log` |

All selected test files passed.

## Selection notes

Files intentionally excluded from this selected run because of their weight in the repository's timing tables (they remain in full-suite CI): `t249-copilot-adapter.test.ts` (~957 s), `t-guard-matrix-classic.test.ts` (~1030 s), `t-guard-matrix-plan-edit.test.ts` (~479 s), `t-scope-run-enterprise.test.ts` (~566 s), and the live/e2e tiers.
