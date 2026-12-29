# [Perf/RFC] Directive JSON starts with different bytes at every stage, so stage-to-stage directive prefixes share almost nothing

Status: local draft, analysis only; live model A/B was not run. Related open
RFC #4126 (fewer and lighter model requests, measured in CI).

## Summary

Every first-hop `next` directive is a single JSON document whose leading
fields include per-stage narration/kind text. Across adjacent stages in the
same harness and scope, the JSON outputs share only 23–44 median characters
(median ~0.13–0.32% of the shorter output); the global longest common prefix
across all first-hop stages in a scope is 2–14 characters. If a harness
places these directives in a prompt-cached prefix, there is almost no stable
leading region to reuse across stages.

This is deterministic analysis of the emitted bytes, not a claim about live
provider cache behaviour: provider cache placement depends on how each
harness injects the directive, which Phase 0 did not measure. Ready-to-run
live A/B commands are saved at `perf-audit/results/live-ab-commands.md` but
were not executed.

## Evidence

Deterministic sweep: 228 stage-runs, 294 directives, 0 failures across
Claude/Kiro/Copilot × express/feature/enterprise
(`perf-audit/results/payloads.md`, raw `perf-audit/local-raw/reports/directives.jsonl`).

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

Related payload sizes from the same sweep:

- Startup instruction payload (root instruction + skill bundle + rules +
  extra): Claude 109,115 B, Kiro 101,101 B, Copilot 111,991 B.
- Rule bundles on first hop with `rules_content`: 4 distinct bundles in
  express, 5 in feature/enterprise, for each harness.
- Directive budgets: zero over budget in all 294 directives. Claude/Kiro
  budget 28,672 B (observed max 24,599 B), Copilot budget 19,000 B (observed
  max 15,935 B).

Raw pair-level prefix records: `perf-audit/local-raw/reports/plane2.json`
and `perf-audit/results/plane2.md`.

## Suggested next step

Fold this into #4126's measurement work rather than changing directive
format first: run the saved live A/B (fresh identical fixture vs next stage)
to measure actual cache reads/tokens, then consider a stable key order or a
static leading section for fields that do not vary per stage if the live
measurement shows a real cache effect.
