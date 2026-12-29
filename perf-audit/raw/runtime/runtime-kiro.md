# Runtime bench: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

20 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro | bun | active | shell before | 4 | 7 | 659.6 | 211 | 748.2 |
| kiro | bun | active | shell after | 1 | 2 | 197.1 | 197.1 | 215.6 |
| kiro | bun | active | write before | 2 | 4 | 398.5 | 221.5 | 455.3 |
| kiro | bun | active | write after | 1 | 3 | 249.7 | 249.7 | 279.1 |
| kiro | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | active | prompt | 1 | 2 | 641.6 | 641.6 | 663.2 |
| kiro | bun | active | stop | 1 | 2 | 201.6 | 201.6 | 226 |
| kiro | bun | active | session start | 1 | 2 | 254.3 | 254.3 | 276.2 |
| kiro | bun | idle | shell before | 4 | 7 | 635.6 | 198.4 | 679.2 |
| kiro | bun | idle | shell after | 1 | 2 | 163.1 | 163.1 | 172.8 |
| kiro | bun | idle | write before | 2 | 4 | 364.1 | 197.1 | 403.8 |
| kiro | bun | idle | write after | 1 | 3 | 233.9 | 233.9 | 260.2 |
| kiro | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | idle | prompt | 1 | 2 | 185.6 | 185.6 | 192.3 |
| kiro | bun | idle | stop | 1 | 2 | 182.5 | 182.5 | 210.4 |
| kiro | bun | idle | session start | 1 | 2 | 279.1 | 279.1 | 285.9 |
| kiro | native | active | shell before | 4 | not counted | 1680.8 | 497.4 | 1839.2 |
| kiro | native | active | shell after | 1 | not counted | 474.3 | 474.3 | 501.3 |
| kiro | native | active | write before | 2 | not counted | 981.2 | 508.4 | 1160.8 |
| kiro | native | active | write after | 1 | not counted | 747.3 | 747.3 | 794.6 |
| kiro | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | native | active | prompt | 1 | not counted | 933.1 | 933.1 | 1030.9 |
| kiro | native | active | stop | 1 | not counted | 497.1 | 497.1 | 541.9 |
| kiro | native | active | session start | 1 | not counted | 533.7 | 533.7 | 554 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro | bun | active | shell before: state-transition-guard | 165.5 | 154.1 | 169.2 | 184.2 | 186 | 186 | 191.4 | 59.4 | 0 |
| kiro | bun | active | shell before: guard-tool-call | 99 | 96.1 | 102.4 | 108.6 | 109.5 | 109.5 | 115.8 | 58.4 | 0 |
| kiro | bun | active | shell before: review-freeze | 171.2 | 157.4 | 177 | 212.5 | 241.8 | 241.8 | 203.2 | 58.4 | 0 |
| kiro | bun | active | shell before: plan-approval-guard | 202.7 | 201.3 | 211 | 242.9 | 252.9 | 252.9 | 240.6 | 59.1 | 0 |
| kiro | bun | active | shell after: rebuild-stage-graph | 210.9 | 182 | 197.1 | 215.6 | 219.4 | 219.4 | 225.4 | 59.2 | 0 |
| kiro | bun | active | write before: review-freeze | 186.3 | 164.8 | 177 | 201.9 | 212.6 | 212.6 | 202.8 | 59.3 | 0 |
| kiro | bun | active | write before: plan-approval-guard | 209 | 205.7 | 221.5 | 253.4 | 263.7 | 263.7 | 250.3 | 59.4 | 0 |
| kiro | bun | active | write after: audit-and-sensors | 267.1 | 237.9 | 249.7 | 279.1 | 280.9 | 280.9 | 289.1 | 59.9 | 0 |
| kiro | bun | active | prompt: verb-intercept | 641.3 | 635 | 641.6 | 663.2 | 665.7 | 665.7 | 253.1 | 60.9 | 0 |
| kiro | bun | active | stop: continue-workflow | 198.4 | 195.8 | 201.6 | 226 | 227.8 | 227.8 | 228.7 | 60.3 | 0 |
| kiro | bun | active | session start: session-start | 269.7 | 246.3 | 254.3 | 276.2 | 289.9 | 289.9 | 289.7 | 58.9 | 0 |
| kiro | bun | idle | shell before: state-transition-guard | 160 | 160 | 173.4 | 184.6 | 191.1 | 191.1 | 198 | 59.7 | 0 |
| kiro | bun | idle | shell before: guard-tool-call | 110.1 | 89.3 | 99.4 | 110.1 | 112.9 | 112.9 | 112.9 | 59.5 | 0 |
| kiro | bun | idle | shell before: review-freeze | 163.8 | 160.8 | 164.4 | 179.7 | 179.8 | 179.8 | 188.3 | 59.5 | 0 |
| kiro | bun | idle | shell before: plan-approval-guard | 191.4 | 191.4 | 198.4 | 204.8 | 213.1 | 213.1 | 226.9 | 59.7 | 0 |
| kiro | bun | idle | shell after: rebuild-stage-graph | 169.9 | 152.1 | 163.1 | 172.8 | 186.3 | 186.3 | 187.1 | 60 | 0 |
| kiro | bun | idle | write before: review-freeze | 175.8 | 159.3 | 167 | 183 | 186 | 186 | 190.7 | 59.5 | 0 |
| kiro | bun | idle | write before: plan-approval-guard | 195.9 | 188.2 | 197.1 | 220.8 | 235.2 | 235.2 | 225.6 | 59.7 | 0 |
| kiro | bun | idle | write after: audit-and-sensors | 232.3 | 217.3 | 233.9 | 260.2 | 277.3 | 277.3 | 267.5 | 59.4 | 0 |
| kiro | bun | idle | prompt: verb-intercept | 187.2 | 178.4 | 185.6 | 192.3 | 192.7 | 192.7 | 212.7 | 60.6 | 0 |
| kiro | bun | idle | stop: continue-workflow | 221.3 | 175 | 182.5 | 210.4 | 221.3 | 221.3 | 207.6 | 59.4 | 0 |
| kiro | bun | idle | session start: session-start | 284 | 270.4 | 279.1 | 285.9 | 290 | 290 | 315.2 | 59.6 | 0 |
| kiro | native | active | shell before: state-transition-guard | 546.6 | 452.3 | 465.8 | 524 | 546.6 | 546.6 | 479.8 | 65.7 | 0 |
| kiro | native | active | shell before: guard-tool-call | 243.8 | 234.4 | 246.6 | 252.1 | 256.7 | 256.7 | 251.8 | 65.2 | 0 |
| kiro | native | active | shell before: review-freeze | 487.9 | 455.8 | 471 | 541.7 | 576.8 | 576.8 | 483.9 | 65.7 | 0 |
| kiro | native | active | shell before: plan-approval-guard | 521.4 | 477.7 | 497.4 | 521.4 | 555.2 | 555.2 | 511.7 | 65.6 | 0 |
| kiro | native | active | shell after: rebuild-stage-graph | 459.3 | 451.6 | 474.3 | 501.3 | 568.4 | 568.4 | 487.6 | 66.2 | 0 |
| kiro | native | active | write before: review-freeze | 544.6 | 460.5 | 472.8 | 544.6 | 582.6 | 582.6 | 487.1 | 65.6 | 0 |
| kiro | native | active | write before: plan-approval-guard | 509.2 | 488.2 | 508.4 | 616.2 | 619.3 | 619.3 | 521.3 | 65.1 | 0 |
| kiro | native | active | write after: audit-and-sensors | 715.6 | 691.8 | 747.3 | 794.6 | 823.8 | 823.8 | 765.7 | 65.4 | 0 |
| kiro | native | active | prompt: verb-intercept | 943.6 | 889.9 | 933.1 | 1030.9 | 1042.1 | 1042.1 | 525.6 | 65.9 | 0 |
| kiro | native | active | stop: continue-workflow | 497.9 | 467 | 497.1 | 541.9 | 544.3 | 544.3 | 507.7 | 65.6 | 0 |
| kiro | native | active | session start: session-start | 699.7 | 520.6 | 533.7 | 554 | 699.7 | 699.7 | 548.7 | 67.5 | 0 |
