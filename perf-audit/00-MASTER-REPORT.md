# AI-DLC performance audit, Phase 0

Fork `mohitmishra786/aidlc-workflows`, branch `perf/phase0-duet-audit`, base commit `4a1e9e7092e19b3e3e39ee83441846257695c0e9` (2.12.0, the same as upstream main on 2026-12-29). No product code was changed. Raw files are in `perf-audit/raw/` and `perf-audit/ci-raw/`. All tables and code locations are in `01-DEEP-PROFILES-AND-DATA.md`.

## In short

1. **Starting processes is the cost on the machine side, not the engine's own work.** In a scripted express workflow on Kiro CLI without a model, the hooks took 86 of 110 seconds. One `orchestrate next` spends only 15 / 23 / 76 ms (Linux / macOS / Windows) in file calls, so caching reads is not worth doing.
2. **Every message in a running workflow waits 420 ms for nothing.** A retry with growing sleeps looks three times for files that normally do not exist. A trial fix of one line brings the Claude Code prompt hook from 557 / 2,077 / 810 to 149 / 288 / 395 ms.
3. **The native binary parses 7.8 MB of JavaScript at every start.** One build flag, `--splitting`, brings `aidlc --version` from 149 / 163 / 221 to 24 / 32 / 143 ms and passes all 57 release gates on three systems.
4. **Kiro CLI starts seven processes before each shell call.** Run in one process with the binary changes, the same guards go from 1,485 / 1,852 / 2,161 to 107 / 132 / 203 ms, with the same verdicts on the commands tried.
5. **On the prompt side, two repeats stand out in a feature run on Claude Code.** The rules go out in full 29 times (298,898 bytes, against 48,586 on Kiro CLI), and the lead persona 29 times (167,043 bytes). 80 of 337 engine commands follow another one with nothing in between and could be folded into it.

All times are p50. Three figures with slashes are always Linux / macOS / Windows on GitHub runners.

## 1. Environment and what ran where

| | VM | GitHub runners |
|---|---|---|
| Systems | Linux x64 | ubuntu-latest x64, macos-latest ARM64 (Apple M1, virtual), windows-latest x64 |
| Bun | 1.4.5 | 1.4.4 (the version the repository pins) |
| Cores and memory | 4, 15 GB | 4 and 16 GB (macOS 3 and 7) |
| Samples per row | 20, or 10 to 15 for trials | 15 |
| Used for | Profiles, payload runs, overlay cost, repository checks | Benchmarks, trials, release gates, tests |

| Three-system run | Linux | macOS | Windows |
|---|---|---|---|
| Benchmarks: commands and Claude Code, Kiro CLI, Kiro IDE, Copilot, binary variants (5 jobs) | pass | pass | pass |
| Tests: hosts, Copilot payload budget, guard matrix in two halves, three scope runs (5 jobs) | pass | pass | pass |

Workflow run 52613361099, commit `1c44253f`: all 30 jobs passed. Results: `ci-raw/run-52613361099/SUMMARY.md`. The runners of different jobs have different processors, so compare inside one job only.

The harnesses were driven by the repository's own stand-ins (`tests/harness/scope-hosts.ts`), with the shipped hook wiring. No live Kiro, Copilot or model took part. What needs those is in `BLOCKED_FOR_LOCAL.md`.

**What a time means here.** Whole process, from start to exit. "Sum" adds the commands a host registers for one moment. Claude Code runs the hooks of one event at the same time, so a person there waits for the slowest one. Kiro's pages do not say what Kiro does.

## 2. Plane 1: start-up, hooks and processes

### Commands, p50 ms

| Command | Copy channel | Native binary |
|---|---:|---:|
| Empty Bun script | 2.3 / 9.9 / 15 | |
| `aidlc --version` | 18 / 29 / 109 | 119 / 173 / 157 |
| `aidlc --status` | 182 / 261 / 328 | 167 / 261 / 224 |
| `aidlc doctor` | 222 / 450 / 1,024 | 227 / 530 / 910 |
| `engine orchestrate next` | 254 / 401 / 645 | 243 / 413 / 477 |

### Hooks per moment, active workflow, sum of p50 in ms

