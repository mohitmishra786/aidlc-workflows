# Runtime bench: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

20 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| copilot | bun | active | shell before | 1 | 1 | 150.8 | 150.8 | 175.9 |
| copilot | bun | active | shell after | 1 | 2 | 191.3 | 191.3 | 214.9 |
| copilot | bun | active | write before | 1 | 1 | 148.1 | 148.1 | 161.5 |
| copilot | bun | active | write after | 1 | 2 | 164.5 | 164.5 | 206.1 |
| copilot | bun | active | read before | 1 | 1 | 93 | 93 | 122.7 |
| copilot | bun | active | read after | 1 | 1 | 85.7 | 85.7 | 111.1 |
| copilot | bun | active | prompt | 1 | 2 | 653.7 | 653.7 | 721.2 |
| copilot | bun | active | stop | 1 | 2 | 178.9 | 178.9 | 200 |
| copilot | bun | active | session start | 1 | 2 | 239.7 | 239.7 | 282.1 |
| copilot | bun | idle | shell before | 1 | 1 | 119 | 119 | 126.8 |
| copilot | bun | idle | shell after | 1 | 2 | 142.9 | 142.9 | 160.2 |
| copilot | bun | idle | write before | 1 | 1 | 116.9 | 116.9 | 129 |
| copilot | bun | idle | write after | 1 | 2 | 146.9 | 146.9 | 160.8 |
| copilot | bun | idle | read before | 1 | 1 | 80.6 | 80.6 | 87.4 |
| copilot | bun | idle | read after | 1 | 1 | 76.4 | 76.4 | 86.9 |
| copilot | bun | idle | prompt | 1 | 2 | 177.4 | 177.4 | 215.4 |
| copilot | bun | idle | stop | 1 | 2 | 164.4 | 164.4 | 189.4 |
| copilot | bun | idle | session start | 1 | 2 | 274.8 | 274.8 | 317.9 |
| copilot | native | active | shell before | 1 | not counted | 310.3 | 310.3 | 409.2 |
| copilot | native | active | shell after | 1 | not counted | 535.8 | 535.8 | 577.4 |
| copilot | native | active | write before | 1 | not counted | 282.8 | 282.8 | 320.2 |
| copilot | native | active | write after | 1 | not counted | 528.1 | 528.1 | 610.7 |
| copilot | native | active | read before | 1 | not counted | 253.4 | 253.4 | 330 |
| copilot | native | active | read after | 1 | not counted | 232.5 | 232.5 | 245.6 |
| copilot | native | active | prompt | 1 | not counted | 949.3 | 949.3 | 1051.5 |
| copilot | native | active | stop | 1 | not counted | 524.6 | 524.6 | 608 |
| copilot | native | active | session start | 1 | not counted | 565.9 | 565.9 | 648.4 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| copilot | bun | active | shell before: guard-tool-call | 175.9 | 131.2 | 150.8 | 175.9 | 180.4 | 180.4 | 165.9 | 60.1 | 0 |
| copilot | bun | active | shell after: post-tool | 212 | 167.9 | 191.3 | 214.9 | 232.5 | 232.5 | 217.9 | 50.7 | 0 |
| copilot | bun | active | write before: guard-tool-call | 174.9 | 126.7 | 148.1 | 161.5 | 174.9 | 174.9 | 161.9 | 61.8 | 0 |
| copilot | bun | active | write after: post-tool | 176.9 | 143.3 | 164.5 | 206.1 | 209.9 | 209.9 | 185.2 | 52.9 | 0 |
| copilot | bun | active | read before: guard-tool-call | 86.7 | 83.6 | 93 | 122.7 | 125.2 | 125.2 | 104.6 | 51.5 | 0 |
| copilot | bun | active | read after: post-tool | 102 | 75.1 | 85.7 | 111.1 | 114.5 | 114.5 | 97.9 | 50 | 0 |
| copilot | bun | active | prompt: record-human-turn | 717.4 | 628.9 | 653.7 | 721.2 | 721.6 | 721.6 | 264.1 | 53.2 | 0 |
| copilot | bun | active | stop: continue-workflow | 176.3 | 172.1 | 178.9 | 200 | 219.1 | 219.1 | 203.7 | 53 | 0 |
| copilot | bun | active | session start: session-start | 253.4 | 226.8 | 239.7 | 282.1 | 301.8 | 301.8 | 270.3 | 50.8 | 0 |
| copilot | bun | idle | shell before: guard-tool-call | 117.1 | 113.4 | 119 | 126.8 | 153.7 | 153.7 | 130.6 | 57.9 | 0 |
| copilot | bun | idle | shell after: post-tool | 145.4 | 134.1 | 142.9 | 160.2 | 165.7 | 165.7 | 161.5 | 51.7 | 0 |
| copilot | bun | idle | write before: guard-tool-call | 118.6 | 110.7 | 116.9 | 129 | 144.3 | 144.3 | 129.1 | 55.4 | 0 |
| copilot | bun | idle | write after: post-tool | 145.1 | 141.7 | 146.9 | 160.8 | 166.8 | 166.8 | 166.8 | 51.2 | 0 |
| copilot | bun | idle | read before: guard-tool-call | 83.2 | 78.2 | 80.6 | 87.4 | 92.7 | 92.7 | 90.2 | 53.5 | 0 |
| copilot | bun | idle | read after: post-tool | 75.2 | 72.4 | 76.4 | 86.9 | 100.4 | 100.4 | 87.7 | 50.7 | 0 |
| copilot | bun | idle | prompt: record-human-turn | 174.5 | 169.8 | 177.4 | 215.4 | 217 | 217 | 202.3 | 51.5 | 0 |
| copilot | bun | idle | stop: continue-workflow | 162.6 | 159.5 | 164.4 | 189.4 | 192.1 | 192.1 | 186.3 | 50.9 | 0 |
| copilot | bun | idle | session start: session-start | 276.3 | 252 | 274.8 | 317.9 | 326.7 | 326.7 | 309.4 | 51.2 | 0 |
| copilot | native | active | shell before: guard-tool-call | 640.9 | 283.6 | 310.3 | 409.2 | 640.9 | 640.9 | 314.2 | 69.2 | 0 |
| copilot | native | active | shell after: post-tool | 577.4 | 479.4 | 535.8 | 577.4 | 585.2 | 585.2 | 551.1 | 64.5 | 0 |
| copilot | native | active | write before: guard-tool-call | 303.2 | 276.7 | 282.8 | 320.2 | 347 | 347 | 287.9 | 68.1 | 0 |
| copilot | native | active | write after: post-tool | 562.5 | 464.4 | 528.1 | 610.7 | 616.7 | 616.7 | 533.9 | 63.8 | 0 |
| copilot | native | active | read before: guard-tool-call | 247.6 | 237.3 | 253.4 | 330 | 361.3 | 361.3 | 258.4 | 64.5 | 0 |
| copilot | native | active | read after: post-tool | 226.6 | 226.6 | 232.5 | 245.6 | 355 | 355 | 237.6 | 64 | 0 |
| copilot | native | active | prompt: record-human-turn | 943.6 | 917.3 | 949.3 | 1051.5 | 1062.9 | 1062.9 | 542.6 | 64.7 | 0 |
| copilot | native | active | stop: continue-workflow | 574.9 | 488.2 | 524.6 | 608 | 629.3 | 629.3 | 538.6 | 64.6 | 0 |
| copilot | native | active | session start: session-start | 710.1 | 534 | 565.9 | 648.4 | 710.1 | 710.1 | 591.5 | 64.9 | 0 |
