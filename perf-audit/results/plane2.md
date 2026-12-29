# Plane-2 deterministic analysis

Generated: 2026-12-29T20:25:54.803Z — Bun 1.5.0, darwin/arm64. No live model or network call.

## Prompt-cache prefix hazards (first-hop `next` directives)

A directive is the JSON stdout of `aidlc-orchestrate.ts next`. Prompt-cache reuse across stage turns requires an identical leading prefix.

| Harness | Scope | First hops | Unique | First JSON key | Global LCP chars | Adjacent median prefix chars | Adjacent max chars |
|---|---|---:|---:|---|---:|---:|---:|
| claude | express | 10 | 10 | narration | 14 | 23 | 40 |
| claude | feature | 33 | 33 | narration, kind | 2 | 29 | 33 |
| claude | enterprise | 33 | 33 | narration, kind | 2 | 29 | 33 |
| kiro | express | 10 | 10 | narration | 14 | 23 | 40 |
| kiro | feature | 33 | 33 | narration, kind | 2 | 29 | 33 |
| kiro | enterprise | 33 | 33 | narration, kind | 2 | 29 | 33 |
| copilot | express | 10 | 10 | narration, kind | 2 | 33 | 44 |
| copilot | feature | 33 | 33 | narration, kind | 2 | 33 | 37 |
| copilot | enterprise | 33 | 33 | narration, kind | 2 | 33 | 37 |

Per-harness startup instruction payload (root instruction + skills + rules):

| Harness | Root bytes | Skill bytes | Rules bytes | Extra bytes | Total bytes |
|---|---:|---:|---:|---:|---:|
| claude | 24617 | 82749 | 1749 | 0 | 109115 |
| kiro | 8173 | 90806 | 0 | 2122 | 101101 |
| copilot | 26356 | 85635 | 0 | 0 | 111991 |

Rule-bundle variety (first hop with `rules_content` present):

| Harness/scope | First hops | Distinct rule-bundle hashes |
|---|---:|---:|
| claude/express | 10 | 4 |
| claude/feature | 33 | 5 |
| claude/enterprise | 33 | 5 |
| kiro/express | 10 | 4 |
| kiro/feature | 33 | 5 |
| kiro/enterprise | 33 | 5 |
| copilot/express | 10 | 4 |
| copilot/feature | 32 | 5 |
| copilot/enterprise | 32 | 5 |

Full pair-level prefix records and startup payload details are in `perf-audit/local-raw/reports/plane2.json`.

## Token-usage ledger production

Static wiring check:

| Harness | Wiring file | `fold-usage` occurrences |
|---|---|---:|
| claude | `dist/claude/.claude/settings.json` | 2 |
| kiro | `dist/kiro/.kiro/agents/aidlc.json` | 0 |
| copilot | `dist/copilot/.github/hooks/aidlc.json` | 0 |

Runtime lifecycle trace (active fixture, Claude-format transcript present on disk):

| Harness | Steps run | Nonzero exits | `usage-ledger.json` | Other session files |
|---|---:|---:|---|---|
| claude | 3 | 0 | present | 10 files |
| kiro | 12 | 1 (adapter:plan-approval-guard) | absent | 10 files |
| copilot | 9 | 0 | absent | 11 files |

- **claude positive control**: ledger bytes 5628, schemaVersion 3, top-level keys schemaVersion, cursors, totals, byStage, byModel, byAgent, workflows, cursor files 1.
- **kiro**: no `usage-ledger.json`; session files after 12 lifecycle hooks: `aidlc/.aidlc-engine/sessions/.current-session`, `aidlc/.aidlc-engine/sessions/0c11a000-0000-4000-8000-000000000001`, `aidlc/.aidlc-engine/sessions/0c11a000-0000-4000-8000-000000000001.binding.json`, `aidlc/.aidlc-engine/sessions/kiro-turn-counter`, `aidlc/.aidlc-engine/sessions/messages/81fca7a6.json`, `aidlc/.aidlc-engine/sessions/no-git-said`, `aidlc/.aidlc-engine/sessions/pids/19347`, `aidlc/.aidlc-engine/sessions/pids/37100`, `aidlc/.aidlc-engine/sessions/pids/37101`, `aidlc/.aidlc-engine/sessions/pids/37128`.
- **copilot**: no `usage-ledger.json`; session files after 9 lifecycle hooks: `aidlc/.aidlc-engine/sessions/.current-session`, `aidlc/.aidlc-engine/sessions/c0b11070-0000-4000-8000-000000000001`, `aidlc/.aidlc-engine/sessions/c0b11070-0000-4000-8000-000000000001.binding.json`, `aidlc/.aidlc-engine/sessions/copilot-compacted`, `aidlc/.aidlc-engine/sessions/copilot-heartbeat.json`, `aidlc/.aidlc-engine/sessions/messages/eee8ac9a.json`, `aidlc/.aidlc-engine/sessions/no-git-said`, `aidlc/.aidlc-engine/sessions/pids/19347`, `aidlc/.aidlc-engine/sessions/pids/37100`, `aidlc/.aidlc-engine/sessions/pids/37101`, `aidlc/.aidlc-engine/sessions/pids/37164`.

Step-level statuses, argument vectors, and session file inventories are in `perf-audit/local-raw/reports/plane2.json`.

Ready-to-run live A/B commands (deferred; not executed here) are saved in `perf-audit/results/live-ab-commands.md`.
