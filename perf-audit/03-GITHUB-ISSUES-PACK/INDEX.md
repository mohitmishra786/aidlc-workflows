# Issue pack

17 drafts: 12 new issues and 5 comments for issues that are already open. Nothing here has been posted. Priority is this audit's own view: P0 first, P3 last.

Each new issue follows the fields of its form in `.github/ISSUE_TEMPLATE/`, checked by `perf-audit/bench/check-issue-drafts.ts` (result: `perf-audit/raw/tests/issue-draft-check.txt`). The first line of each file is an HTML comment with its type and priority. Leave it out when you post. The forms have no field for a title, so the first heading is the title.

| Title | Type | Action | Priority | File Path |
|---|---|---|---|---|
| Every message in a running workflow waits 420 ms on files that do not exist | bug | NEW UPSTREAM ISSUE | P0 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-01-prompt-hook-waits-420-ms.md` |
| Build the native binary with `--splitting`, so a start stops parsing the whole engine | feature | NEW UPSTREAM ISSUE | P0 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-02-native-binary-splitting.md` |
| Where the `aidlc.exe` processes come from on Kiro CLI, and a way to get to one | bug | COMMENT WITH EVIDENCE ON EXISTING #4252 | P0 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-03-comment-4252-kiro-cli-process-fan-out.md` |
| On Kiro IDE one shell or write card still starts five more engines | bug | NEW UPSTREAM ISSUE | P1 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-04-kiro-ide-card-starts-five-engines.md` |
| Bundle the hook adapters and core hooks into the native binary | feature | NEW UPSTREAM ISSUE | P1 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-05-bundle-hook-adapters-into-the-binary.md` |
| Revisit Bun bytecode for the native binary, as an ES module build behind the release gates | rfc | NEW UPSTREAM ISSUE | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-06-rfc-esm-bytecode.md` |
| After a team rule changes mid-chat, every later step sends the full rules again on Claude Code and Kiro IDE | bug | NEW UPSTREAM ISSUE | P1 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-07-rules-resent-after-memory-change.md` |
| On Kiro CLI and Kiro IDE a guard that crashes lets the call through and leaves no trace anywhere | bug | NEW UPSTREAM ISSUE | P1 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-08-kiro-guard-crash-leaves-no-trace.md` |
| Fill the usage ledger on GitHub Copilot from the CLI's own session log | feature | NEW UPSTREAM ISSUE | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-09-copilot-usage-ledger.md` |
| Engine output, round trips and named files per stage, on four harnesses | rfc | COMMENT WITH EVIDENCE ON EXISTING #4126 | P1 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-10-comment-4126-payload-and-round-trips.md` |
| Use the hook front gate on Kiro CLI's after-shell hook too | feature | NEW UPSTREAM ISSUE | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-11-front-gate-for-kiro-cli-and-copilot.md` |
| What is left of the hooks per write on Claude Code | rfc | COMMENT WITH EVIDENCE ON EXISTING #1911 | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-12-comment-1911-claude-write-hooks.md` |
| On Windows every command and hook loads the engine library to look for an unfinished uninstall | bug | NEW UPSTREAM ISSUE | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-13-windows-start-loads-uninstall-recovery.md` |
| What the hooks and sensors add to code generation, in milliseconds | rfc | COMMENT WITH EVIDENCE ON EXISTING #2795 | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-14-comment-2795-sensor-cost.md` |
| A small check that keeps process counts and start-up from creeping back | rfc | NEW UPSTREAM ISSUE | P2 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-15-rfc-startup-budget-in-ci.md` |
| What the choice of Kiro tree costs per call today | rfc | COMMENT WITH EVIDENCE ON EXISTING #3364 | P3 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-16-comment-3364-kiro-v2-numbers.md` |
| Load the utility tool in the status hook only when the hook moves the state | feature | NEW UPSTREAM ISSUE | P3 | `perf-audit/03-GITHUB-ISSUES-PACK/issue-17-status-hook-loads-utility-tool.md` |

For a comment, the type is the type of the issue it goes on.

## Suggested order

1. 01 and 02 first. Each is a change of a few lines and stands alone.
2. 03 next, because #4252 is open and asks exactly this question.
3. 08 before 04. Once guards run in the adapter's process, their failures need a place to be written.
4. 05 and 06 only after 02 is in.
5. 07 and 10 together, since both are about what the agent reads.

## Before posting

- The drafts point to evidence files on the fork branch `perf/phase0-duet-audit`. Links only work for others once the branch is on GitHub, which it is.
- Duplicates were last searched on 2026-12-29 (`perf-audit/raw/research/final-duplicate-check.txt`). Search again if you post much later.
- Issue 09 rests on published descriptions of Copilot's session file. Check one real file first (see `04-LOCAL-HANDOFF-FOR-PHASE2.md`).
- Issue 13 names a cause read from the import graph and the timings. A profile on a Windows machine would settle it.
