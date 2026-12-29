# Runtime bench: linux/x64, Bun 1.4.4, 4 x Intel(R) Xeon(R) 6975P-C

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| copilot | bun | active | shell before | 1 | 1 | 83.3 | 83.3 | 84.3 |
| copilot | bun | active | shell after | 1 | 2 | 105.6 | 105.6 | 107.2 |
| copilot | bun | active | write before | 1 | 1 | 80.3 | 80.3 | 82.9 |
| copilot | bun | active | write after | 1 | 2 | 97.8 | 97.8 | 99.2 |
| copilot | bun | active | read before | 1 | 1 | 54.1 | 54.1 | 55.4 |
| copilot | bun | active | read after | 1 | 1 | 48.4 | 48.4 | 49.7 |
| copilot | bun | active | prompt | 1 | 2 | 553.2 | 553.2 | 555.2 |
| copilot | bun | active | stop | 1 | 2 | 116.7 | 116.7 | 118.8 |
| copilot | bun | active | session start | 1 | 2 | 154.9 | 154.9 | 156.4 |
| copilot | bun | idle | shell before | 1 | 1 | 79.1 | 79.1 | 80.3 |
| copilot | bun | idle | shell after | 1 | 2 | 94.1 | 94.1 | 94.9 |
| copilot | bun | idle | write before | 1 | 1 | 74.5 | 74.5 | 75.6 |
| copilot | bun | idle | write after | 1 | 2 | 95.3 | 95.3 | 96.8 |
| copilot | bun | idle | read before | 1 | 1 | 53.6 | 53.6 | 54.9 |
| copilot | bun | idle | read after | 1 | 1 | 49.1 | 49.1 | 51.8 |
| copilot | bun | idle | prompt | 1 | 2 | 111.9 | 111.9 | 114.1 |
| copilot | bun | idle | stop | 1 | 2 | 108.6 | 108.6 | 109.8 |
| copilot | bun | idle | session start | 1 | 2 | 150.4 | 150.4 | 154.4 |
| copilot | native | active | shell before | 1 | not counted | 190 | 190 | 276.5 |
| copilot | native | active | shell after | 1 | not counted | 324.3 | 324.3 | 327.8 |
| copilot | native | active | write before | 1 | not counted | 188.5 | 188.5 | 191.9 |
| copilot | native | active | write after | 1 | not counted | 315.7 | 315.7 | 318.4 |
| copilot | native | active | read before | 1 | not counted | 164.5 | 164.5 | 167.3 |
| copilot | native | active | read after | 1 | not counted | 159.6 | 159.6 | 161.4 |
| copilot | native | active | prompt | 1 | not counted | 763.5 | 763.5 | 768.5 |
| copilot | native | active | stop | 1 | not counted | 335.1 | 335.1 | 346.6 |
| copilot | native | active | session start | 1 | not counted | 378.1 | 378.1 | 436.9 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| copilot | bun | active | shell before: guard-tool-call | 83.2 | 81.7 | 83.3 | 84.3 | 84.3 | 84.3 | 92.6 | 47.4 | 0 |
| copilot | bun | active | shell after: post-tool | 105.3 | 104.6 | 105.6 | 107.2 | 107.2 | 107.2 | 119.4 | 39.8 | 0 |
| copilot | bun | active | write before: guard-tool-call | 80 | 78.8 | 80.3 | 82.9 | 82.9 | 82.9 | 89.5 | 49.9 | 0 |
| copilot | bun | active | write after: post-tool | 98 | 97.1 | 97.8 | 99.2 | 99.2 | 99.2 | 111.6 | 41.6 | 0 |
| copilot | bun | active | read before: guard-tool-call | 55.2 | 53.6 | 54.1 | 55.4 | 55.4 | 55.4 | 61 | 40.3 | 0 |
| copilot | bun | active | read after: post-tool | 48.2 | 47.8 | 48.4 | 49.7 | 49.7 | 49.7 | 54.5 | 40.2 | 0 |
| copilot | bun | active | prompt: record-human-turn | 552.9 | 550.8 | 553.2 | 555.2 | 555.2 | 555.2 | 152.3 | 39.8 | 0 |
| copilot | bun | active | stop: continue-workflow | 118.8 | 115.8 | 116.7 | 118.8 | 118.8 | 118.8 | 132.2 | 39.6 | 0 |
| copilot | bun | active | session start: session-start | 153.3 | 153.3 | 154.9 | 156.4 | 156.4 | 156.4 | 176.2 | 40 | 0 |
| copilot | bun | idle | shell before: guard-tool-call | 80.3 | 78.1 | 79.1 | 80.3 | 80.3 | 80.3 | 87.6 | 44.5 | 0 |
| copilot | bun | idle | shell after: post-tool | 94.6 | 92.6 | 94.1 | 94.9 | 94.9 | 94.9 | 106.4 | 39.7 | 0 |
| copilot | bun | idle | write before: guard-tool-call | 73.9 | 73.2 | 74.5 | 75.6 | 75.6 | 75.6 | 82.8 | 46.5 | 0 |
| copilot | bun | idle | write after: post-tool | 96 | 94.4 | 95.3 | 96.8 | 96.8 | 96.8 | 107.8 | 40.2 | 0 |
| copilot | bun | idle | read before: guard-tool-call | 54.6 | 53.1 | 53.6 | 54.9 | 54.9 | 54.9 | 60 | 40.2 | 0 |
| copilot | bun | idle | read after: post-tool | 49.5 | 48.4 | 49.1 | 51.8 | 51.8 | 51.8 | 55.5 | 40 | 0 |
| copilot | bun | idle | prompt: record-human-turn | 111.9 | 110.9 | 111.9 | 114.1 | 114.1 | 114.1 | 127.3 | 40.6 | 0 |
| copilot | bun | idle | stop: continue-workflow | 109.2 | 107.6 | 108.6 | 109.8 | 109.8 | 109.8 | 123.3 | 40.2 | 0 |
| copilot | bun | idle | session start: session-start | 154.4 | 148.3 | 150.4 | 154.4 | 154.4 | 154.4 | 170.7 | 41.7 | 0 |
| copilot | native | active | shell before: guard-tool-call | 276.5 | 187.6 | 190 | 276.5 | 276.5 | 276.5 | 194.5 | 64.2 | 0 |
| copilot | native | active | shell after: post-tool | 324.8 | 320.6 | 324.3 | 327.8 | 327.8 | 327.8 | 332.2 | 60.2 | 0 |
| copilot | native | active | write before: guard-tool-call | 191.9 | 186.8 | 188.5 | 191.9 | 191.9 | 191.9 | 192.5 | 65.2 | 0 |
| copilot | native | active | write after: post-tool | 314.4 | 312.8 | 315.7 | 318.4 | 318.4 | 318.4 | 323.9 | 59.9 | 0 |
| copilot | native | active | read before: guard-tool-call | 167.3 | 161.7 | 164.5 | 167.3 | 167.3 | 167.3 | 168 | 60.4 | 0 |
| copilot | native | active | read after: post-tool | 159.8 | 156.8 | 159.6 | 161.4 | 161.4 | 161.4 | 163 | 60.5 | 0 |
| copilot | native | active | prompt: record-human-turn | 763.9 | 760.1 | 763.5 | 768.5 | 768.5 | 768.5 | 353 | 59.6 | 0 |
| copilot | native | active | stop: continue-workflow | 346.6 | 332.1 | 335.1 | 346.6 | 346.6 | 346.6 | 344.1 | 59.6 | 0 |
| copilot | native | active | session start: session-start | 436.9 | 373.4 | 378.1 | 436.9 | 436.9 | 436.9 | 392.1 | 60.2 | 0 |
