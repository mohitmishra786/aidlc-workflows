# Runtime bench: win32/x64, Bun 1.4.4, 4 x AMD EPYC 9V74 80-Core Processor                

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| claude | bun | active | shell before | 2 | 2 | 299.9 | 165.9 | 308.3 |
| claude | bun | active | shell after | 2 | 2 | 262.1 | 132.9 | 310 |
| claude | bun | active | write before | 2 | 2 | 307.5 | 169.9 | 327 |
| claude | bun | active | write after | 3 | 3 | 388.7 | 131.2 | 405.3 |
| claude | bun | active | read before | 2 | 2 | 276 | 140.2 | 297.6 |
| claude | bun | active | read after | 1 | 1 | 131.2 | 131.2 | 138.3 |
| claude | bun | active | prompt | 1 | 2 | 711.4 | 711.4 | 716.7 |
| claude | bun | active | stop | 1 | 2 | 516.9 | 516.9 | 580.9 |
| claude | bun | active | session start | 1 | 1 | 194.6 | 194.6 | 280.8 |
| claude | bun | idle | shell before | 2 | 2 | 292.8 | 160 | 322.4 |
| claude | bun | idle | shell after | 2 | 2 | 254.5 | 129.9 | 267.5 |
| claude | bun | idle | write before | 2 | 2 | 301.4 | 166.4 | 338.4 |
| claude | bun | idle | write after | 3 | 3 | 410.9 | 147.8 | 455.6 |
| claude | bun | idle | read before | 2 | 2 | 308.2 | 154.2 | 344.6 |
| claude | bun | idle | read after | 1 | 1 | 146.7 | 146.7 | 217.4 |
| claude | bun | idle | prompt | 1 | 2 | 236.9 | 236.9 | 252.4 |
| claude | bun | idle | stop | 1 | 1 | 138.8 | 138.8 | 172.4 |
| claude | bun | idle | session start | 1 | 1 | 191.4 | 191.4 | 204 |
| claude | native | active | shell before | 2 | not counted | 483.5 | 262 | 782.8 |
| claude | native | active | shell after | 2 | not counted | 441.7 | 221.5 | 462.6 |
| claude | native | active | write before | 2 | not counted | 486 | 266.7 | 544 |
| claude | native | active | write after | 3 | not counted | 648.7 | 219 | 701.5 |
| claude | native | active | read before | 2 | not counted | 441.1 | 222.4 | 456.4 |
| claude | native | active | read after | 1 | not counted | 218.7 | 218.7 | 236.7 |
| claude | native | active | prompt | 1 | not counted | 2273.3 | 2273.3 | 3895.8 |
| claude | native | active | stop | 1 | not counted | 1839.6 | 1839.6 | 2938.9 |
| claude | native | active | session start | 1 | not counted | 347.7 | 347.7 | 1329.7 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| cli | baseline | active | bun, empty script | 15 | 14.1 | 15 | 16.2 | 16.2 | 16.2 | 15.6 | 24.6 | 0 |
| cli | baseline | active | git --version | 18.9 | 18 | 18.9 | 19.2 | 19.2 | 19.2 | 15.6 | 6.6 | 0 |
| cli | baseline | active | import aidlc-lib.ts only | 62.6 | 58.9 | 60.3 | 63.9 | 63.9 | 63.9 | 62.5 | 42.1 | 0 |
| cli | baseline | active | import aidlc-orchestrate.ts only | 148 | 142.7 | 146.3 | 148.3 | 148.3 | 148.3 | 156.3 | 60 | 0 |
| cli | baseline | active | import aidlc-lib.ts, transpiler cache off | 96.9 | 94.4 | 96.9 | 100.4 | 100.4 | 100.4 | 125 | 61.5 | 0 |
| cli | bun | active | aidlc --version | 115 | 107.3 | 108.7 | 115 | 115 | 115 | 109.4 | 53 | 0 |
| cli | bun | active | aidlc --status | 333.6 | 322.9 | 327.7 | 336.6 | 336.6 | 336.6 | 109.4 | 57.3 | 0 |
| cli | bun | active | aidlc doctor | 5194.5 | 955.5 | 1023.5 | 5194.5 | 5194.5 | 5194.5 | 46.9 | 36.9 | 0 |
| cli | bun | active | engine orchestrate next | 645.1 | 619 | 645.1 | 733.8 | 733.8 | 733.8 | 140.6 | 57.9 | 0 |
| cli | bun | active | engine orchestrate next, transpiler cache off | 758.2 | 686.2 | 758.2 | 937.3 | 937.3 | 937.3 | 343.8 | 98.7 | 0 |
| cli | native | active | aidlc --version | 162.4 | 155 | 157.4 | 165.5 | 165.5 | 165.5 | 156.3 | 50.9 | 0 |
| cli | native | active | aidlc --status | 220.4 | 219.9 | 224 | 228.6 | 228.6 | 228.6 | 281.3 | 80.4 | 0 |
| cli | native | active | aidlc doctor | 972.7 | 889.3 | 910.1 | 972.7 | 972.7 | 972.7 | 437.5 | 82.6 | 1 |
| cli | native | active | engine orchestrate next | 692.7 | 464 | 476.5 | 740.2 | 740.2 | 740.2 | 437.5 | 94.3 | 0 |
| claude | bun | active | shell before: fold-usage | 136.9 | 132.7 | 134 | 137.1 | 137.1 | 137.1 | 156.3 | 61.8 | 0 |
| claude | bun | active | shell before: guard-tool-call | 165 | 163.5 | 165.9 | 171.2 | 171.2 | 171.2 | 187.5 | 64.6 | 0 |
| claude | bun | active | shell after: rebuild-stage-graph | 133.1 | 126.4 | 129.2 | 152.4 | 152.4 | 152.4 | 156.3 | 61.1 | 0 |
| claude | bun | active | shell after: fold-usage | 131.3 | 129.6 | 132.9 | 157.6 | 157.6 | 157.6 | 140.6 | 61.4 | 0 |
| claude | bun | active | write before: fold-usage | 134.8 | 133.3 | 137.6 | 144.9 | 144.9 | 144.9 | 156.3 | 62 | 0 |
| claude | bun | active | write before: guard-tool-call | 171.6 | 167.9 | 169.9 | 182.1 | 182.1 | 182.1 | 187.5 | 65.1 | 0 |
| claude | bun | active | write after: write-audit-log | 126.6 | 124.6 | 127.1 | 130.3 | 130.3 | 130.3 | 156.3 | 61.1 | 0 |
| claude | bun | active | write after: run-sensors | 129.5 | 128.1 | 130.4 | 137.5 | 137.5 | 137.5 | 156.3 | 60.8 | 0 |
| claude | bun | active | write after: fold-usage | 130.5 | 128.6 | 131.2 | 137.5 | 137.5 | 137.5 | 140.6 | 61.2 | 0 |
| claude | bun | active | read before: fold-usage | 135.8 | 134.5 | 135.8 | 151.6 | 151.6 | 151.6 | 140.6 | 61.8 | 0 |
| claude | bun | active | read before: guard-tool-call | 140.8 | 135.9 | 140.2 | 146 | 146 | 146 | 140.6 | 61.7 | 0 |
| claude | bun | active | read after: fold-usage | 130.2 | 128.4 | 131.2 | 138.3 | 138.3 | 138.3 | 171.9 | 61.2 | 0 |
| claude | bun | active | prompt: record-human-turn | 709.4 | 703.6 | 711.4 | 716.7 | 716.7 | 716.7 | 140.6 | 60.6 | 0 |
| claude | bun | active | stop: continue-workflow | 508.8 | 507.8 | 516.9 | 580.9 | 580.9 | 580.9 | 203.1 | 63.9 | 0 |
| claude | bun | active | session start: session-start | 194.6 | 190 | 194.6 | 280.8 | 280.8 | 280.8 | 218.8 | 67.8 | 0 |
| claude | bun | idle | shell before: fold-usage | 130.9 | 130.6 | 132.8 | 137.1 | 137.1 | 137.1 | 140.6 | 61.3 | 0 |
| claude | bun | idle | shell before: guard-tool-call | 161.3 | 157.1 | 160 | 185.3 | 185.3 | 185.3 | 171.9 | 63.4 | 0 |
| claude | bun | idle | shell after: rebuild-stage-graph | 124.5 | 122.9 | 124.6 | 132.9 | 132.9 | 132.9 | 125 | 61 | 0 |
| claude | bun | idle | shell after: fold-usage | 130.3 | 125.6 | 129.9 | 134.6 | 134.6 | 134.6 | 140.6 | 61.4 | 0 |
| claude | bun | idle | write before: fold-usage | 132.7 | 129.9 | 135 | 155.4 | 155.4 | 155.4 | 140.6 | 61.4 | 0 |
| claude | bun | idle | write before: guard-tool-call | 162.9 | 158.4 | 166.4 | 183 | 183 | 183 | 203.1 | 63 | 0 |
| claude | bun | idle | write after: write-audit-log | 136.4 | 126.5 | 133.3 | 151.5 | 151.5 | 151.5 | 140.6 | 60.6 | 0 |
| claude | bun | idle | write after: run-sensors | 134 | 126.4 | 129.8 | 137.6 | 137.6 | 137.6 | 140.6 | 61.3 | 0 |
| claude | bun | idle | write after: fold-usage | 131.5 | 128.8 | 147.8 | 166.5 | 166.5 | 166.5 | 156.3 | 61.7 | 0 |
| claude | bun | idle | read before: fold-usage | 150.6 | 141.8 | 154 | 169 | 169 | 169 | 171.9 | 61.2 | 0 |
| claude | bun | idle | read before: guard-tool-call | 161.2 | 135.5 | 154.2 | 175.6 | 175.6 | 175.6 | 156.3 | 61.7 | 0 |
| claude | bun | idle | read after: fold-usage | 217.4 | 135.8 | 146.7 | 217.4 | 217.4 | 217.4 | 171.9 | 61.2 | 0 |
| claude | bun | idle | prompt: record-human-turn | 252.4 | 220.7 | 236.9 | 252.4 | 252.4 | 252.4 | 140.6 | 60.6 | 0 |
| claude | bun | idle | stop: continue-workflow | 135.8 | 134 | 138.8 | 172.4 | 172.4 | 172.4 | 156.3 | 61.6 | 0 |
| claude | bun | idle | session start: session-start | 196.2 | 187 | 191.4 | 204 | 204 | 204 | 187.5 | 66.4 | 0 |
| claude | native | active | shell before: fold-usage | 347.8 | 215.8 | 221.5 | 347.8 | 347.8 | 347.8 | 218.8 | 80.5 | 0 |
| claude | native | active | shell before: guard-tool-call | 435 | 255.4 | 262 | 435 | 435 | 435 | 265.6 | 73.4 | 0 |
| claude | native | active | shell after: rebuild-stage-graph | 231.2 | 217.8 | 220.2 | 231.2 | 231.2 | 231.2 | 218.8 | 68 | 0 |
| claude | native | active | shell after: fold-usage | 213.6 | 211.4 | 221.5 | 231.4 | 231.4 | 231.4 | 218.8 | 65.8 | 0 |
| claude | native | active | write before: fold-usage | 230 | 216.6 | 219.3 | 230 | 230 | 230 | 218.8 | 66.5 | 0 |
| claude | native | active | write before: guard-tool-call | 314 | 258.5 | 266.7 | 314 | 314 | 314 | 265.6 | 72.4 | 0 |
| claude | native | active | write after: write-audit-log | 222.7 | 209.5 | 214.3 | 222.7 | 222.7 | 222.7 | 218.8 | 65.8 | 0 |
| claude | native | active | write after: run-sensors | 257.1 | 213.7 | 219 | 257.1 | 257.1 | 257.1 | 218.8 | 67.4 | 0 |
| claude | native | active | write after: fold-usage | 212.7 | 212.7 | 215.4 | 221.7 | 221.7 | 221.7 | 203.1 | 65.8 | 0 |
| claude | native | active | read before: fold-usage | 215.7 | 215.1 | 218.7 | 227.8 | 227.8 | 227.8 | 218.8 | 66.9 | 0 |
| claude | native | active | read before: guard-tool-call | 219.8 | 218 | 222.4 | 228.6 | 228.6 | 228.6 | 218.8 | 67.3 | 0 |
| claude | native | active | read after: fold-usage | 224.5 | 210.2 | 218.7 | 236.7 | 236.7 | 236.7 | 218.8 | 65.8 | 0 |
| claude | native | active | prompt: record-human-turn | 881.6 | 881.6 | 2273.3 | 3895.8 | 3895.8 | 3895.8 | 187.5 | 54.5 | 0 |
| claude | native | active | stop: continue-workflow | 1076.2 | 803.1 | 1839.6 | 2938.9 | 2938.9 | 2938.9 | 296.9 | 69.5 | 0 |
| claude | native | active | session start: session-start | 1329.7 | 333.4 | 347.7 | 1329.7 | 1329.7 | 1329.7 | 343.8 | 86.4 | 0 |
