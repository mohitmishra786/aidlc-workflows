<!-- COMMENT WITH EVIDENCE ON EXISTING #4126 | priority: P1 | not a new issue, so no template applies -->
# Comment for #4126: engine output, round trips and named files per stage, on four harnesses

These are deterministic numbers for the "measured in CI" half of this RFC: the repository's own scope runs, with a recorder around each engine call and hook. No model was involved, so they show what AI-DLC puts in front of the agent, not what a model spent. Current main, 2.12.0. Token figures are characters divided by four.

**Round trips.** Bookkeeping means `orchestrate report`, `log ...`, the codekb steps and the testing-posture brief.

| Scripted run | Engine commands | of them bookkeeping | Engine output, bytes |
|---|---:|---:|---:|
| express, Claude Code | 50 | 39 | 117,527 |
| feature, Claude Code | 337 | 279 | 748,110 |
| enterprise, Claude Code | 338 | 280 | 761,185 |
| feature, Kiro CLI | 336 | 279 | 514,817 |
| feature, Copilot | 361 | 277 | 814,888 |

**Pairs that follow each other with nothing in between** (feature, Claude Code, 337 engine commands):

- `log answer` then `log decision`: 54 times. One call could record the answer and open the next question.
- `orchestrate report` then `orchestrate next`: 26 times. `report` could return the next step when no person has to act first.
- `orchestrate report` then `orchestrate report`: 39 times.

The first two are 80 commands, 24% of the engine commands in that run. `log decision` then `log answer` (82 times) is not one of them: the person answers in between, and that boundary should stay.

**Files a step tells the agent to read** outweigh the engine's own output. In the express run on Claude Code the directives add up to 117,527 bytes of output, and the 29 different files they name to 390,887 bytes. `stage-protocol.md` is 102,855 bytes by itself, and it is named at every stage. Its largest sections are question generation (12,931), the approval gate (7,029), the voice contract (5,659) and reading a reply (5,464). On the pipeline stages the biggest named file is `branching-strategies.md`, 34,051 bytes.

**Two repeats that could go without touching a rule**

- `lead_persona` is sent again when the next stage has the same lead agent. In the feature run it goes out 29 times, 167,043 bytes in total. Ten of those repeat the persona of the step before (59,908 bytes), and there are only eight different ones (45,083 bytes for one copy of each).
- On Claude Code and Kiro IDE the full rules go out at every step after Practices Discovery changes a memory file: 250,312 bytes more than on Kiro CLI in the same run. I have written that up as an issue of its own.

**What the prompt cache does with this.** Everything above lands in tool results, after the cached prefix, so it does not break the prefix. It makes the conversation longer, and every later request reads it again. That is why fewer round trips count for more than shorter ones.

The recorder and the table script are plain Bun with no dependencies (`trace-scope-run.ts`, `audit-payloads.ts`, about 250 lines). An express run takes about a minute on a busy 4-core Linux machine. If a per-stage budget in CI is wanted, I can offer them as a starting point.

Full per-stage tables for 12 runs: `perf-audit/raw/payloads/payloads.md` on the fork branch `perf/phase0-duet-audit`.
