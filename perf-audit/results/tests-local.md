# Selected deterministic tests (local)

Generated: 2026-12-29T20:44:58.726Z — Bun 1.5.0, darwin/arm64.

Total wall time across 14 files: 981.6 s.

| Tier | Test file | Status | Wall s | Test files | Failed files | Cases | Assertions | Failed assertions | Skipped | Logs |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| unit | `t-kiro-hooks-off.test.ts` | PASS | 7.57 | 1 | 0 | 9 | 9 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-hooks-off/stdout.log` |
| unit | `t-kiro-hook-exit-code.test.ts` | PASS | 7.37 | 1 | 0 | 3 | 3 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-hook-exit-code/stdout.log` |
| unit | `t-kiro-ide-hook-front-gate.test.ts` | PASS | 18.17 | 1 | 0 | 32 | 32 | 0 | 0 | `perf-audit/local-raw/tests/local/t-kiro-ide-hook-front-gate/stdout.log` |
| unit | `t147-kiro-hook-adapter.test.ts` | PASS | 48.95 | 1 | 0 | 97 | 97 | 0 | 0 | `perf-audit/local-raw/tests/local/t147-kiro-hook-adapter/stdout.log` |
| unit | `t250-copilot-adapter-security.test.ts` | PASS | 60.65 | 1 | 0 | 74 | 74 | 0 | 0 | `perf-audit/local-raw/tests/local/t250-copilot-adapter-security/stdout.log` |
| unit | `t-copilot-directive-budget.test.ts` | PASS | 115.57 | 1 | 0 | 38 | 38 | 0 | 0 | `perf-audit/local-raw/tests/local/t-copilot-directive-budget/stdout.log` |
| unit | `t267-usage.test.ts` | PASS | 7.32 | 1 | 0 | 73 | 73 | 0 | 0 | `perf-audit/local-raw/tests/local/t267-usage/stdout.log` |
| unit | `t271-usage-tracking-kill-switch.test.ts` | PASS | 6.15 | 1 | 0 | 4 | 4 | 0 | 0 | `perf-audit/local-raw/tests/local/t271-usage-tracking-kill-switch/stdout.log` |
| integration | `t-scope-host-kiro.test.ts` | PASS | 122.65 | 1 | 0 | 1 | 1 | 0 | 0 | `perf-audit/local-raw/tests/local/t-scope-host-kiro/stdout.log` |
| integration | `t-scope-host-copilot.test.ts` | PASS | 101.87 | 1 | 0 | 1 | 1 | 0 | 0 | `perf-audit/local-raw/tests/local/t-scope-host-copilot/stdout.log` |
| integration | `t-scope-host-kiro-ide.test.ts` | PASS | 129.88 | 1 | 0 | 1 | 1 | 0 | 0 | `perf-audit/local-raw/tests/local/t-scope-host-kiro-ide/stdout.log` |
| integration | `t-scope-run-express.test.ts` | PASS | 38.66 | 1 | 0 | 1 | 1 | 0 | 0 | `perf-audit/local-raw/tests/local/t-scope-run-express/stdout.log` |
| integration | `t-scope-run-feature.test.ts` | PASS | 204.35 | 1 | 0 | 1 | 1 | 0 | 0 | `perf-audit/local-raw/tests/local/t-scope-run-feature/stdout.log` |
| integration | `t-guard-matrix-composed.test.ts` | PASS | 112.45 | 1 | 0 | 4 | 4 | 0 | 0 | `perf-audit/local-raw/tests/local/t-guard-matrix-composed/stdout.log` |

All selected test files passed.

## Selection notes

Files intentionally excluded from this selected run because of their weight in the repository's timing tables (they remain in full-suite CI): `t249-copilot-adapter.test.ts` (~957 s), `t-guard-matrix-classic.test.ts` (~1030 s), `t-guard-matrix-plan-edit.test.ts` (~479 s), `t-scope-run-enterprise.test.ts` (~566 s), and the live/e2e tiers.
