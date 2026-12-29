<!-- NEW UPSTREAM ISSUE | template: bug_report.yml | labels: bug | priority: P1 -->
# [Bug]: On Kiro IDE one shell or write card still starts five more engines

### Description

#2022 brought Kiro IDE down to one `guard-tool-call` card before a call. Behind that one card the adapter still starts up to five child processes, each loading the engine again, one after another: the two catch-up hooks for the previous call (`rebuild-stage-graph`, `sync-workflow-state`) and the three guards (state transition, review freeze, plan approval). `runCore` in `harness/kiro-ide/hooks/aidlc-kiro-adapter.ts` uses `Bun.spawnSync` for all of them. Codex, Copilot and Cursor run the same guards inside the adapter's own process through `runHookHere` (`core/tools/aidlc-lib.ts`), a change made for Codex in #2066.

### Steps to Reproduce

1. Install AI-DLC for Kiro IDE and start a workflow.
2. Let the agent run any shell command, or send the card its payload by hand: `aidlc engine adapter kiro-ide guard-tool-call` with a `PreToolUse` payload for `execute_bash`.
3. Count the processes, for example with `BUN_OPTIONS="--preload perf-audit/bench/io-preload.ts"` in the copy channel, or with a process monitor.

### Expected Behavior

The card loads the engine once, as the same guards do on Codex, Copilot and Cursor.

### Actual Behavior

Six Bun processes for one shell card: the adapter and five children. A write card starts four to six, depending on what the previous call left to catch up. In the CPU profile of the adapter `spawnSync` holds 82.2% of the time.

p50 in ms, 15 samples, Linux / macOS / Windows GitHub runners:

| Kiro IDE card, active workflow | Copy channel | Native |
|---|---:|---:|
| Before a shell call | 335 / 384 / 498 | 907 / 716 / 1,116 |
| Before a file write | 328 / 277 / 516 | 898 / 814 / 1,134 |
| For comparison, Copilot before a shell call (guards in process) | 83 / 99 / 162 | 190 / 241 / 336 |

### AI-DLC Version

v2 (current on main)

### Release / Commit

2.12.0, commit 4a1e9e7092e19b3e3e39ee83441846257695c0e9

### AI-DLC Phase

Not phase-specific

### Harness

Kiro IDE

### AI Model

None: the hook runs before the model does

### Environment

- OS: ubuntu-latest, macos-latest and windows-latest GitHub runners
- Harness: the shipped `harness/kiro-ide` wiring, driven by the repository's own scope-run host stand-in, not a live IDE
- Shell/runtime: Bun 1.4.4 and the native binary

### Additional Context

**Suggested fix.** Route the guard members through `runHookHere` with the adapter's project pins, and keep the child as the fallback `runHookHere` already asks for (it answers `null` when a hook cannot be imported). `record-human-turn` stays a separate process: its token boundary is deliberate. The catch-up pair can go the same way, since its output is thrown away already. The front gate from #1946 keeps skipping it when nothing changed.

Kiro CLI has the same pattern with more registrations; the numbers for it are in #4252.

Evidence: `perf-audit/raw/profiles/kiro-ide-pretooluse-shell.cpu.1.md` to `.cpu.6.md`, `perf-audit/raw/profiles/io-audit.md` on the fork branch `perf/phase0-duet-audit`.
