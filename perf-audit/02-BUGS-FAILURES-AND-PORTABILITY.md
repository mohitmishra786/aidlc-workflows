# Bugs, failures and portability

Everything that failed, timed out, stayed silent or turned out to be out of date during the audit. Base commit `4a1e9e7092e19b3e3e39ee83441846257695c0e9`. Paths are relative to `perf-audit/` unless they start with `core/`, `harness/` or `scripts/`.

No security flaw was found. The guards were tested for speed and for what happens when they crash. This was not a security review.

## 1. Bugs found in the product

| # | Bug | Effect | Evidence | Draft |
|---|---|---|---|---|
| B1 | The prompt hook sleeps 420 ms on three files that normally do not exist (`core/tools/aidlc-locks.ts:2379`, called from `core/tools/aidlc-lib.ts:5937`) | Every message in an active workflow, on all four harnesses measured, while holding the audit lock | `raw/runtime/prototype-prompt-sleep.json`, `raw/profiles/kiro-userpromptsubmit-verb-intercept.cpu.2.md` | 01 |
| B2 | A crashing guard on Kiro CLI or Kiro IDE lets the call through and writes nothing: no message, no drop file, nothing in doctor | A person believes a guard is watching when it is not | `raw/tests/silent-guard-failure.json`, same result on three systems in `ci-raw/run-52613361099/bench-binary-*/silent-guard-failure.json` | 08 |
| B3 | After any memory file changes in a chat, every later step carries the whole rule bundle on Claude Code and Kiro IDE | 29 full sends, 298,898 bytes in one feature run, against 5 sends and 48,586 bytes on Kiro CLI | `raw/scope-runs/claude-feature.ndjson`, `raw/payloads/payloads.md` | 07 |
| B4 | One Kiro CLI shell call starts seven Bun processes before the command and two after | 588 / 748 / 654 ms before the call, copy channel (Linux / macOS / Windows) | `ci-raw/run-52613361099/SUMMARY.md` | 03 |
| B5 | One Kiro IDE shell card starts five engines behind the adapter | 335 / 384 / 498 ms | the same, and `raw/profiles/kiro-ide-pretooluse-shell.cpu.1.md` | 04 |
| B6 | On Windows every command loads the uninstall recovery and with it the engine library (`core/tools/aidlc.ts:4602`) | `aidlc --version` 18 / 29 / 109 ms | `ci-raw/run-52613361099/SUMMARY.md`, `raw/imports/imports.md` | 13 |
| B7 | The status hook loads the 96-module utility tool for two functions most calls never reach (`core/hooks/aidlc-sync-workflow-state.ts:36`) | 152 against 79 ms on the VM | `raw/runtime/prototype-status-import.json` | 17 |

## 2. Silent or quiet failures

- **Kiro guards**, see B2. `runCore` in `harness/kiro/hooks/aidlc-kiro-adapter.ts:1346` starts its child with `stderr: "ignore"`, and the guard branches read only exit code 2.
- **Kiro CLI, broken payload.** The adapter answers a payload it cannot parse with exit 0 and no record (`harness/kiro/hooks/aidlc-kiro-adapter.ts:329-333`, comment: "advisory hooks fail open"). The guards take the same path. This was read in the source, not tested.
- **Copilot, slow guard.** GitHub's hook reference says a `preToolUse` hook that crashes blocks the call, while one that times out does not. AI-DLC asks for 1,800 or 3,600 seconds (`raw/tests/hook-timeouts.txt`), so the limit is far away, but a hung guard would hold the call for that long and then let it go. The rule comes from the published page (`raw/research/external-sources.md`) and was not tried on a live Copilot.
- **Sensors without their tool.** `sensor fire linter` in a project with no linter prints `"result":"passed"` with the note `tool-unavailable` (`raw/runtime/overlay.json`). This is documented and intended (`core/knowledge/aidlc-shared/audit-format.md:474`). A reader who looks only at `passed` can take it for a real check.
- **Usage ledger.** Only Claude Code fills it. On Copilot the per-stage usage stays empty and nothing says so in the run (draft 09). #4289 is open for Kiro.
- **Bun bytecode.** Bun ignores bytecode it cannot use and gives no error, so a slow binary can look like a good one. This matters only if draft 06 is taken up.

## 3. Test and check results

| Step | Where | Result | Time |
|---|---|---|---|
| `bun scripts/package.ts` | VM | pass | 11.5 s |
| `bun scripts/package.ts --check` | VM | pass, deterministic across two builds | 26.4 s |
| `tsc` main project | VM | pass | 37 s |
| `tsc` adapters | VM | pass | 79 s |
| `tsc` tests | VM | stopped at the 180 s cap while another `tsc` ran; alone it passes | 172 s |
| `biome check` | VM | pass, 83 infos, none of them errors | 10.4 s |
| Three scope runs (express, bugfix, poc) | VM | pass | 49, 59 and 46 s |
| Copilot payload budget, Copilot host run, one guard matrix | VM | over the cap, see below | 129 s each |
| 15 test files on three systems, 45 file runs | GitHub runners | all pass | section 11 of the data report |