| Host | Moment | Commands | Processes | Copy channel | Native binary |
|---|---|---:|---:|---:|---:|
| Claude Code | Before a shell call | 2 | 2 | 152 / 203 / 300 | 351 / 611 / 484 |
| Claude Code | After a write | 3 | 3 | 175 / 289 / 389 | 475 / 704 / 649 |
| Claude Code | A message | 1 | 2 | 523 / 1,319 / 711 | 722 / 2,305 / 2,273 |
| Kiro CLI | Before a shell call | 4 | 7 | 588 / 748 / 654 | 1,526 / 1,452 / 1,249 |
| Kiro CLI | After a shell call | 1 | 2 | 167 / 193 / 182 | 439 / 467 / 362 |
| Kiro CLI | Before a write | 2 | 4 | 342 / 361 / 383 | 885 / 964 / 743 |
| Kiro CLI | A message | 1 | 2 | 620 / 1,408 / 685 | 879 / 2,351 / 846 |
| Kiro IDE | Before a shell call | 1 | 6 | 335 / 384 / 498 | 907 / 716 / 1,116 |
| Kiro IDE | A message | 1 | 2 | 630 / 1,422 / 846 | 902 / 1,606 / 1,156 |
| Copilot | Before a shell call | 1 | 1 | 83 / 99 / 162 | 190 / 241 / 336 |
| Copilot | A message | 1 | 2 | 553 / 1,340 / 781 | 764 / 1,522 / 1,094 |

Processes were counted in the copy channel. The native channel starts its children in the same places, but a Bun preload cannot count them.

### Where the time goes

- **Children.** `spawnSync` holds 82.2% of the Kiro IDE card's own profile and 94.0% of the dispatcher's profile for `orchestrate next`. The parent waits while a child loads the engine again.
- **Loading.** `aidlc-lib.ts` alone takes 40 / 58 / 60 ms to load, `aidlc-orchestrate.ts` 117 / 150 / 146 ms. Bun's transpiler cache already helps the copy channel: without it `aidlc-lib.ts` takes 75 / 84 / 97 ms.
- **Native hooks load the engine twice.** The binary holds the engine, and the hook file beside it imports its own copy from disk, 45 more files.
- **Sleep.** `sleepSync` holds 79.6% of the Kiro CLI prompt hook's engine profile.
- **Files and git.** `orchestrate next` makes 406 reads and 971 lookups and reads one session file 81 times. It looks wasteful and costs little (point 1 above). Git takes 11 / 53 / 166 ms for six children. On Windows that is worth a second look after the bigger items.
- **Lock.** The audit lock was not seen waiting in these runs, which had one agent. The 420 ms sleep happens while the lock is held, so with several agents the others would wait for it.
- **Memory.** One hook process peaks at 26 to 84 MB in the copy channel and 54 to 86 MB in the native one. The peaks add up when hooks run at the same time (section 3.2 of the data report).

### Kiro and Copilot

