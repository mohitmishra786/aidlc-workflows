<!-- NEW UPSTREAM ISSUE | template: bug_report.yml | labels: bug | priority: P2 -->
# [Bug]: On Windows every command and hook loads the engine library to look for an unfinished uninstall

### Description

On Windows the dispatcher checks for an interrupted `aidlc uninstall` before it does anything else (`main()` in `core/tools/aidlc.ts`, the `process.platform === "win32"` block that imports `aidlc-windows-uninstall.ts`). Only `doctor` and `uninstall` are left out. That module imports `aidlc-lib.ts`, so `aidlc --version` and every hook pay for loading the engine library, even in the copy channel, which has no Windows uninstaller to resume.

It also undoes the hook front gate from #1946 there: a skipped after-shell card on Kiro IDE takes 34 / 29 / 157 ms on Linux / macOS / Windows.

### Steps to Reproduce

1. On Windows, in a project with AI-DLC installed, run `aidlc --version` (or the copy channel's `bun ... aidlc.ts --version`) a few times and time it.
2. Compare with the same machine's start of an empty Bun script, and with the same command on Linux.

### Expected Behavior

The check costs one or two file lookups when there is no unfinished uninstall, which is nearly always. The library loads only when there is something to resume.

### Actual Behavior

p50 in ms, 15 samples, Linux / macOS / Windows GitHub runners:

| Command | ms |
|---|---:|
| Empty Bun script | 2.3 / 9.9 / 15 |
| `aidlc --version`, copy channel | 18 / 29 / 109 |
| Loading `aidlc-lib.ts` and nothing else | 40 / 58 / 60 |
| `aidlc --version`, native, built with `--splitting` | 24 / 32 / 143 |

The last row shows it best: with lazy chunks the native start falls to a few tens of milliseconds on Linux and macOS and stays above 100 on Windows.

### AI-DLC Version

v2 (current on main)

### Release / Commit

2.12.0, commit 4a1e9e7092e19b3e3e39ee83441846257695c0e9

### AI-DLC Phase

Not phase-specific

### Harness

Other

### AI Model

None

### Environment

- OS: windows-latest GitHub runner, against ubuntu-latest and macos-latest
- Harness: Claude Code and Kiro IDE trees
- Shell/runtime: Bun 1.4.4 and the native binary

### Additional Context

**Suggested fix.** Split the question from the work. A small module that imports only `node:fs` and `node:path` looks for the continuation record; `aidlc-windows-uninstall.ts` is imported only when one is there. The fence that stops machine changes during an unfinished uninstall stays exactly as it is, because the full module still decides once a record exists. A path or read error should count as "there may be one" and load the full module.

The library's own share is read from the table and from the import graph (`perf-audit/raw/imports/imports.md`), not from a Windows profile, so please check it with a profile on a Windows machine first.

PR #1946 mentions this load in its notes. I found no issue for it on 2026-12-29 (#4252 reports the overall effect).