`bun run check` is these steps in one line: package, package check, the three type checks and the linter. They were run one by one so that each had its own time and its own cap. Source: `raw/tests/check-steps.txt`, `raw/tests/vm-suites/`, `ci-raw/run-52613361099/SUMMARY.md`.

**The three files over the cap.** The repository's test runner keeps part of the time it is given for its own cleanup. With a 180 s limit it stops a file after about 129 s. The same three files pass on every GitHub runner. In seconds, Linux / macOS / Windows: payload budget 142 / 305 / 277, Copilot host run 148 / 229 / 346, guard matrix without a change 134 / 341 / 305.

**Tests on trial changes.** With the prompt patch, 97 of 97 cases in three test files pass. With the Kiro CLI guards in process, 129 of 129 cases in two adapter test files pass, and `t-scope-host-kiro` went over the VM's cap (`raw/tests/prototype-*.json`).

**No product test failed anywhere.** No flaky test was seen: 25 of 27 jobs passed in the first run and all 30 in the second. The two others in the first run were guard jobs that this audit's own second push cancelled.

**Odd timings**

- `aidlc doctor` on the Windows runner had one very slow sample in each run, 55.9 s in the first and 5.2 s in the second, against a p50 near one second. In the second run it was the first sample. The copy channel showed it both times and the native channel did not. The cause is not known. A cold file cache or the virus scanner would fit.
- On macOS runners the prompt hook took 1.3 s in one job and 2.1 s in another. The sleep it asks for is 0.42 s. Sleeps that overshoot would explain it. That was not measured by itself.

## 4. Problems in the audit's own setup

These cost time and are written down so that the next run avoids them.

- The VM sets `BUN_OPTIONS=--smol`, which slows Bun down. All benchmarks were repeated with it unset.
- GitHub's artifact storage cannot be reached from the VM (blocked by the network policy). The workflow prints its results into the job log, and `bench/extract-ci.ts` turns the log back into files. The commit-back job was not needed.
- Two binaries that share one transpiler cache folder keep replacing each other's files. Each variant now has its own folder.
- A native binary without its `runtime/` folder beside it says a hook is "not available in this install". The benchmarks copy the folder.
- `aidlc doctor` exits 1 in the native benchmark project, because the binary there was not installed by the installer: no active version marker and no command pointer. That is a correct answer, not a bug.

## 5. Out of date or inaccurate text

- `scripts/build-binaries.ts:13` (BYTECODE-1) says never to use Bun bytecode, because the build can exit 0 and still crash. With Bun 1.4.4 and 1.4.5 the plain form fails openly at build time, and the ES module form builds and passes all 57 release gates on three systems (draft 06).
- The audit request names `AIDLC_HOOK_TRACE=1`. The variable in the source is `AIDLC_HOOK_TRACE_DIR`.
- The audit request names upstream issue #10533. No such issue exists there (404).

## 6. Portability

Read from the source on Linux (`raw/tests/portability-grep.txt`, `raw/tests/windows-hide.txt`) and backed by the three-system run where noted.

| Topic | What was found | Risk |
|---|---|---|
| Console windows on Windows | 247 places start a process, 7 set `windowsHide` | A graphical host may flash a console window. Not seen, only inferred. Needs a Windows desktop |
| Shells | One place that matches `shell: true` is a tool name, not a call. Shell scripts are written with a `#!/bin/sh` first line and LF endings, and Windows has its own launchers | Low |
| Windows branches | 91 tests for `win32`, 4 for `darwin` | The Windows branches run on the Windows runner, all 15 test files pass there |
| `/proc` | Used in the lock and record code, with a macOS branch beside it in the lock code | Low |
| File modes | 53 uses of `chmod` or a mode. Windows ignores most of them | Low: private files on Windows rely on the folder's own rights |
| Hook timeouts | 1,800 or 3,600 seconds on every host that was read, plus one of 60 on Claude Code | A hung hook holds the agent for half an hour or more |
| Short sleeps | See the macOS timing above | A retry loop built from short sleeps may cost several times its nominal time on macOS |
| Linux on ARM, macOS on Intel | Not run | See `BLOCKED_FOR_LOCAL.md` |

The macOS runner is an Apple M1 virtual machine, so macOS on ARM64 is covered for tests and timings. It has no graphical session.
