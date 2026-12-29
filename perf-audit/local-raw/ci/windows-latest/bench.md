# CI benchmark (windows-latest)

Generated: 2026-12-29T20:30:41.627Z — Bun 1.4.4, win32/x64.

Samples: 5 timed runs per case after one warmup. RSS is not measured in CI.

## baseline

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| bun --version | 5.719 | 6.179 | 8.066 | 8.066 | 0×5 | 6 |
| bun noop.ts | 12.879 | 16.188 | 30.119 | 30.119 | 0×5 | 0 |

## claude-hooks

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| claude hook fold-usage (active) | 136.088 | 145.445 | 180.542 | 180.542 | 0×5 | 0 |
| claude hook fold-usage (idle) | 140.148 | 140.495 | 143.561 | 143.561 | 0×5 | 0 |
| claude hook guard-tool-call (active) | 140.287 | 142.651 | 148.32 | 148.32 | 0×5 | 0 |
| claude hook deliver-stage-rules (active) | 157.869 | 157.542 | 163.435 | 163.435 | 0×5 | 0 |
| claude hook record-human-turn (active) | 710.359 | 709.051 | 712.237 | 712.237 | 0×5 | 348 |
| claude hook record-human-turn (idle) | 223.863 | 224.785 | 238.311 | 238.311 | 0×5 | 0 |
| claude hook session-start (active) | 187.31 | 203.841 | 277.186 | 277.186 | 0×5 | 5660 |
| claude hook session-start (idle) | 180.846 | 182.29 | 195.805 | 195.805 | 0×5 | 220 |
| claude hook run-sensors (active) | 142.45 | 141.307 | 143.729 | 143.729 | 0×5 | 0 |
| claude hook continue-workflow (active) | 462.163 | 466.698 | 487.755 | 487.755 | 0×5 | 0 |
| claude hook continue-workflow (idle) | 139.646 | 140.754 | 144.769 | 144.769 | 0×5 | 0 |
| claude hook statusline (active) | 128.465 | 130.985 | 138.952 | 138.952 | 0×5 | 107 |

## kiro-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| kiro adapter session-start (active) | 302.126 | 322.086 | 401.658 | 401.658 | 0×5 | 2757 |
| kiro adapter session-start (idle) | 303.337 | 300.999 | 309.377 | 309.377 | 0×5 | 59 |
| kiro adapter verb-intercept (active) | 727.349 | 766.531 | 904.592 | 904.592 | 0×5 | 123 |
| kiro adapter verb-intercept (idle) | 239.809 | 237.995 | 244.943 | 244.943 | 0×5 | 0 |
| kiro adapter guard-tool-call (active) | 134.334 | 133.584 | 136.561 | 136.561 | 0×5 | 0 |
| kiro adapter deliver-stage-rules (active) | 273.039 | 271.582 | 275.236 | 275.236 | 0×5 | 0 |
| kiro adapter audit-and-sensors (active) | 308.345 | 310.132 | 313.867 | 313.867 | 0×5 | 0 |
| kiro adapter continue-workflow (active) | 566.62 | 567.148 | 583.442 | 583.442 | 0×5 | 0 |
| kiro adapter continue-workflow (idle) | 234.122 | 232.824 | 243.561 | 243.561 | 0×5 | 0 |

## copilot-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| copilot adapter session-start (active) | 259.963 | 261.454 | 274.736 | 274.736 | 0×5 | 6742 |
| copilot adapter session-start (idle) | 266.446 | 268.276 | 275.551 | 275.551 | 0×5 | 220 |
| copilot adapter record-human-turn (active) | 679.101 | 678.282 | 690.141 | 690.141 | 0×5 | 0 |
| copilot adapter record-human-turn (idle) | 175.044 | 178.092 | 191.222 | 191.222 | 0×5 | 0 |
| copilot adapter guard-tool-call (active) | 132.084 | 131.295 | 144.613 | 144.613 | 0×5 | 0 |
| copilot adapter post-tool-write (active) | 279.296 | 275.255 | 295.838 | 295.838 | 0×5 | 0 |
| copilot adapter validate-state (active) | 180.097 | 180.382 | 184.898 | 184.898 | 0×5 | 0 |
| copilot adapter continue-workflow (active) | 220.961 | 219.882 | 223.695 | 223.695 | 0×5 | 0 |
| copilot adapter continue-workflow (idle) | 167.91 | 168.035 | 173.986 | 173.986 | 0×5 | 0 |

## scope-next

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| next directive claude/express | 407.565 | 402.203 | 415.825 | 415.825 | 0×5 | 18565 |
| next directive kiro/feature | 390.553 | 386.517 | 399.685 | 399.685 | 0×5 | 18998 |
| next directive copilot/enterprise | 390.126 | 407.833 | 476.852 | 476.852 | 0×5 | 8995 |
