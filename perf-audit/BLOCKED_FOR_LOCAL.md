# Blocked here, for a local machine

What could not be measured on the VM or on GitHub's runners, why, and what would unblock it. No number in the reports stands in for any of these. The commands are in `04-LOCAL-HANDOFF-FOR-PHASE2.md`.

| # | Not done | Why | Needs |
|---|---|---|---|
| L1 | Hook delay felt in a live Kiro IDE and Kiro CLI, and whether Kiro runs the hooks of one event together or in turn | No Kiro sign-in here, and Kiro's pages do not say | Kiro CLI and IDE, signed in |
| L2 | The same in a live Copilot CLI and VS Code | No Copilot sign-in here | Copilot CLI |
| L3 | Real token counts and cost before and after a change | Needs a model and an API key. All token figures in the reports are characters divided by four | An API key or a signed-in agent |
| L4 | Whether a shorter payload changes the quality of the work | The same | The same, and a fixed task to judge |
| L5 | One real Copilot `events.jsonl`, to check the fields in draft 09 | The same as L2 | Copilot CLI |
| L6 | Cause of the slow Windows start, from a profile | The runner gives times but this audit took no profile there | A Windows machine |
| L7 | Console windows that flash on Windows | A runner has no desktop | A Windows desktop with an IDE |
| L8 | How far short sleeps overshoot on a real Mac | The runner is a virtual machine | A Mac |
| L9 | `--splitting` on cross-compiled, signed and notarised binaries | Needs the release workflow and its certificates | Upstream's release pipeline, or a fork run without signing |
| L10 | Bun 1.5's ahead-of-time compiler | Not installed, and only hyperfine was allowed to be added | A machine with Bun 1.5 |
| L11 | Linux on ARM64 and macOS on Intel | Not in the agreed three systems | Such a machine or runner |
| L12 | The full test suite on any system | The agreed CI set was Kiro, Copilot, guards and a few scope runs | Time on a local machine |

## Pages that could not be read

- claudeissues.com (a page about a persistent hook daemon): the site's robots file could not be read, so the page was not fetched. None of its figures are used.
- The two `sickn33` skills were allowed as reading matter and were not fetched. The Bun and TypeScript points rest on Bun's own pages and on measurements.

## Not blocked after all

- Pushing to the fork and running Actions worked.
- GitHub's artifact downloads are blocked from the VM. The results came through the job logs instead, so nothing is missing.
