# Runtime bench: win32/x64, Bun 1.4.4, 4 x AMD EPYC 7763 64-Core Processor                

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| copilot | bun | active | shell before | 1 | 1 | 161.6 | 161.6 | 166.4 |
| copilot | bun | active | shell after | 1 | 2 | 201.9 | 201.9 | 211.1 |
| copilot | bun | active | write before | 1 | 1 | 163.4 | 163.4 | 176.5 |
| copilot | bun | active | write after | 1 | 2 | 189.9 | 189.9 | 197.4 |
| copilot | bun | active | read before | 1 | 1 | 106.9 | 106.9 | 110.5 |
| copilot | bun | active | read after | 1 | 1 | 93.8 | 93.8 | 98.9 |
| copilot | bun | active | prompt | 1 | 2 | 780.8 | 780.8 | 794.7 |
| copilot | bun | active | stop | 1 | 2 | 293 | 293 | 312.5 |
| copilot | bun | active | session start | 1 | 2 | 333.8 | 333.8 | 354.4 |
| copilot | bun | idle | shell before | 1 | 1 | 152.4 | 152.4 | 161.8 |
| copilot | bun | idle | shell after | 1 | 2 | 183.3 | 183.3 | 187.5 |
| copilot | bun | idle | write before | 1 | 1 | 143.8 | 143.8 | 158.4 |
| copilot | bun | idle | write after | 1 | 2 | 189.4 | 189.4 | 196.9 |
| copilot | bun | idle | read before | 1 | 1 | 106.5 | 106.5 | 112.4 |
| copilot | bun | idle | read after | 1 | 1 | 94.6 | 94.6 | 100.3 |
| copilot | bun | idle | prompt | 1 | 2 | 232.3 | 232.3 | 245.2 |
| copilot | bun | idle | stop | 1 | 2 | 204.8 | 204.8 | 210.5 |
| copilot | bun | idle | session start | 1 | 2 | 322.7 | 322.7 | 328 |
| copilot | native | active | shell before | 1 | not counted | 336.3 | 336.3 | 751.5 |
| copilot | native | active | shell after | 1 | not counted | 567.8 | 567.8 | 1013.4 |
| copilot | native | active | write before | 1 | not counted | 361.9 | 361.9 | 437.2 |
| copilot | native | active | write after | 1 | not counted | 561.2 | 561.2 | 850.5 |
| copilot | native | active | read before | 1 | not counted | 292.1 | 292.1 | 299 |
| copilot | native | active | read after | 1 | not counted | 275.5 | 275.5 | 292.8 |
| copilot | native | active | prompt | 1 | not counted | 1093.8 | 1093.8 | 1122.3 |
| copilot | native | active | stop | 1 | not counted | 632 | 632 | 667.6 |
| copilot | native | active | session start | 1 | not counted | 684.8 | 684.8 | 1242.6 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| copilot | bun | active | shell before: guard-tool-call | 161 | 158.6 | 161.6 | 166.4 | 166.4 | 166.4 | 171.9 | 54.5 | 0 |
| copilot | bun | active | shell after: post-tool | 209.8 | 198.9 | 201.9 | 211.1 | 211.1 | 211.1 | 109.4 | 48.1 | 0 |
| copilot | bun | active | write before: guard-tool-call | 176.5 | 161.1 | 163.4 | 176.5 | 176.5 | 176.5 | 171.9 | 56.2 | 0 |
| copilot | bun | active | write after: post-tool | 191.1 | 187.1 | 189.9 | 197.4 | 197.4 | 197.4 | 93.8 | 48.3 | 0 |
| copilot | bun | active | read before: guard-tool-call | 107.4 | 105.6 | 106.9 | 110.5 | 110.5 | 110.5 | 109.4 | 49.3 | 0 |
| copilot | bun | active | read after: post-tool | 94.9 | 92.5 | 93.8 | 98.9 | 98.9 | 98.9 | 93.8 | 48.4 | 0 |
| copilot | bun | active | prompt: record-human-turn | 779.1 | 774.5 | 780.8 | 794.7 | 794.7 | 794.7 | 125 | 48.5 | 0 |
| copilot | bun | active | stop: continue-workflow | 292.1 | 283.4 | 293 | 312.5 | 312.5 | 312.5 | 109.4 | 48.3 | 0 |
| copilot | bun | active | session start: session-start | 338.6 | 329.7 | 333.8 | 354.4 | 354.4 | 354.4 | 109.4 | 48.4 | 0 |
| copilot | bun | idle | shell before: guard-tool-call | 157.5 | 148.4 | 152.4 | 161.8 | 161.8 | 161.8 | 156.3 | 55.7 | 0 |
| copilot | bun | idle | shell after: post-tool | 186.7 | 180.1 | 183.3 | 187.5 | 187.5 | 187.5 | 109.4 | 50.6 | 0 |
| copilot | bun | idle | write before: guard-tool-call | 143 | 141 | 143.8 | 158.4 | 158.4 | 158.4 | 156.3 | 55.6 | 0 |
| copilot | bun | idle | write after: post-tool | 189.4 | 187.5 | 189.4 | 196.9 | 196.9 | 196.9 | 93.8 | 50.2 | 0 |
| copilot | bun | idle | read before: guard-tool-call | 112.4 | 104.4 | 106.5 | 112.4 | 112.4 | 112.4 | 109.4 | 50.7 | 0 |
| copilot | bun | idle | read after: post-tool | 96.4 | 91.8 | 94.6 | 100.3 | 100.3 | 100.3 | 109.4 | 50.4 | 0 |
| copilot | bun | idle | prompt: record-human-turn | 219.7 | 219.7 | 232.3 | 245.2 | 245.2 | 245.2 | 109.4 | 50.8 | 0 |
| copilot | bun | idle | stop: continue-workflow | 210.5 | 201.9 | 204.8 | 210.5 | 210.5 | 210.5 | 109.4 | 50.1 | 0 |
| copilot | bun | idle | session start: session-start | 318.7 | 317.8 | 322.7 | 328 | 328 | 328 | 109.4 | 50.8 | 0 |
| copilot | native | active | shell before: guard-tool-call | 751.5 | 331.2 | 336.3 | 751.5 | 751.5 | 751.5 | 343.8 | 81.7 | 0 |
| copilot | native | active | shell after: post-tool | 583.5 | 545.1 | 567.8 | 1013.4 | 1013.4 | 1013.4 | 296.9 | 67.1 | 0 |
| copilot | native | active | write before: guard-tool-call | 437.2 | 340.2 | 361.9 | 437.2 | 437.2 | 437.2 | 375 | 73 | 0 |
| copilot | native | active | write after: post-tool | 585.7 | 532.7 | 561.2 | 850.5 | 850.5 | 850.5 | 281.3 | 67.3 | 0 |
| copilot | native | active | read before: guard-tool-call | 293.8 | 275.7 | 292.1 | 299 | 299 | 299 | 296.9 | 67.5 | 0 |
| copilot | native | active | read after: post-tool | 282.1 | 265.1 | 275.5 | 292.8 | 292.8 | 292.8 | 281.3 | 66.7 | 0 |
| copilot | native | active | prompt: record-human-turn | 1093.8 | 1083.7 | 1093.8 | 1122.3 | 1122.3 | 1122.3 | 296.9 | 67.2 | 0 |
| copilot | native | active | stop: continue-workflow | 658.4 | 624.6 | 632 | 667.6 | 667.6 | 667.6 | 281.3 | 67 | 0 |
| copilot | native | active | session start: session-start | 885.1 | 675 | 684.8 | 1242.6 | 1242.6 | 1242.6 | 281.3 | 67.4 | 0 |
