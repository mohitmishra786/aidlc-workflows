<!-- NEW UPSTREAM ISSUE | template: feature_request.yml | labels: enhancement | priority: P2 -->
# [Feature]: Use the hook front gate on Kiro CLI's after-shell hook too

### Description

The front gate from #1946 (`core/tools/aidlc-hook-front-gate.ts`) skips `rebuild-stage-graph` and `sync-workflow-state` before the engine loads when nothing they read has changed. It is wired only for the Kiro IDE layout (`kasAdapter` in `core/tools/aidlc.ts`). Kiro CLI registers the same `rebuild-stage-graph` hook after every `execute_bash` and always loads the engine twice for it, once in the adapter and once in the child.

### Use Case

Every shell command on Kiro CLI, most of which change nothing AI-DLC reads. p50 in ms, 15 samples, copy channel, active workflow, Linux / macOS / Windows:

| After a shell command | ms |
|---|---:|
| Kiro CLI today (`rebuild-stage-graph`) | 167 / 193 / 182 |
| Kiro IDE after-shell pair, gate switched off | 300 / 219 / 445 |
| Kiro IDE after-shell pair, gate skips | 34 / 29 / 157 |

### Version

v2 (current on main)

### Area

Harness support

### Additional Context

The gate decides from the project's record files alone, so it needs nothing from the payload. Whether the condition for Kiro CLI can simply drop the layout test needs one check: Kiro CLI's payload does carry the shell command, and `rebuild-stage-graph` uses it to recognise AI-DLC's own transition commands. A transition also changes the record's files, which already stops the gate from skipping. The same open points raised in review of #1946 (a mark that might certify an input it did not see, and inactive intents that keep the fast path from applying) should be settled before it covers a second harness.

Copilot's `post-tool` hook is the same case at 106 / 136 / 202 ms, but it does more than one job, so it is left out here.

Evidence: `perf-audit/ci-raw/` and `perf-audit/bench/bench-runtime.ts` on the fork branch `perf/phase0-duet-audit`. Related: #1180 (closed), #1946 (merged).
