# Runtime and hook benchmark

Generated: 2026-12-29T20:17:27.444Z — Bun 1.5.0, darwin/arm64.

Samples: hooks/adapter 10 timed runs each (1 warmup), scope next 8, CLI 10–20. RSS from one `/usr/bin/time` run.

## baseline

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| bun --version | 5.128 | 5.341 | 6.269 | 6.638 | 4.748 | 8.1 | 0×20 | 6 |
| bun noop.ts | 7.242 | 7.502 | 7.987 | 11.733 | 6.353 | 8.7 | 0×20 | 0 |

## cli

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| claude --version | 15.813 | 16.103 | 17.548 | 17.779 | 15.059 | 22.7 | 0×20 | 30 |
| claude --help | 16.136 | 16.301 | 17.253 | 17.494 | 15.195 | 22.1 | 0×20 | 1454 |
| claude doctor --json | 210.798 | 211.149 | 214.389 | 214.389 | 208.9 | 75.2 | 1×10 | 8206 |

## claude-hooks

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| claude hook fold-usage (active) | 42.022 | 41.978 | 42.516 | 42.516 | 41.482 | 44.0 | 0×10 | 0 |
| claude hook fold-usage (idle) | 40.712 | 40.659 | 41.136 | 41.136 | 40.21 | 43.1 | 0×10 | 0 |
| claude hook guard-tool-call (active) | 38.95 | 39.169 | 40.323 | 40.323 | 38.578 | 41.1 | 0×10 | 0 |
| claude hook guard-tool-call (idle) | 38.865 | 38.98 | 39.716 | 39.716 | 38.714 | 41.0 | 0×10 | 0 |
| claude hook deliver-stage-rules (active) | 45.643 | 46.255 | 50.556 | 50.556 | 45.207 | 43.2 | 0×10 | 0 |
| claude hook record-human-turn (active) | 564.263 | 564.306 | 570.162 | 570.162 | 558.306 | 44.6 | 0×10 | 348 |
| claude hook session-start (active) | 90.051 | 90.398 | 93.105 | 93.105 | 88.533 | 55.1 | 0×10 | 5660 |
| claude hook session-start (idle) | 91.069 | 91.854 | 97.811 | 97.811 | 90.147 | 51.0 | 0×10 | 220 |
| claude hook session-end (active) | 34.797 | 35.019 | 35.823 | 35.823 | 34.633 | 38.7 | 0×10 | 0 |
| claude hook write-audit-log (active) | 35.778 | 35.992 | 36.589 | 36.589 | 35.679 | 40.0 | 0×10 | 0 |
| claude hook run-sensors (active) | 39.499 | 39.617 | 40.433 | 40.433 | 39.15 | 40.8 | 0×10 | 0 |
| claude hook rebuild-stage-graph (active) | 35.033 | 35.131 | 36.011 | 36.011 | 34.497 | 38.9 | 0×10 | 0 |
| claude hook sync-workflow-state (active) | 63.134 | 63.598 | 66.184 | 66.184 | 61.883 | 48.8 | 0×10 | 0 |
| claude hook validate-state (active) | 42.751 | 42.851 | 43.289 | 43.289 | 42.577 | 41.5 | 0×10 | 0 |
| claude hook log-subagent (active) | 41.944 | 42.18 | 43.785 | 43.785 | 41.357 | 40.4 | 0×10 | 0 |
| claude hook continue-workflow (active) | 168.388 | 168.449 | 171.432 | 171.432 | 166.152 | 86.7 | 0×10 | 0 |
| claude hook continue-workflow (idle) | 43.276 | 43.45 | 44.528 | 44.528 | 42.738 | 41.7 | 0×10 | 0 |
| claude hook plan-approval-guard (active) | 46.837 | 47.156 | 48.755 | 48.755 | 46.581 | 43.6 | 0×10 | 0 |
| claude hook review-freeze (active) | 35.724 | 36.419 | 42.594 | 42.594 | 35.104 | 39.8 | 0×10 | 0 |
| claude hook reviewer-scope (active) | 34.982 | 35.161 | 35.927 | 35.927 | 34.414 | 39.2 | 0×10 | 0 |
| claude hook state-transition-guard (active) | 35.503 | 35.567 | 36.073 | 36.073 | 35.002 | 39.9 | 0×10 | 0 |
| claude hook statusline (active) | 21.394 | 21.413 | 21.738 | 21.738 | 21.039 | 28.9 | 0×10 | 107 |

