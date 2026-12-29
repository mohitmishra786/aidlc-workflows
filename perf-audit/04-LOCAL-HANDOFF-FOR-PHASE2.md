# Handoff for Phase 2 on a local Mac

For OpenCode or Claude Code CLI on your own machine. This lists only what needs macOS hardware, a live Kiro or Copilot, or an API key. Everything else has been measured. Read `00-MASTER-REPORT.md` first for the roadmap.

## 0. Get ready

```bash
git clone https://github.com/mohitmishra786/aidlc-workflows && cd aidlc-workflows
git checkout perf/phase0-duet-audit
bun install --frozen-lockfile
bun scripts/package.ts
env | grep BUN_        # must print nothing: BUN_OPTIONS=--smol spoils every timing
```

Rules that carry over: TypeScript, Bun and Biome only; approval gates, review freeze, the audit log and the guard tests stay as they are; one change per branch; `bun run check` before each push.

## 1. Repeat the baseline on the Mac (needs macOS hardware)

Close other programs and plug the machine in. Each command writes to a folder of its own, so the VM's files stay.

```bash
bun perf-audit/bench/bench-runtime.ts --n 20 --out /tmp/mac-runtime
bun perf-audit/bench/prototype-prompt-sleep.ts --n 20 --out /tmp/mac-runtime
bun perf-audit/bench/prototype-kiro-inprocess.ts --n 20 --out /tmp/mac-runtime
bun -e 'for (const ms of [5,10,20,35]) { const t = Bun.nanoseconds(); for (let i = 0; i < 50; i++) Bun.sleepSync(ms); console.log(ms, (Bun.nanoseconds() - t) / 5e7) }'
```

The last line prints the sleep asked for and the sleep that really happened. On the macOS runner the prompt hook took 557 / 2,077 / 810 ms (Linux / macOS / Windows) for a sleep of 420 ms, and this shows whether real hardware does the same.

## 2. Live Kiro CLI and IDE (needs a Kiro sign-in)

1. Set `AIDLC_HOOK_TRACE_DIR=/tmp/kiro-trace` in the shell that starts Kiro, install the `kiro` tree in a scratch project and start `/aidlc --scope express`.
2. Let the agent run ten plain shell commands such as `ls`.
3. From the trace, read whether the four hooks before a shell call overlap. If they do, a person waits for the slowest one. If they do not, for the sum. This decides how much of roadmap item 3 a person feels.
4. Repeat with the `kiro-ide` tree in the IDE. Write down the time from the end of one command to the start of the next.
5. Plant a crash as in draft 08 and confirm that Kiro shows nothing.

## 3. Live Copilot CLI (needs a Copilot sign-in)

1. Run one express workflow and end the session normally.
2. Find its `events.jsonl` under the Copilot home folder. Check that `session.shutdown` has `data.modelMetrics.<model>.usage`, and whether `inputTokens` includes the cached tokens.
3. Kill a second session half way and see whether a `session.usage_checkpoint` was written.
4. Correct draft 09 where the file differs.

Do not commit the file. It holds the conversation.

## 4. Runs with a model, before and after (needs an API key or a signed-in agent)

Use the same small repository, the same request and the same model for both sides, at least five runs each, in turn. Take real token counts from the provider's usage fields.

| Test | Roadmap item | Look at |
|---|---|---|
| Per-file rules after Practices Discovery | 4 | Input tokens per request after that stage; whether the agent still follows a changed team rule |
| `log answer` with the next question in one call | 5 | Number of requests per stage; every audit row still there |
| `lead_persona` sent once per lead | 7 | Input tokens; whether the agent keeps the role |
| A shorter `stage-protocol.md` | 11 | Input tokens, number of guard refusals, and a blind reading of the documents produced |

Stop a change that saves tokens and raises the number of refusals or lowers the quality.

## 5. Phase 2 order

1. Items 1 and 2 of the roadmap, one branch each. Verify with `bun perf-audit/bench/prototype-prompt-sleep.ts` (the shipped column should fall to the trial column) and `bun perf-audit/bench/bench-binary-variants.ts`.
2. Draft 08, so that a failing guard is written down, then items 3 and 6.
3. Item 4, with new cases in the tests that cover `rules_held`.
4. The rest in the order of the table.

After each: `bun run check`, then the guard matrix, `t-scope-host-kiro`, `t-scope-host-kiro-ide`, `t-scope-host-copilot` and `t-copilot-directive-budget`. The workflow `.github/workflows/perf-baseline.yml` runs those on three systems on every push to `perf/*`. Put `[perf-skip]` in the commit message to save a run.

## 6. A prompt to start with

> Read `perf-audit/00-MASTER-REPORT.md` and `perf-audit/04-LOCAL-HANDOFF-FOR-PHASE2.md`. Take roadmap item 1 only. Work on a new branch from `main`. Change `readAtomicReplacedFileNoFollowOrThrow` as described, add the unit test, run `bun run check` and the prompt hook benchmark, and show me the before and after numbers. Do not touch any guard, gate or audit code, and do not open a pull request.
