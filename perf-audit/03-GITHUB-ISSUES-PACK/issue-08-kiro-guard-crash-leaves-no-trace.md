<!-- NEW UPSTREAM ISSUE | template: bug_report.yml | labels: bug | priority: P1 -->
# [Bug]: On Kiro CLI and Kiro IDE a guard that crashes lets the call through and leaves no trace anywhere

### Description

When a core guard fails on its own (it throws, is killed, or cannot load), the call goes ahead. That is the documented rule: only exit 2 refuses. On Copilot, Cursor and Codex the failure is at least written down, and `/aidlc --doctor` tells the person that a hook failed and carried on. On both Kiro trees nothing is written: no message, no `.drops` file, and doctor reports nothing. A person can work for days believing review freeze or plan approval is watching when it is not running.

In `harness/kiro/hooks/aidlc-kiro-adapter.ts` the guard branches look at `r.exitCode === 2` and return 0 for everything else, dropping `r.stderr`. `runCore` in the same file starts its child with `stderr: "ignore"`. The file never calls `recordHookDrop`. The Kiro IDE adapter calls it for its own steps but not for a guard child that failed.

### Steps to Reproduce

1. In a project with an active workflow, make a core guard fail. For a test, add `throw new Error("planted crash")` as the first line of `run()` in a copied install's `hooks/aidlc-review-freeze.ts`.
2. Send the adapter a `preToolUse` shell payload.
3. Look at the exit code, stderr, `aidlc/**/hooks-health/*.drops`, and run doctor.

### Expected Behavior

As on Copilot: the call still goes ahead, `review-freeze.drops` holds a line with the error, and doctor names it.

### Actual Behavior

| Harness | Exit code | stderr | Drop file | Doctor |
|---|---:|---|---|---|
| Kiro CLI | 0 | empty | none | says nothing |
| Kiro IDE | 1 | empty | none | says nothing |
| GitHub Copilot | 0 | empty | `review-freeze exited 1 under the Copilot adapter: error: planted crash in review-freeze` | "a hook hit a failure it could not report at the time and carried on" |

### AI-DLC Version

v2 (current on main)

### Release / Commit

2.12.0, commit 4a1e9e7092e19b3e3e39ee83441846257695c0e9

### AI-DLC Phase

Not phase-specific

### Harness

Kiro CLI

### AI Model

None: the hook runs before the model does

### Environment

- OS: Linux x64; the same probe runs on ubuntu-latest, macos-latest and windows-latest GitHub runners
- Harness: shipped Kiro CLI (V2) and Kiro IDE trees, copy channel
- Shell/runtime: Bun 1.4.5 and 1.4.4

### Additional Context

**Suggested fix.** Move Copilot's `failedCoreHookDrop` (`harness/copilot/hooks/aidlc-copilot-adapter.ts:549`) next to `recordHookDrop` in `aidlc-lib.ts` and call it from the Kiro guard branches and from both `runCore` functions, with the child's stderr piped instead of ignored. No verdict changes: the call still goes ahead, but the person can find out.

This matters more if the guards move into the adapter's process, because `runHookHere` reports a throwing guard as code 1 with the error in `stderr`, and that is exactly the text a drop line needs.

Evidence: `perf-audit/bench/probe-silent-guard-failure.ts`, `perf-audit/raw/tests/silent-guard-failure.json` on the fork branch `perf/phase0-duet-audit`. Searched "hook drop kiro" and "kiro adapter stderr doctor" on 2026-12-29: no match.
