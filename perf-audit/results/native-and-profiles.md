# Native binary, hyperfine, and Bun profiles

Generated: 2026-12-29T20:20:26.411Z — Bun 1.5.0, darwin/arm64.

## Native binary

- Output: `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/bin/native/aidlc`
- Size: **147,339,858 bytes** (140.51 MiB)
- SHA-256: `5c8fda802d7d8dca7ab2f2b27c6885efa0aac2141ba081f5a5da3a8225174b72`
- Compile wall time: **78.7 ms**
- Runtime distributions staged: claude, codex, copilot, cursor, kiro, kiro-ide, opencode
- Native next route: aidlc next --project-dir

## Hyperfine: Bun copy channel vs native binary

| Comparison | Variant | Mean ms | Median ms | Min ms | Max ms | Stddev ms | RSS mean MiB |
|---|---|---:|---:|---:|---:|---:|---:|
| version | bun-copy | 17.325 | 16.585 | 15.628 | 24.279 | 2.311 | 22.7 |
| version | native-binary | 70.308 | 68.601 | 67.177 | 101.563 | 6.647 | 39.9 |
| version | **native-binary vs bun-copy (median)** | **0.24×** | | | | | |
| hook-guard-tool-call | bun-copy | 41.114 | 40.356 | 39.259 | 49.796 | 2.54 | 41.4 |
| hook-guard-tool-call | native-binary | 94.367 | 94.082 | 93.377 | 97.183 | 0.809 | 51.8 |
| hook-guard-tool-call | **native-binary vs bun-copy (median)** | **0.43×** | | | | | |
| hook-session-start | bun-copy | 93.346 | 92.123 | 89.786 | 104.81 | 3.682 | 55.2 |
| hook-session-start | native-binary | 153.134 | 150.872 | 150.394 | 173.096 | 4.998 | 64.3 |
| hook-session-start | **native-binary vs bun-copy (median)** | **0.61×** | | | | | |
| hook-record-human-turn | bun-copy | 577.818 | 578.428 | 554.34 | 594.068 | 9.624 | 44.9 |
| hook-record-human-turn | native-binary | 692.615 | 693.167 | 677.757 | 712.115 | 8.137 | 54.4 |
| hook-record-human-turn | **native-binary vs bun-copy (median)** | **0.83×** | | | | | |
| hook-continue-workflow | bun-copy | 169.289 | 168.307 | 166.831 | 177.765 | 2.691 | 83.4 |
| hook-continue-workflow | native-binary | 231.067 | 229.445 | 227.004 | 248.312 | 4.778 | 75.5 |
| hook-continue-workflow | **native-binary vs bun-copy (median)** | **0.73×** | | | | | |
| next-directive | bun-copy | 178.259 | 174.179 | 171.821 | 207.171 | 9.378 | 90.9 |
| next-directive | native-binary | 162.333 | 161.342 | 159.448 | 173.652 | 3.837 | 82.4 |
| next-directive | **native-binary vs bun-copy (median)** | **1.08×** | | | | | |
| next-directive-direct-orchestrate | bun-copy-direct | 154.86 | 154.213 | 153.273 | 162.197 | 2.061 | 90.7 |
| next-directive-direct-orchestrate | native-binary | 162.927 | 162.074 | 159.203 | 174.529 | 3.615 | 81.8 |

Raw hyperfine JSON/Markdown files are under `perf-audit/local-raw/logs/hyperfine-*`.

## Bun CPU / heap profiles

| Profile | Status | Wall ms | Generated files |
|---|---:|---:|---|
| next-claude-code-generation | 0 | 1233.41 | CPU.20261230.015148.30443.0.001.cpuprofile, CPU.20261230.015148.30443.0.002.md, Heap.20261230.015148.30443.0.003.md |
| copilot-continue-requirements-analysis | 0 | 254.66 | CPU.20261230.015149.30459.0.001.cpuprofile, CPU.20261230.015149.30459.0.002.md, Heap.20261230.015149.30459.0.003.md |
| hook-record-human-turn | 0 | 592.31 | CPU.20261230.015149.30468.0.001.cpuprofile, CPU.20261230.015149.30468.0.002.md, Heap.20261230.015149.30468.0.003.md |
| hook-session-start | 0 | 210.93 | CPU.20261230.015150.30478.0.001.cpuprofile, CPU.20261230.015150.30478.0.002.md, Heap.20261230.015150.30478.0.003.md |
| hook-continue-workflow | 0 | 262.93 | CPU.20261230.015150.30485.0.001.cpuprofile, CPU.20261230.015150.30485.0.002.md, Heap.20261230.015150.30485.0.003.md |
| hook-run-sensors | 0 | 125.49 | CPU.20261230.015150.30489.0.001.cpuprofile, CPU.20261230.015150.30489.0.002.md, Heap.20261230.015150.30489.0.003.md |
| kiro-adapter-continue-workflow | 0 | 283.05 | CPU.20261230.015151.30494.0.001.cpuprofile, CPU.20261230.015151.30494.0.002.md, Heap.20261230.015151.30494.0.003.md |
| copilot-adapter-post-tool-write | 0 | 169.09 | CPU.20261230.015151.30501.0.001.cpuprofile, CPU.20261230.015151.30501.0.002.md, Heap.20261230.015151.30501.0.003.md |

Profile markdown summaries are stored in `perf-audit/local-raw/profiles/<profile>/*.md`; raw JSON profiles are beside them.

