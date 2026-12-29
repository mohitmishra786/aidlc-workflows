# CI benchmark (local-ci)

Generated: 2026-12-29T20:45:06.320Z — Bun 1.5.0, darwin/arm64.

Samples: 5 timed runs per case after one warmup. RSS is not measured in CI.

## baseline

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| bun --version | 5.389 | 5.538 | 6.098 | 6.098 | 0×5 | 6 |
| bun noop.ts | 6.261 | 6.303 | 6.682 | 6.682 | 0×5 | 0 |

## claude-hooks

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| claude hook fold-usage (active) | 40.265 | 40.319 | 40.604 | 40.604 | 0×5 | 0 |
| claude hook fold-usage (idle) | 39.552 | 39.758 | 40.739 | 40.739 | 0×5 | 0 |
| claude hook guard-tool-call (active) | 37.72 | 37.786 | 38.166 | 38.166 | 0×5 | 0 |
| claude hook deliver-stage-rules (active) | 44.033 | 44.131 | 44.499 | 44.499 | 0×5 | 0 |
| claude hook record-human-turn (active) | 600.942 | 598.9 | 608.032 | 608.032 | 0×5 | 348 |
| claude hook record-human-turn (idle) | 56.116 | 56.051 | 56.356 | 56.356 | 0×5 | 0 |
| claude hook session-start (active) | 87.605 | 87.65 | 88.271 | 88.271 | 0×5 | 5660 |
| claude hook session-start (idle) | 86.683 | 86.707 | 87.331 | 87.331 | 0×5 | 220 |
| claude hook run-sensors (active) | 38.378 | 38.418 | 38.88 | 38.88 | 0×5 | 0 |
| claude hook continue-workflow (active) | 164.164 | 164.248 | 164.914 | 164.914 | 0×5 | 0 |
| claude hook continue-workflow (idle) | 42.366 | 42.352 | 43.01 | 43.01 | 0×5 | 0 |
| claude hook statusline (active) | 21.054 | 21.121 | 21.501 | 21.501 | 0×5 | 107 |

## kiro-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| kiro adapter session-start (active) | 114.983 | 114.817 | 115.367 | 115.367 | 0×5 | 2757 |
| kiro adapter session-start (idle) | 123.048 | 123.074 | 124.025 | 124.025 | 0×5 | 59 |
| kiro adapter verb-intercept (active) | 623.156 | 624.706 | 632.474 | 632.474 | 0×5 | 123 |
| kiro adapter verb-intercept (idle) | 78.585 | 79.525 | 82.929 | 82.929 | 0×5 | 0 |
| kiro adapter guard-tool-call (active) | 39.974 | 40.078 | 40.799 | 40.799 | 0×5 | 0 |
| kiro adapter deliver-stage-rules (active) | 88.212 | 88.503 | 91.759 | 91.759 | 0×5 | 0 |
| kiro adapter audit-and-sensors (active) | 107.985 | 108.245 | 109.367 | 109.367 | 0×5 | 0 |
| kiro adapter continue-workflow (active) | 194.549 | 197.791 | 211.404 | 211.404 | 0×5 | 0 |
| kiro adapter continue-workflow (idle) | 76.511 | 76.539 | 77.128 | 77.128 | 0×5 | 0 |

## copilot-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| copilot adapter session-start (active) | 125.865 | 125.221 | 126.053 | 126.053 | 0×5 | 6742 |
| copilot adapter session-start (idle) | 125.312 | 126.261 | 131.922 | 131.922 | 0×5 | 220 |
| copilot adapter record-human-turn (active) | 624.814 | 626.03 | 631.581 | 631.581 | 0×5 | 0 |
| copilot adapter record-human-turn (idle) | 69.854 | 69.905 | 70.661 | 70.661 | 0×5 | 0 |
| copilot adapter guard-tool-call (active) | 59.665 | 60.061 | 60.848 | 60.848 | 0×5 | 0 |
| copilot adapter post-tool-write (active) | 98.446 | 98.688 | 99.983 | 99.983 | 0×5 | 0 |
| copilot adapter validate-state (active) | 66.911 | 66.983 | 67.494 | 67.494 | 0×5 | 0 |
| copilot adapter continue-workflow (active) | 76.368 | 76.909 | 79.276 | 79.276 | 0×5 | 0 |
| copilot adapter continue-workflow (idle) | 67.515 | 68.015 | 69.123 | 69.123 | 0×5 | 0 |

## scope-next

| Benchmark | p50 ms | mean ms | p95 ms | max ms | status | stdout B |
|---|---:|---:|---:|---:|---|---:|
| next directive claude/express | 131.571 | 134.674 | 145.03 | 145.03 | 0×5 | 18565 |
| next directive kiro/feature | 134.834 | 136.896 | 144.194 | 144.194 | 0×5 | 18998 |
| next directive copilot/enterprise | 130.482 | 130.201 | 131.071 | 131.071 | 0×5 | 8995 |
