# Runtime bench: darwin/arm64, Bun 1.4.4, 3 x Apple M1 (Virtual)

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| copilot | bun | active | shell before | 1 | 1 | 98.5 | 98.5 | 112.4 |
| copilot | bun | active | shell after | 1 | 2 | 136.3 | 136.3 | 160.2 |
| copilot | bun | active | write before | 1 | 1 | 102.7 | 102.7 | 129.7 |
| copilot | bun | active | write after | 1 | 2 | 128.3 | 128.3 | 191.3 |
| copilot | bun | active | read before | 1 | 1 | 73.8 | 73.8 | 94.6 |
| copilot | bun | active | read after | 1 | 1 | 52 | 52 | 65.1 |
| copilot | bun | active | prompt | 1 | 2 | 1340.3 | 1340.3 | 1525.5 |
| copilot | bun | active | stop | 1 | 2 | 146.5 | 146.5 | 189.3 |
| copilot | bun | active | session start | 1 | 2 | 215.5 | 215.5 | 275.4 |
| copilot | bun | idle | shell before | 1 | 1 | 102.2 | 102.2 | 115.6 |
| copilot | bun | idle | shell after | 1 | 2 | 103.4 | 103.4 | 123.9 |
| copilot | bun | idle | write before | 1 | 1 | 92.7 | 92.7 | 129.5 |
| copilot | bun | idle | write after | 1 | 2 | 149.4 | 149.4 | 194.1 |
| copilot | bun | idle | read before | 1 | 1 | 100.3 | 100.3 | 179.3 |
| copilot | bun | idle | read after | 1 | 1 | 73.3 | 73.3 | 91.8 |
| copilot | bun | idle | prompt | 1 | 2 | 154.6 | 154.6 | 228.7 |
| copilot | bun | idle | stop | 1 | 2 | 149.6 | 149.6 | 213.9 |
| copilot | bun | idle | session start | 1 | 2 | 211 | 211 | 233.6 |
| copilot | native | active | shell before | 1 | not counted | 241 | 241 | 754.3 |
| copilot | native | active | shell after | 1 | not counted | 395.4 | 395.4 | 509.3 |
| copilot | native | active | write before | 1 | not counted | 264 | 264 | 602.8 |
| copilot | native | active | write after | 1 | not counted | 364.4 | 364.4 | 547.9 |
| copilot | native | active | read before | 1 | not counted | 201.1 | 201.1 | 256.4 |
| copilot | native | active | read after | 1 | not counted | 187.2 | 187.2 | 263.7 |
| copilot | native | active | prompt | 1 | not counted | 1521.8 | 1521.8 | 1790.3 |
| copilot | native | active | stop | 1 | not counted | 441 | 441 | 518 |
| copilot | native | active | session start | 1 | not counted | 573.8 | 573.8 | 905.2 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| copilot | bun | active | shell before: guard-tool-call | 102 | 91.4 | 98.5 | 112.4 | 112.4 | 112.4 | 106.5 | 44.2 | 0 |
| copilot | bun | active | shell after: post-tool | 107.5 | 107.5 | 136.3 | 160.2 | 160.2 | 160.2 | 145.6 | 36.8 | 0 |
| copilot | bun | active | write before: guard-tool-call | 105.8 | 97.1 | 102.7 | 129.7 | 129.7 | 129.7 | 115.7 | 44.7 | 0 |
| copilot | bun | active | write after: post-tool | 141.2 | 112 | 128.3 | 191.3 | 191.3 | 191.3 | 141.3 | 35.4 | 0 |
| copilot | bun | active | read before: guard-tool-call | 74.1 | 70.5 | 73.8 | 94.6 | 94.6 | 94.6 | 81.5 | 37.3 | 0 |
| copilot | bun | active | read after: post-tool | 60.4 | 48.1 | 52 | 65.1 | 65.1 | 65.1 | 60.8 | 35.1 | 0 |
| copilot | bun | active | prompt: record-human-turn | 1458.8 | 1199.3 | 1340.3 | 1525.5 | 1525.5 | 1525.5 | 190 | 43.6 | 0 |
| copilot | bun | active | stop: continue-workflow | 189.3 | 132.3 | 146.5 | 189.3 | 189.3 | 189.3 | 158.6 | 40.9 | 0 |
| copilot | bun | active | session start: session-start | 275.4 | 194.3 | 215.5 | 275.4 | 275.4 | 275.4 | 245.6 | 52.7 | 0 |
| copilot | bun | idle | shell before: guard-tool-call | 104.4 | 88.5 | 102.2 | 115.6 | 115.6 | 115.6 | 110.8 | 41.6 | 0 |
| copilot | bun | idle | shell after: post-tool | 110.1 | 94.1 | 103.4 | 123.9 | 123.9 | 123.9 | 118.1 | 35.3 | 0 |
| copilot | bun | idle | write before: guard-tool-call | 90.9 | 82.3 | 92.7 | 129.5 | 129.5 | 129.5 | 104.3 | 41 | 0 |
| copilot | bun | idle | write after: post-tool | 194.1 | 119.2 | 149.4 | 194.1 | 194.1 | 194.1 | 167.2 | 36.7 | 0 |
| copilot | bun | idle | read before: guard-tool-call | 75.7 | 73.8 | 100.3 | 179.3 | 179.3 | 179.3 | 106.4 | 37.8 | 0 |
| copilot | bun | idle | read after: post-tool | 91.3 | 64.6 | 73.3 | 91.8 | 91.8 | 91.8 | 84.2 | 36.2 | 0 |
| copilot | bun | idle | prompt: record-human-turn | 162.2 | 116 | 154.6 | 228.7 | 228.7 | 228.7 | 171.2 | 40.5 | 0 |
| copilot | bun | idle | stop: continue-workflow | 164.8 | 139.4 | 149.6 | 213.9 | 213.9 | 213.9 | 169.5 | 37.5 | 0 |
| copilot | bun | idle | session start: session-start | 233.6 | 192.7 | 211 | 233.6 | 233.6 | 233.6 | 238.2 | 50.9 | 0 |
| copilot | native | active | shell before: guard-tool-call | 754.3 | 197.3 | 241 | 754.3 | 754.3 | 754.3 | 237.4 | 81.4 | 0 |
| copilot | native | active | shell after: post-tool | 467.6 | 302.9 | 395.4 | 509.3 | 509.3 | 509.3 | 378.8 | 56.3 | 0 |
| copilot | native | active | write before: guard-tool-call | 229.7 | 189.4 | 264 | 602.8 | 602.8 | 602.8 | 257.8 | 61.8 | 0 |
| copilot | native | active | write after: post-tool | 364.4 | 319.8 | 364.4 | 547.9 | 547.9 | 547.9 | 365.4 | 56.2 | 0 |
| copilot | native | active | read before: guard-tool-call | 180.4 | 170.3 | 201.1 | 256.4 | 256.4 | 256.4 | 197.3 | 56.8 | 0 |
| copilot | native | active | read after: post-tool | 182 | 169.2 | 187.2 | 263.7 | 263.7 | 263.7 | 182.2 | 56 | 0 |
| copilot | native | active | prompt: record-human-turn | 1790.3 | 1425.6 | 1521.8 | 1790.3 | 1790.3 | 1790.3 | 381.7 | 58.1 | 0 |
| copilot | native | active | stop: continue-workflow | 410.7 | 384.5 | 441 | 518 | 518 | 518 | 428.5 | 59.5 | 0 |
| copilot | native | active | session start: session-start | 905.2 | 480.6 | 573.8 | 905.2 | 905.2 | 905.2 | 553.5 | 82.5 | 0 |
