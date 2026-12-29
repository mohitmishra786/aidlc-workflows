<!-- COMMENT WITH EVIDENCE ON EXISTING #1911 | priority: P2 | not a new issue, so no template applies -->
# Comment for #1911: what is left of the hooks per write on Claude Code

After the guard group landed, one file write on Claude Code starts five hook processes on current main (2.12.0): `fold-usage` and `guard-tool-call` before it, `write-audit-log`, `run-sensors` and `fold-usage` after it. A shell call starts four and a read three.

Time per moment, sum of the p50 of each command, 15 samples, ms, active workflow, Linux / macOS / Windows GitHub runners:

| Claude Code moment | Commands | Copy channel | Native |
|---|---:|---:|---:|
| Before a write | 2 | 149 / 196 / 308 | 349 / 534 / 486 |
| After a write | 3 | 175 / 289 / 389 | 475 / 704 / 649 |
| Before a shell call | 2 | 152 / 203 / 300 | 351 / 611 / 484 |
| After a shell call | 2 | 124 / 193 / 262 | 324 / 532 / 442 |
| Before and after a read | 3 | 123 / 193 / 276 before | 322 / 493 / 441 before |

Claude Code runs the hooks of one event in parallel (https://code.claude.com/docs/en/hooks), so a person waits for the slowest one, not for the sum. The sum is processor time, and it is what a machine with several agents or a virus scanner feels.

`fold-usage` is the one that runs twice for every tool call, reads included. Two ways to make it cheaper without changing what it counts:

1. Run the PreToolUse fold inside the existing `guard-tool-call` group (`HOOK_GROUPS` in `core/tools/aidlc-command.ts`) for the tools that group matches. The fold prints nothing and refuses nothing, so it fits the group's rule that a member which fails refuses nothing. That is one process less per shell call, write and read.
2. Put `write-audit-log`, `run-sensors` and the PostToolUse fold in one `after-write` group in the same way: three processes become one. Sensor children stay as they are.

Both change registrations, which Claude Code picks up at its next start.

`--splitting` for the native binary (a separate request) would take more than 100 ms off each of these starts on Linux.

Evidence: `perf-audit/ci-raw/` and `perf-audit/raw/profiles/io-audit.md` on the fork branch `perf/phase0-duet-audit`.
