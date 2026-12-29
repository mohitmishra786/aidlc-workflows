<!-- NEW UPSTREAM ISSUE | template: feature_request.yml | labels: enhancement | priority: P3 -->
# [Feature]: Load the utility tool in the status hook only when the hook moves the state

### Description

`core/hooks/aidlc-sync-workflow-state.ts` imports `aidlc-utility.ts` at the top (line 36) for two functions, `setStatus` and `statusSyncLeavesCursor`. That one line takes the hook from 34 modules and about 2.6 MB of source, the size of the other small hooks, to 96 modules and 7,958 KB. Most calls end before either function is needed: a task marked completed, a task with no stage in its text, or a record that has not changed.

### Use Case

Every `TaskUpdate` on Claude Code runs this hook. p50 in ms, 15 samples, copy channel, active workflow, Linux x64 with Bun 1.4.5:

| Call | Today | Module loaded where it is used |
|---|---:|---:|
| A task marked completed | 152 | 79 |
| A task set in progress (the state moves, so the module is needed) | 170 | 179 |

Exit code and output were the same in every sample.

### Version

v2 (current on main)

### Area

Other

### Additional Context

**The change.** Replace the static import with `await import("../tools/aidlc-utility.ts")` at the two places that call it. `syncStatus` is already async. Another way with the same effect is to move the two functions to a small module that both files import.

Not measured: the same hook on Kiro IDE and Codex, and Windows or macOS.

Evidence: `perf-audit/bench/prototype-status-import.ts`, `perf-audit/raw/runtime/prototype-status-import.json`, `perf-audit/raw/imports/imports.md` on the fork branch `perf/phase0-duet-audit`. Searched "sync-workflow-state" and "aidlc-utility" on 2026-12-29: no issue covers it.
