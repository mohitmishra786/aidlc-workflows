# [Perf] Compiled `aidlc` binary is slower than the Bun copy channel on hooks and `--version` (macOS arm64)

Status: local draft, not posted upstream.

## Summary

On the local macOS arm64 audit machine, the compiled native binary was slower
than the Bun copy-channel launcher for CLI startup, hook dispatch, and most
hook workloads. It was faster only for the `next` directive route. This is a
context-specific Phase-0 measurement (Bun 1.5.0, macOS arm64, Apple M4); it
does not establish Windows/Linux results, and no root-cause profile of the
compiled binary was taken.

## Environment

- Local audit: Bun 1.5.0, macOS arm64 (Darwin 25.6.0), Apple M4, 16 GB RAM.
- Hyperfine 2.0.0; native binary compiled from `dist-release/claude/.claude/tools/aidlc.ts` with `bun build --compile --no-compile-autoload-dotenv --no-compile-autoload-bunfig`.
- Native binary size: 147,339,858 bytes (140.51 MiB); SHA-256 `5c8fda802d7d8dca7ab2f2b27c6885efa0aac2141ba081f5a5da3a8225174b72`.
- Native compile wall time: 78.7 ms in the saved report (`perf-audit/results/native-and-profiles.md`; an earlier run logged 233.4 ms in `perf-audit/local-raw/logs/bench-binary.log`).
- Both arms ran the same fixtures and payloads; raw hyperfine JSON/Markdown is under `perf-audit/local-raw/logs/hyperfine-*`.

## Evidence

Hyperfine medians and mean peak RSS from `perf-audit/results/native-and-profiles.md`:

| Workload | Bun copy median ms | Native median ms | Native/copy median | Bun RSS MiB | Native RSS MiB |
|---|---:|---:|---:|---:|---:|
| `--version` | 16.585 | 68.601 | 0.24× | 22.7 | 39.9 |
| hook `guard-tool-call` | 40.356 | 94.082 | 0.43× | 41.4 | 51.8 |
| hook `session-start` | 92.123 | 150.872 | 0.61× | 55.2 | 64.3 |
| hook `record-human-turn` | 578.428 | 693.167 | 0.83× | 44.9 | 54.4 |
| hook `continue-workflow` | 168.307 | 229.445 | 0.73× | 83.4 | 75.5 |
| `next` directive | 174.179 | 161.342 | 1.08× | 90.9 | 82.4 |
| `next` direct `orchestrate` | 154.213 | 162.074 | 0.95× | 90.7 | 81.8 |

The copy-channel hook commands run through `bun --config=... --no-env-file .../aidlc.ts`,
which is the shipped hook wiring. A native directive output is 138 bytes
smaller only because its `answer_mode_note` names `aidlc engine log ...`
instead of the longer Bun command (`runtime.md` / `payloads` evidence); that
is a content difference, not the timing cause.

## Suggested next step

If native distribution is meant to be the faster or equivalent default,
profile the compiled binary startup path and compare it against the copy
launcher on all three OSes using the CI benchmark workflow
(`.github/workflows/perf-baseline.yml` currently runs copy-channel
benchmarks, not native binary benchmarks). If the copy channel is expected
to stay faster for hooks, document the trade-off so users do not switch to
the binary expecting lower per-hook latency.
