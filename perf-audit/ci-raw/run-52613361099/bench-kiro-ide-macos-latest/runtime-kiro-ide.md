# Runtime bench: darwin/arm64, Bun 1.4.4, 3 x Apple M1 (Virtual)

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro-ide | bun | active | shell before | 1 | 6 | 384.2 | 384.2 | 617.7 |
| kiro-ide | bun | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | write before | 1 | 4 | 277.3 | 277.3 | 322.8 |
| kiro-ide | bun | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | prompt | 1 | 2 | 1422.3 | 1422.3 | 1583 |
| kiro-ide | bun | active | stop | 1 | 2 | 165.2 | 165.2 | 205.7 |
| kiro-ide | bun | active | session start | 1 | 2 | 194.8 | 194.8 | 250.9 |
| kiro-ide | bun | idle | shell before | 1 | 4 | 259.3 | 259.3 | 290.8 |
| kiro-ide | bun | idle | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | write before | 1 | 4 | 250.6 | 250.6 | 311.3 |
| kiro-ide | bun | idle | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | prompt | 1 | 3 | 143.7 | 143.7 | 211.4 |
| kiro-ide | bun | idle | stop | 1 | 2 | 149.1 | 149.1 | 192.6 |
| kiro-ide | bun | idle | session start | 1 | 2 | 184 | 184 | 211.8 |
| kiro-ide | native | active | shell before | 1 | not counted | 715.9 | 715.9 | 1836.6 |
| kiro-ide | native | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | write before | 1 | not counted | 814.1 | 814.1 | 1056.1 |
| kiro-ide | native | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | prompt | 1 | not counted | 1605.8 | 1605.8 | 1740.8 |
| kiro-ide | native | active | stop | 1 | not counted | 336.2 | 336.2 | 409.8 |
| kiro-ide | native | active | session start | 1 | not counted | 403.9 | 403.9 | 495.4 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro-ide | bun | active | shell before: guard-tool-call | 396.1 | 226.2 | 384.2 | 617.7 | 617.7 | 617.7 | 447 | 46.5 | 0 |
| kiro-ide | bun | active | write before: guard-tool-call | 282.9 | 238.2 | 277.3 | 322.8 | 322.8 | 322.8 | 297.6 | 43.3 | 0 |
| kiro-ide | bun | active | prompt: person-message | 1488.6 | 1270.1 | 1422.3 | 1583 | 1583 | 1583 | 221.1 | 43.1 | 0 |
| kiro-ide | bun | active | stop: continue-workflow | 177 | 142.9 | 165.2 | 205.7 | 205.7 | 205.7 | 180.2 | 42 | 0 |
| kiro-ide | bun | active | session start: session-start | 183.8 | 180.1 | 194.8 | 250.9 | 250.9 | 250.9 | 230.9 | 53.4 | 0 |
| kiro-ide | bun | active | front gate off (AIDLC_HOOK_DEBUG): after-shell | 216.8 | 207.4 | 219.3 | 260.3 | 260.3 | 260.3 | 254.8 | 46.4 | 0 |
| kiro-ide | bun | active | front gate .noop skip: after-shell | 30.9 | 26.4 | 28.6 | 38 | 38 | 38 | 32.6 | 26.4 | 0 |
| kiro-ide | bun | idle | shell before: guard-tool-call | 248.4 | 242.6 | 259.3 | 290.8 | 290.8 | 290.8 | 293 | 43 | 0 |
| kiro-ide | bun | idle | write before: guard-tool-call | 255.5 | 219.4 | 250.6 | 311.3 | 311.3 | 311.3 | 283.2 | 42.9 | 0 |
| kiro-ide | bun | idle | prompt: person-message | 161 | 128.2 | 143.7 | 211.4 | 211.4 | 211.4 | 168.9 | 42.4 | 0 |
| kiro-ide | bun | idle | stop: continue-workflow | 157.8 | 125.6 | 149.1 | 192.6 | 192.6 | 192.6 | 166.9 | 43.2 | 0 |
| kiro-ide | bun | idle | session start: session-start | 207.4 | 172.4 | 184 | 211.8 | 211.8 | 211.8 | 211.5 | 50.5 | 0 |
| kiro-ide | native | active | shell before: guard-tool-call | 1836.6 | 640.4 | 715.9 | 1836.6 | 1836.6 | 1836.6 | 715.8 | 77.7 | 0 |
| kiro-ide | native | active | write before: guard-tool-call | 689.3 | 652.4 | 814.1 | 1056.1 | 1056.1 | 1056.1 | 785.9 | 59.1 | 0 |
| kiro-ide | native | active | prompt: person-message | 1613.6 | 1453.3 | 1605.8 | 1740.8 | 1740.8 | 1740.8 | 402.4 | 58.3 | 0 |
| kiro-ide | native | active | stop: continue-workflow | 386.7 | 326.9 | 336.2 | 409.8 | 409.8 | 409.8 | 342.7 | 58.2 | 0 |
| kiro-ide | native | active | session start: session-start | 400.4 | 352 | 403.9 | 495.4 | 495.4 | 495.4 | 412 | 68.2 | 0 |
