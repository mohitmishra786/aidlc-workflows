# Runtime bench: darwin/arm64, Bun 1.4.4, 3 x Apple M1 (Virtual)

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| claude | bun | active | shell before | 2 | 2 | 203.2 | 102.7 | 271.7 |
| claude | bun | active | shell after | 2 | 2 | 193.1 | 102.1 | 232.1 |
| claude | bun | active | write before | 2 | 2 | 195.9 | 100.3 | 332.8 |
| claude | bun | active | write after | 3 | 3 | 289.3 | 107.3 | 460.7 |
| claude | bun | active | read before | 2 | 2 | 193.1 | 119.1 | 250.8 |
| claude | bun | active | read after | 1 | 1 | 89.4 | 89.4 | 95.2 |
| claude | bun | active | prompt | 1 | 2 | 1319.2 | 1319.2 | 1520.6 |
| claude | bun | active | stop | 1 | 2 | 470.3 | 470.3 | 613.9 |
| claude | bun | active | session start | 1 | 1 | 272.1 | 272.1 | 642.9 |
| claude | bun | idle | shell before | 2 | 2 | 272.1 | 174.6 | 448.5 |
| claude | bun | idle | shell after | 2 | 2 | 193.8 | 106.5 | 320.1 |
| claude | bun | idle | write before | 2 | 2 | 350.6 | 223 | 596.7 |
| claude | bun | idle | write after | 3 | 3 | 291.6 | 109.5 | 561.2 |
| claude | bun | idle | read before | 2 | 2 | 245.3 | 129 | 1065.2 |
| claude | bun | idle | read after | 1 | 1 | 91.5 | 91.5 | 150.5 |
| claude | bun | idle | prompt | 1 | 2 | 104.8 | 104.8 | 156.6 |
| claude | bun | idle | stop | 1 | 1 | 115.9 | 115.9 | 191 |
| claude | bun | idle | session start | 1 | 1 | 214.5 | 214.5 | 265.9 |
| claude | native | active | shell before | 2 | not counted | 610.5 | 316.7 | 1540.7 |
| claude | native | active | shell after | 2 | not counted | 531.7 | 270.2 | 686.1 |
| claude | native | active | write before | 2 | not counted | 533.9 | 270.2 | 670.8 |
| claude | native | active | write after | 3 | not counted | 704.2 | 255.8 | 898.4 |
| claude | native | active | read before | 2 | not counted | 493.4 | 262.1 | 576.6 |
| claude | native | active | read after | 1 | not counted | 260.6 | 260.6 | 297.2 |
| claude | native | active | prompt | 1 | not counted | 2305.1 | 2305.1 | 2896.9 |
| claude | native | active | stop | 1 | not counted | 607.2 | 607.2 | 746.4 |
| claude | native | active | session start | 1 | not counted | 313.3 | 313.3 | 476.7 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| cli | baseline | active | bun, empty script | 11.4 | 8.3 | 9.9 | 13.7 | 13.7 | 13.7 | 7.8 | 9.3 | 0 |
| cli | baseline | active | git --version | 7.8 | 5.6 | 7.1 | 12.4 | 12.4 | 12.4 | 5.6 | 6.5 | 0 |
| cli | baseline | active | import aidlc-lib.ts only | 51.5 | 43.4 | 57.6 | 67 | 67 | 67 | 60.4 | 31.6 | 0 |
| cli | baseline | active | import aidlc-orchestrate.ts only | 153.4 | 114.1 | 149.6 | 165.1 | 165.1 | 165.1 | 164.7 | 50.4 | 0 |
| cli | baseline | active | import aidlc-lib.ts, transpiler cache off | 84 | 68.4 | 84 | 98.7 | 98.7 | 98.7 | 104.7 | 51.7 | 0 |
| cli | bun | active | aidlc --version | 25 | 24.8 | 29.3 | 44.2 | 44.2 | 44.2 | 30.7 | 22 | 0 |
| cli | bun | active | aidlc --status | 264.5 | 238.3 | 261.4 | 331.4 | 331.4 | 331.4 | 313 | 75.8 | 0 |
| cli | bun | active | aidlc doctor | 555 | 388.5 | 450.4 | 555 | 555 | 555 | 514.7 | 77.1 | 0 |
| cli | bun | active | engine orchestrate next | 341.9 | 341.9 | 400.6 | 532.8 | 532.8 | 532.8 | 523.6 | 93.1 | 0 |
| cli | bun | active | engine orchestrate next, transpiler cache off | 457.9 | 457.9 | 502.2 | 595.8 | 595.8 | 595.8 | 774.6 | 133.5 | 0 |
| cli | native | active | aidlc --version | 165.7 | 155.7 | 172.9 | 350.7 | 350.7 | 350.7 | 169.9 | 41.9 | 0 |
| cli | native | active | aidlc --status | 348.3 | 190.7 | 260.7 | 348.3 | 348.3 | 348.3 | 304.7 | 72 | 0 |
| cli | native | active | aidlc doctor | 533.5 | 426.6 | 529.9 | 690.9 | 690.9 | 690.9 | 519 | 77.6 | 1 |
| cli | native | active | engine orchestrate next | 712.7 | 352.3 | 413.4 | 712.7 | 712.7 | 712.7 | 454.5 | 80.5 | 0 |
| claude | bun | active | shell before: fold-usage | 115.5 | 92.9 | 100.5 | 150.5 | 150.5 | 150.5 | 109.4 | 44.8 | 0 |
| claude | bun | active | shell before: guard-tool-call | 104.1 | 91.1 | 102.7 | 121.2 | 121.2 | 121.2 | 117.6 | 46.6 | 0 |
| claude | bun | active | shell after: rebuild-stage-graph | 79.5 | 74.3 | 91 | 116.3 | 116.3 | 116.3 | 97.6 | 41.8 | 0 |
| claude | bun | active | shell after: fold-usage | 115.5 | 76.8 | 102.1 | 115.8 | 115.8 | 115.8 | 107 | 42.6 | 0 |
| claude | bun | active | write before: fold-usage | 111.6 | 91.2 | 100.3 | 114.3 | 114.3 | 114.3 | 107.5 | 44.8 | 0 |
| claude | bun | active | write before: guard-tool-call | 92.4 | 80.2 | 95.6 | 218.5 | 218.5 | 218.5 | 109.8 | 45.2 | 0 |
| claude | bun | active | write after: write-audit-log | 69.4 | 69.4 | 80.8 | 92.8 | 92.8 | 92.8 | 90 | 39.3 | 0 |
| claude | bun | active | write after: run-sensors | 71.7 | 71.7 | 107.3 | 135.1 | 135.1 | 135.1 | 116.9 | 39.8 | 0 |
| claude | bun | active | write after: fold-usage | 118.5 | 86.1 | 101.2 | 232.8 | 232.8 | 232.8 | 110.9 | 43.6 | 0 |
| claude | bun | active | read before: fold-usage | 105.6 | 100.4 | 119.1 | 151.7 | 151.7 | 151.7 | 121 | 44.2 | 0 |
| claude | bun | active | read before: guard-tool-call | 99.1 | 62.3 | 74 | 99.1 | 99.1 | 99.1 | 84 | 40.9 | 0 |
| claude | bun | active | read after: fold-usage | 80.8 | 80.8 | 89.4 | 95.2 | 95.2 | 95.2 | 98.4 | 43 | 0 |
| claude | bun | active | prompt: record-human-turn | 1518.5 | 1244.6 | 1319.2 | 1520.6 | 1520.6 | 1520.6 | 176.9 | 42.4 | 0 |
| claude | bun | active | stop: continue-workflow | 396.6 | 324.5 | 470.3 | 613.9 | 613.9 | 613.9 | 596.3 | 83.8 | 0 |
| claude | bun | active | session start: session-start | 250.1 | 193.5 | 272.1 | 642.9 | 642.9 | 642.9 | 293.6 | 55.4 | 0 |
| claude | bun | idle | shell before: fold-usage | 133.7 | 133.7 | 174.6 | 225.6 | 225.6 | 225.6 | 181.1 | 44 | 0 |
| claude | bun | idle | shell before: guard-tool-call | 100.5 | 80.1 | 97.5 | 222.9 | 222.9 | 222.9 | 109.1 | 44.6 | 0 |
| claude | bun | idle | shell after: rebuild-stage-graph | 58.6 | 58.6 | 106.5 | 152.2 | 152.2 | 152.2 | 108.8 | 38.1 | 0 |
| claude | bun | idle | shell after: fold-usage | 97 | 69.1 | 87.3 | 167.9 | 167.9 | 167.9 | 98.8 | 42.6 | 0 |
| claude | bun | idle | write before: fold-usage | 111.2 | 87.7 | 127.6 | 252.7 | 252.7 | 252.7 | 138.9 | 43.5 | 0 |
| claude | bun | idle | write before: guard-tool-call | 231.7 | 154.2 | 223 | 344 | 344 | 344 | 192.3 | 43.6 | 0 |
| claude | bun | idle | write after: write-audit-log | 100.9 | 61.1 | 90.7 | 140.3 | 140.3 | 140.3 | 88.3 | 39.2 | 0 |
| claude | bun | idle | write after: run-sensors | 66.3 | 66.3 | 91.4 | 142.7 | 142.7 | 142.7 | 96.6 | 39.9 | 0 |
| claude | bun | idle | write after: fold-usage | 104.1 | 74.4 | 109.5 | 278.2 | 278.2 | 278.2 | 98.6 | 42.3 | 0 |
| claude | bun | idle | read before: fold-usage | 80.4 | 77.6 | 129 | 908.1 | 908.1 | 908.1 | 120 | 43.1 | 0 |
| claude | bun | idle | read before: guard-tool-call | 143.2 | 98.3 | 116.3 | 157.1 | 157.1 | 157.1 | 122.8 | 40 | 0 |
| claude | bun | idle | read after: fold-usage | 94.4 | 70.9 | 91.5 | 150.5 | 150.5 | 150.5 | 96.9 | 41.5 | 0 |
| claude | bun | idle | prompt: record-human-turn | 109.4 | 89.6 | 104.8 | 156.6 | 156.6 | 156.6 | 115 | 40.4 | 0 |
| claude | bun | idle | stop: continue-workflow | 111.1 | 84.1 | 115.9 | 191 | 191 | 191 | 134.2 | 42.5 | 0 |
| claude | bun | idle | session start: session-start | 262.6 | 158 | 214.5 | 265.9 | 265.9 | 265.9 | 218.2 | 54.1 | 0 |
| claude | native | active | shell before: fold-usage | 974.6 | 218.9 | 293.8 | 974.6 | 974.6 | 974.6 | 277.6 | 72.8 | 0 |
| claude | native | active | shell before: guard-tool-call | 419.3 | 228.1 | 316.7 | 566.1 | 566.1 | 566.1 | 294.2 | 68.4 | 0 |
| claude | native | active | shell after: rebuild-stage-graph | 353.1 | 211.1 | 261.5 | 368.4 | 368.4 | 368.4 | 246.8 | 56.3 | 0 |
| claude | native | active | shell after: fold-usage | 265.5 | 234.2 | 270.2 | 317.7 | 317.7 | 317.7 | 251.2 | 55.6 | 0 |
| claude | native | active | write before: fold-usage | 209.6 | 209.6 | 263.7 | 337.5 | 337.5 | 337.5 | 249.1 | 57.3 | 0 |
| claude | native | active | write before: guard-tool-call | 286.3 | 214.4 | 270.2 | 333.3 | 333.3 | 333.3 | 254.5 | 60.3 | 0 |
| claude | native | active | write after: write-audit-log | 200.9 | 173.8 | 212.5 | 277.1 | 277.1 | 277.1 | 207.2 | 54.5 | 0 |
| claude | native | active | write after: run-sensors | 288.3 | 192.3 | 235.9 | 288.3 | 288.3 | 288.3 | 225.4 | 56.1 | 0 |
| claude | native | active | write after: fold-usage | 251 | 219.4 | 255.8 | 333 | 333 | 333 | 239.1 | 55.6 | 0 |
| claude | native | active | read before: fold-usage | 264.9 | 223.6 | 262.1 | 298.5 | 298.5 | 298.5 | 237.8 | 57 | 0 |
| claude | native | active | read before: guard-tool-call | 250.2 | 202.6 | 231.3 | 278.1 | 278.1 | 278.1 | 219.1 | 55.6 | 0 |
| claude | native | active | read after: fold-usage | 297.2 | 204.9 | 260.6 | 297.2 | 297.2 | 297.2 | 240.7 | 55.5 | 0 |
| claude | native | active | prompt: record-human-turn | 2822.7 | 1794.6 | 2305.1 | 2896.9 | 2896.9 | 2896.9 | 377.8 | 56.9 | 0 |
| claude | native | active | stop: continue-workflow | 731 | 513 | 607.2 | 746.4 | 746.4 | 746.4 | 700.3 | 85.2 | 0 |
| claude | native | active | session start: session-start | 476.7 | 260 | 313.3 | 476.7 | 476.7 | 476.7 | 319.9 | 85 | 0 |
