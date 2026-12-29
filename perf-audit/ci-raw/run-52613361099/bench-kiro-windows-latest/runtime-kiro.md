# Runtime bench: win32/x64, Bun 1.4.4, 4 x AMD EPYC 9V45 96-Core Processor                

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro | bun | active | shell before | 4 | 7 | 654.4 | 198.5 | 695.6 |
| kiro | bun | active | shell after | 1 | 2 | 181.5 | 181.5 | 265.8 |
| kiro | bun | active | write before | 2 | 4 | 382.9 | 206.6 | 400.8 |
| kiro | bun | active | write after | 1 | 3 | 242.8 | 242.8 | 252.4 |
| kiro | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | active | prompt | 1 | 2 | 684.5 | 684.5 | 760.4 |
| kiro | bun | active | stop | 1 | 2 | 230.2 | 230.2 | 247.1 |
| kiro | bun | active | session start | 1 | 2 | 254.9 | 254.9 | 294.7 |
| kiro | bun | idle | shell before | 4 | 7 | 609.4 | 182 | 632.7 |
| kiro | bun | idle | shell after | 1 | 2 | 161.3 | 161.3 | 166.4 |
| kiro | bun | idle | write before | 2 | 4 | 342.5 | 180.1 | 353.5 |
| kiro | bun | idle | write after | 1 | 3 | 221 | 221 | 240 |
| kiro | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | idle | prompt | 1 | 2 | 184 | 184 | 192 |
| kiro | bun | idle | stop | 1 | 2 | 176.6 | 176.6 | 181.6 |
| kiro | bun | idle | session start | 1 | 2 | 237.2 | 237.2 | 241.9 |
| kiro | native | active | shell before | 4 | not counted | 1248.6 | 374.2 | 1607 |
| kiro | native | active | shell after | 1 | not counted | 362 | 362 | 367.6 |
| kiro | native | active | write before | 2 | not counted | 742.7 | 388.5 | 788.2 |
| kiro | native | active | write after | 1 | not counted | 520.4 | 520.4 | 569.7 |
| kiro | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | native | active | prompt | 1 | not counted | 845.7 | 845.7 | 861.8 |
| kiro | native | active | stop | 1 | not counted | 417.7 | 417.7 | 499.2 |
| kiro | native | active | session start | 1 | not counted | 450.3 | 450.3 | 546.3 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro | bun | active | shell before: state-transition-guard | 167.4 | 165.9 | 175 | 181.5 | 181.5 | 181.5 | 125 | 58.6 | 0 |
| kiro | bun | active | shell before: guard-tool-call | 118.6 | 107 | 112.7 | 118.6 | 118.6 | 118.6 | 109.4 | 58.4 | 0 |
| kiro | bun | active | shell before: review-freeze | 165.8 | 163 | 168.2 | 179.6 | 179.6 | 179.6 | 125 | 58.6 | 0 |
| kiro | bun | active | shell before: plan-approval-guard | 215.9 | 187.7 | 198.5 | 215.9 | 215.9 | 215.9 | 125 | 58.7 | 0 |
| kiro | bun | active | shell after: rebuild-stage-graph | 187.9 | 174.9 | 181.5 | 265.8 | 265.8 | 265.8 | 125 | 58.7 | 0 |
| kiro | bun | active | write before: review-freeze | 169.7 | 169.7 | 176.3 | 186.6 | 186.6 | 186.6 | 109.4 | 58.8 | 0 |
| kiro | bun | active | write before: plan-approval-guard | 199.2 | 198.3 | 206.6 | 214.2 | 214.2 | 214.2 | 125 | 58.6 | 0 |
| kiro | bun | active | write after: audit-and-sensors | 246 | 234.8 | 242.8 | 252.4 | 252.4 | 252.4 | 140.6 | 58.5 | 0 |
| kiro | bun | active | prompt: verb-intercept | 675.5 | 675.5 | 684.5 | 760.4 | 760.4 | 760.4 | 140.6 | 58.6 | 0 |
| kiro | bun | active | stop: continue-workflow | 230.1 | 224.8 | 230.2 | 247.1 | 247.1 | 247.1 | 140.6 | 59.2 | 0 |
| kiro | bun | active | session start: session-start | 253.7 | 249.1 | 254.9 | 294.7 | 294.7 | 294.7 | 125 | 58.8 | 0 |
| kiro | bun | idle | shell before: state-transition-guard | 164.6 | 154.6 | 160.5 | 167.9 | 167.9 | 167.9 | 125 | 60.9 | 0 |
| kiro | bun | idle | shell before: guard-tool-call | 105.5 | 99 | 103.8 | 106.7 | 106.7 | 106.7 | 109.4 | 61 | 0 |
| kiro | bun | idle | shell before: review-freeze | 168.4 | 157.5 | 163.1 | 170.9 | 170.9 | 170.9 | 125 | 61.2 | 0 |
| kiro | bun | idle | shell before: plan-approval-guard | 187.2 | 175.1 | 182 | 187.2 | 187.2 | 187.2 | 140.6 | 61 | 0 |
| kiro | bun | idle | shell after: rebuild-stage-graph | 164.8 | 154.3 | 161.3 | 166.4 | 166.4 | 166.4 | 125 | 60.9 | 0 |
| kiro | bun | idle | write before: review-freeze | 162.4 | 156.2 | 162.4 | 168 | 168 | 168 | 125 | 61.3 | 0 |
| kiro | bun | idle | write before: plan-approval-guard | 177.1 | 174.7 | 180.1 | 185.5 | 185.5 | 185.5 | 140.6 | 61.5 | 0 |
| kiro | bun | idle | write after: audit-and-sensors | 221 | 215.9 | 221 | 240 | 240 | 240 | 125 | 61 | 0 |
| kiro | bun | idle | prompt: verb-intercept | 183.2 | 179.3 | 184 | 192 | 192 | 192 | 125 | 61.6 | 0 |
| kiro | bun | idle | stop: continue-workflow | 176.6 | 169.3 | 176.6 | 181.6 | 181.6 | 181.6 | 125 | 60.6 | 0 |
| kiro | bun | idle | session start: session-start | 236.6 | 231.4 | 237.2 | 241.9 | 241.9 | 241.9 | 109.4 | 61.1 | 0 |
| kiro | native | active | shell before: state-transition-guard | 645.7 | 334.3 | 347.3 | 645.7 | 645.7 | 645.7 | 187.5 | 80 | 0 |
| kiro | native | active | shell before: guard-tool-call | 182.4 | 176.4 | 182.6 | 206.2 | 206.2 | 206.2 | 187.5 | 69.1 | 0 |
| kiro | native | active | shell before: review-freeze | 349 | 338.7 | 344.5 | 361.3 | 361.3 | 361.3 | 187.5 | 69 | 0 |
| kiro | native | active | shell before: plan-approval-guard | 393.8 | 361 | 374.2 | 393.8 | 393.8 | 393.8 | 187.5 | 70.4 | 0 |
| kiro | native | active | shell after: rebuild-stage-graph | 358 | 352.1 | 362 | 367.6 | 367.6 | 367.6 | 187.5 | 70.4 | 0 |
| kiro | native | active | write before: review-freeze | 357.9 | 346.3 | 354.2 | 367.9 | 367.9 | 367.9 | 187.5 | 70.4 | 0 |
| kiro | native | active | write before: plan-approval-guard | 420.3 | 375.5 | 388.5 | 420.3 | 420.3 | 420.3 | 187.5 | 70.5 | 0 |
| kiro | native | active | write after: audit-and-sensors | 569.7 | 509.1 | 520.4 | 569.7 | 569.7 | 569.7 | 203.1 | 70.5 | 0 |
| kiro | native | active | prompt: verb-intercept | 838.4 | 829.5 | 845.7 | 861.8 | 861.8 | 861.8 | 187.5 | 70.8 | 0 |
| kiro | native | active | stop: continue-workflow | 447.2 | 398.2 | 417.7 | 499.2 | 499.2 | 499.2 | 203.1 | 70.4 | 0 |
| kiro | native | active | session start: session-start | 546.3 | 437.1 | 450.3 | 546.3 | 546.3 | 546.3 | 187.5 | 70.5 | 0 |
