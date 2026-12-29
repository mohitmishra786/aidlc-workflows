# [Feature/Parity]: Kiro and Copilot never write token-usage ledger data

Status: local draft, not posted upstream.

## Summary

The token-usage producer is wired only in the Claude harness. Kiro and
Copilot installs have no `fold-usage` registration and their adapters have no
`fold-usage` target, so `aidlc/.aidlc-engine/sessions/usage-ledger.json` is
never created even when a Claude-format transcript is present. Every usage
consumer therefore degrades to no-data on those harnesses.

This is documented today in `docs/reference/06-hooks-and-tools.md`
("Claude-only ... on Kiro/Codex/opencode no producer runs and the ledger
stays empty"). It is filed as a parity question because the ledger is used
for status/reporting and because related RFC #4126 proposes measuring token
use per stage. Related open issues: #3998 (status total over every session)
and #4126 (fewer/lighter model requests, measured in CI).

## Environment

- Local audit: Bun 1.5.0, macOS arm64, Apple M4, 16 GB RAM.
- Revision audited: `4a1e9e7092e19b3e3e39ee83441846257695c0e9` base; no production changes.
- Harnesses probed: Claude (positive control), Kiro CLI adapter, Copilot adapter, all built from local `dist/`.

## Evidence

Static wiring check (`perf-audit/results/plane2.md`,
`perf-audit/local-raw/reports/plane2.json`):

| Harness | Wiring file | `fold-usage` occurrences |
|---|---|---:|
| claude | `dist/claude/.claude/settings.json` | 2 |
| kiro | `dist/kiro/.kiro/agents/aidlc.json` | 0 |
| copilot | `dist/copilot/.github/hooks/aidlc.json` | 0 |

Adapter copies under `dist/kiro/.kiro/hooks/` and
`dist/copilot/.aidlc/hooks/` also contain zero `fold-usage` occurrences.

Runtime lifecycle trace on active fixtures with a Claude-format
`transcript.jsonl` present on disk (`perf-audit/bench/plane2-analysis.ts`):

| Harness | Steps run | Nonzero exits | `usage-ledger.json` | Session files |
|---|---:|---:|---|---|
| claude positive control | 3 | 0 | present (5,628 bytes, schemaVersion 3, top-level keys `schemaVersion, cursors, totals, byStage, byModel, byAgent, workflows`, 1 cursor file) | 10 |
| kiro | 12 adapter targets | 1 (`plan-approval-guard` expected denial exit 2) | absent | 10 |
| copilot | 9 adapter targets | 0 | absent | 11 |

The `transcript.jsonl` used the same assistant-usage row for all three
harnesses, so absence on Kiro/Copilot is due to the missing producer wiring,
not missing input data. The trace also confirms the Claude positive control
writes a populated ledger.

## Suggested next step

Decide whether Kiro/Copilot usage tracking is in scope:

- If yes, add a harness-neutral producer or consume each host's own usage
  output (Copilot ADR/CLI usage file, Kiro credit/usage reporting) and make
  the ledger schema accept it.
- If no, keep the documented limitation and make the no-data state visible
  where users expect usage (status/report output), so users do not read an
  empty figure as zero usage.
