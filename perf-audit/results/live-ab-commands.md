# Ready-to-run live A/B commands (deferred; NOT executed in Phase 0)

Phase 0 Plane-2 was deterministic only. No live model call, no `claude`, no
nested `opencode`, no network request was made. These commands are saved so a
later live follow-up can measure the same fixtures with real models.

Evidence for the baseline they compare against:

- `perf-audit/results/plane2.md` (directive prefix instability, startup bytes, ledger production)
- `perf-audit/results/runtime.md` (deterministic hook/adapter/next timings)
- `perf-audit/results/native-and-profiles.md` (native binary vs Bun copy channel, profiles)
- `perf-audit/local-raw/reports/plane2.json` and `perf-audit/local-raw/reports/directives.jsonl`

## What the A/B measures

For each harness, compare three live runs on a fresh fixture at
`requirements-analysis` (`feature` scope):

| Arm | Fixture state | Session | What it isolates |
|---|---|---|---|
| A | `requirements-analysis` | fresh | cold baseline: first turn, cold prompt cache, cold hooks |
| B | `requirements-analysis` | fresh (identical inputs) | provider prompt-cache reuse when the leading prompt is byte-identical |
| C | `user-stories` (next stage) | fresh | directive-prefix invalidation: dynamic `narration`/`kind`/rules change at the start of the JSON directive |

The deterministic evidence predicts a cache hazard: across every harness and
scope, adjacent first-hop directives share only 23–44 median characters
(global longest common prefix 2–14 characters) because the JSON begins with
`narration`/`kind`. Arm B should show cache reads; Arm C tests whether the
change of stage and directive destroys that reuse. These commands record raw
outputs; the live numbers are not claimed here.

## Shared setup

```bash
export REPO="/Users/chessman/Projects/Github/aidlc-workflows"
export OUT="$REPO/perf-audit/local-raw/live-ab"
mkdir -p "$OUT"
cd "$REPO"
bun scripts/package.ts
```

Fixture helper (deterministic, copies `dist/<harness>`, writes fixture state;
it does not invoke a model):

```bash
bun perf-audit/bench/live-ab-fixture.ts claude feature requirements-analysis
bun perf-audit/bench/live-ab-fixture.ts claude feature user-stories
```

## Claude Code (headless; CLI present locally at version 2.1.355)

Flags below are verified from the local `claude --help` saved at
`perf-audit/local-raw/logs/claude-help.txt` (`-p`, `--output-format json`,
`--model`, `--permission-mode bypassPermissions`, `--session-id`,
`--setting-sources project`, `--no-session-persistence` is intentionally not
used so session behavior is explicit). Auth is required before running.

```bash
# Arm A: fresh fixture/session, first turn
FIX_A="$(bun perf-audit/bench/live-ab-fixture.ts claude feature requirements-analysis)"
SID_A="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_A" && /usr/bin/time -l claude -p "/aidlc --status" \
    --output-format json --model sonnet --permission-mode bypassPermissions \
    --setting-sources project --session-id "$SID_A" \
    > "$OUT/claude-A.json" 2> "$OUT/claude-A.time" )

# Arm B: identical fixture/state in a second fresh session
FIX_B="$(bun perf-audit/bench/live-ab-fixture.ts claude feature requirements-analysis)"
SID_B="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_B" && /usr/bin/time -l claude -p "/aidlc --status" \
    --output-format json --model sonnet --permission-mode bypassPermissions \
    --setting-sources project --session-id "$SID_B" \
    > "$OUT/claude-B.json" 2> "$OUT/claude-B.time" )

# Arm C: next stage, fresh fixture/session (directive prefix changes)
FIX_C="$(bun perf-audit/bench/live-ab-fixture.ts claude feature user-stories)"
SID_C="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_C" && /usr/bin/time -l claude -p "/aidlc --status" \
    --output-format json --model sonnet --permission-mode bypassPermissions \
    --setting-sources project --session-id "$SID_C" \
    > "$OUT/claude-C.json" 2> "$OUT/claude-C.time" )
```

For a full stage turn instead of the low-cost `/aidlc --status` calibration,
reuse the same commands with `"/aidlc"` and a separate output name; keep the
permission mode and fresh fixture/session identical between arms. Inspect the
raw JSON files for usage/cost and compare wall time from `*.time`.

## GitHub Copilot CLI (headless `copilot -p`)

