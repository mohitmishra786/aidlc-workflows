<!-- NEW UPSTREAM ISSUE | template: feature_request.yml | labels: enhancement | priority: P0 -->
# [Feature]: Build the native binary with `--splitting`, so a start stops parsing the whole engine

### Description

Every start of the native `aidlc` binary parses the complete engine bundle, 7.8 MB in one file, before the first line of the dispatcher runs. `aidlc --version`, a hook that has nothing to do, and a full `orchestrate next` all pay it. That is why the native channel is slower than the copy channel for hooks today: the copy channel's lazy `import()` calls load only the files a command needs, and inside one bundle they no longer do.

`bun build --compile` has a flag that keeps those lazy boundaries: `--splitting`. Adding that one word to the argument list in `buildTarget()` (`scripts/build-binaries.ts`) leaves each delegate in its own chunk, and only the chunks a command imports are parsed.

This is not bytecode. The note at the top of `scripts/build-binaries.ts` (BYTECODE-1) does not apply to it.

### Use Case

Anyone on a native install, on every hook of every tool call. A shell call on Kiro CLI starts the binary four times before the command and once after, and the guards start it again as children, so the parse is paid nine times per call. Open issue #4252 describes what that feels like on Windows.

p50 in ms, 15 interleaved samples, Linux / macOS / Windows GitHub runners, Bun 1.4.4:

| Command | Today | With `--splitting` |
|---|---:|---:|
| `aidlc --version` | 149 / 163 / 221 | 24 / 32 / 143 |
| Kiro CLI hook, no child (`guard-tool-call`) | 215 / 264 / 311 | 96 / 121 / 229 |
| Kiro CLI hook with a child engine (`review-freeze`) | 415 / 482 / 595 | 172 / 195 / 435 |
| The four Kiro CLI hooks before one shell call, one after another | 1,485 / 1,852 / 2,161 | 637 / 787 / 1,580 |
| `engine orchestrate next` (needs most of the engine anyway) | 323 / 392 / 631 | 297 / 391 / 603 |

On Windows `--version` gains less, because every Windows command also loads the uninstall recovery and with it the engine library. That is a separate, small issue.

### Version

v2 (current on main)

### Area

Other

### Additional Context

**The change**

```ts
const args = [
  "build", ENTRY, "--compile", "--splitting",
  "--no-compile-autoload-dotenv", "--no-compile-autoload-bunfig",
  "--outfile", target.artifact,
];
```

**Checked so far.** The repository's own native gates (`bun scripts/build-binaries.ts --target native`, 57 gates, `bun-compiled-parity` and `native-adapter-ignores-project-copy` among them) pass on a splitting build: 57 / 57 / 57 of 57 / 57 / 57 on Linux / macOS / Windows. Binary size grows by about 0.3 MB (116.9 to 117.2 MB on Linux). Build time does not change measurably. Every command measured printed the same stdout as today's binary.

**Not checked.** Cross-compiled targets (`--target=bun-*`), code signing and notarisation, and the Windows installer path. The release workflow covers those.

Evidence: `perf-audit/bench/bench-binary-variants.ts` and `verify-binary-variant.ts`; results in `perf-audit/raw/runtime/binary-variants.md` and the `bench-binary-*` folders under `perf-audit/ci-raw/` on the fork branch `perf/phase0-duet-audit`. Searched for "native slower", "binary startup", "splitting" and "bytecode" on 2026-12-29: no open or closed issue covers it. PR #1946 measured the symptom (native hook 105 ms after its front gate, copy channel 34 ms).
