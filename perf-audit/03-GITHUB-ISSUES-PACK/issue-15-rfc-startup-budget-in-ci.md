<!-- NEW UPSTREAM ISSUE | template: rfc.yml | labels: rfc | priority: P2 -->
# [RFC]: A small check that keeps process counts and start-up from creeping back

### Summary

Add one deterministic test that counts, for each harness, how many engine processes one shell call, one write and one message start, how long the hooks ask to sleep, and how many source bytes the dispatcher loads. It fails when a number goes up without the expected value being changed in the same pull request.

### Motivation

The same problem has come back harness by harness. #2066 (Codex, five engines per shell call), #2022 and #1180 (Kiro IDE), #4252 (Kiro CLI, open). Each was found by a person whose machine slowed down. The 420 ms wait in the prompt hook was on every harness and in no report, because nothing counts it. All of these can be seen without a clock and without a model.

### Detailed Proposal

1. Counts, not milliseconds. CI runners are too noisy for a time limit: in this audit the p95 of one hook reached more than twice its p50 on shared runners. Process counts, requested sleep and loaded bytes are the same on every run.
2. One table in the test, per harness and moment. Today's values for the copy channel, active workflow:

| Moment | Claude Code | Kiro CLI | Kiro IDE | Copilot |
|---|---:|---:|---:|---:|
| Before a shell call | 2 | 7 | 6 | 1 |
| After a shell call | 2 | 2 | runs in the next card | 2 |
| A message from the person | 2 | 2 | 2 | 2 |
| Sleep asked for during a message, ms | 420 | 420 | 420 | 420 |

3. Take the counts with a preload that wraps `Bun.spawnSync`, `node:child_process` and `Bun.sleepSync`, started through `BUN_OPTIONS`, so no product code changes. A 70-line version exists.
4. A change that means to raise a number changes the table in the same pull request, so a reviewer sees it.
5. Run it in the existing unit tier. The host stand-ins in `tests/harness/scope-hosts.ts` already provide each harness's real wiring.

### Alternatives Considered

- A latency benchmark per pull request. Useful by hand and for releases, too noisy as a gate, and it costs minutes on three systems, which #2767 is trying to reduce.
- Measuring model requests and tokens per stage, as #4126 proposes. That is about what the agent reads. This is about what the machine does, and the two do not overlap.

### Drawbacks

- One more table to keep up to date.
- The preload sees Bun processes only. Children of the native binary are not counted, so the native channel is covered by the copy channel's numbers.

### Additional Context

A trial of the counter is `perf-audit/bench/io-preload.ts` and `audit-io.ts` on the fork branch `perf/phase0-duet-audit`, with results in `perf-audit/raw/profiles/io-audit.md`.