| | Kiro CLI (V2) | Kiro IDE | Copilot |
|---|---|---|---|
| Guards run | As children of the adapter | As children of the adapter | In the adapter's process |
| A guard crashes | Call goes on, nothing written | Call goes on, nothing written | Call goes on, written down and shown by doctor |
| Broken payload | Exit 0, nothing written (read in the source) | Not tested | Not tested |
| Hook limit | 1,800 or 3,600 s | 1,800 or 3,600 s | 1,800 or 3,600 s. GitHub's page says a hook that times out does not block |
| Front gate for unchanged records | No | Yes: 34 / 29 / 157 against 300 / 219 / 445 ms | No |
| Usage ledger | Empty (upstream PR #4289 is open) | Empty (the same PR) | Empty. Design in draft 09 |
| Registered hook commands in one feature run | 2,564 | 734 | 1,384 |

### Enterprise overlay

On the VM, 25 or 200 team knowledge files, 50 more scopes, 10 or 50 KB of team rules and the example plugin each changed `orchestrate next`, the guard hook and the session start by no more than the difference between two runs (432 to 485 ms for `next`). The first sync of a plugin takes 1.0 s, a repeat 0.18 s. Two things in an overlay do cost: each sensor (three processes, 688 ms for the type check, one after another) and long rules, which cost context and not time.

## 3. Plane 2: what the agent reads

Twelve scripted workflows (express, feature and enterprise on Claude Code, Kiro CLI, Kiro IDE and Copilot) all ran to the end. Token figures are characters divided by four.

| Run | Engine commands | Bookkeeping | Engine output, bytes | Rules, bytes (full sends) | Named files, bytes (files) |
|---|---:|---:|---:|---:|---:|
| Claude Code, express | 50 | 39 | 117,527 | 26,340 (3) | 390,887 (29) |
| Claude Code, feature | 337 | 279 | 748,110 | 298,898 (29) | 830,110 (84) |
| Claude Code, enterprise | 338 | 280 | 761,185 | 298,898 (29) | 952,944 (105) |
| Kiro CLI, express | 49 | 39 | 119,143 | 26,334 (3) | 389,370 (29) |
| Kiro CLI, feature | 336 | 279 | 514,817 | 48,586 (5) | 827,678 (84) |
| Kiro CLI, enterprise | 337 | 280 | 527,545 | 48,586 (5) | 954,841 (105) |
| Copilot, express | 54 | 37 | 162,403 | 70,336 (8) | 389,643 (29) |
| Copilot, feature | 361 | 277 | 814,888 | 359,588 (36) | 828,307 (84) |
| Copilot, enterprise | 363 | 278 | 828,096 | 359,588 (36) | 950,967 (105) |

- **Growth.** Steps and newly named files add up to 491,270 bytes at the end of express, 1,462,292 of feature and 1,598,054 of enterprise on Claude Code, about 123,000, 366,000 and 400,000 estimated tokens. This assumes one chat that never compacts and an agent that opens every file it is told to open.
- **Across phases.** Code generation adds the most in feature: six steps and 154,897 bytes, of which 52,360 are rules sent again. The steps after Practices Discovery are about twice the size of those before it (roughly 20 KB against 9 KB), and half of each is rules.
- **Shared protocol.** `stage-protocol.md` is 102,855 bytes and is named at every stage. Its largest section, question generation, is 12,931.
- **Repeats.** Sentences that stand word for word in more than one file add up to 82,434 bytes of extra copies.
- **Round trips.** `log answer` then `log decision` 54 times and `report` then `next` 26 times, with nothing in between, in feature on Claude Code.
- **Build and test loops.** The scripted agent gets its tests right the first time, so these runs show the least a build stage costs: six steps for code generation and two for build and test. Each further loop adds at least another step with its rules.
- **Prompt cache.** Steps arrive as tool results, after the cached prefix, and do not break it. Nothing was found that changes the prefix within a chat. What grows is the conversation, and each later request reads it again. So fewer round trips count for more than shorter ones. Whether a provider's cache is hit in practice was not measured.

## 4. What others have found

**Upstream.** The same problem was fixed one harness at a time: Codex (#2066), Kiro IDE (#2022 and #1180, then the front gate in #1946), Copilot (#2739), Cursor (#3899). Kiro CLI is still open (#4252, a person on Windows with 51 minutes for a small express run). #2023 introduced `rules_held`. Open and related: #4126 (fewer and lighter model requests, measured in CI), #1911 and #2795 (code generation time), #1211 (tokens in the audit log), #3364 (freeze the V2 Kiro tree), #2767 (CI time), #4289 (Kiro usage). The last search on 2026-12-29 found nothing on the prompt sleep, `--splitting`, bytecode, rules sent again after a change, or Kiro's silent guard failures.

**Bun.** Its bytecode page gives 2 to 4 times faster starts for programs above 5 MB. Qwen Code met the same top-level await error with plain bytecode and the same way out, and reported 526.9 to 188.9 ms for its first request. Bun 1.5 has an experimental ahead-of-time compiler. Its own page says that code from disk is not loaded unless a flag allows it, and AI-DLC's team hooks need that.

**Hooks on other tools.** Claude Code runs matching hooks at the same time. OpenCode loads plugins into its own process, so a check there needs no new process, though AI-DLC's plugin still starts one per core hook. Copilot lets a call through when a guard times out.

**Context.** GitHub's own agentic workflows cut effective tokens by 43% to 62% in three workflows by pruning tools and fetching data first, and one went up by 5%. A Spec Kit token tool measures quality beside tokens, and its lean preset used 46.8% fewer tokens at a lower quality score. A 2026 study of prompt caching saw 41% to 80% lower cost, with a stable prefix as the main condition. The lesson for this project: measure quality beside every payload change.

Pages, dates and figures: `raw/research/external-sources.md`.

## 5. Roadmap: the top 15

Impact is 0 to 5. Ease, upstream fit and overlay safety are 1 to 5, and 5 is best. Score = 2 × both impacts + the other three. The scores are this audit's judgement. The measurements they rest on are in the details below.

| # | Change | Plane 1 | Plane 2 | Effort | Ease | Upstream fit | Overlay safety | Score | Draft |
|---:|---|---:|---:|---|---:|---:|---:|---:|---|
| 1 | Retry a missing file once, not seven times | 5 | 0 | Hours | 5 | 5 | 5 | 25 | 01 |
| 2 | Build the binary with `--splitting` | 5 | 0 | Hours, plus a release test | 5 | 5 | 5 | 25 | 02 |
| 3 | Kiro CLI guards in the adapter's process | 5 | 0 | Days | 3 | 4 | 5 | 22 | 03 |
| 4 | Send only the rule files that changed | 0 | 5 | Days | 3 | 4 | 5 | 22 | 07 |
| 5 | Fold round trips | 2 | 4 | A week or two | 2 | 3 | 4 | 21 | 10 |
| 6 | Kiro IDE guards in the adapter's process | 4 | 0 | Days | 3 | 4 | 5 | 20 | 04 |
| 7 | Send the lead persona once per lead | 0 | 4 | A day or two | 4 | 4 | 4 | 20 | 10 |
| 8 | Bundle adapters and hooks into the binary | 5 | 0 | A week or two | 2 | 3 | 4 | 19 | 05 |
| 9 | Windows: look for the uninstall record first | 3 | 0 | A day | 4 | 4 | 5 | 19 | 13 |
| 10 | Status hook loads the utility tool when needed | 2 | 0 | Hours | 5 | 5 | 5 | 19 | 17 |
| 11 | Slim the shared stage protocol | 0 | 5 | Weeks | 1 | 3 | 3 | 17 | 10 |
| 12 | Front gate for Kiro CLI | 3 | 0 | Days | 3 | 3 | 5 | 17 | 11 |
| 13 | Group Claude Code's write hooks | 3 | 0 | Days | 3 | 4 | 4 | 17 | 12 |
| 14 | Start sensors together | 3 | 0 | Days | 3 | 4 | 4 | 17 | 14 |
| 15 | ESM bytecode behind the release gates | 3 | 0 | Days, plus a release test | 3 | 2 | 5 | 16 | 06 |

Three supporting changes save no time by themselves: write down a failing guard on Kiro (draft 08, do it before items 3 and 6), a process-count test in CI (draft 15, keeps the gains), and a usage ledger for Copilot (draft 09, shows whether Plane 2 changes work).

Every item stays in TypeScript, Bun and Biome and keeps the approval gates, review freeze, audit rows and guard tests as they are.

### 1. Retry a missing file once, not seven times

- **Design.** In the `catch` of `readAtomicReplacedFileNoFollowOrThrow` (`core/tools/aidlc-locks.ts:2379`): `const limit = code === "ENOENT" ? Math.min(attempts, 2) : attempts;` and compare `attempt >= limit`. The full count stays for `FILE_CHANGED_DURING_READ`.
- **Overlay.** None affected.
- **Measured.** Before 616 / 2,152 / 825, after 208 / 309 / 410 ms on Kiro CLI, same output on four harnesses. Three test files of the repository that use this path pass with the patch, 97 cases (`raw/tests/prototype-prompt-sleep-unit-*.json`).
- **Verify.** `bench/prototype-prompt-sleep.ts`, and a unit test that counts `Bun.sleepSync` during one prompt: 21 calls today, three at most afterwards.

### 2. Build the binary with `--splitting`

- **Design.** Add `"--splitting"` after `"--compile"` in `buildTarget()` (`scripts/build-binaries.ts:2442`).
- **Overlay.** Files loaded from disk load as before. The gates that check this pass.
- **Measured.** Four Kiro CLI hooks before a shell call: 1,485 / 1,852 / 2,161 to 637 / 787 / 1,580 ms. The binary grows from 116,988,080 to 117,319,856 bytes. 57 of 57 gates on three systems. hyperfine on the VM agrees: 231 to 33 ms for `--version` (`raw/runtime/hyperfine-version.md`).
- **Verify.** `bench/bench-binary-variants.ts` and the release workflow with its cross-compiled targets, which were not tried here.

### 3. Kiro CLI guards in the adapter's process

- **Design.** First step: replace the three guard `Bun.spawnSync` calls (`harness/kiro/hooks/aidlc-kiro-adapter.ts:860`, `:945`, `:1054`) with `runHookHere` (`core/tools/aidlc-lib.ts:38251`), with the child as fallback when it answers `null`. Registrations stay, so nobody has to trust a new hook. Second step, if wanted: one `guard-tool-call` row that runs the four guards in order and stops at the first refusal, as Codex has it.
- **Overlay.** Team hooks have their own registrations and are not touched.
- **Measured.** 7, 4 and 1 processes: 570 / 692 / 1,034, 392 / 494 / 768 and 117 / 130 / 218 ms. A full express run with the first step gave the same engine output and took 94 instead of 110 s. The two adapter test files pass, 129 of 129.
- **Verify.** `bench/prototype-kiro-inprocess.ts`, the guard matrix, `t-scope-host-kiro`.

### 4. Send only the rule files that changed

- **Design.** Let a step carry `rules_content` for files the chat does not hold as they are now, and `rules_held` for the others. `rulesHeldAsLoaded` (`core/tools/aidlc-rules-held.ts:689`) already answers per file. Today `chatHoldsRules` (`:708`) asks for all or nothing.
- **Overlay.** Team and project rules are the files that change. They still go out in full whenever their hash moved, or when there is any doubt.
- **Measured.** Today 298,898 bytes in a feature run on Claude Code and 298,840 on Kiro IDE. Kiro CLI, which reads the files itself, gets 48,586. The gain of the change itself was not measured.
- **Verify.** `bench/trace-scope-run.ts` and `bench/audit-payloads.ts`: rules bytes in the feature run. Then a run with a model to see that a changed rule is followed.

### 5. Fold round trips

- **Design.** Two additions, both optional for the agent: `log answer` takes the next question and writes both rows in one call, and `orchestrate report` returns the next step when no person has to act first. Each audit row is written as today, in the same order and with its own time. A step that waits for a person is never returned early.
- **Overlay.** The old commands stay, so team skills that use them keep working.
- **Measured.** 80 of 337 engine commands in a feature run (54 and 26). Each is normally one model request too.
- **Verify.** Engine commands per run from `trace-scope-run.ts`, equal audit rows before and after, the guard matrix.

### 6. Kiro IDE guards in the adapter's process

- **Design.** As item 3, in `runCore` of `harness/kiro-ide/hooks/aidlc-kiro-adapter.ts`, for the three guards and the two catch-up hooks. `record-human-turn` stays a process of its own.
- **Overlay.** Not touched.
- **Measured.** Today 335 / 384 / 498 ms with six processes. Copilot, which works this way, needs 83 / 99 / 162 ms. No trial was made on Kiro IDE.
- **Verify.** Process count with `bench/audit-io.ts`: six today, one or two afterwards.

### 7. Send the lead persona once per lead

- **Design.** When the previous step in the same chat had the same lead and the persona file's hash has not changed, name it (`lead_persona_held`) instead of sending the text (`core/tools/aidlc-orchestrate.ts:13904`). Use the same proof as `rules_held`: a resumed, forked or compacted chat gets the full text.
- **Overlay.** A team's own persona file is covered by its hash.
- **Measured.** 29 sends and 167,043 bytes in a feature run. Ten of them repeat the persona of the send before, 59,908 bytes. Counting the whole chat there are eight different personas, 45,083 bytes for one copy of each (`raw/payloads/persona-repeats.txt`).
- **Verify.** Persona bytes per run. Then a run with a model.

### 8. Bundle adapters and hooks into the binary

- **Design.** A static import table for packaged adapters and hooks beside `DELEGATES` (`core/tools/aidlc.ts:2833`), used by `runAdapter` (`:3073`) and `runHook` (`:2956`) in a compiled binary. Anything not in the table loads from disk as today. Needs item 2.
- **Overlay.** Team and plugin hooks are not in the table. The status line keeps its lookup in the project first.
- **Measured.** With item 3's single group: 1,485 / 1,852 / 2,161 to 107 / 132 / 203 ms.
- **Verify.** `bench/prototype-native-embedded.ts` and the three gates that check that the project's copy is ignored.

### 9. Windows: look for the uninstall record first

- **Design.** A small module with only `node:fs` and `node:path` answers whether an unfinished uninstall may exist. `main()` (`core/tools/aidlc.ts:4602`) imports the recovery only on yes. Any read error counts as yes.
- **Overlay.** Not touched.
- **Measured.** `aidlc --version` 18 / 29 / 109 ms, where Windows is the outlier. The cause is read from the import graph, not from a Windows profile.
- **Verify.** The same row on a Windows runner, and the uninstall tests.

### 10. Status hook loads the utility tool when needed

- **Design.** Replace the static import (`core/hooks/aidlc-sync-workflow-state.ts:36`) with `await import()` at its two uses.
- **Overlay.** Not touched.
- **Measured.** 152 to 79 ms when nothing has to move, no gain when it does (VM).
- **Verify.** `bench/prototype-status-import.ts`.

### 11. Slim the shared stage protocol

- **Design.** Split `stage-protocol.md` (102,855 bytes) into a core that every stage needs and parts that a step names only when they apply, such as questions, the approval gate, or going back to an earlier stage. The build already names other protocol files by need. Rules that a guard enforces keep their text in the core.
- **Overlay.** Team text that points at a section heading would break if the heading moves, so keep a line at each old heading.
- **Measured.** Size and sections only. Whether an agent does as well with less was not measured, and this is the item most likely to do harm.
- **Verify.** Named bytes per stage, then runs with a model: refusals, gate behaviour and quality, side by side.

### 12. Front gate for Kiro CLI

- **Design.** Let `kasAdapter` (`core/tools/aidlc.ts:1357`) accept Kiro CLI's `rebuild-stage-graph` target, after the two open points from the review of #1946 are settled.
- **Overlay.** Not touched.
- **Measured.** Kiro CLI today 167 / 193 / 182 ms. The gate on Kiro IDE skips in 34 / 29 / 157 ms.
- **Verify.** The after-shell row, and a test that a changed record is never skipped.

### 13. Group Claude Code's write hooks

- **Design.** Put `write-audit-log`, `run-sensors` and the later `fold-usage` in one group, and the earlier `fold-usage` in the existing guard group (`HOOK_GROUPS`, `core/tools/aidlc-command.ts:121`). A failing member refuses nothing.
- **Overlay.** Team settings that name a single hook keep working, because the single targets stay.
- **Measured.** After a write, three processes and 175 / 289 / 389 ms in sum. They already run at the same time, so this saves processor time more than waiting.
- **Verify.** Process count per write: five today, two afterwards.

### 14. Start sensors together

- **Design.** In `core/hooks/aidlc-run-sensors.ts:255` start all matching sensors, then wait for all. Run AI-DLC's own sensor commands in the firing process. Results are written in the fixed order of the manifest.
- **Overlay.** A team's own sensor keeps its process and its time limit.
- **Measured.** 688 ms for the type check and 358 ms for the linter sensor, three processes each (VM, and no linter was installed). No trial was made.
- **Verify.** `bench/bench-overlay.ts`, and equal sensor rows in the audit log.

### 15. ESM bytecode behind the release gates

- **Design.** After item 2, add `--minify --bytecode --format=esm` in `buildTarget()`, and a check that fails when the start is not faster than without it, because Bun drops unusable bytecode without a word.
- **Overlay.** Hooks on disk are not affected.
- **Measured.** `orchestrate next` 323 / 392 / 631 to 148 / 212 / 394 ms. The binary grows to 127,633,584 bytes. 57 of 57 gates on three systems.
- **Verify.** `bench/bench-binary-variants.ts` and the release workflow.

## 6. Looked at and not recommended

- **Caching file reads in the engine.** Many repeated reads, very little time.
- **`--minify` alone.** `aidlc --version` goes only to 125 / 154 / 188 ms.
- **Plain `--bytecode`.** The build fails on top-level await.
- **A background process that answers hooks.** It would save the most, but it would hold guard state outside the call it judges, and it needs its own start, stop and trust rules on three systems. Items 2, 3 and 8 come close without it.
- **Weakening or skipping guards.** Outside the rules of this audit, and not needed.

## 7. How sure this is

- Every time, byte and count above was measured on 2026-12-29 and has a raw file. The scores and efforts in section 5 are judgement.
- Trials patched copies in temporary folders. They show what a change can bring, not that it is ready.
- No live agent, no model, no real token count, no signed binary. See `BLOCKED_FOR_LOCAL.md`.
- Runners are shared and noisy, macOS most of all. Differences of a few percent mean nothing.
- No security flaw was found, and this was not a security review.
