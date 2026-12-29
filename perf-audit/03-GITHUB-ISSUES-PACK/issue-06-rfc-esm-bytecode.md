<!-- NEW UPSTREAM ISSUE | template: rfc.yml | labels: rfc | priority: P2 -->
# [RFC]: Revisit Bun bytecode for the native binary, as an ES module build behind the release gates

### Summary

`scripts/build-binaries.ts` says never to enable Bun bytecode, because Bun could exit 0 and still produce a binary that crashes before the dispatcher runs. With Bun 1.4.4 and 1.4.5 the old form (`--bytecode` alone) now fails the build openly, and the ES module form (`--bytecode --format=esm`) builds a binary that passes all 57 native release gates on Linux, macOS and Windows. This asks whether the rule can become "only as ESM, and only when the gates pass".

### Motivation

Bytecode moves parsing from every start to the build. p50 in ms, 15 samples, Linux / macOS / Windows:

| Command | Today | `--splitting` | `--splitting --minify --bytecode --format=esm` |
|---|---:|---:|---:|
| `aidlc --version` | 149 / 163 / 221 | 24 / 32 / 143 | 10 / 22 / 40 |
| `engine orchestrate next` | 323 / 392 / 631 | 297 / 391 / 603 | 148 / 212 / 394 |

`--splitting` alone takes most of the hook cost away. Bytecode is what helps the commands that need the whole engine, `orchestrate next` above all.

### Detailed Proposal

1. Ship `--splitting` first (separate request). It needs none of this.
2. Add `--minify --bytecode --format=esm` for the native target in a branch and run the full release workflow, cross-compiled targets included.
3. Keep the build honest: treat a missing or crashing artifact as a failed build, which the 57 gates already do, and add a start-up check that fails when `aidlc --version` is slower than a plain build. Bun ignores bytecode it cannot use and says nothing, so only a timing shows that it was dropped.
4. Replace the BYTECODE-1 note with what was found: which form crashed, on which Bun version, and which form passed.

### Alternatives Considered

- `--splitting` only. The smallest change with most of the gain.
- `--minify` only: 125 / 154 / 188 ms for `--version`. Little gain.
- Bun 1.5's ahead-of-time `bun compile` (released 2026-12-18). Its own page calls it experimental, it builds only for the platform it runs on, type errors fail the build, and `import()` of files outside the build is off unless a flag allows it, which team hooks and plugins need. Worth a look later. It was not measured here.

### Drawbacks

- The binary grows by about 10 MB on Linux (116.9 to 127.5 MB).
- The build takes 2 to 4 s instead of under 2 s.
- Bytecode belongs to one Bun version, so a Bun upgrade has to rebuild it. The release already does.
- Minified stack traces are harder to read in bug reports. `--minify` can be left out: ESM bytecode alone reached 15 / 24 / 44 ms for `--version`.

### Additional Context

Release gates on the bytecode build, passed of total, Linux / macOS / Windows: 57 / 57 / 57 of 57 / 57 / 57.

`--bytecode` alone stops with `"await" can only be used inside an "async" function` in `aidlc-bolt.ts`, because Bun's default bytecode format is CommonJS and the engine uses top-level await. The Qwen Code team reported the same failure and the same way out in December 2026 (https://qwenlm.github.io/qwen-code-docs/en/performance/bun-aot-evaluation/). Bun's page on bytecode: https://bun.com/docs/bundler/bytecode.

Evidence: `perf-audit/bench/bench-binary-variants.ts`, `perf-audit/bench/verify-binary-variant.ts`, `release-gates-bytecode.json` per system under `perf-audit/ci-raw/` on the fork branch `perf/phase0-duet-audit`.
