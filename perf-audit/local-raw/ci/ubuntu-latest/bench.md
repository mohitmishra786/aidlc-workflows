# CI benchmark (ubuntu-latest)

Generated: 2026-12-29T20:30:40.307Z — Bun 1.4.4, linux/x64.

Samples: 5 timed runs per case after one warmup. RSS is not measured in CI.

## baseline

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| bun --version | 0.915 | 0.885 | 0.976 | 0.976 | 0×5 | 6 |
| bun noop.ts | 2.359 | 2.403 | 2.717 | 2.717 | 0×5 | 0 |

## claude-hooks

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| claude hook fold-usage (active) | 64.599 | 64.543 | 65.133 | 65.133 | 0×5 | 0 |
| claude hook fold-usage (idle) | 62.075 | 62.332 | 63.704 | 63.704 | 0×5 | 0 |
| claude hook guard-tool-call (active) | 60.547 | 60.798 | 62.192 | 62.192 | 0×5 | 0 |
| claude hook deliver-stage-rules (active) | 70.154 | 70.391 | 71.067 | 71.067 | 0×5 | 0 |
| claude hook record-human-turn (active) | 524.527 | 524.734 | 525.81 | 525.81 | 0×5 | 348 |
| claude hook record-human-turn (idle) | 88.212 | 87.818 | 88.658 | 88.658 | 0×5 | 0 |
| claude hook session-start (active) | 114.298 | 114.623 | 116.23 | 116.23 | 0×5 | 5660 |
| claude hook session-start (idle) | 106.378 | 106.179 | 106.958 | 106.958 | 0×5 | 220 |
| claude hook run-sensors (active) | 61.696 | 61.592 | 62.049 | 62.049 | 0×5 | 0 |
| claude hook continue-workflow (active) | 275.282 | 276.042 | 279.826 | 279.826 | 0×5 | 0 |
| claude hook continue-workflow (idle) | 70.718 | 70.739 | 71.081 | 71.081 | 0×5 | 0 |
| claude hook statusline (active) | 28.405 | 28.569 | 28.87 | 28.87 | 0×5 | 107 |

## kiro-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| kiro adapter session-start (active) | 176.811 | 176.897 | 178.791 | 178.791 | 0×5 | 2757 |
| kiro adapter session-start (idle) | 170.807 | 170.657 | 172.06 | 172.06 | 0×5 | 59 |
| kiro adapter verb-intercept (active) | 570.998 | 571.409 | 572.771 | 572.771 | 0×5 | 123 |
| kiro adapter verb-intercept (idle) | 133.228 | 133.167 | 134.157 | 134.157 | 0×5 | 0 |
| kiro adapter guard-tool-call (active) | 69.145 | 68.761 | 69.261 | 69.261 | 0×5 | 0 |
| kiro adapter deliver-stage-rules (active) | 146.635 | 146.918 | 147.718 | 147.718 | 0×5 | 0 |
| kiro adapter audit-and-sensors (active) | 176.224 | 176.261 | 177.384 | 177.384 | 0×5 | 0 |
| kiro adapter continue-workflow (active) | 337.748 | 336.778 | 340.908 | 340.908 | 0×5 | 0 |
| kiro adapter continue-workflow (idle) | 130.189 | 129.564 | 131.513 | 131.513 | 0×5 | 0 |

## copilot-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| copilot adapter session-start (active) | 160.064 | 160.014 | 162.451 | 162.451 | 0×5 | 6742 |
| copilot adapter session-start (idle) | 154.863 | 154.982 | 155.541 | 155.541 | 0×5 | 220 |
| copilot adapter record-human-turn (active) | 556.258 | 556.662 | 558.274 | 558.274 | 0×5 | 0 |
| copilot adapter record-human-turn (idle) | 115.72 | 115.959 | 117.033 | 117.033 | 0×5 | 0 |
| copilot adapter guard-tool-call (active) | 85.775 | 85.83 | 86.472 | 86.472 | 0×5 | 0 |
| copilot adapter post-tool-write (active) | 159.463 | 159.227 | 161.618 | 161.618 | 0×5 | 0 |
| copilot adapter validate-state (active) | 104.465 | 104.897 | 106.882 | 106.882 | 0×5 | 0 |
| copilot adapter continue-workflow (active) | 126.838 | 126.78 | 132.743 | 132.743 | 0×5 | 0 |
| copilot adapter continue-workflow (idle) | 117.233 | 116.468 | 119.146 | 119.146 | 0×5 | 0 |

## scope-next

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| next directive claude/express | 210.869 | 210.998 | 213.775 | 213.775 | 0×5 | 18565 |
| next directive kiro/feature | 209.734 | 210.406 | 215.137 | 215.137 | 0×5 | 18998 |
| next directive copilot/enterprise | 206.686 | 206.686 | 211.08 | 211.08 | 0×5 | 8995 |
