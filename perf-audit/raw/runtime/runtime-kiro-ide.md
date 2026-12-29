# Runtime bench: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

20 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro-ide | bun | active | shell before | 1 | 6 | 352.3 | 352.3 | 558.9 |
| kiro-ide | bun | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | write before | 1 | 4 | 345.6 | 345.6 | 374.7 |
| kiro-ide | bun | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | prompt | 1 | 2 | 654.8 | 654.8 | 676.3 |
| kiro-ide | bun | active | stop | 1 | 2 | 202.3 | 202.3 | 218.3 |
| kiro-ide | bun | active | session start | 1 | 2 | 254.4 | 254.4 | 265.1 |
| kiro-ide | bun | idle | shell before | 1 | 4 | 337.1 | 337.1 | 355.2 |
| kiro-ide | bun | idle | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | write before | 1 | 4 | 334.6 | 334.6 | 347.6 |
| kiro-ide | bun | idle | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | prompt | 1 | 3 | 196.4 | 196.4 | 207.5 |
| kiro-ide | bun | idle | stop | 1 | 2 | 188.8 | 188.8 | 205.4 |
| kiro-ide | bun | idle | session start | 1 | 2 | 293.5 | 293.5 | 304.6 |
| kiro-ide | native | active | shell before | 1 | not counted | 894.6 | 894.6 | 1476.4 |
| kiro-ide | native | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | write before | 1 | not counted | 934 | 934 | 1012.9 |
| kiro-ide | native | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | prompt | 1 | not counted | 968.1 | 968.1 | 1064.7 |
| kiro-ide | native | active | stop | 1 | not counted | 525.7 | 525.7 | 623.2 |
| kiro-ide | native | active | session start | 1 | not counted | 569.2 | 569.2 | 643 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro-ide | bun | active | shell before: guard-tool-call | 546.1 | 333.3 | 352.3 | 558.9 | 570.7 | 570.7 | 396.2 | 60.8 | 0 |
| kiro-ide | bun | active | write before: guard-tool-call | 336 | 324.1 | 345.6 | 374.7 | 376.1 | 376.1 | 388 | 60.8 | 0 |
| kiro-ide | bun | active | prompt: person-message | 651.9 | 644.1 | 654.8 | 676.3 | 694 | 694 | 267.9 | 61 | 0 |
| kiro-ide | bun | active | stop: continue-workflow | 200.6 | 190.5 | 202.3 | 218.3 | 236.4 | 236.4 | 228.3 | 60.7 | 0 |
| kiro-ide | bun | active | session start: session-start | 262.3 | 246.8 | 254.4 | 265.1 | 284.2 | 284.2 | 288.1 | 61.6 | 0 |
| kiro-ide | bun | active | front gate off (AIDLC_HOOK_DEBUG): after-shell | 318.4 | 308 | 317.6 | 340.4 | 347.9 | 347.9 | 362.8 | 61 | 0 |
| kiro-ide | bun | active | front gate .noop skip: after-shell | 38.3 | 34.1 | 35.4 | 38.5 | 38.9 | 38.9 | 41.9 | 43.7 | 0 |
| kiro-ide | bun | idle | shell before: guard-tool-call | 355.2 | 318.2 | 337.1 | 355.2 | 358 | 358 | 379.1 | 60.5 | 0 |
| kiro-ide | bun | idle | write before: guard-tool-call | 330.3 | 323.6 | 334.6 | 347.6 | 370.6 | 370.6 | 377.3 | 61 | 0 |
| kiro-ide | bun | idle | prompt: person-message | 196.4 | 186.4 | 196.4 | 207.5 | 208.8 | 208.8 | 223.6 | 62 | 0 |
| kiro-ide | bun | idle | stop: continue-workflow | 188.5 | 182.2 | 188.8 | 205.4 | 206.1 | 206.1 | 214.3 | 60.7 | 0 |
| kiro-ide | bun | idle | session start: session-start | 300 | 276.7 | 293.5 | 304.6 | 317.3 | 317.3 | 332 | 61 | 0 |
| kiro-ide | native | active | shell before: guard-tool-call | 1738.8 | 871.3 | 894.6 | 1476.4 | 1738.8 | 1738.8 | 917 | 73.1 | 0 |
| kiro-ide | native | active | write before: guard-tool-call | 893.4 | 886.5 | 934 | 1012.9 | 1070.7 | 1070.7 | 959.5 | 72.5 | 0 |
| kiro-ide | native | active | prompt: person-message | 945.1 | 937.7 | 968.1 | 1064.7 | 1112 | 1112 | 564 | 71.9 | 0 |
| kiro-ide | native | active | stop: continue-workflow | 548.4 | 506.1 | 525.7 | 623.2 | 680.9 | 680.9 | 537.8 | 71.8 | 0 |
| kiro-ide | native | active | session start: session-start | 588.5 | 556.6 | 569.2 | 643 | 660.8 | 660.8 | 591.6 | 72.4 | 0 |
