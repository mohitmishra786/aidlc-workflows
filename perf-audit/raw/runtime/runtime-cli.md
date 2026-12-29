# Runtime bench: linux/x64, Bun 1.4.5, 4 x Intel(R) Xeon(R) Processor @ 2.10GHz

20 samples per row, whole process, milliseconds. p99 is nearest-rank, so it equals max below 100 samples.

## Processes and hook time per moment

| Host | Channel | State | Moment | Registered commands | Bun processes really started | Sum of p50 | Slowest p50 | Sum of p95 |
|---|---|---|---|---:|---:|---:|---:|---:|

## Every command

| Group | Channel | State | Scenario | first | min | p50 | p95 | p99 | max | CPU p50 | Peak RSS MB | Exit |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| cli | baseline | active | bun, empty script | 6.9 | 3.6 | 4.4 | 6.4 | 6.9 | 6.9 | 4.1 | 18.7 | 0 |
| cli | baseline | active | git --version | 2.8 | 2.4 | 2.7 | 3.2 | 3.7 | 3.7 | 2.5 | 3.5 | 0 |
| cli | baseline | active | import aidlc-lib.ts only | 59.7 | 58.7 | 61.5 | 65.1 | 81.3 | 81.3 | 67.3 | 48.3 | 0 |
| cli | baseline | active | import aidlc-orchestrate.ts only | 171.5 | 163.8 | 170.6 | 182.4 | 184 | 184 | 188 | 66.3 | 0 |
| cli | baseline | active | import aidlc-lib.ts, transpiler cache off | 126.1 | 98.2 | 106.1 | 120.8 | 126.1 | 126.1 | 138.1 | 65.4 | 0 |
| cli | bun | active | aidlc --version | 29 | 24.7 | 27.3 | 29.1 | 38.5 | 38.5 | 31.1 | 39.1 | 0 |
| cli | bun | active | aidlc --status | 263.8 | 260.1 | 275.3 | 319.5 | 324.4 | 324.4 | 358.3 | 42 | 0 |
| cli | bun | active | aidlc doctor | 867.4 | 817.1 | 869.4 | 924.5 | 961.3 | 961.3 | 972.6 | 41.4 | 0 |
| cli | bun | active | engine orchestrate next | 481.4 | 419.2 | 443.9 | 508.5 | 611.5 | 611.5 | 567.9 | 43.2 | 0 |
| cli | bun | active | engine orchestrate next, transpiler cache off | 499.3 | 469.1 | 497.8 | 523.8 | 543.1 | 543.1 | 833.2 | 48 | 0 |
| cli | native | active | aidlc --version | 173.6 | 164.4 | 172 | 178.4 | 186.7 | 186.7 | 174.2 | 56.3 | 0 |
| cli | native | active | aidlc --status | 235.6 | 227.9 | 233.1 | 279.6 | 298.8 | 298.8 | 284.9 | 84.7 | 0 |
| cli | native | active | aidlc doctor | 837.6 | 790.1 | 882.9 | 965.1 | 966.7 | 966.7 | 970.6 | 86.9 | 1 |
| cli | native | active | engine orchestrate next | 596.4 | 408.2 | 421.7 | 472.1 | 596.4 | 596.4 | 514 | 90.6 | 0 |
