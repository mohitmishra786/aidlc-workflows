# Compiled binary variants: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

Whole process, milliseconds, 15 interleaved samples after one warm round.

| Variant | Flags added | Build exit | Build s | Binary bytes | Error |
|---|---|---:|---:|---:|---|
| base | `none` | 0 | 0.4 | 116988080 |  |
| minify | `--minify` | 0 | 0.3 | 113367216 |  |
| splitting | `--splitting` | 0 | 0.3 | 117319856 |  |
| bytecode-cjs | `--bytecode` | 1 | 0.1 | 0 | error: "await" can only be used inside an "async" function |
| bytecode-esm | `--bytecode --format=esm` | 0 | 2.8 | 131221680 |  |
| splitting-minify-bytecode-esm | `--splitting --minify --bytecode --format=esm` | 0 | 2.7 | 127633584 |  |

| Scenario | Variant | min | p50 | p95 | max | Exit | Same stdout as base |
|---|---|---:|---:|---:|---:|---|---|
| aidlc --version | base | 156.6 | 168.1 | 202.4 | 202.4 | 0 | true |
| aidlc --version | minify | 127.7 | 140.1 | 183.3 | 183.3 | 0 | true |
| aidlc --version | splitting | 23.3 | 25.9 | 39.3 | 39.3 | 0 | true |
| aidlc --version | bytecode-esm | 15.5 | 16.9 | 26.5 | 26.5 | 0 | true |
| aidlc --version | splitting-minify-bytecode-esm | 10.6 | 11 | 16.9 | 16.9 | 0 | true |
| hook: guard-tool-call | base | 219 | 241.1 | 333.7 | 333.7 | 0 | true |
| hook: guard-tool-call | minify | 199.7 | 215.3 | 389.5 | 389.5 | 0 | true |
| hook: guard-tool-call | splitting | 98.3 | 105.1 | 137.7 | 137.7 | 0 | true |
| hook: guard-tool-call | bytecode-esm | 81.6 | 87 | 111.3 | 111.3 | 0 | true |
| hook: guard-tool-call | splitting-minify-bytecode-esm | 78 | 83.3 | 102.7 | 102.7 | 0 | true |
| hook: review-freeze (starts a child engine) | base | 438 | 463.6 | 535 | 535 | 0 | true |
| hook: review-freeze (starts a child engine) | minify | 386.4 | 413.4 | 505.8 | 505.8 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting | 182.8 | 189 | 215 | 215 | 0 | true |
| hook: review-freeze (starts a child engine) | bytecode-esm | 150.1 | 160 | 169.2 | 169.2 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting-minify-bytecode-esm | 136.7 | 148.4 | 158.7 | 158.7 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | base | 475.6 | 501.7 | 562 | 562 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | minify | 412.5 | 451.4 | 516.9 | 516.9 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting | 205.2 | 221.3 | 280.8 | 280.8 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | bytecode-esm | 173.3 | 190.5 | 200.1 | 200.1 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting-minify-bytecode-esm | 165.1 | 180.3 | 194.7 | 194.7 | 0 | true |
| engine orchestrate next | base | 397.6 | 439 | 480.3 | 480.3 | 0 | true |
| engine orchestrate next | minify | 360.9 | 397.1 | 486.3 | 486.3 | 0 | true |
| engine orchestrate next | splitting | 373.9 | 409.3 | 479.7 | 479.7 | 0 | true |
| engine orchestrate next | bytecode-esm | 213.3 | 230.2 | 294.5 | 294.5 | 0 | true |
| engine orchestrate next | splitting-minify-bytecode-esm | 202.2 | 228.1 | 325.4 | 325.4 | 0 | true |
