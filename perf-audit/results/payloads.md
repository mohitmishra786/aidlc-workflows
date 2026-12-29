# Payload and directive size audit

Generated: 2026-12-29T20:14:11.356Z

## Core source inventory

| Category | Files | Bytes | KiB |
|---|---:|---:|---:|
| core/aidlc-common/protocols | 18 | 443,375 | 433.0 |
| core/aidlc-common/stages | 33 | 312,567 | 305.2 |
| core/aidlc-common (all) | 52 | 767,243 | 749.3 |
| core/agents | 14 | 132,895 | 129.8 |
| core/knowledge | 61 | 519,230 | 507.1 |
| core/scopes | 11 | 21,966 | 21.5 |
| core/sensors | 6 | 23,830 | 23.3 |
| core/memory | 8 | 14,213 | 13.9 |
| core/skills | 24 | 372,177 | 363.5 |
| core/hooks | 20 | 840,509 | 820.8 |
| core/tools | 140 | 12,606,664 | 12311.2 |
| core/tools (code only, no data) | 137 | 12,597,241 | 12302.0 |

### Largest files per payload category

**protocols** (18 files, 443,375 bytes)

| File | Bytes |
|---|---:|
| `core/aidlc-common/protocols/stage-protocol.md` | 102,855 |
| `core/aidlc-common/protocols/stage-protocol-swarm.md` | 89,638 |
| `core/aidlc-common/protocols/stage-protocol-reviewer.md` | 45,177 |
| `core/aidlc-common/protocols/stage-protocol-construction.md` | 40,893 |
| `core/aidlc-common/protocols/stage-protocol-ensemble.md` | 31,916 |

**stages** (33 files, 312,567 bytes)

| File | Bytes |
|---|---:|
| `core/aidlc-common/stages/construction/code-generation.md` | 40,286 |
| `core/aidlc-common/stages/inception/reverse-engineering.md` | 29,282 |
| `core/aidlc-common/stages/construction/build-and-test.md` | 20,674 |
| `core/aidlc-common/stages/inception/delivery-planning.md` | 18,045 |
| `core/aidlc-common/stages/inception/units-generation.md` | 16,035 |

**agents** (14 files, 132,895 bytes)

| File | Bytes |
|---|---:|
| `core/agents/aidlc-composer-agent.md` | 64,674 |
| `core/agents/aidlc-architecture-reviewer-agent.md` | 8,865 |
| `core/agents/aidlc-product-lead-agent.md` | 7,199 |
| `core/agents/aidlc-pipeline-deploy-agent.md` | 6,250 |
| `core/agents/aidlc-architect-agent.md` | 5,380 |

**knowledge** (61 files, 519,230 bytes)

| File | Bytes |
|---|---:|
| `core/knowledge/aidlc-shared/audit-format.md` | 116,052 |
| `core/knowledge/aidlc-shared/worktree-info-schema.md` | 37,099 |
| `core/knowledge/aidlc-pipeline-deploy-agent/branching-strategies.md` | 33,247 |
| `core/knowledge/aidlc-composer-agent/composing.md` | 14,458 |
| `core/knowledge/aidlc-product-agent/corner-checklist.md` | 12,005 |

## Startup instruction bytes per harness (dist projection)

| Harness | Root instruction | Skill bundle | Rules | Extra | Total root+skill+rules+extra |
|---|---:|---:|---:|---:|---:|
| claude | 24,617 (`dist/claude/.claude/CLAUDE.md`) | 82,749 | 1,749 | 0 | **109,115** |
| kiro | 8,173 (`dist/kiro/AGENTS.md`) | 90,806 | 0 | 2,122 | **101,101** |
| copilot | 26,356 (`dist/copilot/AGENTS.md`) | 85,635 | 0 | 0 | **111,991** |

Skill bundle files:

