<!-- COMMENT WITH EVIDENCE ON EXISTING #4252 | priority: P0 | not a new issue, so no template applies -->
# Comment for #4252: where the `aidlc.exe` processes come from on Kiro CLI, and a way to get to one

Measured on current main (2.12.0, 4a1e9e7) with the shipped Kiro CLI wiring (`harness/kiro`), on GitHub's Linux, macOS and Windows runners.

**Why so many processes.** One shell call on Kiro CLI (V2 engine) starts nine:

- `agents/aidlc.json` registers four `preToolUse` commands for `execute_bash` (state-transition-guard, guard-tool-call, review-freeze, plan-approval-guard) and one `postToolUse` command (rebuild-stage-graph).
- Three of the four guards, and the post hook, then start their core hook as a second process (`Bun.spawnSync` in `harness/kiro/hooks/aidlc-kiro-adapter.ts`, lines 860, 945, 1054 and `runCore` at 1346).

This is the shape Codex had before #2066, which the hooks chapter describes as "five handlers that each spawned a child engine cost nine engine loads per shell command". Codex, Copilot and Cursor now run the guards in one process through `runHookHere`. Claude Code has one `guard-tool-call` group. The Kiro adapters are the ones left.

Over one scripted express run (49 engine commands, 16 messages from the person) Kiro CLI started 402 registered hook commands, against 230 on Copilot and 123 on Kiro IDE; the feature scope took 2,564. The children come on top.

**What it costs.** Sum of the p50 of every registered command, 15 samples, ms, Linux / macOS / Windows:

| Kiro CLI, active workflow | Copy channel (`bun`) | Native `aidlc` |
|---|---:|---:|
| Before one shell call (4 commands, 7 processes) | 588 / 748 / 654 | 1,526 / 1,452 / 1,249 |
| After one shell call (1 command, 2 processes) | 167 / 193 / 182 | 439 / 467 / 362 |
| Before one file write (2 commands, 4 processes) | 342 / 361 / 383 | 885 / 964 / 743 |

The native column is roughly two to two and a half times the copy column because each native start parses the whole 7.8 MB bundle. `aidlc --version` alone takes 119 / 173 / 157 ms on these runners. That matches the 250 ms and 2.5 s in this report: security software that inspects each start multiplies the same count.

**A trial of the Codex fix on Kiro CLI.** In a copied install I routed the three guards through the existing `runHookHere` and added one target that runs the four guards in the registered order in one process, stopping at the first refusal:

| Before one shell call, p50 ms, Linux / macOS / Windows | Processes | Total |
|---|---:|---:|
| Copy channel, shipped | 7 | 570 / 692 / 1,034 |
| Copy channel, four commands, guards in process | 4 | 392 / 494 / 768 |
| Copy channel, one command | 1 | 117 / 130 / 218 |
| Native, shipped | 7 | 1,485 / 1,852 / 2,161 |
| Native, one command, adapter and guards bundled into the binary, built with `--splitting` | 1 | 107 / 132 / 203 |

Eleven commands, five of them writes to protected runtime records and hooks, got the same verdict and the same refusal text from all three copy-channel variants.

Two things to decide before a change: Kiro asks people to trust hooks by their registration, so going from four rows to one needs the same upgrade note Codex got; and #3364 proposes freezing this `kiro` tree, so the smaller step (guards in process, registration unchanged) may be the right one here. It also gives the shell card the process count it can have without touching what a person has to trust.

Evidence: `perf-audit/bench/prototype-kiro-inprocess.ts`, `prototype-native-embedded.ts`, `perf-audit/raw/scope-runs/kiro-express.json`, `perf-audit/ci-raw/` on the fork branch `perf/phase0-duet-audit`.
