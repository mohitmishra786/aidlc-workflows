# Import audit (linux/x64, Bun 1.4.5)

Eager = static closure of the entry. With dispatcher = eager plus the static closure of tools/aidlc.ts, which every registered command loads first.

| Entry | Own KB | Eager modules | Eager KB | + dispatcher KB | Reachable KB (lazy too) | Eager monoliths |
|---|---:|---:|---:|---:|---:|---|
| core/tools/aidlc.ts | 184 | 6 | 316 | 316 | 12313 | none |
| core/hooks/aidlc-continue-workflow.ts | 108 | 56 | 4137 | 4321 | 12791 | lib |
| core/hooks/aidlc-deliver-stage-rules.ts | 26 | 55 | 3854 | 4038 | 12349 | lib |
| core/hooks/aidlc-fold-usage.ts | 7 | 1 | 7 | 323 | 12535 | none |
| core/hooks/aidlc-log-subagent.ts | 10 | 36 | 2688 | 2872 | 12323 | lib |
| core/hooks/aidlc-plan-approval-guard.ts | 172 | 50 | 3833 | 4017 | 12683 | lib |
| core/hooks/aidlc-rebuild-stage-graph.ts | 20 | 34 | 2574 | 2761 | 12334 | lib |
| core/hooks/aidlc-record-human-turn.ts | 60 | 50 | 3815 | 3999 | 12374 | lib |
| core/hooks/aidlc-review-freeze.ts | 18 | 35 | 2663 | 2850 | 12422 | lib |
| core/hooks/aidlc-reviewer-scope.ts | 53 | 35 | 2698 | 2885 | 12458 | lib |
| core/hooks/aidlc-run-sensors.ts | 13 | 43 | 3000 | 3184 | 12327 | lib |
| core/hooks/aidlc-session-end.ts | 5 | 36 | 2683 | 2866 | 12318 | lib |
| core/hooks/aidlc-session-start.ts | 52 | 86 | 7007 | 7007 | 12366 | lib, unit |
| core/hooks/aidlc-state-transition-guard.ts | 47 | 36 | 2769 | 2955 | 12528 | lib |
| core/hooks/aidlc-statusline.ts | 28 | 5 | 138 | 361 | 12341 | none |
| core/hooks/aidlc-sync-workflow-state.ts | 9 | 96 | 7958 | 7958 | 12322 | lib, unit, utility |
| core/hooks/aidlc-validate-state.ts | 3 | 41 | 2960 | 3144 | 12317 | lib |
| core/hooks/aidlc-write-audit-log.ts | 10 | 36 | 2687 | 2871 | 12323 | lib |
| core/hooks/review-freeze-command.ts | 91 | 1 | 91 | 407 | 91 | none |
| core/hooks/runtime-integrity.ts | 76 | 8 | 415 | 638 | 415 | none |
| core/hooks/system-install.ts | 12 | 46 | 3502 | 3686 | 12417 | lib |
| core/tools/aidlc-hook-front-gate.ts | 9 | 1 | 9 | 325 | 9 | none |
| core/tools/aidlc-orchestrate.ts | 1516 | 108 | 10449 | 10449 | 12313 | lib, orchestrate, unit, utility, state |
| core/tools/aidlc-state.ts | 471 | 108 | 10449 | 10449 | 12313 | lib, orchestrate, unit, utility, state |
| core/tools/aidlc-utility.ts | 770 | 95 | 7949 | 7949 | 12313 | lib, unit, utility |
| core/tools/aidlc-init.ts | 644 | 101 | 8855 | 8855 | 12313 | lib, unit, utility, init |
| core/tools/aidlc-unit.ts | 1111 | 66 | 6063 | 6063 | 12313 | lib, unit |
| core/tools/aidlc-doctor.ts | 38 | 100 | 8071 | 8071 | 12313 | lib, unit, utility |
| core/tools/aidlc-sensor.ts | 45 | 49 | 3055 | 3239 | 12313 | lib |
| core/tools/aidlc-plugin.ts | 166 | 74 | 6427 | 6427 | 12313 | lib, unit |
| core/tools/aidlc-knowledge.ts | 252 | 39 | 3024 | 3208 | 12313 | lib |
| core/tools/aidlc-log.ts | 304 | 58 | 4464 | 4648 | 12313 | lib |
| core/tools/aidlc-usage.ts | 74 | 34 | 2628 | 2815 | 12313 | lib |
| core/tools/aidlc-runtime.ts | 56 | 37 | 2736 | 2920 | 12313 | lib |
| core/tools/aidlc-audit.ts | 121 | 35 | 2678 | 2862 | 12313 | lib |
| core/tools/aidlc-graph.ts | 212 | 39 | 2858 | 3044 | 12313 | lib |
| dist/kiro/.kiro/hooks/aidlc-kiro-adapter.ts | 64 | 55 | 4218 | 4218 | 12378 | lib |
| dist/kiro-ide/.kiro/hooks/aidlc-kiro-adapter.ts | 185 | 53 | 4128 | 4128 | 12602 | lib |
| dist/copilot/.aidlc/hooks/aidlc-copilot-adapter.ts | 141 | 40 | 3136 | 3136 | 12546 | lib |

## Static import cycles in core/tools

- 4 modules, 250 KB: aidlc-config-diagnostics.ts, aidlc-kiro-ide-terminal.ts, aidlc-kiro-ide-workflows.ts, aidlc-kiro-session.ts
- 2 modules, 1987 KB: aidlc-orchestrate.ts, aidlc-state.ts
