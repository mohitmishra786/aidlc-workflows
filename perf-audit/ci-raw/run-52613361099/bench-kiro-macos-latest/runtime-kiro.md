# Runtime bench: darwin/arm64, Bun 1.4.4, 3 x Apple M1 (Virtual)

15 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|
| kiro | bun | active | shell before | 4 | 7 | 748.3 | 220.5 | 946 |
| kiro | bun | active | shell after | 1 | 2 | 193.1 | 193.1 | 224.7 |
| kiro | bun | active | write before | 2 | 4 | 360.5 | 197.2 | 468.8 |
| kiro | bun | active | write after | 1 | 3 | 244.5 | 244.5 | 302.5 |
| kiro | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | active | prompt | 1 | 2 | 1407.7 | 1407.7 | 1615.4 |
| kiro | bun | active | stop | 1 | 2 | 177.4 | 177.4 | 284 |
| kiro | bun | active | session start | 1 | 2 | 265 | 265 | 352.6 |
| kiro | bun | idle | shell before | 4 | 7 | 635.8 | 236.8 | 897.5 |
| kiro | bun | idle | shell after | 1 | 2 | 161.5 | 161.5 | 288.1 |
| kiro | bun | idle | write before | 2 | 4 | 277.2 | 146.1 | 388.9 |
| kiro | bun | idle | write after | 1 | 3 | 203.4 | 203.4 | 275.6 |
| kiro | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | idle | prompt | 1 | 2 | 139.1 | 139.1 | 201.6 |
| kiro | bun | idle | stop | 1 | 2 | 145.1 | 145.1 | 175.6 |
| kiro | bun | idle | session start | 1 | 2 | 234.6 | 234.6 | 325.5 |
| kiro | native | active | shell before | 4 | not counted | 1451.6 | 434.2 | 2470 |
| kiro | native | active | shell after | 1 | not counted | 466.7 | 466.7 | 837.3 |
| kiro | native | active | write before | 2 | not counted | 963.8 | 488.8 | 1241.1 |
| kiro | native | active | write after | 1 | not counted | 711.4 | 711.4 | 796.9 |
| kiro | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | native | active | prompt | 1 | not counted | 2350.8 | 2350.8 | 2701.9 |
| kiro | native | active | stop | 1 | not counted | 461.2 | 461.2 | 575.1 |
| kiro | native | active | session start | 1 | not counted | 618.3 | 618.3 | 802.4 |

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| kiro | bun | active | shell before: state-transition-guard | 162.7 | 162.7 | 220.5 | 311.9 | 311.9 | 311.9 | 225.6 | 41.4 | 0 |
| kiro | bun | active | shell before: guard-tool-call | 97.4 | 89 | 113.9 | 147.7 | 147.7 | 147.7 | 120.7 | 42.8 | 0 |
| kiro | bun | active | shell before: review-freeze | 188.5 | 155 | 197.6 | 234.7 | 234.7 | 234.7 | 222.9 | 41.4 | 0 |
| kiro | bun | active | shell before: plan-approval-guard | 251.7 | 191.4 | 216.3 | 251.7 | 251.7 | 251.7 | 240.1 | 41.8 | 0 |
| kiro | bun | active | shell after: rebuild-stage-graph | 201.9 | 151.8 | 193.1 | 224.7 | 224.7 | 224.7 | 206.5 | 41.4 | 0 |
| kiro | bun | active | write before: review-freeze | 134 | 134 | 163.3 | 214.7 | 214.7 | 214.7 | 177.3 | 42.1 | 0 |
| kiro | bun | active | write before: plan-approval-guard | 237.3 | 177.5 | 197.2 | 254.1 | 254.1 | 254.1 | 220.2 | 41.7 | 0 |
| kiro | bun | active | write after: audit-and-sensors | 201 | 201 | 244.5 | 302.5 | 302.5 | 302.5 | 267.2 | 41.8 | 0 |
| kiro | bun | active | prompt: verb-intercept | 1426.8 | 1209.2 | 1407.7 | 1615.4 | 1615.4 | 1615.4 | 250.1 | 43 | 0 |
| kiro | bun | active | stop: continue-workflow | 183.2 | 141.3 | 177.4 | 284 | 284 | 284 | 181.7 | 41.6 | 0 |
| kiro | bun | active | session start: session-start | 239.5 | 210.7 | 265 | 352.6 | 352.6 | 352.6 | 296.8 | 52.7 | 0 |
| kiro | bun | idle | shell before: state-transition-guard | 135.9 | 130.7 | 150.4 | 195.1 | 195.1 | 195.1 | 158.7 | 40.5 | 0 |
| kiro | bun | idle | shell before: guard-tool-call | 83.8 | 79.5 | 100.4 | 127.6 | 127.6 | 127.6 | 108.9 | 41.1 | 0 |
| kiro | bun | idle | shell before: review-freeze | 168.2 | 132.3 | 148.2 | 200.9 | 200.9 | 200.9 | 164.9 | 41.7 | 0 |
| kiro | bun | idle | shell before: plan-approval-guard | 220.6 | 154.5 | 236.8 | 373.9 | 373.9 | 373.9 | 221.1 | 41.3 | 0 |
| kiro | bun | idle | shell after: rebuild-stage-graph | 228.4 | 119.7 | 161.5 | 288.1 | 288.1 | 288.1 | 180.7 | 41.6 | 0 |
| kiro | bun | idle | write before: review-freeze | 128.3 | 110.1 | 131.1 | 187.3 | 187.3 | 187.3 | 145.3 | 41.6 | 0 |
| kiro | bun | idle | write before: plan-approval-guard | 142.8 | 128.8 | 146.1 | 201.6 | 201.6 | 201.6 | 167.7 | 41.9 | 0 |
| kiro | bun | idle | write after: audit-and-sensors | 213.3 | 174.1 | 203.4 | 275.6 | 275.6 | 275.6 | 228.7 | 41.9 | 0 |
| kiro | bun | idle | prompt: verb-intercept | 160.4 | 126.4 | 139.1 | 201.6 | 201.6 | 201.6 | 159.7 | 42.8 | 0 |
| kiro | bun | idle | stop: continue-workflow | 141.1 | 127.1 | 145.1 | 175.6 | 175.6 | 175.6 | 163.1 | 41.7 | 0 |
| kiro | bun | idle | session start: session-start | 199.3 | 186.7 | 234.6 | 325.5 | 325.5 | 325.5 | 255.7 | 50.3 | 0 |
| kiro | native | active | shell before: state-transition-guard | 942.6 | 318.6 | 434.2 | 942.6 | 942.6 | 942.6 | 371.3 | 74.3 | 0 |
| kiro | native | active | shell before: guard-tool-call | 219.3 | 148.6 | 219.3 | 245.7 | 245.7 | 245.7 | 217 | 56.9 | 0 |
| kiro | native | active | shell before: review-freeze | 404.4 | 329.4 | 406.4 | 478.9 | 478.9 | 478.9 | 395.3 | 55.7 | 0 |
| kiro | native | active | shell before: plan-approval-guard | 359.7 | 326.3 | 391.7 | 802.8 | 802.8 | 802.8 | 391.4 | 59.6 | 0 |
| kiro | native | active | shell after: rebuild-stage-graph | 448.9 | 386.2 | 466.7 | 837.3 | 837.3 | 837.3 | 439.4 | 56.3 | 0 |
| kiro | native | active | write before: review-freeze | 490 | 414.3 | 475 | 526.9 | 526.9 | 526.9 | 447.9 | 57.1 | 0 |
| kiro | native | active | write before: plan-approval-guard | 714.2 | 411.7 | 488.8 | 714.2 | 714.2 | 714.2 | 474.2 | 59.6 | 0 |
| kiro | native | active | write after: audit-and-sensors | 684.2 | 629.7 | 711.4 | 796.9 | 796.9 | 796.9 | 682.3 | 56.2 | 0 |
| kiro | native | active | prompt: verb-intercept | 2012.3 | 2012.3 | 2350.8 | 2701.9 | 2701.9 | 2701.9 | 466.7 | 57.7 | 0 |
| kiro | native | active | stop: continue-workflow | 554.9 | 387.9 | 461.2 | 575.1 | 575.1 | 575.1 | 463.3 | 58.8 | 0 |
| kiro | native | active | session start: session-start | 802.4 | 558.8 | 618.3 | 802.4 | 802.4 | 802.4 | 610.8 | 83.2 | 0 |
