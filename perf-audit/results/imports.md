# Static import graph and byte weight

Generated: 2026-12-29T20:14:07.509Z

Unique reachable modules: **161**, total source bytes: **13,449,487** (13134.3 KiB).

| Entry | Entry bytes | Static modules | Static closure bytes | All reachable (incl. lazy) |
|---|---:|---:|---:|---:|
| `core/tools/aidlc.ts` | 188,312 | 6 | 323,630 | 141 |
| `core/hooks/aidlc-continue-workflow.ts` | 110,700 | 79 | 7,155,048 | 147 |
| `core/hooks/aidlc-deliver-stage-rules.ts` | 26,562 | 72 | 6,374,562 | 143 |
| `core/hooks/aidlc-fold-usage.ts` | 7,068 | 1 | 7,068 | 145 |
| `core/hooks/aidlc-log-subagent.ts` | 10,238 | 70 | 6,313,891 | 142 |
| `core/hooks/aidlc-plan-approval-guard.ts` | 176,451 | 77 | 6,968,439 | 146 |
| `core/hooks/aidlc-rebuild-stage-graph.ts` | 20,662 | 70 | 6,324,315 | 142 |
| `core/hooks/aidlc-record-human-turn.ts` | 61,497 | 74 | 6,664,081 | 142 |
| `core/hooks/aidlc-review-freeze.ts` | 18,197 | 71 | 6,415,251 | 143 |
| `core/hooks/aidlc-reviewer-scope.ts` | 54,290 | 71 | 6,451,344 | 143 |
| `core/hooks/aidlc-run-sensors.ts` | 13,466 | 71 | 6,323,238 | 142 |
| `core/hooks/aidlc-session-end.ts` | 4,959 | 70 | 6,308,612 | 142 |
| `core/hooks/aidlc-session-start.ts` | 53,639 | 87 | 7,215,751 | 142 |
| `core/hooks/aidlc-state-transition-guard.ts` | 48,206 | 72 | 6,523,258 | 144 |
| `core/hooks/aidlc-statusline.ts` | 28,615 | 5 | 141,124 | 142 |
| `core/hooks/aidlc-sync-workflow-state.ts` | 8,769 | 97 | 8,189,251 | 142 |
| `core/hooks/aidlc-validate-state.ts` | 3,450 | 71 | 6,341,212 | 142 |
| `core/hooks/aidlc-write-audit-log.ts` | 9,778 | 70 | 6,313,431 | 142 |
| `core/hooks/review-freeze-command.ts` | 93,401 | 1 | 93,401 | 1 |
| `core/hooks/runtime-integrity.ts` | 77,998 | 71 | 6,475,052 | 143 |
| `core/hooks/system-install.ts` | 12,563 | 71 | 6,409,617 | 143 |

## Top static closures

### `core/hooks/aidlc-sync-workflow-state.ts` — 8,189,251 bytes, 97 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-utility.ts` | 788,118 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-config-diagnostics.ts` | 170,787 |
| `core/tools/aidlc-plugin.ts` | 169,839 |
| `core/tools/aidlc-plan-approval-ask.ts` | 160,765 |

### `core/hooks/aidlc-session-start.ts` — 7,215,751 bytes, 87 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-config-diagnostics.ts` | 170,787 |
| `core/tools/aidlc-plugin.ts` | 169,839 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |

### `core/hooks/aidlc-continue-workflow.ts` — 7,155,048 bytes, 79 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/hooks/aidlc-plan-approval-guard.ts` | 176,451 |
| `core/tools/aidlc-plan-approval-ask.ts` | 160,765 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |

### `core/hooks/aidlc-plan-approval-guard.ts` — 6,968,439 bytes, 77 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/hooks/aidlc-plan-approval-guard.ts` | 176,451 |
| `core/tools/aidlc-plan-approval-ask.ts` | 160,765 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |

### `core/hooks/aidlc-record-human-turn.ts` — 6,664,081 bytes, 74 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-plan-approval-ask.ts` | 160,765 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |
| `core/tools/aidlc-audit.ts` | 123,827 |

### `core/hooks/aidlc-state-transition-guard.ts` — 6,523,258 bytes, 72 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |
| `core/tools/aidlc-audit.ts` | 123,827 |
| `core/tools/aidlc-construction-checkpoints.ts` | 116,636 |

### `core/hooks/runtime-integrity.ts` — 6,475,052 bytes, 71 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |
| `core/tools/aidlc-audit.ts` | 123,827 |
| `core/tools/aidlc-construction-checkpoints.ts` | 116,636 |

### `core/hooks/aidlc-reviewer-scope.ts` — 6,451,344 bytes, 71 modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |
| `core/tools/aidlc-audit.ts` | 123,827 |
| `core/tools/aidlc-construction-checkpoints.ts` | 116,636 |

## Largest reachable modules

| Module | Bytes |
|---|---:|
| `core/tools/aidlc-lib.ts` | 1,709,825 |
| `core/tools/aidlc-orchestrate.ts` | 1,552,399 |
| `core/tools/aidlc-unit.ts` | 1,137,573 |
| `core/tools/aidlc-utility.ts` | 788,118 |
| `core/tools/aidlc-init.ts` | 659,956 |
| `core/tools/aidlc-state.ts` | 482,380 |
| `core/tools/aidlc-testing-posture.ts` | 331,025 |
| `core/tools/aidlc-log.ts` | 311,791 |
| `core/tools/aidlc-knowledge.ts` | 258,111 |
| `core/tools/aidlc-graph.ts` | 216,756 |
| `core/tools/aidlc-worktree.ts` | 216,313 |
| `core/tools/aidlc-directive.ts` | 189,987 |
| `core/tools/aidlc.ts` | 188,312 |
| `core/tools/aidlc-record-core.ts` | 184,816 |
| `core/tools/aidlc-swarm.ts` | 176,682 |
| `core/hooks/aidlc-plan-approval-guard.ts` | 176,451 |
| `core/tools/aidlc-config-diagnostics.ts` | 170,787 |
| `core/tools/aidlc-plugin.ts` | 169,839 |
| `core/tools/aidlc-plan-approval-ask.ts` | 160,765 |
| `core/tools/aidlc-lifecycle.ts` | 141,250 |
| `core/tools/aidlc-unit-teams.ts` | 136,474 |
| `core/tools/aidlc-review-brief.ts` | 123,947 |
| `core/tools/aidlc-audit.ts` | 123,827 |
| `core/tools/aidlc-construction-checkpoints.ts` | 116,636 |
| `core/hooks/aidlc-continue-workflow.ts` | 110,700 |
| `core/tools/aidlc-locks.ts` | 106,789 |
| `core/tools/aidlc-runtime-paths.ts` | 94,821 |
| `core/hooks/review-freeze-command.ts` | 93,401 |
| `core/tools/aidlc-distribution.ts` | 90,815 |
| `core/tools/aidlc-guard-switch.ts` | 86,264 |

