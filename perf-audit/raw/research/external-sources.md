# External sources read on 2026-12-29

Each entry gives the page, its own date where it shows one, and only the figures the page states. "Stored copy" means the fetch returned a dated cached copy.

## Bun start-up and compilation
- Bun docs, bytecode caching, https://bun.com/docs/bundler/bytecode (stored copy, undated): small CLI under 100 KB 1.5 to 2x faster start; app over 5 MB 2 to 4x; `tsc` 2x. ESM needs `--format=esm` with `--compile`. A `.jsc` is 2 to 8x the size of its `.js`. Bytecode made by another Bun version is ignored, not an error.
- Bun 1.5 announcement, https://bun.com/blog/bun-v1.5 (stored copy 2026-12-29 11:46 UTC; release tag 2026-12-18 per WinBuzzer): new experimental ahead-of-time `bun compile`; type errors fail the build; it builds only for the platform it runs on; `import()` loads only code that was in the build unless `--aot-allow-code-from-disk` is given. Bytecode is now 3x source size, down from 9x (1.4.x changes). Compiled Express starts 3.5x faster than on the JIT.
- WinBuzzer, 2026-12-21, https://winbuzzer.com/2026/12/21/bun-1-5-adds-an-experimental-javascript-compiler-for-faster-startup-xcxwbn/ : Claude Code 2.1.339 reported 40% less memory, 40% less CPU, 20% faster start, 22% smaller binary.
- Qwen Code evaluation, updated 2026-12-17, https://qwenlm.github.io/qwen-code-docs/en/performance/bun-aot-evaluation/ : on Linux x64, first request warm p50 526.9 ms (Bun JIT), 188.9 ms (ESM bytecode), 74.5 ms (AOT); `--bytecode` alone failed on top-level `await`, `--bytecode --format=esm` built. Same failure and same way out as this audit found on AI-DLC.

## Hooks
- Claude Code hooks reference, https://code.claude.com/docs/en/hooks (read 2026-12-29): matching hooks of one event run in parallel; handler types are command, http, mcp_tool, prompt and agent; `if` narrows a command hook by permission-rule syntax on tool events; http hooks are non-blocking on failure unless `onFailure: "block"` (2.1.295 or later).
- GitHub Copilot hooks reference, https://docs.github.com/en/copilot/reference/hooks-reference (stored copy 2026-10-27): default `timeoutSec` 30; a `preToolUse` command hook that crashes or exits non-zero denies the call, but one that TIMES OUT is fail-open: the tool call goes on. A slow guard is therefore a guard that may not guard.
- Kiro hooks, https://kiro.dev/docs/hooks/ (stored copy 2026-12-29): command actions time out after 60 s by default. Kiro CLI 2.x reference, https://kiro.dev/docs/cli/2x-reference/ : exit 2 blocks a `preToolUse`, other codes show stderr as a warning; page kept for people not yet on V3. V3 migration, https://kiro.dev/docs/cli/v3/hooks-migration/ : flat `hooks` array and standalone files under `.kiro/hooks/`. None of the three pages says whether hooks run in parallel.
- Personal blog, 2026-06-22, https://sarbashis.github.io/ai/2026/hooks-in-claude-code-and-kiro-cli/ : Kiro CLI `timeout_ms` defaults to 30 s and `cache_ttl_seconds` 0 means no caching.
- OpenCode plugins, https://opencode.ai/docs/plugins/ (stored copy 2026-12-29): `.opencode/plugins/*.ts` are loaded by the server itself, so a plugin can judge a call without starting a process. AI-DLC's own plugin still starts one `aidlc … hook` process per core hook (harness/opencode/plugin/aidlc-opencode-adapter.ts:116-122).

## Prompt caching
- Anthropic, https://platform.claude.com/docs/en/build-with-claude/prompt-caching.md (read 2026-12-29): the cached prefix is tools, then system, then messages; cache reads cost 0.1x base input with lower figures on some current models, 5-minute writes 1.25x, 1-hour writes 2x; changed tool definitions invalidate everything after them.
- Lumer et al., arXiv 2601.06007v2, 2026-01-31, https://arxiv.org/html/2601.06007v2 : caching cut cost 41 to 80% across providers; stable prefixes with dynamic values kept out of the system prompt gave the most consistent gain; removing old tool results breaks the cached prefix.

## Workflow frameworks
- GitHub Agentic Workflows, 2026-05-07 (updated 2026-05-13), https://blog.github.com/ai-and-ml/github-copilot/improving-token-efficiency-in-github-agentic-workflows/ : per-run usage artifact, daily auditor, pruned tools, pre-fetched data. Effective tokens fell 62% (Auto-Triage, 109 runs), 43% (Security Guard), 59% (Smoke Claude), and rose 5% in one workflow.
- Superpowers issue 832, 2026-03-19, closed, https://github.com/obra/superpowers/issues/832 : 14 skills from 3,150 to 977 lines (69%); keep gates and flowcharts, move heavy content to files loaded on demand. Lines, not tokens, were measured.
- Spec Kit community token analyzer, https://speckit-community.github.io/extensions/token-analyzer : example run 90,680 against 48,200 total tokens with a lean preset (46.8% less) and a quality score of 0.76 against 0.83; it gates changes on both numbers.
- BMAD Method, https://docs.bmad-method.org/how-to/shard-large-documents/ : splits a document at level 2 headings with an index; advised only where the tool cannot load the whole.

## Copilot usage data
- GitHub Copilot SDK, usage and billing, https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/usage-and-billing (stored copy 2026-10-23): `assistant.usage` carries per-call tokens and is ephemeral.
- obol-core 0.4.1, https://docs.rs/obol-core/0.4.1/obol_core/transcript/copilot/ (stored copy 2026-12-01): reads `session.shutdown` `data.modelMetrics.<model>.usage` from `events.jsonl`; `inputTokens` includes cached tokens; no shutdown event means no usage.
- github/copilot-cli issue 4351, 2026-08-03, open, https://github.com/github/copilot-cli/issues/4351 : `session.usage_checkpoint` events also appear in `events.jsonl`; totals can lose a chunk at the first compaction.

## Could not be read
- https://claudeissues.com/issue/39391... (persistent hook daemon): the site's robots file could not be read, so the page was not fetched and none of its figures are used.
