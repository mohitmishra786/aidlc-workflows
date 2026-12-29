# Runtime bench: win32/x64, Bun 1.4.4, 4 x AMD EPYC 7763 64-Core Processor                

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro-ide | bun | active | shell before | 1 | 6 | 497.6 | 497.6 | 778.7 |
| kiro-ide | bun | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | write before | 1 | 4 | 515.6 | 515.6 | 533.5 |
| kiro-ide | bun | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | prompt | 1 | 2 | 845.5 | 845.5 | 1036.3 |
| kiro-ide | bun | active | stop | 1 | 2 | 358.8 | 358.8 | 400.7 |
| kiro-ide | bun | active | session start | 1 | 2 | 412.5 | 412.5 | 437.3 |
| kiro-ide | bun | idle | shell before | 1 | 4 | 476.1 | 476.1 | 489.2 |
| kiro-ide | bun | idle | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | write before | 1 | 4 | 484.5 | 484.5 | 500 |
| kiro-ide | bun | idle | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | prompt | 1 | 3 | 318.8 | 318.8 | 337.4 |
| kiro-ide | bun | idle | stop | 1 | 2 | 280.5 | 280.5 | 304.9 |
| kiro-ide | bun | idle | session start | 1 | 2 | 396.8 | 396.8 | 415.9 |
| kiro-ide | native | active | shell before | 1 | not counted | 1116.1 | 1116.1 | 2414.4 |
| kiro-ide | native | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | write before | 1 | not counted | 1133.7 | 1133.7 | 1178 |
| kiro-ide | native | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | prompt | 1 | not counted | 1155.6 | 1155.6 | 1685.2 |
| kiro-ide | native | active | stop | 1 | not counted | 660 | 660 | 1037.8 |
| kiro-ide | native | active | session start | 1 | not counted | 711.5 | 711.5 | 728.4 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro-ide | bun | active | shell before: guard-tool-call | 773.8 | 487.5 | 497.6 | 778.7 | 778.7 | 778.7 | 218.8 | 59.3 | 0 |
| kiro-ide | bun | active | write before: guard-tool-call | 492.8 | 492.8 | 515.6 | 533.5 | 533.5 | 533.5 | 218.8 | 59 | 0 |
| kiro-ide | bun | active | prompt: person-message | 834.1 | 823.4 | 845.5 | 1036.3 | 1036.3 | 1036.3 | 234.4 | 59.3 | 0 |
| kiro-ide | bun | active | stop: continue-workflow | 379.8 | 350.7 | 358.8 | 400.7 | 400.7 | 400.7 | 218.8 | 58.8 | 0 |
| kiro-ide | bun | active | session start: session-start | 418.1 | 401.7 | 412.5 | 437.3 | 437.3 | 437.3 | 187.5 | 59.8 | 0 |
| kiro-ide | bun | active | front gate off (AIDLC_HOOK_DEBUG): after-shell | 460.5 | 432.5 | 445.1 | 460.5 | 460.5 | 460.5 | 203.1 | 59.6 | 0 |
| kiro-ide | bun | active | front gate .noop skip: after-shell | 160.8 | 153.1 | 157.3 | 170.1 | 170.1 | 170.1 | 171.9 | 58.1 | 0 |
| kiro-ide | bun | idle | shell before: guard-tool-call | 462.2 | 459.9 | 476.1 | 489.2 | 489.2 | 489.2 | 234.4 | 59.5 | 0 |
| kiro-ide | bun | idle | write before: guard-tool-call | 472.6 | 472.6 | 484.5 | 500 | 500 | 500 | 234.4 | 59.6 | 0 |
| kiro-ide | bun | idle | prompt: person-message | 318.8 | 307.2 | 318.8 | 337.4 | 337.4 | 337.4 | 218.8 | 59.7 | 0 |
| kiro-ide | bun | idle | stop: continue-workflow | 284.6 | 272.2 | 280.5 | 304.9 | 304.9 | 304.9 | 203.1 | 60.1 | 0 |
| kiro-ide | bun | idle | session start: session-start | 384.8 | 384.8 | 396.8 | 415.9 | 415.9 | 415.9 | 187.5 | 60.1 | 0 |
| kiro-ide | native | active | shell before: guard-tool-call | 2414.4 | 1094.2 | 1116.1 | 2414.4 | 2414.4 | 2414.4 | 328.1 | 82.6 | 0 |
| kiro-ide | native | active | write before: guard-tool-call | 1178 | 1105.6 | 1133.7 | 1178 | 1178 | 1178 | 328.1 | 68 | 0 |
| kiro-ide | native | active | prompt: person-message | 1151 | 1127.4 | 1155.6 | 1685.2 | 1685.2 | 1685.2 | 375 | 71.9 | 0 |
| kiro-ide | native | active | stop: continue-workflow | 660 | 635.3 | 660 | 1037.8 | 1037.8 | 1037.8 | 296.9 | 68.5 | 0 |
| kiro-ide | native | active | session start: session-start | 728.4 | 699.7 | 711.5 | 728.4 | 728.4 | 728.4 | 296.9 | 67.8 | 0 |
