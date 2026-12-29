# CI benchmark (macos-latest)

Generated: 2026-12-29T20:30:42.734Z — Bun 1.4.4, darwin/arm64.

Samples: 5 timed runs per case after one warmup. RSS is not measured in CI.

## baseline

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| bun --version | 5.13 | 5.346 | 6.083 | 6.083 | 0×5 | 6 |
| bun noop.ts | 8.853 | 8.937 | 9.371 | 9.371 | 0×5 | 0 |

## claude-hooks

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| claude hook fold-usage (active) | 117.46 | 108.319 | 131.916 | 131.916 | 0×5 | 0 |
| claude hook fold-usage (idle) | 126.314 | 138.27 | 196.621 | 196.621 | 0×5 | 0 |
| claude hook guard-tool-call (active) | 84.035 | 83.756 | 89.51 | 89.51 | 0×5 | 0 |
| claude hook deliver-stage-rules (active) | 97.738 | 96.698 | 108.669 | 108.669 | 0×5 | 0 |
| claude hook record-human-turn (active) | 1398.522 | 1381.26 | 1549.452 | 1549.452 | 0×5 | 348 |
| claude hook record-human-turn (idle) | 127.239 | 125.132 | 140.52 | 140.52 | 0×5 | 0 |
| claude hook session-start (active) | 216.087 | 210.195 | 229.663 | 229.663 | 0×5 | 5660 |
| claude hook session-start (idle) | 176.283 | 190.682 | 247.014 | 247.014 | 0×5 | 220 |
| claude hook run-sensors (active) | 101.514 | 99.015 | 123.146 | 123.146 | 0×5 | 0 |
| claude hook continue-workflow (active) | 411.091 | 410.551 | 453.835 | 453.835 | 0×5 | 0 |
| claude hook continue-workflow (idle) | 96.321 | 105.086 | 144.675 | 144.675 | 0×5 | 0 |
| claude hook statusline (active) | 43.086 | 42.604 | 48.938 | 48.938 | 0×5 | 107 |

## kiro-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| kiro adapter session-start (active) | 239.521 | 244.037 | 276.585 | 276.585 | 0×5 | 2757 |
| kiro adapter session-start (idle) | 228.066 | 227.032 | 246.837 | 246.837 | 0×5 | 59 |
| kiro adapter verb-intercept (active) | 1400.355 | 1413.367 | 1574.322 | 1574.322 | 0×5 | 123 |
| kiro adapter verb-intercept (idle) | 143.874 | 146.096 | 160.48 | 160.48 | 0×5 | 0 |
| kiro adapter guard-tool-call (active) | 75.477 | 76.756 | 87.254 | 87.254 | 0×5 | 0 |
| kiro adapter deliver-stage-rules (active) | 153.249 | 155.447 | 165.689 | 165.689 | 0×5 | 0 |
| kiro adapter audit-and-sensors (active) | 245.18 | 263.264 | 372.398 | 372.398 | 0×5 | 0 |
| kiro adapter continue-workflow (active) | 449.024 | 463.37 | 546.434 | 546.434 | 0×5 | 0 |
| kiro adapter continue-workflow (idle) | 159.748 | 173.436 | 216.95 | 216.95 | 0×5 | 0 |

## copilot-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| copilot adapter session-start (active) | 296.004 | 306.44 | 365.328 | 365.328 | 0×5 | 6742 |
| copilot adapter session-start (idle) | 221.46 | 237.524 | 275.578 | 275.578 | 0×5 | 220 |
| copilot adapter record-human-turn (active) | 1396.495 | 1399.024 | 1504.072 | 1504.072 | 0×5 | 0 |
| copilot adapter record-human-turn (idle) | 178.301 | 169.061 | 195.172 | 195.172 | 0×5 | 0 |
| copilot adapter guard-tool-call (active) | 142.801 | 143.382 | 159.538 | 159.538 | 0×5 | 0 |
| copilot adapter post-tool-write (active) | 176.558 | 174.496 | 186.289 | 186.289 | 0×5 | 0 |
| copilot adapter validate-state (active) | 129.689 | 141.342 | 166.924 | 166.924 | 0×5 | 0 |
| copilot adapter continue-workflow (active) | 209.12 | 204.686 | 253.505 | 253.505 | 0×5 | 0 |
| copilot adapter continue-workflow (idle) | 159.857 | 144.816 | 173.37 | 173.37 | 0×5 | 0 |

## scope-next

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| next directive claude/express | 394.079 | 411.048 | 519.133 | 519.133 | 0×5 | 18565 |
| next directive kiro/feature | 332.941 | 344.388 | 401.835 | 401.835 | 0×5 | 18998 |
| next directive copilot/enterprise | 313.623 | 310.913 | 347.911 | 347.911 | 0×5 | 8995 |