## kiro-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| kiro adapter session-start (active) | 117.886 | 118.796 | 125.328 | 125.328 | 114.145 | 52.5 | 0×10 | 2757 |
| kiro adapter session-start (idle) | 123.889 | 124.315 | 126.814 | 126.814 | 122.871 | 48.4 | 0×10 | 59 |
| kiro adapter verb-intercept (active) | 618.285 | 618.66 | 643.226 | 643.226 | 595.864 | 45.0 | 0×10 | 123 |
| kiro adapter verb-intercept (idle) | 80.67 | 82.154 | 88.552 | 88.552 | 79.537 | 42.2 | 0×10 | 0 |
| kiro adapter guard-tool-call (active) | 40.409 | 40.419 | 40.948 | 40.948 | 39.964 | 42.0 | 0×10 | 0 |
| kiro adapter state-transition-guard (active) | 70.936 | 71.348 | 75.504 | 75.504 | 70.155 | 42.1 | 0×10 | 0 |
| kiro adapter review-freeze (active) | 68.594 | 69.009 | 70.416 | 70.416 | 68.405 | 42.3 | 0×10 | 0 |
| kiro adapter deliver-stage-rules (active) | 87.57 | 88.155 | 92.417 | 92.417 | 87.089 | 49.8 | 0×10 | 0 |
| kiro adapter plan-approval-guard (active) | 94.777 | 95.654 | 100.024 | 100.024 | 93.24 | 52.5 | 2×10 | 0 |
| kiro adapter audit-and-sensors (active) | 109.262 | 109.395 | 110.622 | 110.622 | 108.372 | 41.7 | 0×10 | 0 |
| kiro adapter rebuild-stage-graph (active) | 68.915 | 68.901 | 69.256 | 69.256 | 68.402 | 41.8 | 0×10 | 0 |
| kiro adapter sync-workflow-state (active) | 40.168 | 40.246 | 41.072 | 41.072 | 39.488 | 42.1 | 0×10 | 0 |
| kiro adapter log-subagent (active) | 76.132 | 76.636 | 78.586 | 78.586 | 75.964 | 42.2 | 0×10 | 0 |
| kiro adapter continue-workflow (active) | 196.633 | 197.459 | 205.589 | 205.589 | 194.042 | 82.2 | 0×10 | 0 |
| kiro adapter continue-workflow (idle) | 77.061 | 77.107 | 77.623 | 77.623 | 76.419 | 42.8 | 0×10 | 0 |

## copilot-adapter

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| copilot adapter session-start (active) | 125.555 | 125.682 | 126.147 | 126.147 | 125.325 | 51.7 | 0×10 | 6742 |
| copilot adapter session-start (idle) | 125.886 | 127.175 | 132.094 | 132.094 | 125.143 | 47.8 | 0×10 | 220 |
| copilot adapter record-human-turn (active) | 623.105 | 621.795 | 626.669 | 626.669 | 611.795 | 44.1 | 0×10 | 0 |
| copilot adapter record-human-turn (idle) | 71.959 | 72.192 | 74.768 | 74.768 | 71.361 | 42.3 | 0×10 | 0 |
| copilot adapter guard-tool-call (active) | 60.694 | 60.722 | 61.039 | 61.039 | 60.46 | 44.2 | 0×10 | 0 |
| copilot adapter post-tool-write (active) | 99.939 | 99.912 | 100.584 | 100.584 | 99.339 | 38.4 | 0×10 | 0 |
| copilot adapter post-tool-bash (active) | 61.588 | 62.294 | 68.649 | 68.649 | 60.044 | 36.2 | 0×10 | 0 |
| copilot adapter validate-state (active) | 67.634 | 67.778 | 68.686 | 68.686 | 67.339 | 38.0 | 0×10 | 0 |
| copilot adapter subagent-start (active) | 31.434 | 31.456 | 31.861 | 31.861 | 31.137 | 38.3 | 0×10 | 0 |
| copilot adapter log-subagent (active) | 67.296 | 67.476 | 68.239 | 68.239 | 67.137 | 37.0 | 0×10 | 0 |
| copilot adapter continue-workflow (active) | 77.151 | 77.187 | 78.444 | 78.444 | 75.827 | 41.9 | 0×10 | 0 |
| copilot adapter continue-workflow (idle) | 67.738 | 67.801 | 68.279 | 68.279 | 67.458 | 37.5 | 0×10 | 0 |

## scope-next

| Benchmark | p50 ms | mean ms | p95 ms | max ms | min ms | RSS MiB | status | stdout B |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| next directive claude/express | 128.412 | 131.245 | 149.335 | 149.335 | 127.444 | 87.1 | 0×8 | 18063 |
| next directive claude/feature | 130.431 | 132.106 | 144.712 | 144.712 | 129.528 | 90.7 | 0×8 | 18565 |
| next directive claude/enterprise | 130.166 | 132.25 | 145.588 | 145.588 | 129.444 | 91.9 | 0×8 | 18564 |
| next directive kiro/express | 130.706 | 132.507 | 141.609 | 141.609 | 129.492 | 91.7 | 0×8 | 18506 |
| next directive kiro/feature | 134.969 | 135.966 | 144.067 | 144.067 | 130.595 | 91.6 | 0×8 | 18998 |
| next directive kiro/enterprise | 131.147 | 132.934 | 145.532 | 145.532 | 129.573 | 92.2 | 0×8 | 18997 |
| next directive copilot/express | 127.024 | 127.375 | 128.096 | 128.096 | 126.584 | 91.8 | 0×8 | 8995 |
| next directive copilot/feature | 129.126 | 129.608 | 131.918 | 131.918 | 127.908 | 89.6 | 0×8 | 8995 |
| next directive copilot/enterprise | 129.914 | 130.064 | 131.458 | 131.458 | 129.112 | 91.4 | 0×8 | 8995 |

