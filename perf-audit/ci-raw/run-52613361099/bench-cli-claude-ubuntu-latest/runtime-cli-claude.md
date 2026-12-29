# Runtime bench: linux/x64, Bun 1.4.4, 4 x Intel(R) Xeon(R) 6975P-C

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| claude | bun | active | shell before | 2 | 2 | 151.5 | 88 | 153.3 |
| claude | bun | active | shell after | 2 | 2 | 124.2 | 66.1 | 126.4 |
| claude | bun | active | write before | 2 | 2 | 148.7 | 85.3 | 153.2 |
| claude | bun | active | write after | 3 | 3 | 175.2 | 60.9 | 178.4 |
| claude | bun | active | read before | 2 | 2 | 123.2 | 63.4 | 125.4 |
| claude | bun | active | read after | 1 | 1 | 58.3 | 58.3 | 59 |
| claude | bun | active | prompt | 1 | 2 | 523.4 | 523.4 | 524.3 |
| claude | bun | active | stop | 1 | 2 | 286.3 | 286.3 | 303.4 |
| claude | bun | active | session start | 1 | 1 | 113.1 | 113.1 | 114.7 |
| claude | bun | idle | shell before | 2 | 2 | 145.1 | 83.4 | 148.6 |
| claude | bun | idle | shell after | 2 | 2 | 110.7 | 56.4 | 112.2 |
| claude | bun | idle | write before | 2 | 2 | 143.5 | 81 | 144.5 |
| claude | bun | idle | write after | 3 | 3 | 170.6 | 58.5 | 174.6 |
| claude | bun | idle | read before | 2 | 2 | 122.1 | 62.4 | 125.1 |
| claude | bun | idle | read after | 1 | 1 | 56.5 | 56.5 | 58.3 |
| claude | bun | idle | prompt | 1 | 2 | 87.3 | 87.3 | 88 |
| claude | bun | idle | stop | 1 | 1 | 70.2 | 70.2 | 71.2 |
| claude | bun | idle | session start | 1 | 1 | 108.7 | 108.7 | 111.2 |
| claude | native | active | shell before | 2 | not counted | 351.4 | 188 | 433.2 |
| claude | native | active | shell after | 2 | not counted | 324 | 166.9 | 329.5 |
| claude | native | active | write before | 2 | not counted | 349 | 186.1 | 352.4 |
| claude | native | active | write after | 3 | not counted | 475.4 | 162.2 | 484.6 |
| claude | native | active | read before | 2 | not counted | 321.9 | 162.7 | 325.9 |
| claude | native | active | read after | 1 | not counted | 157.4 | 157.4 | 161.2 |
| claude | native | active | prompt | 1 | not counted | 721.5 | 721.5 | 724.1 |
| claude | native | active | stop | 1 | not counted | 403.2 | 403.2 | 413.5 |
| claude | native | active | session start | 1 | not counted | 219.8 | 219.8 | 280.9 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| cli | baseline | active | bun, empty script | 3 | 2.2 | 2.3 | 3 | 3 | 3 | 2.2 | 0.2 | 0 |
| cli | baseline | active | git --version | 0.9 | 0.7 | 0.7 | 0.9 | 0.9 | 0.9 | 0.6 | 0 | 0 |
| cli | baseline | active | import aidlc-lib.ts only | 40.6 | 39.5 | 40.4 | 41.5 | 41.5 | 41.5 | 43.8 | 36 | 0 |
| cli | baseline | active | import aidlc-orchestrate.ts only | 117.4 | 116 | 117.4 | 118.6 | 118.6 | 118.6 | 131.7 | 56.5 | 0 |
| cli | baseline | active | import aidlc-lib.ts, transpiler cache off | 75.9 | 72.7 | 75.1 | 76.6 | 76.6 | 76.6 | 100.4 | 56 | 0 |
| cli | bun | active | aidlc --version | 18.6 | 17.7 | 18 | 18.6 | 18.6 | 18.6 | 20.7 | 27.5 | 0 |
| cli | bun | active | aidlc --status | 185.4 | 179.1 | 182.2 | 188.7 | 188.7 | 188.7 | 242.5 | 30.6 | 0 |
| cli | bun | active | aidlc doctor | 254.1 | 219.4 | 221.7 | 254.1 | 254.1 | 254.1 | 271.7 | 29.8 | 0 |
| cli | bun | active | engine orchestrate next | 262.2 | 246.8 | 254.4 | 262.6 | 262.6 | 262.6 | 342.6 | 31.9 | 0 |
| cli | bun | active | engine orchestrate next, transpiler cache off | 321.1 | 302.8 | 319.6 | 330.4 | 330.4 | 330.4 | 624.5 | 36.5 | 0 |
| cli | native | active | aidlc --version | 119.4 | 116 | 119 | 119.6 | 119.6 | 119.6 | 120.5 | 52.9 | 0 |
| cli | native | active | aidlc --status | 169 | 162.9 | 167.1 | 173.8 | 173.8 | 173.8 | 208.4 | 82 | 0 |
| cli | native | active | aidlc doctor | 226.9 | 221.6 | 226.9 | 229.3 | 229.3 | 229.3 | 263.3 | 84.9 | 1 |
| cli | native | active | engine orchestrate next | 391.5 | 238.8 | 243.2 | 391.5 | 391.5 | 391.5 | 319.3 | 94.2 | 0 |
| claude | bun | active | shell before: fold-usage | 63.7 | 62.6 | 63.5 | 64.3 | 64.3 | 64.3 | 72.2 | 51.6 | 0 |
| claude | bun | active | shell before: guard-tool-call | 87.1 | 86.7 | 88 | 89 | 89 | 89 | 100.1 | 53.6 | 0 |
| claude | bun | active | shell after: rebuild-stage-graph | 67.1 | 64.8 | 66.1 | 67.1 | 67.1 | 67.1 | 75.3 | 49.7 | 0 |
| claude | bun | active | shell after: fold-usage | 59.3 | 56.7 | 58.1 | 59.3 | 59.3 | 59.3 | 66.4 | 51 | 0 |
| claude | bun | active | write before: fold-usage | 64 | 62.8 | 63.4 | 64.4 | 64.4 | 64.4 | 72 | 51.1 | 0 |
| claude | bun | active | write before: guard-tool-call | 85.3 | 83.6 | 85.3 | 88.8 | 88.8 | 88.8 | 97 | 53 | 0 |
| claude | bun | active | write after: write-audit-log | 57 | 55.5 | 56.4 | 57.7 | 57.7 | 57.7 | 64.4 | 47.6 | 0 |
| claude | bun | active | write after: run-sensors | 59.8 | 59.8 | 60.9 | 62.2 | 62.2 | 62.2 | 69.7 | 48.5 | 0 |
| claude | bun | active | write after: fold-usage | 57.5 | 57.4 | 57.9 | 58.5 | 58.5 | 58.5 | 66.3 | 51.5 | 0 |
| claude | bun | active | read before: fold-usage | 63.3 | 62.6 | 63.4 | 64.9 | 64.9 | 64.9 | 71.8 | 52.2 | 0 |
| claude | bun | active | read before: guard-tool-call | 60.5 | 59.3 | 59.8 | 60.5 | 60.5 | 60.5 | 69.4 | 48 | 0 |
| claude | bun | active | read after: fold-usage | 58.9 | 57.2 | 58.3 | 59 | 59 | 59 | 66.8 | 51.2 | 0 |
| claude | bun | active | prompt: record-human-turn | 523.9 | 522.3 | 523.4 | 524.3 | 524.3 | 524.3 | 121.1 | 34.4 | 0 |
| claude | bun | active | stop: continue-workflow | 286.8 | 281.6 | 286.3 | 303.4 | 303.4 | 303.4 | 376.6 | 52.8 | 0 |
| claude | bun | active | session start: session-start | 114.1 | 111.8 | 113.1 | 114.7 | 114.7 | 114.7 | 128.5 | 62.7 | 0 |
| claude | bun | idle | shell before: fold-usage | 62.2 | 60.6 | 61.7 | 63.1 | 63.1 | 63.1 | 69.8 | 53.1 | 0 |
| claude | bun | idle | shell before: guard-tool-call | 85.5 | 82.2 | 83.4 | 85.5 | 85.5 | 85.5 | 94.4 | 52 | 0 |
| claude | bun | idle | shell after: rebuild-stage-graph | 53.8 | 53.4 | 54.3 | 54.8 | 54.8 | 54.8 | 62 | 46 | 0 |
| claude | bun | idle | shell after: fold-usage | 56 | 55.7 | 56.4 | 57.4 | 57.4 | 57.4 | 64.7 | 50 | 0 |
| claude | bun | idle | write before: fold-usage | 61.6 | 61.4 | 62.5 | 62.8 | 62.8 | 62.8 | 70.6 | 51.2 | 0 |
| claude | bun | idle | write before: guard-tool-call | 79.7 | 79.7 | 81 | 81.7 | 81.7 | 81.7 | 92 | 51.8 | 0 |
| claude | bun | idle | write after: write-audit-log | 57.3 | 55.5 | 56.1 | 57.6 | 57.6 | 57.6 | 63.7 | 47.5 | 0 |
| claude | bun | idle | write after: run-sensors | 58.8 | 57.1 | 58.5 | 59.7 | 59.7 | 59.7 | 66.9 | 46.4 | 0 |
| claude | bun | idle | write after: fold-usage | 57.3 | 55.2 | 56 | 57.3 | 57.3 | 57.3 | 64.2 | 50.1 | 0 |
| claude | bun | idle | read before: fold-usage | 62.6 | 61.9 | 62.4 | 63.4 | 63.4 | 63.4 | 70.8 | 51.2 | 0 |
| claude | bun | idle | read before: guard-tool-call | 58.7 | 58.7 | 59.7 | 61.7 | 61.7 | 61.7 | 69.3 | 47.7 | 0 |
| claude | bun | idle | read after: fold-usage | 56.8 | 55.3 | 56.5 | 58.3 | 58.3 | 58.3 | 64.8 | 50.5 | 0 |
| claude | bun | idle | prompt: record-human-turn | 87.3 | 86.5 | 87.3 | 88 | 88 | 88 | 100.9 | 34.7 | 0 |
| claude | bun | idle | stop: continue-workflow | 69.8 | 69.8 | 70.2 | 71.2 | 71.2 | 71.2 | 80.3 | 49.1 | 0 |
| claude | bun | idle | session start: session-start | 108.7 | 108.2 | 108.7 | 111.2 | 111.2 | 111.2 | 124.5 | 61.6 | 0 |
| claude | native | active | shell before: fold-usage | 218.4 | 161 | 163.4 | 218.4 | 218.4 | 218.4 | 166.8 | 63.9 | 0 |
| claude | native | active | shell before: guard-tool-call | 214.8 | 185.7 | 188 | 214.8 | 214.8 | 214.8 | 194.1 | 65.4 | 0 |
| claude | native | active | shell after: rebuild-stage-graph | 166.4 | 163.8 | 166.9 | 169.2 | 169.2 | 169.2 | 170.5 | 62.2 | 0 |
| claude | native | active | shell after: fold-usage | 160.3 | 155.5 | 157.1 | 160.3 | 160.3 | 160.3 | 160.3 | 63.4 | 0 |
| claude | native | active | write before: fold-usage | 162.9 | 160.1 | 162.9 | 164.4 | 164.4 | 164.4 | 166.3 | 64 | 0 |
| claude | native | active | write before: guard-tool-call | 187.9 | 183.4 | 186.1 | 188 | 188 | 188 | 191.9 | 65.3 | 0 |
| claude | native | active | write after: write-audit-log | 157.9 | 153.4 | 156.7 | 157.9 | 157.9 | 157.9 | 160.1 | 62.3 | 0 |
| claude | native | active | write after: run-sensors | 167.8 | 159.3 | 162.2 | 167.8 | 167.8 | 167.8 | 166.3 | 61.9 | 0 |
| claude | native | active | write after: fold-usage | 158.9 | 153.9 | 156.5 | 158.9 | 158.9 | 158.9 | 159.7 | 62.8 | 0 |
| claude | native | active | read before: fold-usage | 161.7 | 159.5 | 162.7 | 163.8 | 163.8 | 163.8 | 165.8 | 64.5 | 0 |
| claude | native | active | read before: guard-tool-call | 160.4 | 156.9 | 159.2 | 162.1 | 162.1 | 162.1 | 164 | 61.4 | 0 |
| claude | native | active | read after: fold-usage | 156.8 | 154.8 | 157.4 | 161.2 | 161.2 | 161.2 | 161.1 | 63.4 | 0 |
| claude | native | active | prompt: record-human-turn | 721.3 | 719.9 | 721.5 | 724.1 | 724.1 | 724.1 | 311 | 53.6 | 0 |
| claude | native | active | stop: continue-workflow | 403.8 | 396.7 | 403.2 | 413.5 | 413.5 | 413.5 | 478.1 | 67.4 | 0 |
| claude | native | active | session start: session-start | 280.9 | 217.3 | 219.8 | 280.9 | 280.9 | 280.9 | 228.9 | 75.2 | 0 |
