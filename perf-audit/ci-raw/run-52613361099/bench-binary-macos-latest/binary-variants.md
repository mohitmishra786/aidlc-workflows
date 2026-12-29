# Compiled binary variants: darwin/arm64, Bun 1.4.4, 3 x Apple M1 (Virtual)

Whole process, milliseconds, 15 interleaved samples after one warm round.

| Variant | Flags added | Build exit | Build s | Binary bytes | Error |
|---|---|---:|---:|---:|---|
| base | `none` | 0 | 1.1 | 97003106 |  |
| minify | `--minify` | 0 | 0.5 | 93337442 |  |
| splitting | `--splitting` | 0 | 0.8 | 97333346 |  |
| bytecode-cjs | `--bytecode` | 1 | 0.1 | 0 | error: "await" can only be used inside an "async" function |
| bytecode-esm | `--bytecode --format=esm` | 0 | 3.1 | 111335522 |  |
| splitting-minify-bytecode-esm | `--splitting --minify --bytecode --format=esm` | 0 | 3 | 107719394 |  |

| Scenario | Variant | min | p50 | p95 | max | Exit | Same stdout as base |
|---|---|---:|---:|---:|---:|---|---|
| aidlc --version | base | 139.4 | 162.9 | 336.2 | 336.2 | 0 | true |
| aidlc --version | minify | 91.4 | 153.8 | 244.3 | 244.3 | 0 | true |
| aidlc --version | splitting | 23.4 | 32.2 | 54.3 | 54.3 | 0 | true |
| aidlc --version | bytecode-esm | 18.3 | 23.6 | 44.6 | 44.6 | 0 | true |
| aidlc --version | splitting-minify-bytecode-esm | 12.4 | 22.1 | 37.2 | 37.2 | 0 | true |
| hook: guard-tool-call | base | 191.1 | 264.4 | 410 | 410 | 0 | true |
| hook: guard-tool-call | minify | 175.8 | 228.6 | 334.9 | 334.9 | 0 | true |
| hook: guard-tool-call | splitting | 91.8 | 120.7 | 166.8 | 166.8 | 0 | true |
| hook: guard-tool-call | bytecode-esm | 67.9 | 102.4 | 137.1 | 137.1 | 0 | true |
| hook: guard-tool-call | splitting-minify-bytecode-esm | 70 | 111.3 | 173.8 | 173.8 | 0 | true |
| hook: review-freeze (starts a child engine) | base | 418.2 | 482.2 | 711.9 | 711.9 | 0 | true |
| hook: review-freeze (starts a child engine) | minify | 352.7 | 410.5 | 644.4 | 644.4 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting | 160.9 | 194.8 | 316 | 316 | 0 | true |
| hook: review-freeze (starts a child engine) | bytecode-esm | 114.2 | 171.1 | 274.8 | 274.8 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting-minify-bytecode-esm | 124.6 | 156.6 | 337.8 | 337.8 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | base | 441.9 | 531.6 | 753.2 | 753.2 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | minify | 391.7 | 444.7 | 569.1 | 569.1 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting | 199.9 | 241.3 | 358.4 | 358.4 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | bytecode-esm | 158.3 | 232.6 | 397.2 | 397.2 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting-minify-bytecode-esm | 136.8 | 203.6 | 402.2 | 402.2 | 0 | true |
| engine orchestrate next | base | 338.9 | 391.7 | 538.7 | 538.7 | 0 | true |
| engine orchestrate next | minify | 304.5 | 337.8 | 438.6 | 438.6 | 0 | true |
| engine orchestrate next | splitting | 279.2 | 390.7 | 494.1 | 494.1 | 0 | true |
| engine orchestrate next | bytecode-esm | 157.8 | 222.7 | 300.7 | 300.7 | 0 | true |
| engine orchestrate next | splitting-minify-bytecode-esm | 160.6 | 211.8 | 367.4 | 367.4 | 0 | true |
