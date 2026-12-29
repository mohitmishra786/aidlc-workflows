# Compiled binary variants: win32/x64, Bun 1.4.4, 4 x INTEL(R) XEON(R) PLATINUM 8573C

Whole process, milliseconds, 15 interleaved samples after one warm round.

| Variant | Flags added | Build exit | Build s | Binary bytes | Error |
|---|---|---:|---:|---:|---|
| base | `none` | 0 | 2.1 | 123086336 |  |
| minify | `--minify` | 0 | 2.1 | 119455744 |  |
| splitting | `--splitting` | 0 | 2 | 123419648 |  |
| bytecode-cjs | `--bytecode` | 1 | 0.1 | 0 | error: "await" can only be used inside an "async" function |
| bytecode-esm | `--bytecode --format=esm` | 0 | 4.7 | 137377792 |  |
| splitting-minify-bytecode-esm | `--splitting --minify --bytecode --format=esm` | 0 | 4.6 | 133788160 |  |

| Scenario | Variant | min | p50 | p95 | max | Exit | Same stdout as base |
|---|---|---:|---:|---:|---:|---|---|
| aidlc --version | base | 217.9 | 220.8 | 239 | 239 | 0 | true |
| aidlc --version | minify | 184.4 | 188.4 | 201.7 | 201.7 | 0 | true |
| aidlc --version | splitting | 140.7 | 143.3 | 172 | 172 | 0 | true |
| aidlc --version | bytecode-esm | 42.7 | 43.8 | 49.5 | 49.5 | 0 | true |
| aidlc --version | splitting-minify-bytecode-esm | 39.2 | 40.3 | 44.6 | 44.6 | 0 | true |
| hook: guard-tool-call | base | 306.9 | 310.8 | 328 | 328 | 0 | true |
| hook: guard-tool-call | minify | 273.1 | 281.2 | 303.2 | 303.2 | 0 | true |
| hook: guard-tool-call | splitting | 225 | 228.6 | 250.8 | 250.8 | 0 | true |
| hook: guard-tool-call | bytecode-esm | 127.3 | 132.1 | 150.9 | 150.9 | 0 | true |
| hook: guard-tool-call | splitting-minify-bytecode-esm | 123.8 | 126.7 | 136.7 | 136.7 | 0 | true |
| hook: review-freeze (starts a child engine) | base | 584.3 | 595.3 | 649.6 | 649.6 | 0 | true |
| hook: review-freeze (starts a child engine) | minify | 523.5 | 533.8 | 561.3 | 561.3 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting | 424 | 434.7 | 471.3 | 471.3 | 0 | true |
| hook: review-freeze (starts a child engine) | bytecode-esm | 227.1 | 232.7 | 255.8 | 255.8 | 0 | true |
| hook: review-freeze (starts a child engine) | splitting-minify-bytecode-esm | 219.1 | 226.5 | 258.5 | 258.5 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | base | 633.3 | 648.4 | 694.2 | 694.2 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | minify | 569.8 | 587.6 | 627.3 | 627.3 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting | 467.4 | 479.5 | 519.8 | 519.8 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | bytecode-esm | 269.6 | 280 | 297.1 | 297.1 | 0 | true |
| hook: plan-approval-guard (starts a child engine) | splitting-minify-bytecode-esm | 265.2 | 273.8 | 296 | 296 | 0 | true |
| engine orchestrate next | base | 622.5 | 631.3 | 714.4 | 714.4 | 0 | true |
| engine orchestrate next | minify | 588.6 | 603.4 | 655.8 | 655.8 | 0 | true |
| engine orchestrate next | splitting | 588.4 | 603.1 | 673.3 | 673.3 | 0 | true |
| engine orchestrate next | bytecode-esm | 392.1 | 402.2 | 457.7 | 457.7 | 0 | true |
| engine orchestrate next | splitting-minify-bytecode-esm | 384.7 | 394.3 | 441.7 | 441.7 | 0 | true |
