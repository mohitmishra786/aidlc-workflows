# Compiled binary variants: linux/x64, Bun 1.4.4, 4 x AMD EPYC 7763 64-Core Processor

Whole process, milliseconds, 15 interleaved samples after one warm round.

| Variant | Flags added | Build exit | Build s | Binary bytes | Error |
|---|---|---:|---:|---:|---|
| base | `none` | 0 | 0.4 | 116902064 |  |
| minify | `--minify` | 0 | 0.4 | 113281200 |  |
| splitting | `--splitting` | 0 | 0.4 | 117233840 |  |
| bytecode-cjs | `--bytecode` | 1 | 0.1 | 0 | error: "await" can only be used inside an "async" function |
| bytecode-esm | `--bytecode --format=esm` | 0 | 2.5 | 131135664 |  |
| splitting-minify-bytecode-esm | `--splitting --minify --bytecode --format=esm` | 0 | 2.5 | 127547568 |  |

| Scenario | Variant | min | p50 | p95 | max | Exit | Same stdout as base |
|---|---|---:|---:|---:|---:|---|---|
| aidlc --version | base | 146.1 | 148.5 | 153.3 | 153.3 | 0 | true |
| aidlc --version | minify | 122.7 | 125.1 | 128.7 | 128.7 | 0 | true |
| aidlc --version | splitting | 23.3 | 23.5 | 27.4 | 27.4 | 0 | true |
| aidlc --version | bytecode-esm | 14.9 | 15.4 | 18.9 | 18.9 | 0 | true |
| aidlc --version | splitting-minify-bytecode-esm | 9.9 | 10.3 | 10.7 | 10.7 | 0 | true |
| hook: guard-tool-call | base | 212.4 | 215.3 | 220.5 | 220.5 | 0 | true |
| hook: guard-tool-call | minify | 189.9 | 193.8 | 199.5 | 199.5 | 0 | true |
| hook: guard-tool-call | splitting | 94.4 | 96 | 101.4 | 101.4 | 0 | true |
| hook: guard-tool-call | bytecode-esm | 78.5 | 80 | 81.5 | 81.5 | 0 | true |
| hook: guard-tool-call | splitting-minify-bytecode-esm | 75 | 76.5 | 78.4 | 78.4 | 0 | true |
| hook: review-freeze (starts a child engine) | base | 407.8 | 415.4 | 425.7 | 425.7 | 0 | true |
| hook: review-freeze (starts a child engine) | minify | 360 | 368 | 382.3 | 382.3 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting | 168.4 | 172.2 | 187.8 | 187.8 | 0 | true |
| hook: review-freeze (starts a child engine) | bytecode-esm | 140.6 | 143.2 | 147.3 | 147.3 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting-minify-bytecode-esm | 131.1 | 133 | 136.3 | 136.3 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | base | 437.7 | 448.2 | 462.4 | 462.4 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | minify | 390.7 | 400.2 | 407.2 | 407.2 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting | 202.6 | 205.3 | 221.4 | 221.4 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | bytecode-esm | 169.6 | 173 | 176.3 | 176.3 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting-minify-bytecode-esm | 161.5 | 165.2 | 167 | 167 | 0 | true |
| engine orchestrate next | base | 312.1 | 322.9 | 345.2 | 345.2 | 0 | true |
| engine orchestrate next | minify | 286.7 | 294.9 | 310.4 | 310.4 | 0 | true |
| engine orchestrate next | splitting | 288.2 | 296.5 | 306.1 | 306.1 | 0 | true |
| engine orchestrate next | bytecode-esm | 134.2 | 145.7 | 155.7 | 155.7 | 0 | true |
| engine orchestrate next | splitting-minify-bytecode-esm | 131.9 | 148.3 | 153.1 | 153.1 | 0 | true |