The Copilot CLI is absent on the Phase-0 machine. Flags below are the repo's
live headless convention from `tests/harness/exec-drive.ts`
(`copilotTurnCommand`, `runCopilot`) and `docs/guide/harnesses/copilot.md`
(`copilot -p ... -s --allow-all-tools`). Install/sign in first and trust the
fixture folder (or use a scratch `COPILOT_HOME` with `trustedFolders` as the
repo's tests do).

```bash
FIX_A="$(bun perf-audit/bench/live-ab-fixture.ts copilot feature requirements-analysis)"
SID_A="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_A" && /usr/bin/time -l copilot -p "/aidlc --status" \
    -s --no-remote --allow-all-tools --session-id "$SID_A" \
    --output-format json --usage-output-file "$OUT/copilot-A.usage.json" \
    > "$OUT/copilot-A.json" 2> "$OUT/copilot-A.time" )

FIX_B="$(bun perf-audit/bench/live-ab-fixture.ts copilot feature requirements-analysis)"
SID_B="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_B" && /usr/bin/time -l copilot -p "/aidlc --status" \
    -s --no-remote --allow-all-tools --session-id "$SID_B" \
    --output-format json --usage-output-file "$OUT/copilot-B.usage.json" \
    > "$OUT/copilot-B.json" 2> "$OUT/copilot-B.time" )

FIX_C="$(bun perf-audit/bench/live-ab-fixture.ts copilot feature user-stories)"
SID_C="$(uuidgen | tr 'A-Z' 'a-z')"
( cd "$FIX_C" && /usr/bin/time -l copilot -p "/aidlc --status" \
    -s --no-remote --allow-all-tools --session-id "$SID_C" \
    --output-format json --usage-output-file "$OUT/copilot-C.usage.json" \
    > "$OUT/copilot-C.json" 2> "$OUT/copilot-C.time" )

# After each arm, confirm the ledger expectation from Plane-2:
find "$FIX_A/aidlc/.aidlc-engine/sessions" -maxdepth 1 -name "usage-ledger.json" -print
```

Expected from the deterministic trace: Copilot hooks are wired without
`fold-usage`, so its own `.sessions/usage-ledger.json` is absent even after a
live run; `--usage-output-file` records the host's usage separately.

## Kiro CLI (interactive terminal or documented headless V2)

`kiro-cli` is absent on the Phase-0 machine. The repo's live Kiro journeys
launch `kiro-cli chat` with the engine flag from
`tests/harness/kiro-cli-launch.ts` (`--v2` on Kiro CLI >= 2.21.4; `--agent-engine
v2` on older releases) and record the credits line with
`kiroSessionCredits`. `docs/guide/harnesses/kiro.md` documents `--v2
--no-interactive` runs with the caveat that headless runs do not honor the
Stop-hook forwarding block, and `--trust-all-tools` for disposable sandboxes.
Use the interactive terminal for a representative hook lifecycle, or the
headless command with the same caveat:

```bash
# Interactive (recommended for hook parity): create fixture, then in the folder:
FIX_A="$(bun perf-audit/bench/live-ab-fixture.ts kiro feature requirements-analysis)"
cd "$FIX_A"
kiro-cli chat --v2 --agent aidlc
# Type: /aidlc --status
# Save the transcript/credits output to "$OUT/kiro-A.txt", exit, then create
# a fresh fixture for B and the user-stories fixture for C and repeat.

# Documented headless V2 form (disposable fixture; Stop hook not enforced):
kiro-cli chat --v2 --no-interactive --agent aidlc --trust-all-tools "/aidlc --status"
```

Record the screen/transcript and any credits line for A, B and C in
`$OUT/kiro-{A,B,C}.txt`. Check the ledger expectation after each arm:

```bash
find "$FIX_A/aidlc/.aidlc-engine/sessions" -maxdepth 1 -name "usage-ledger.json" -print
```

Expected from the deterministic trace: absent (Kiro wiring has zero
`fold-usage` registrations and the adapter has no `fold-usage` target).

## Summarizing the live runs later

Save all raw files under `perf-audit/local-raw/live-ab/`. Do not overwrite
the Phase-0 deterministic artifacts. When reporting the live follow-up, keep
local Bun/CLI versions and the exact model/session IDs beside each arm, and
compare only same-model, same-fixture arms.
