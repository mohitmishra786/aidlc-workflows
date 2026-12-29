# Runtime bench: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

20 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| claude | bun | active | shell before | 2 | 2 | 237.5 | 138.2 | 260.3 |
| claude | bun | active | shell after | 2 | 2 | 170.7 | 87.9 | 193.5 |
| claude | bun | active | write before | 2 | 2 | 230.4 | 131.7 | 261.4 |
| claude | bun | active | write after | 3 | 3 | 300.1 | 102.8 | 349.1 |
| claude | bun | active | read before | 2 | 2 | 227.5 | 114 | 260 |
| claude | bun | active | read after | 1 | 1 | 100.8 | 100.8 | 113.8 |
| claude | bun | active | prompt | 1 | 2 | 597.8 | 597.8 | 623.2 |
| claude | bun | active | stop | 1 | 2 | 496.8 | 496.8 | 576.6 |
| claude | bun | active | session start | 1 | 1 | 189.8 | 189.8 | 223.4 |
| claude | bun | idle | shell before | 2 | 2 | 260.5 | 150.2 | 310.4 |
| claude | bun | idle | shell after | 2 | 2 | 208 | 110.8 | 238.3 |
| claude | bun | idle | write before | 2 | 2 | 272.4 | 153.5 | 306.3 |
| claude | bun | idle | write after | 3 | 3 | 328.6 | 111.6 | 372.7 |
| claude | bun | idle | read before | 2 | 2 | 227 | 117.2 | 252.3 |
| claude | bun | idle | read after | 1 | 1 | 105.7 | 105.7 | 118.1 |
| claude | bun | idle | prompt | 1 | 2 | 166.5 | 166.5 | 193 |
| claude | bun | idle | stop | 1 | 1 | 122.5 | 122.5 | 154.6 |
| claude | bun | idle | session start | 1 | 1 | 256.4 | 256.4 | 279.5 |
| claude | native | active | shell before | 2 | not counted | 614.6 | 319.6 | 765.3 |
| claude | native | active | shell after | 2 | not counted | 578.6 | 302.1 | 656.7 |
| claude | native | active | write before | 2 | not counted | 651.8 | 340 | 759.4 |
| claude | native | active | write after | 3 | not counted | 833.6 | 307.2 | 990.9 |
| claude | native | active | read before | 2 | not counted | 544.3 | 277.6 | 701.6 |
| claude | native | active | read after | 1 | not counted | 281.5 | 281.5 | 340.3 |
| claude | native | active | prompt | 1 | not counted | 976 | 976 | 1058 |
| claude | native | active | stop | 1 | not counted | 707.5 | 707.5 | 808 |
| claude | native | active | session start | 1 | not counted | 360 | 360 | 447.1 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| claude | bun | active | shell before: fold-usage | 107.5 | 93.4 | 99.3 | 107.9 | 110 | 110 | 109.8 | 63 | 0 |
| claude | bun | active | shell before: guard-tool-call | 137.6 | 127.8 | 138.2 | 152.4 | 170.4 | 170.4 | 156.3 | 63 | 0 |
| claude | bun | active | shell after: rebuild-stage-graph | 87.4 | 78.9 | 82.8 | 98.7 | 100.7 | 100.7 | 94.4 | 58 | 0 |
| claude | bun | active | shell after: fold-usage | 90 | 84.1 | 87.9 | 94.8 | 101.6 | 101.6 | 97.9 | 60.4 | 0 |
| claude | bun | active | write before: fold-usage | 97.3 | 94.3 | 98.7 | 110 | 118.7 | 118.7 | 110.3 | 62.3 | 0 |
| claude | bun | active | write before: guard-tool-call | 134.5 | 124.9 | 131.7 | 151.4 | 152.1 | 152.1 | 148.7 | 63.7 | 0 |
| claude | bun | active | write after: write-audit-log | 93.4 | 86.9 | 96.2 | 109.1 | 115.8 | 115.8 | 107.7 | 58.7 | 0 |
| claude | bun | active | write after: run-sensors | 109.5 | 93.6 | 102.8 | 126.6 | 129.5 | 129.5 | 118.4 | 58.9 | 0 |
| claude | bun | active | write after: fold-usage | 108.7 | 88.1 | 101.1 | 113.4 | 118.8 | 118.8 | 111.1 | 61.5 | 0 |
| claude | bun | active | read before: fold-usage | 104.1 | 102.9 | 113.5 | 133 | 135.4 | 135.4 | 123.2 | 62 | 0 |
| claude | bun | active | read before: guard-tool-call | 127 | 99.2 | 114 | 127 | 129.7 | 129.7 | 128.5 | 58.3 | 0 |
| claude | bun | active | read after: fold-usage | 98.8 | 86.5 | 100.8 | 113.8 | 116.3 | 116.3 | 111.6 | 61.8 | 0 |
| claude | bun | active | prompt: record-human-turn | 607.9 | 582.6 | 597.8 | 623.2 | 633.3 | 633.3 | 206 | 46.5 | 0 |
| claude | bun | active | stop: continue-workflow | 542.6 | 448.9 | 496.8 | 576.6 | 583 | 583 | 639 | 63.7 | 0 |
| claude | bun | active | session start: session-start | 191.2 | 179.4 | 189.8 | 223.4 | 223.4 | 223.4 | 212.8 | 72 | 0 |
| claude | bun | idle | shell before: fold-usage | 109.4 | 96.2 | 110.3 | 136.4 | 164.8 | 164.8 | 122.7 | 62.6 | 0 |
| claude | bun | idle | shell before: guard-tool-call | 133.4 | 133.4 | 150.2 | 174 | 181.3 | 181.3 | 168.9 | 62.4 | 0 |
| claude | bun | idle | shell after: rebuild-stage-graph | 89.3 | 88.4 | 97.2 | 109.5 | 121.6 | 121.6 | 109.4 | 56.8 | 0 |
| claude | bun | idle | shell after: fold-usage | 110.8 | 104.6 | 110.8 | 128.8 | 132.7 | 132.7 | 123.3 | 61.2 | 0 |
| claude | bun | idle | write before: fold-usage | 107.8 | 107.8 | 118.9 | 136 | 145.5 | 145.5 | 130.4 | 62.6 | 0 |
| claude | bun | idle | write before: guard-tool-call | 149.3 | 138.6 | 153.5 | 170.3 | 171.8 | 171.8 | 173 | 61.8 | 0 |
| claude | bun | idle | write after: write-audit-log | 117.6 | 95.3 | 108.8 | 123.5 | 131.1 | 131.1 | 121 | 58.1 | 0 |
| claude | bun | idle | write after: run-sensors | 107.3 | 93.5 | 108.2 | 125.8 | 131.7 | 131.7 | 122 | 59.5 | 0 |
| claude | bun | idle | write after: fold-usage | 107.1 | 90 | 111.6 | 123.4 | 123.8 | 123.8 | 123.5 | 61.1 | 0 |
| claude | bun | idle | read before: fold-usage | 120.3 | 103.5 | 117.2 | 134.6 | 135 | 135 | 129.1 | 61.7 | 0 |
| claude | bun | idle | read before: guard-tool-call | 100.6 | 96.6 | 109.8 | 117.7 | 125.2 | 125.2 | 125.5 | 58.7 | 0 |
| claude | bun | idle | read after: fold-usage | 91.3 | 91.3 | 105.7 | 118.1 | 127 | 127 | 116.6 | 61.3 | 0 |
| claude | bun | idle | prompt: record-human-turn | 144.3 | 144.2 | 166.5 | 193 | 200.8 | 200.8 | 191.6 | 46.6 | 0 |
| claude | bun | idle | stop: continue-workflow | 152.1 | 107.6 | 122.5 | 154.6 | 157.2 | 157.2 | 137 | 62.5 | 0 |
| claude | bun | idle | session start: session-start | 260.6 | 222.8 | 256.4 | 279.5 | 280.7 | 280.7 | 284.6 | 67.4 | 0 |
| claude | native | active | shell before: fold-usage | 380.9 | 247.9 | 295 | 373.8 | 380.9 | 380.9 | 297.6 | 65.9 | 0 |
| claude | native | active | shell before: guard-tool-call | 364.7 | 285.6 | 319.6 | 391.5 | 400 | 400 | 330 | 69.5 | 0 |
| claude | native | active | shell after: rebuild-stage-graph | 255.6 | 237.8 | 276.5 | 312.8 | 325.9 | 325.9 | 281.9 | 64.2 | 0 |
| claude | native | active | shell after: fold-usage | 335.4 | 238.8 | 302.1 | 343.9 | 359.3 | 359.3 | 306.2 | 65.2 | 0 |
| claude | native | active | write before: fold-usage | 277.1 | 261.5 | 311.8 | 365.9 | 366.1 | 366.1 | 317.1 | 65.9 | 0 |
| claude | native | active | write before: guard-tool-call | 302.3 | 292.4 | 340 | 393.5 | 398.6 | 398.6 | 348.7 | 68.8 | 0 |
| claude | native | active | write after: write-audit-log | 245.3 | 236.6 | 247.6 | 323.6 | 326.7 | 326.7 | 253.6 | 65.2 | 0 |
| claude | native | active | write after: run-sensors | 284.9 | 255.4 | 278.8 | 331.8 | 343 | 343 | 282.3 | 64.5 | 0 |
| claude | native | active | write after: fold-usage | 247.9 | 239.1 | 307.2 | 335.5 | 348.5 | 348.5 | 311.5 | 64.4 | 0 |
| claude | native | active | read before: fold-usage | 245.9 | 244.7 | 277.6 | 352.2 | 360 | 360 | 282.1 | 66.7 | 0 |
| claude | native | active | read before: guard-tool-call | 266.9 | 247.6 | 266.7 | 349.4 | 356.5 | 356.5 | 273.9 | 65.2 | 0 |
| claude | native | active | read after: fold-usage | 330.1 | 240.5 | 281.5 | 340.3 | 341.2 | 341.2 | 285.1 | 65.6 | 0 |
| claude | native | active | prompt: record-human-turn | 1055 | 889.2 | 976 | 1058 | 1066 | 1066 | 570.1 | 58.4 | 0 |
| claude | native | active | stop: continue-workflow | 808 | 658.9 | 707.5 | 808 | 841.2 | 841.2 | 818.3 | 68.3 | 0 |
| claude | native | active | session start: session-start | 483.3 | 340.2 | 360 | 447.1 | 483.3 | 483.3 | 375.4 | 75.9 | 0 |
