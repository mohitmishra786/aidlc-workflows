# Runtime bench: linux/x64, Bun 1.4.4, 4 x INTEL(R) XEON(R) PLATINUM 8573C

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro-ide | bun | active | shell before | 1 | 6 | 335.2 | 335.2 | 813 |
| kiro-ide | bun | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | write before | 1 | 4 | 328.2 | 328.2 | 330.4 |
| kiro-ide | bun | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | prompt | 1 | 2 | 629.7 | 629.7 | 632.7 |
| kiro-ide | bun | active | stop | 1 | 2 | 187.7 | 187.7 | 190.4 |
| kiro-ide | bun | active | session start | 1 | 2 | 244.6 | 244.6 | 274.3 |
| kiro-ide | bun | idle | shell before | 1 | 4 | 324 | 324 | 415.2 |
| kiro-ide | bun | idle | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | write before | 1 | 4 | 316.4 | 316.4 | 318.2 |
| kiro-ide | bun | idle | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | prompt | 1 | 3 | 189.9 | 189.9 | 191.8 |
| kiro-ide | bun | idle | stop | 1 | 2 | 179.3 | 179.3 | 180.9 |
| kiro-ide | bun | idle | session start | 1 | 2 | 237.8 | 237.8 | 243.7 |
| kiro-ide | native | active | shell before | 1 | not counted | 907.4 | 907.4 | 1687 |
| kiro-ide | native | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | write before | 1 | not counted | 897.7 | 897.7 | 907.2 |
| kiro-ide | native | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | prompt | 1 | not counted | 902 | 902 | 907.6 |
| kiro-ide | native | active | stop | 1 | not counted | 473.1 | 473.1 | 479.1 |
| kiro-ide | native | active | session start | 1 | not counted | 536.5 | 536.5 | 544.6 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro-ide | bun | active | shell before: guard-tool-call | 552.1 | 330.4 | 335.2 | 813 | 813 | 813 | 382.5 | 49.2 | 0 |
| kiro-ide | bun | active | write before: guard-tool-call | 328.2 | 325.4 | 328.2 | 330.4 | 330.4 | 330.4 | 374.6 | 49.3 | 0 |
| kiro-ide | bun | active | prompt: person-message | 626.1 | 626.1 | 629.7 | 632.7 | 632.7 | 632.7 | 243 | 49.6 | 0 |
| kiro-ide | bun | active | stop: continue-workflow | 187.7 | 186.7 | 187.7 | 190.4 | 190.4 | 190.4 | 216.1 | 48.5 | 0 |
| kiro-ide | bun | active | session start: session-start | 244.6 | 242 | 244.6 | 274.3 | 274.3 | 274.3 | 278.4 | 49.1 | 0 |
| kiro-ide | bun | active | front gate off (AIDLC_HOOK_DEBUG): after-shell | 299.7 | 297.8 | 299.5 | 310.8 | 310.8 | 310.8 | 345.8 | 48.1 | 0 |
| kiro-ide | bun | active | front gate .noop skip: after-shell | 34.4 | 33 | 33.8 | 35.5 | 35.5 | 35.5 | 40 | 33.1 | 0 |
| kiro-ide | bun | idle | shell before: guard-tool-call | 322.4 | 319.9 | 324 | 415.2 | 415.2 | 415.2 | 369.1 | 49.4 | 0 |
| kiro-ide | bun | idle | write before: guard-tool-call | 312.2 | 312.2 | 316.4 | 318.2 | 318.2 | 318.2 | 361.7 | 48.4 | 0 |
| kiro-ide | bun | idle | prompt: person-message | 187.4 | 187.4 | 189.9 | 191.8 | 191.8 | 191.8 | 217.9 | 49 | 0 |
| kiro-ide | bun | idle | stop: continue-workflow | 178.7 | 177.9 | 179.3 | 180.9 | 180.9 | 180.9 | 206.3 | 49.2 | 0 |
| kiro-ide | bun | idle | session start: session-start | 243.5 | 235.2 | 237.8 | 243.7 | 243.7 | 243.7 | 272.6 | 48.2 | 0 |
| kiro-ide | native | active | shell before: guard-tool-call | 1687 | 900.2 | 907.4 | 1687 | 1687 | 1687 | 931.1 | 68 | 0 |
| kiro-ide | native | active | write before: guard-tool-call | 907.2 | 892.2 | 897.7 | 907.2 | 907.2 | 907.2 | 921.8 | 67.9 | 0 |
| kiro-ide | native | active | prompt: person-message | 904.5 | 898 | 902 | 907.6 | 907.6 | 907.6 | 496.1 | 68.1 | 0 |
| kiro-ide | native | active | stop: continue-workflow | 479.1 | 470.1 | 473.1 | 479.1 | 479.1 | 479.1 | 486.7 | 67.5 | 0 |
| kiro-ide | native | active | session start: session-start | 540 | 532 | 536.5 | 544.6 | 544.6 | 544.6 | 556.8 | 67.1 | 0 |
