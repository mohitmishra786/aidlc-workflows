# Local GitHub issue drafts (not posted)

These drafts are for review before opening anything upstream. Nothing here
has been posted to `awslabs/aidlc-workflows`.

| File | Kind | Upstream dedup check |
|---|---|---|
| `01-record-human-turn-missing-file-retry.md` | Bug / performance | No matching issue found in `gh issue list --state all --search` for `readAtomicReplacedFileNoFollowOrThrow`, `sleepSync`, `record-human-turn slow`, or `hooks latency`. |
| `02-kiro-copilot-usage-ledger-absent.md` | Feature / parity gap | Known documented Claude-only limitation (`docs/reference/06-hooks-and-tools.md`); related open issues #3998 and #4126. This draft asks whether parity is wanted and records the deterministic trace. |
| `03-native-binary-slower-than-copy-channel.md` | Performance anomaly | No open issue found; related closed RFC #722 (ship as binary). Context-specific macOS arm64 measurement. |
| `04-directive-prefix-cache-hazard.md` | Analysis / RFC follow-up | Related open RFC #4126 (fewer and lighter model requests, measured in CI). This draft is an input to that work, not a claim that prompt caching is always hit or missed. |

All numbers come from the local raw artifacts under `perf-audit/local-raw/`
and the reports under `perf-audit/results/`. Local measurements were taken on
Bun 1.5.0 (macOS arm64, Apple M4); the CI baseline workflow pins Bun 1.4.4.

No uncovered security vulnerability was found in this Phase-0 deterministic
audit, and no security report was committed or pushed.
