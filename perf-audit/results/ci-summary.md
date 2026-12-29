# Three-OS CI parity summary (Bun 1.4.4)

Generated: 2026-12-29T21:10:56.541Z

Parsed from downloaded workflow artifacts under `perf-audit/local-raw/ci/` and `perf-audit/local-raw/tests/`.

## Runner environments

| OS tag | runner_os | runner_arch | runner_image | bun | git |
|---|---|---|---|---|---|
| macos-latest | macOS | ARM64 | macos26 | 1.4.4 | git version 2.56.1 |
| ubuntu-latest | Linux | X64 | ubuntu26 | 1.4.4 | git version 2.56.1 |
| windows-latest | Windows | X64 | win25-vs2026 | 1.4.4 | git version 2.56.1.windows.2 |

## Key benchmark p50 ms by OS

| Benchmark | macos-latest | ubuntu-latest | windows-latest |
|---|---:|---:|---:|
| bun --version | 5.130 (stdout 6 B) | 0.915 (stdout 6 B) | 5.719 (stdout 6 B) |
| bun noop.ts | 8.853 (stdout 0 B) | 2.359 (stdout 0 B) | 12.879 (stdout 0 B) |
| claude hook fold-usage (active) | 117.460 (stdout 0 B) | 64.599 (stdout 0 B) | 136.088 (stdout 0 B) |
| claude hook record-human-turn (active) | 1398.522 (stdout 348 B) | 524.527 (stdout 348 B) | 710.359 (stdout 348 B) |
| claude hook record-human-turn (idle) | 127.239 (stdout 0 B) | 88.212 (stdout 0 B) | 223.863 (stdout 0 B) |
| claude hook session-start (active) | 216.087 (stdout 5660 B) | 114.298 (stdout 5660 B) | 187.310 (stdout 5660 B) |
| claude hook continue-workflow (active) | 411.091 (stdout 0 B) | 275.282 (stdout 0 B) | 462.163 (stdout 0 B) |
| claude hook continue-workflow (idle) | 96.321 (stdout 0 B) | 70.718 (stdout 0 B) | 139.646 (stdout 0 B) |
| kiro adapter session-start (active) | 239.521 (stdout 2757 B) | 176.811 (stdout 2757 B) | 302.126 (stdout 2757 B) |
| kiro adapter verb-intercept (active) | 1400.355 (stdout 123 B) | 570.998 (stdout 123 B) | 727.349 (stdout 123 B) |
| kiro adapter verb-intercept (idle) | 143.874 (stdout 0 B) | 133.228 (stdout 0 B) | 239.809 (stdout 0 B) |
| kiro adapter continue-workflow (active) | 449.024 (stdout 0 B) | 337.748 (stdout 0 B) | 566.620 (stdout 0 B) |
| kiro adapter continue-workflow (idle) | 159.748 (stdout 0 B) | 130.189 (stdout 0 B) | 234.122 (stdout 0 B) |
| copilot adapter session-start (active) | 296.004 (stdout 6742 B) | 160.064 (stdout 6742 B) | 259.963 (stdout 6742 B) |
| copilot adapter record-human-turn (active) | 1396.495 (stdout 0 B) | 556.258 (stdout 0 B) | 679.101 (stdout 0 B) |
| copilot adapter record-human-turn (idle) | 178.301 (stdout 0 B) | 115.720 (stdout 0 B) | 175.044 (stdout 0 B) |
| copilot adapter continue-workflow (active) | 209.120 (stdout 0 B) | 126.838 (stdout 0 B) | 220.961 (stdout 0 B) |
| copilot adapter continue-workflow (idle) | 159.857 (stdout 0 B) | 117.233 (stdout 0 B) | 167.910 (stdout 0 B) |
| next directive claude/express | 394.079 (stdout 18565 B) | 210.869 (stdout 18565 B) | 407.565 (stdout 18565 B) |
| next directive kiro/feature | 332.941 (stdout 18998 B) | 209.734 (stdout 18998 B) | 390.553 (stdout 18998 B) |
| next directive copilot/enterprise | 313.623 (stdout 8995 B) | 206.686 (stdout 8995 B) | 390.126 (stdout 8995 B) |

## Selected deterministic tests by OS

| Test | macos-latest | ubuntu-latest | windows-latest |
|---|---|---|---|
| `t-copilot-directive-budget` | PASS (cases 38, assertions 38, failed 0) | PASS (cases 38, assertions 38, failed 0) | PASS (cases 38, assertions 38, failed 0) |
| `t-guard-matrix-composed` | PASS (cases 4, assertions 4, failed 0) | PASS (cases 4, assertions 4, failed 0) | PASS (cases 4, assertions 4, failed 0) |
| `t-kiro-hook-exit-code` | PASS (cases 3, assertions 3, failed 0, bun 1059 ms) | PASS (cases 3, assertions 3, failed 0, bun 691 ms) | PASS (cases 3, assertions 3, failed 0) |
| `t-kiro-hooks-off` | PASS (cases 9, assertions 9, failed 0) | PASS (cases 9, assertions 9, failed 0) | PASS (cases 9, assertions 9, failed 0) |
| `t-kiro-ide-hook-front-gate` | PASS (cases 32, assertions 32, failed 0) | PASS (cases 32, assertions 32, failed 0) | PASS (cases 30, assertions 32, failed 0) |
| `t-scope-host-copilot` | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) |
| `t-scope-host-kiro` | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) |
| `t-scope-host-kiro-ide` | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) |
| `t-scope-run-express` | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) |
| `t-scope-run-feature` | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) | PASS (cases 1, assertions 1, failed 0) |
| `t147-kiro-hook-adapter` | PASS (cases 97, assertions 97, failed 0) | PASS (cases 97, assertions 97, failed 0) | PASS (cases 97, assertions 97, failed 0) |
| `t250-copilot-adapter-security` | PASS (cases 74, assertions 74, failed 0) | PASS (cases 74, assertions 74, failed 0) | PASS (cases 74, assertions 74, failed 0) |
| `t267-usage` | PASS (cases 73, assertions 73, failed 0) | PASS (cases 73, assertions 73, failed 0, bun 1215 ms) | PASS (cases 73, assertions 73, failed 0) |
| `t271-usage-tracking-kill-switch` | PASS (cases 4, assertions 4, failed 0, bun 57 ms) | PASS (cases 4, assertions 4, failed 0, bun 47 ms) | PASS (cases 4, assertions 4, failed 0, bun 87 ms) |

## Differences and failures

### macos-latest

- Tests passed: 14/14; failed: 0.
- Benchmark entries with a nonzero status: none.

### ubuntu-latest

- Tests passed: 14/14; failed: 0.
- Benchmark entries with a nonzero status: none.

### windows-latest

- Tests passed: 14/14; failed: 0.
- Benchmark entries with a nonzero status: none.
