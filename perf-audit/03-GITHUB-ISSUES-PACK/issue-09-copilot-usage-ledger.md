<!-- NEW UPSTREAM ISSUE | template: feature_request.yml | labels: enhancement | priority: P2 -->
# [Feature]: Fill the usage ledger on GitHub Copilot from the CLI's own session log

### Description

The usage ledger (`core/tools/aidlc-usage.ts`) has one producer, Claude Code's `fold-usage` hook. PR #4289 adds Kiro IDE and Kiro CLI v3 credits. On Copilot the ledger stays empty, so the per-stage usage rows, the status figures and any cost report have nothing to show, and a team cannot tell what a stage costs there.

Copilot CLI writes `events.jsonl` for each session, and AI-DLC already reads that file for issue reports (`core/skills/aidlc-issue-report/scripts/lib-transcripts.ts`, `copilotHome()`). It is a second place to take usage from.

### Use Case

A team on Copilot that wants to compare scopes or stages, or to see whether a change to AI-DLC made a run cheaper. It would also give #4126 (measured model requests per step) and #1211 (token use in the audit log) data from a third harness.

### Version

v2 (current on main)

### Area

Harness support

### Additional Context

**Proposed design**

1. A reader next to the Claude one: `readCopilotSession(path, cursor)` returning the same `UsageRow` shape. It takes `session.shutdown` (`data.modelMetrics.<model>.usage`) and, where present, `session.usage_checkpoint`.
2. Copilot's `inputTokens` includes cached tokens, so uncached input is `inputTokens - cacheReadTokens - cacheWriteTokens`. The reader has to do that before the row reaches `computeCost`.
3. Those events carry running totals, not single calls. The producer stores the last total per session file in the ledger's cursor and books the difference to the current stage, the way the Claude cursor avoids counting a line twice.
4. The producer runs where a process already starts: the Copilot `Stop` hook and the next `SessionStart`. No new hook and no extra process per tool call.
5. Unknown model means tokens without a cost, as today.

**Limits to state in the docs.** Totals arrive at checkpoints, so a stage's figure can include the end of the stage before it. A session that is killed may never write `session.shutdown`. github/copilot-cli#4351 reports that totals can lose spend at the first compaction. VS Code's agent mode does not write this file, so it stays without data.

**Not verified here.** The event names and fields come from Copilot's SDK page, from a public parser and from that issue, not from a live Copilot session. One real `events.jsonl` should be checked before anyone builds this.

Sources: https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/usage-and-billing, https://docs.rs/obol-core/0.4.1/obol_core/transcript/copilot/, https://github.com/github/copilot-cli/issues/4351. Searched "copilot usage ledger", "copilot token usage" and "events.jsonl" on 2026-12-29: no issue covers it.
