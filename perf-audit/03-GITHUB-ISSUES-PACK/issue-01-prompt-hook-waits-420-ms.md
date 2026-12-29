<!-- NEW UPSTREAM ISSUE | template: bug_report.yml | labels: bug | priority: P0 -->
# [Bug]: Every message in a running workflow waits 420 ms on files that do not exist

### Description

While a workflow is active, the hook that records the person's message (`record-human-turn`, and the adapters that call it) sleeps for 420 ms on every prompt before the agent sees it. Nothing is being computed in that time.

The cause is a retry meant for a rare moment. `readAtomicReplacedFileNoFollowOrThrow` in `core/tools/aidlc-locks.ts` retries a missing file up to eight times and sleeps 5, 10, 15, 20, 25, 30 and 35 ms between tries, because a file can be absent for an instant while another process replaces it. The prompt hook uses that reader for three Plan Approval files (challenge, legacy recovery challenge, protected question) that normally do not exist at all. Three absent files times 140 ms is 420 ms. The sleep runs inside `withAuditLock`, so other hooks of the same record wait behind it.

It happens on every harness that runs this hook, once per message, in both the native and the copy channel. On the macOS CI runner the same prompt took between one and two seconds. Short sleeps that overshoot there would explain it, but I have not measured that separately.

### Steps to Reproduce

1. Install AI-DLC for any harness and start a workflow, for example `/aidlc --scope express build the todo work`.
2. Send the hook an ordinary message (Claude Code, copy channel):
   `echo '{"session_id":"<your session>","cwd":"'$PWD'","hook_event_name":"UserPromptSubmit","prompt":"please add a test"}' | time bun --config=.claude/tools/aidlc-bunfig.toml --no-env-file .claude/tools/aidlc.ts engine hook record-human-turn`
3. Take a CPU profile of the same call with `BUN_OPTIONS="--cpu-prof-md"`: `sleepSync` is the top entry.

### Expected Behavior

A file that is simply not there is reported as absent straight away, or after one short retry. The prompt hook costs what it costs in a project with no active workflow.

### Actual Behavior

p50 of the prompt hook, 15 samples each, Linux / macOS / Windows GitHub runners, Bun 1.4.4:

| Harness (copy channel) | No active workflow | Active workflow | Active, missing file retried once (trial patch) |
|---|---:|---:|---:|
| Claude Code | 87 / 105 / 237 | 557 / 2,077 / 810 | 149 / 288 / 395 |
| Kiro CLI | 178 / 139 / 184 | 616 / 2,152 / 825 | 208 / 309 / 410 |
| Kiro IDE | 190 / 144 / 319 | 622 / 2,015 / 844 | 214 / 291 / 433 |
| GitHub Copilot | 112 / 155 / 232 | 610 / 2,021 / 851 | 202 / 284 / 439 |

All times in ms. The last two columns were taken in turn in one job. The first comes from another job on the same runner type, so read it as a guide. A counter around `Bun.sleepSync` shows 21 calls asking for exactly 420 ms on each of the four harnesses. In the CPU profile of the Kiro CLI prompt hook `sleepSync` holds 79.6% of the samples (471 ms of 592 ms).

### AI-DLC Version

v2 (current on main)

### Release / Commit

2.12.0, commit 4a1e9e7092e19b3e3e39ee83441846257695c0e9

### AI-DLC Phase

Not phase-specific

### Harness

Other

### AI Model

None: the hook runs before the model does

### Environment

- OS: ubuntu-latest, macos-latest and windows-latest GitHub runners; also a Linux x64 machine with Bun 1.4.5
- Harness: Claude Code, Kiro CLI (V2 engine), Kiro IDE and GitHub Copilot wiring, driven by the repository's own scope-run host stand-ins
- Shell/runtime: Bun 1.4.4

### Additional Context

**Suggested fix, a few lines, no guard touched.** The retry has two reasons to run: the file changed while it was read (`FILE_CHANGED_DURING_READ`), and the file was missing (`ENOENT`). Keep all eight tries for the first. For the second, one retry covers the replace window that the comment above the function describes:

```ts
const limit = code === "ENOENT" ? Math.min(attempts, 2) : attempts;
if ((code !== FILE_CHANGED_DURING_READ && code !== "ENOENT") || attempt >= limit) throw e;
```

A caller whose file must exist can pass its own count. `readPlanApprovalRuntimeJson` already turns any failure into "no record", so its answer does not change: it only comes sooner. With this patch in a copied install, stdout (message ids masked) and exit code were the same as before on all four harnesses. `t-routed-words-leave-old-question`, `t-message-record` and `t-host-turns-not-the-persons` pass with it, 97 cases.

A test can hold it: count `Bun.sleepSync` during one ordinary prompt in an active workflow and expect at most three short sleeps.

Evidence: `perf-audit/bench/prototype-prompt-sleep.ts`, `perf-audit/raw/profiles/kiro-userpromptsubmit-verb-intercept.cpu.2.md`, `perf-audit/raw/profiles/io-audit.md` on the fork branch `perf/phase0-duet-audit`.