- **claude**: `.claude/skills/aidlc/SKILL.md`=53,432B, `.claude/skills/aidlc/composer.md`=13,119B, `.claude/skills/aidlc/question-rendering.md`=8,679B, `.claude/skills/aidlc/tables.md`=7,519B
- **kiro**: `.kiro/skills/aidlc/SKILL.md`=58,444B, `.kiro/skills/aidlc/composer.md`=13,182B, `.kiro/skills/aidlc/question-rendering.md`=12,038B, `.kiro/skills/aidlc/tables.md`=7,142B
- **copilot**: `.github/skills/aidlc/SKILL.md`=56,051B, `.github/skills/aidlc/composer.md`=13,125B, `.github/skills/aidlc/question-rendering.md`=9,303B, `.github/skills/aidlc/tables.md`=7,156B

## Directive sweep (next + load-steering continuations)

Stage-runs: **228** across claude, kiro, copilot × express, feature, enterprise. Failures: **0**.

| Harness | Scope | Stages | Directives | Steering hops | Mean B | p50 B | p95 B | Max B | Final mean B | Budget B | Over budget |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| claude | express | 10 | 10 | 0 | 16673.6 | 18063 | 24599 | 24599 | 16673.6 | 28672 | 0 |
| claude | feature | 33 | 34 | 1 | 18048.1 | 19027 | 21448 | 21617 | 18322.7 | 28672 | 0 |
| claude | enterprise | 33 | 34 | 1 | 18372.6 | 19589 | 21959 | 22142 | 18657 | 28672 | 0 |
| kiro | express | 10 | 10 | 0 | 16886.2 | 18506 | 24560 | 24560 | 16886.2 | 28672 | 0 |
| kiro | feature | 33 | 34 | 1 | 18392.3 | 19476 | 21875 | 22042 | 18677.5 | 28672 | 0 |
| kiro | enterprise | 33 | 34 | 1 | 18708.2 | 20020 | 22370 | 22551 | 19003 | 28672 | 0 |
| copilot | express | 10 | 16 | 6 | 10525.6 | 9746 | 15935 | 15935 | 11384 | 19000 | 0 |
| copilot | feature | 33 | 61 | 28 | 10176.1 | 9833 | 12413 | 14646 | 11034.1 | 19000 | 0 |
| copilot | enterprise | 33 | 61 | 28 | 10354.5 | 9925 | 12914 | 14645 | 11364 | 19000 | 0 |

## Prefix stability of first-hop directive JSON (adjacent stages, same harness+scope)

| Harness | Scope | Adjacent pairs | Weighted common prefix % | Avg common prefix % | Median prefix chars | Max prefix chars |
|---|---|---:|---:|---:|---:|---:|
| claude | express | 9 | 0.16% | 0.16% | 23 | 40 |
| claude | feature | 32 | 0.14% | 0.15% | 29 | 33 |
| claude | enterprise | 32 | 0.14% | 0.14% | 29 | 33 |
| kiro | express | 9 | 0.15% | 0.16% | 23 | 40 |
| kiro | feature | 32 | 0.14% | 0.14% | 29 | 33 |
| kiro | enterprise | 32 | 0.14% | 0.13% | 29 | 33 |
| copilot | express | 9 | 0.25% | 0.24% | 33 | 44 |
| copilot | feature | 32 | 0.3% | 0.32% | 33 | 37 |
| copilot | enterprise | 32 | 0.3% | 0.32% | 33 | 37 |

Rule bundle variety (first hop with rules_content present):

- claude/express: 10 first-hops, 4 distinct rule bundles
- claude/feature: 33 first-hops, 5 distinct rule bundles
- claude/enterprise: 33 first-hops, 5 distinct rule bundles
- kiro/express: 10 first-hops, 4 distinct rule bundles
- kiro/feature: 33 first-hops, 5 distinct rule bundles
- kiro/enterprise: 33 first-hops, 5 distinct rule bundles
- copilot/express: 10 first-hops, 4 distinct rule bundles
- copilot/feature: 32 first-hops, 5 distinct rule bundles
- copilot/enterprise: 32 first-hops, 5 distinct rule bundles

