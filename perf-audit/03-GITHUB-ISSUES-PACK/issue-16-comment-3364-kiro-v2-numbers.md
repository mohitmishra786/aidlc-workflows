<!-- COMMENT WITH EVIDENCE ON EXISTING #3364 | priority: P3 | not a new issue, so no template applies -->
# Comment for #3364: what the choice of Kiro tree costs per call today

One more input for the decision to freeze `kiro` (Kiro CLI V2) and add an explicit V3 tree: what each tree costs per tool call now. Current main 2.12.0, copy channel, active workflow, sum of p50 in ms, Linux / macOS / Windows GitHub runners:

| Moment | `kiro` (CLI V2) | Processes | `kiro-ide` (IDE and CLI V3) | Processes |
|---|---:|---:|---:|---:|
| Before a shell call | 588 / 748 / 654 | 7 | 335 / 384 / 498 | 6 |
| After a shell call | 167 / 193 / 182 | 2 | in the next card | |
| Before a file write | 342 / 361 / 383 | 4 | 328 / 277 / 516 | 4 to 6 |
| After a file write | 228 / 245 / 243 | 3 | in the next card | |

In one scripted `feature` run the V2 tree starts 2,564 registered hook commands and the other tree 734, children not included.

If `kiro` is frozen as it is, people who stay on the V2 engine keep the count reported in #4252. Moving its guards into the adapter's process through the existing `runHookHere`, with no change to the registrations, takes the shell card from seven processes to four, and may be worth doing before the freeze.

These figures come from the repository's host stand-ins, not from a live Kiro. Whether Kiro CLI starts the hooks of one event together or one after another is not stated on its pages, and it decides whether a person waits for the sum or for the slowest.

Evidence: `perf-audit/raw/scope-runs/`, `perf-audit/ci-raw/` on the fork branch `perf/phase0-duet-audit`.
