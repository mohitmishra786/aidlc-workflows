# Runtime bench: linux/x64, Bun 1.4.4, 4 x AMD EPYC 7763 64-Core Processor

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro | bun | active | shell before | 4 | 7 | 587.6 | 186.4 | 598.5 |
| kiro | bun | active | shell after | 1 | 2 | 167.3 | 167.3 | 170.7 |
| kiro | bun | active | write before | 2 | 4 | 341.7 | 185 | 349.1 |
| kiro | bun | active | write after | 1 | 3 | 227.5 | 227.5 | 230.6 |
| kiro | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | active | prompt | 1 | 2 | 620.4 | 620.4 | 624.1 |
| kiro | bun | active | stop | 1 | 2 | 183.6 | 183.6 | 186.8 |
| kiro | bun | active | session start | 1 | 2 | 236.2 | 236.2 | 242 |
| kiro | bun | idle | shell before | 4 | 7 | 581.1 | 180.1 | 595.9 |
| kiro | bun | idle | shell after | 1 | 2 | 151.2 | 151.2 | 154.8 |
| kiro | bun | idle | write before | 2 | 4 | 332.8 | 178.2 | 365.2 |
| kiro | bun | idle | write after | 1 | 3 | 223 | 223 | 228.7 |
| kiro | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | idle | prompt | 1 | 2 | 177.9 | 177.9 | 182.8 |
| kiro | bun | idle | stop | 1 | 2 | 171.2 | 171.2 | 176.4 |
| kiro | bun | idle | session start | 1 | 2 | 227.8 | 227.8 | 241.1 |
| kiro | native | active | shell before | 4 | not counted | 1526.2 | 451.9 | 1687 |
| kiro | native | active | shell after | 1 | not counted | 438.8 | 438.8 | 449.2 |
| kiro | native | active | write before | 2 | not counted | 884.7 | 455.7 | 926.2 |
| kiro | native | active | write after | 1 | not counted | 634.7 | 634.7 | 648.9 |
| kiro | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | native | active | prompt | 1 | not counted | 878.8 | 878.8 | 886.1 |
| kiro | native | active | stop | 1 | not counted | 453.4 | 453.4 | 466.9 |
| kiro | native | active | session start | 1 | not counted | 506.7 | 506.7 | 580.6 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro | bun | active | shell before: state-transition-guard | 154.2 | 153 | 155.3 | 157.1 | 157.1 | 157.1 | 181.2 | 48.7 | 0 |
| kiro | bun | active | shell before: guard-tool-call | 89.7 | 89.2 | 90.5 | 93.1 | 93.1 | 93.1 | 105.9 | 48.3 | 0 |
| kiro | bun | active | shell before: review-freeze | 159.2 | 152 | 155.4 | 159.2 | 159.2 | 159.2 | 182 | 48.5 | 0 |
| kiro | bun | active | shell before: plan-approval-guard | 185.6 | 183.3 | 186.4 | 189.1 | 189.1 | 189.1 | 217.8 | 49 | 0 |
| kiro | bun | active | shell after: rebuild-stage-graph | 165.4 | 165.4 | 167.3 | 170.7 | 170.7 | 170.7 | 198.4 | 48.1 | 0 |
| kiro | bun | active | write before: review-freeze | 160.8 | 153.5 | 156.7 | 160.8 | 160.8 | 160.8 | 183.9 | 48.6 | 0 |
| kiro | bun | active | write before: plan-approval-guard | 184.2 | 182 | 185 | 188.3 | 188.3 | 188.3 | 217.1 | 48.4 | 0 |
| kiro | bun | active | write after: audit-and-sensors | 227.5 | 223.2 | 227.5 | 230.6 | 230.6 | 230.6 | 269.5 | 48.4 | 0 |
| kiro | bun | active | prompt: verb-intercept | 618.4 | 617.6 | 620.4 | 624.1 | 624.1 | 624.1 | 237.1 | 49.1 | 0 |
| kiro | bun | active | stop: continue-workflow | 184.4 | 180.1 | 183.6 | 186.8 | 186.8 | 186.8 | 215.2 | 48 | 0 |
| kiro | bun | active | session start: session-start | 239.3 | 233.1 | 236.2 | 242 | 242 | 242 | 275.7 | 47.8 | 0 |
| kiro | bun | idle | shell before: state-transition-guard | 155.5 | 153.3 | 155.7 | 158.7 | 158.7 | 158.7 | 181.7 | 48 | 0 |
| kiro | bun | idle | shell before: guard-tool-call | 88.4 | 88.4 | 90.2 | 95.5 | 95.5 | 95.5 | 105.5 | 47.8 | 0 |
| kiro | bun | idle | shell before: review-freeze | 154.6 | 153.7 | 155.1 | 158.6 | 158.6 | 158.6 | 182.3 | 48.7 | 0 |
| kiro | bun | idle | shell before: plan-approval-guard | 177 | 177 | 180.1 | 183.1 | 183.1 | 183.1 | 211.5 | 48.6 | 0 |
| kiro | bun | idle | shell after: rebuild-stage-graph | 154.8 | 147.9 | 151.2 | 154.8 | 154.8 | 154.8 | 178.4 | 48.6 | 0 |
| kiro | bun | idle | write before: review-freeze | 150.6 | 150.6 | 154.6 | 184 | 184 | 184 | 180.8 | 47.5 | 0 |
| kiro | bun | idle | write before: plan-approval-guard | 181.2 | 175.4 | 178.2 | 181.2 | 181.2 | 181.2 | 209.4 | 48.5 | 0 |
| kiro | bun | idle | write after: audit-and-sensors | 222.8 | 217.6 | 223 | 228.7 | 228.7 | 228.7 | 263.9 | 48.3 | 0 |
| kiro | bun | idle | prompt: verb-intercept | 177.9 | 174.4 | 177.9 | 182.8 | 182.8 | 182.8 | 209.4 | 49.4 | 0 |
| kiro | bun | idle | stop: continue-workflow | 171.7 | 168.6 | 171.2 | 176.4 | 176.4 | 176.4 | 200.5 | 49.2 | 0 |
| kiro | bun | idle | session start: session-start | 227.3 | 221 | 227.8 | 241.1 | 241.1 | 241.1 | 267.5 | 48.2 | 0 |
| kiro | native | active | shell before: state-transition-guard | 556.4 | 417.2 | 431.2 | 556.4 | 556.4 | 556.4 | 445.2 | 60.9 | 0 |
| kiro | native | active | shell before: guard-tool-call | 226.4 | 216.8 | 220.5 | 226.4 | 226.4 | 226.4 | 225.7 | 60.4 | 0 |
| kiro | native | active | shell before: review-freeze | 422.2 | 417.9 | 422.6 | 430.5 | 430.5 | 430.5 | 436.6 | 60.8 | 0 |
| kiro | native | active | shell before: plan-approval-guard | 473.7 | 449.7 | 451.9 | 473.7 | 473.7 | 473.7 | 466.4 | 60.3 | 0 |
| kiro | native | active | shell after: rebuild-stage-graph | 444.1 | 432.3 | 438.8 | 449.2 | 449.2 | 449.2 | 453.1 | 61 | 0 |
| kiro | native | active | write before: review-freeze | 428.9 | 422 | 429 | 454 | 454 | 454 | 443.6 | 61.2 | 0 |
| kiro | native | active | write before: plan-approval-guard | 462.2 | 449.4 | 455.7 | 472.2 | 472.2 | 472.2 | 470.8 | 61 | 0 |
| kiro | native | active | write after: audit-and-sensors | 635.5 | 627.3 | 634.7 | 648.9 | 648.9 | 648.9 | 655.5 | 61.2 | 0 |
| kiro | native | active | prompt: verb-intercept | 872.2 | 872.2 | 878.8 | 886.1 | 886.1 | 886.1 | 475.5 | 61.3 | 0 |
| kiro | native | active | stop: continue-workflow | 466.9 | 447 | 453.4 | 466.9 | 466.9 | 466.9 | 468.2 | 61.1 | 0 |
| kiro | native | active | session start: session-start | 580.6 | 501.7 | 506.7 | 580.6 | 580.6 | 580.6 | 524.1 | 60.9 | 0 |
