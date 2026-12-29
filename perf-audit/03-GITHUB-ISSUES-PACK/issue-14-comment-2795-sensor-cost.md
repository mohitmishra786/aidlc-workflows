<!-- COMMENT WITH EVIDENCE ON EXISTING #2795 | priority: P2 | not a new issue, so no template applies -->
# Comment for #2795: what the hooks and sensors add to code generation, in milliseconds

Numbers for the hook and sensor part of the wall clock, from current main (2.12.0). No model was involved.

**A sensor costs more than its check.** `engine sensor fire` for one file and one sensor starts three Bun processes, one inside the other: the dispatcher, the sensor tool, and the sensor's own command. p50 of 10 on a quiet 4-core Linux machine, copy channel, one-line TypeScript file:

| Sensor | ms | Processes |
|---|---:|---:|
| `linter` | 358 | 3 |
| `type-check` | 688 | 3 |

The test project had no linter installed, so the linter row is the cost of three starts and a `tool-unavailable` note, before any linting. The type check did run.

`run-sensors` fires them one after another with `spawnSync` (`core/hooks/aidlc-run-sensors.ts:255`), so a stage with both waits about a second after each TypeScript write, on top of the hook itself. A team that adds its own sensors adds a line to that sum each time.

**Two ideas that leave every verdict and audit row as they are**

1. Start the matching sensors together and wait for all of them. Their records go through the audit lock already. The write waits for the slowest one instead of the sum.
2. Run AI-DLC's own sensors (`sensor-linter`, `sensor-type-check` and the others that are engine commands) inside the firing process instead of through a third one. A team's own command keeps its process.

**Everything else a team overlay adds is close to free.** 25 or 200 team knowledge files, 50 extra scope files with a recompiled graph, and the example plugin each moved `orchestrate next`, the guard hook and the session start by no more than the noise between runs. Long team rules do not cost time, but they do cost context, because a step carries them.

Evidence: `perf-audit/bench/bench-overlay.ts`, `perf-audit/raw/runtime/overlay.json` on the fork branch `perf/phase0-duet-audit`.
