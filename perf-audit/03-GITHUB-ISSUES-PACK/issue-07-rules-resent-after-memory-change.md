<!-- NEW UPSTREAM ISSUE | template: bug_report.yml | labels: bug | priority: P1 -->
# [Bug]: After a team rule changes mid-chat, every later step sends the full rules again on Claude Code and Kiro IDE

### Description

Since #2023 a step points at rules the chat already holds (`rules_held`) instead of sending them again. On Claude Code and Kiro IDE that shortcut is lost for the rest of the chat as soon as any one memory file changes. Practices Discovery changes two of them in the normal feature and enterprise flow (`team.md` and `project.md`), so from then on every step carries the whole bundle.

The proof works per file (`heldAsLoaded` in `core/tools/aidlc-rules-held.ts`), but `chatHoldsRules` accepts it only when all files pass. Two small files that changed bring back three larger ones that did not.

### Steps to Reproduce

1. On Claude Code, start a second chat after the install (the first chat after setup is a known, separate case) and run a workflow with scope `feature`.
2. Go through Practices Discovery and let it write the team practices.
3. Look at `rules_content` in the output of each later `orchestrate next`.

### Expected Behavior

A step sends the files that changed since the chat loaded them and points at the ones that did not.

### Actual Behavior

One scripted `feature` workflow, driven by the repository's scope-run stand-ins, same answers on each harness:

| Harness | Full rule sends | Rule text sent, bytes |
|---|---:|---:|
| Kiro CLI (reads memory files with every request) | 5 | 48,586 |
| Claude Code | 29 | 298,898 |
| Kiro IDE | 29 | 298,840 |

The step right after the change on Claude Code sends 10,311 bytes. Of the rule text in it, `team.md` is 669 bytes and `project.md` 777. The rules every agent follows (3,868), `org.md` (3,283) and the phase file (1,166) had not changed. The first two go out again with each of the 26 full sends that follow, together with that phase's own file.

The difference to Kiro CLI is 250,312 bytes in one workflow, about 62,600 tokens at four characters a token. That is an estimate, not a tokenizer count. Each copy also stays in the conversation and is read again with every later request.

### AI-DLC Version

v2 (current on main)

### Release / Commit

2.12.0, commit 4a1e9e7092e19b3e3e39ee83441846257695c0e9

### AI-DLC Phase

Not phase-specific

### Harness

Claude Code

### AI Model

None used: the engine's output was measured without a model

### Environment

- OS: Linux x64
- Harness: the shipped Claude Code and Kiro IDE trees, driven by `tests/harness/scope-run.ts`
- Shell/runtime: Bun 1.4.5

### Additional Context

**Suggested fix.** Let the step carry both fields: `rules_content` with the files the chat does not hold as they are now, and `rules_held` naming the files it does. `rulesHeldAsLoaded` already gives that list for a subagent's start, file by file, so the decision and its safety argument exist. Nothing is held on weaker proof than today: a file whose hash moved, an unreadable file, a fork or a stale resume still sends its full text. The rule that a changed bundle is put in front of the agent once stays as it is.

For Kiro IDE the steering file is one captured text, so its proof covers the file as a whole. The per-file hashes are recorded there too (`filesUnchanged`).

Copilot and Cursor have no held copy and always send everything (359,588 bytes on Copilot for the same workflow). This report is not about them.

Searched "rules_held", "rules_content" and "practices" on 2026-12-29. #2023, #2443 (first chat after setup) and #2257 are related and closed; none covers a change in the middle of a chat.

Evidence: `perf-audit/raw/scope-runs/claude-feature.ndjson` (field `rule_paths` per step), `perf-audit/raw/payloads/payloads.md` on the fork branch `perf/phase0-duet-audit`.
