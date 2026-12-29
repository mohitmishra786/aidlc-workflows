# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 116.4ms | 44 | 1.0ms | 176 |

**Top 10:** `copyDataProperties` 43.0%, `spawnSync` 9.3%, `defineProperties` 7.0%, `renderedMarkdownText` 5.2%, `/( ?)aidlcprobe(\d+)z( ?)/g` 2.3%, `renameSync` 2.2%, `readFileSync` 2.0%, `render` 1.9%, `toLocaleString` 1.2%, `readRegularFileNoFollowOrThrow` 1.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 43.0% | 50.1ms | 43.0% | 50.1ms | `copyDataProperties` | `[native code]` |
| 9.3% | 10.8ms | 9.3% | 10.8ms | `spawnSync` | `[native code]` |
| 7.0% | 8.1ms | 7.0% | 8.1ms | `defineProperties` | `[native code]` |
| 5.2% | 6.1ms | 5.2% | 6.1ms | `renderedMarkdownText` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:220` |
| 2.3% | 2.7ms | 2.3% | 2.7ms | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 2.2% | 2.5ms | 4.4% | 5.1ms | `renameSync` | `[native code]` |
| 2.0% | 2.3ms | 4.0% | 4.7ms | `readFileSync` | `[native code]` |
| 1.9% | 2.3ms | 3.0% | 3.5ms | `render` | `[native code]` |
| 1.2% | 1.5ms | 1.2% | 1.5ms | `toLocaleString` | `[native code]` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `parseCheckboxes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:3533` |
| 1.2% | 1.4ms | 2.5% | 2.9ms | `closeSync` | `[native code]` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `isPlainObject` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | ``/`+ ?/g`` | `[native code]` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `join` | `[native code]` |
| 1.2% | 1.4ms | 2.4% | 2.8ms | `statSync` | `[native code]` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `explicitHarnessRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `harnessDataPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `html` | `[native code]` |
| 1.1% | 1.2ms | 1.1% | 1.2ms | `test` | `[native code]` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:865` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `exec` | `[native code]` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `/[\u0001-\u0004]/g` | `[native code]` |
| 1.0% | 1.1ms | 1.0% | 1.1ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `recordQuestionStep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `localeCompare` | `[native code]` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:961` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `parse` | `[native code]` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `stringify` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 48.6% | 56.6ms | 0.0% | 0us | `run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30501` |
| 48.6% | 56.6ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30495` |
| 47.5% | 55.3ms | 0.0% | 0us | `main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30419` |
| 47.5% | 55.3ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30425` |
| 47.5% | 55.3ms | 0.0% | 0us | `withWorkspaceSourceStateCache` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:24435` |
| 43.0% | 50.1ms | 43.0% | 50.1ms | `copyDataProperties` | `[native code]` |
| 43.0% | 50.1ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc.ts:787` |
| 28.0% | 32.7ms | 0.0% | 0us | `anonymous` | `[native code]` |
| 18.4% | 21.4ms | 0.0% | 0us | `markdownBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:556` |
| 18.1% | 21.1ms | 0.0% | 0us | `resolveGuardPolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39564` |
| 17.1% | 19.9ms | 0.0% | 0us | `memorySectionBody` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:38699` |
| 17.1% | 19.9ms | 0.0% | 0us | `visibleMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:999` |
| 17.1% | 19.9ms | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39467` |
| 14.9% | 17.3ms | 0.0% | 0us | `guardPolicyAcceptsChanges` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39625` |
| 11.5% | 13.4ms | 0.0% | 0us | `projectStageValidityAdvisory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1523` |
| 11.5% | 13.4ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29694` |
| 10.2% | 11.9ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29803` |
| 9.3% | 10.8ms | 9.3% | 10.8ms | `spawnSync` | `[native code]` |
| 9.3% | 10.8ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 7.8% | 9.1ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29708` |
| 7.0% | 8.1ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:49` |
| 7.0% | 8.1ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 7.0% | 8.1ms | 7.0% | 8.1ms | `defineProperties` | `[native code]` |
| 7.0% | 8.1ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 7.0% | 8.1ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 7.0% | 8.1ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 6.5% | 7.6ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:784` |
| 6.5% | 7.6ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:677` |
| 5.2% | 6.1ms | 5.2% | 6.1ms | `renderedMarkdownText` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:220` |
| 5.0% | 5.8ms | 0.0% | 0us | `mainCheckoutRepoName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:4268` |
| 5.0% | 5.8ms | 0.0% | 0us | `gitCommonDirOf` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-git.ts:167` |
| 5.0% | 5.8ms | 0.0% | 0us | `codekbCtxFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13172` |
| 5.0% | 5.8ms | 0.0% | 0us | `codekbRepoName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:4331` |
| 5.0% | 5.8ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29715` |
| 4.4% | 5.1ms | 2.2% | 2.5ms | `renameSync` | `[native code]` |
| 4.2% | 5.0ms | 0.0% | 0us | `levelOfferNote` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:11890` |
| 4.2% | 5.0ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2435` |
| 4.2% | 5.0ms | 0.0% | 0us | `levelDue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-unit-teams.ts:1041` |
| 4.0% | 4.7ms | 2.0% | 2.3ms | `readFileSync` | `[native code]` |
| 3.3% | 3.9ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13982` |
| 3.2% | 3.7ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29697` |
| 3.2% | 3.7ms | 0.0% | 0us | `retiredGuardPolicyNotice` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:26315` |
| 3.0% | 3.5ms | 0.0% | 0us | `renderMarkdownTree` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:168` |
| 3.0% | 3.5ms | 1.9% | 2.3ms | `render` | `[native code]` |
| 2.5% | 2.9ms | 1.2% | 1.4ms | `closeSync` | `[native code]` |
| 2.4% | 2.8ms | 1.2% | 1.4ms | `statSync` | `[native code]` |
| 2.3% | 2.7ms | 2.3% | 2.7ms | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 2.3% | 2.7ms | 0.0% | 0us | `withoutMarkdownProbes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:380` |
| 2.3% | 2.6ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:418` |
| 2.3% | 2.6ms | 0.0% | 0us | `forEach` | `[native code]` |
| 2.3% | 2.6ms | 0.0% | 0us | `markdownProbes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:319` |
| 2.3% | 2.6ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29818` |
| 2.3% | 2.6ms | 0.0% | 0us | `advanceContinuationCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:10493` |
| 2.3% | 2.6ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:679` |
| 2.2% | 2.6ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29848` |
| 2.2% | 2.6ms | 0.0% | 0us | `refreshActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:517` |
| 2.2% | 2.6ms | 0.0% | 0us | `writePrepared` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2978` |
| 2.2% | 2.6ms | 0.0% | 0us | `refreshActiveMemory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:582` |
| 1.9% | 2.3ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:447` |
| 1.2% | 1.5ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:15327` |
| 1.2% | 1.5ms | 1.2% | 1.5ms | `toLocaleString` | `[native code]` |
| 1.2% | 1.4ms | 0.0% | 0us | `readUnreadSaid` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-knowledge.ts:3435` |
| 1.2% | 1.4ms | 0.0% | 0us | `unreadDocumentsOnce` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1486` |
| 1.2% | 1.4ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2402` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` |
| 1.2% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1482` |
| 1.2% | 1.4ms | 0.0% | 0us | `unreadDocumentsNotice` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-knowledge.ts:3457` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `parseCheckboxes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:3533` |
| 1.2% | 1.4ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14021` |
| 1.2% | 1.4ms | 0.0% | 0us | `isFirstRunStageOfWorkflow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:12896` |
| 1.2% | 1.4ms | 0.0% | 0us | `transportRunStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14768` |
| 1.2% | 1.4ms | 0.0% | 0us | `withoutCommentBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:1086` |
| 1.2% | 1.4ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2602` |
| 1.2% | 1.4ms | 0.0% | 0us | `readRuleBundle` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts:408` |
| 1.2% | 1.4ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9131` |
| 1.2% | 1.4ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2596` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `isPlainObject` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` |
| 1.2% | 1.4ms | 0.0% | 0us | `withAgentNotes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-directive.ts:2181` |
| 1.2% | 1.4ms | 0.0% | 0us | `next` | `[native code]` |
| 1.2% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:354` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | ``/`+ ?/g`` | `[native code]` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `join` | `[native code]` |
| 1.2% | 1.4ms | 0.0% | 0us | `withStepNotes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1374` |
| 1.2% | 1.4ms | 0.0% | 0us | `kiroLeadBrief` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1390` |
| 1.2% | 1.4ms | 0.0% | 0us | `stateFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:2092` |
| 1.2% | 1.4ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2632` |
| 1.2% | 1.4ms | 0.0% | 0us | `knownActiveSpace` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1759` |
| 1.2% | 1.4ms | 0.0% | 0us | `resolveRecordDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:145` |
| 1.2% | 1.4ms | 0.0% | 0us | `activeSpace` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:93` |
| 1.2% | 1.4ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:1864` |
| 1.2% | 1.4ms | 0.0% | 0us | `map` | `[native code]` |
| 1.2% | 1.4ms | 0.0% | 0us | `rulesContentEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts:116` |
| 1.2% | 1.4ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13792` |
| 1.2% | 1.4ms | 1.2% | 1.4ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts` |
| 1.1% | 1.3ms | 0.0% | 0us | `loadStageGraphAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35915` |
| 1.1% | 1.3ms | 0.0% | 0us | `resolveHarnessRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1680` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `explicitHarnessRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts` |
| 1.1% | 1.3ms | 0.0% | 0us | `loadStageGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35909` |
| 1.1% | 1.3ms | 0.0% | 0us | `resolveHarnessPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1696` |
| 1.1% | 1.3ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29661` |
| 1.1% | 1.3ms | 0.0% | 0us | `loadGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-graph.ts:1444` |
| 1.1% | 1.3ms | 0.0% | 0us | `stageGraphPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35852` |
| 1.1% | 1.3ms | 0.0% | 0us | `nodeForSlug` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14956` |
| 1.1% | 1.3ms | 0.0% | 0us | `replaceAtomically` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1926` |
| 1.1% | 1.3ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:565` |
| 1.1% | 1.3ms | 0.0% | 0us | `writeFileAtomic` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1953` |
| 1.1% | 1.3ms | 0.0% | 0us | `loadScopeMapping` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36268` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `harnessDataPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 1.1% | 1.3ms | 0.0% | 0us | `validScopes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36320` |
| 1.1% | 1.3ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29666` |
| 1.1% | 1.3ms | 0.0% | 0us | `subgraphForScope` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-graph.ts:1713` |
| 1.1% | 1.3ms | 0.0% | 0us | `loadScopeMetadata` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36210` |
| 1.1% | 1.3ms | 0.0% | 0us | `steeringRouteHash` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14636` |
| 1.1% | 1.3ms | 0.0% | 0us | `readShippedHarnessData` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:1021` |
| 1.1% | 1.3ms | 0.0% | 0us | `pluginsEnabled` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:1266` |
| 1.1% | 1.3ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:419` |
| 1.1% | 1.3ms | 1.1% | 1.3ms | `html` | `[native code]` |
| 1.1% | 1.2ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:786` |
| 1.1% | 1.2ms | 0.0% | 0us | `markdownHtmlKind` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:494` |
| 1.1% | 1.2ms | 1.1% | 1.2ms | `test` | `[native code]` |
| 1.0% | 1.2ms | 0.0% | 0us | `engineWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30131` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts` |
| 1.0% | 1.2ms | 0.0% | 0us | `main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30233` |
| 1.0% | 1.2ms | 0.0% | 0us | `settle` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:432` |
| 1.0% | 1.2ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:440` |
| 1.0% | 1.2ms | 0.0% | 0us | `neutral` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:425` |
| 1.0% | 1.2ms | 0.0% | 0us | `filter` | `[native code]` |
| 1.0% | 1.2ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:549` |
| 1.0% | 1.2ms | 0.0% | 0us | `utf8Text` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:469` |
| 1.0% | 1.2ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:495` |
| 1.0% | 1.2ms | 0.0% | 0us | `activeMemoryCopyDrift` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:495` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:865` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `exec` | `[native code]` |
| 1.0% | 1.2ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:324` |
| 1.0% | 1.2ms | 0.0% | 0us | `text` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:190` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `/[\u0001-\u0004]/g` | `[native code]` |
| 1.0% | 1.2ms | 0.0% | 0us | `markdownDefinedLabels` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:470` |
| 1.0% | 1.2ms | 0.0% | 0us | `clean` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:163` |
| 1.0% | 1.2ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1236` |
| 1.0% | 1.2ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1385` |
| 1.0% | 1.2ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9087` |
| 1.0% | 1.2ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1677` |
| 1.0% | 1.2ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1655` |
| 1.0% | 1.1ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13763` |
| 1.0% | 1.1ms | 1.0% | 1.1ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 1.0% | 1.1ms | 0.0% | 0us | `findIndex` | `[native code]` |
| 1.0% | 1.1ms | 0.0% | 0us | `cursorPastStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:37619` |
| 0.9% | 1.1ms | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39465` |
| 0.9% | 1.0ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29847` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `recordQuestionStep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts` |
| 0.9% | 1.0ms | 0.0% | 0us | `inlineContextEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13575` |
| 0.9% | 1.0ms | 0.0% | 0us | `sort` | `[native code]` |
| 0.9% | 1.0ms | 0.0% | 0us | `inlineContextRoster` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13656` |
| 0.9% | 1.0ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13790` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `localeCompare` | `[native code]` |
| 0.9% | 1.0ms | 0.0% | 0us | `markdownFilesUnder` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-inline-context.ts:59` |
| 0.9% | 1.0ms | 0.0% | 0us | `shippedInlineContextEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-inline-context.ts:423` |
| 0.9% | 1.0ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29635` |
| 0.9% | 1.0ms | 0.0% | 0us | `readActiveDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9809` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 0.9% | 1.0ms | 0.0% | 0us | `activeDirectiveMarkerPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:8690` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:961` |
| 0.8% | 1.0ms | 0.0% | 0us | `registryList` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:334` |
| 0.8% | 1.0ms | 0.0% | 0us | `handleContinue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29702` |
| 0.8% | 1.0ms | 0.0% | 0us | `inspectContinuationCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:10440` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `parse` | `[native code]` |
| 0.8% | 1.0ms | 0.0% | 0us | `readListedIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:364` |
| 0.8% | 1.0ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:8644` |
| 0.8% | 1.0ms | 0.0% | 0us | `parseJsoncNode` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1455` |
| 0.8% | 1.0ms | 0.0% | 0us | `jsoncDocumentValue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1506` |
| 0.8% | 1.0ms | 0.0% | 0us | `readIntentRegistry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:353` |
| 0.8% | 1.0ms | 0.0% | 0us | `parseJsoncNode` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1464` |
| 0.8% | 1.0ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:500` |
| 0.8% | 1.0ms | 0.0% | 0us | `jsoncTree` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1488` |
| 0.8% | 1.0ms | 0.8% | 1.0ms | `stringify` | `[native code]` |
| 0.8% | 1.0ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2662` |

## Function Details

### `copyDataProperties`
`[native code]` | Self: 43.0% (50.1ms) | Total: 43.0% (50.1ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `spawnSync`
`[native code]` | Self: 9.3% (10.8ms) | Total: 9.3% (10.8ms) | Samples: 9

**Called by:**
- `spawnSync` (9)

### `defineProperties`
`[native code]` | Self: 7.0% (8.1ms) | Total: 7.0% (8.1ms) | Samples: 1

**Called by:**
- `internal:streams/readable` (1)

### `renderedMarkdownText`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:220` | Self: 5.2% (6.1ms) | Total: 5.2% (6.1ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `/( ?)aidlcprobe(\d+)z( ?)/g`
`[native code]` | Self: 2.3% (2.7ms) | Total: 2.3% (2.7ms) | Samples: 2

**Called by:**
- `withoutMarkdownProbes` (2)

### `renameSync`
`[native code]` | Self: 2.2% (2.5ms) | Total: 4.4% (5.1ms) | Samples: 2

**Called by:**
- `renameSync` (2)
- `tryCreateOwnerStampedDir` (1)
- `replaceAtomically` (1)

**Calls:**
- `renameSync` (2)

### `readFileSync`
`[native code]` | Self: 2.0% (2.3ms) | Total: 4.0% (4.7ms) | Samples: 2

**Called by:**
- `readFileSync` (2)
- `utf8Text` (1)
- `memoryGuardPolicyDeclarations` (1)

**Calls:**
- `readFileSync` (2)

### `render`
`[native code]` | Self: 1.9% (2.3ms) | Total: 3.0% (3.5ms) | Samples: 2

**Called by:**
- `renderMarkdownTree` (3)

**Calls:**
- `text` (1)

### `toLocaleString`
`[native code]` | Self: 1.2% (1.5ms) | Total: 1.2% (1.5ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `readRegularFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `readUnreadSaid` (1)

### `parseCheckboxes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:3533` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `isFirstRunStageOfWorkflow` (1)

### `closeSync`
`[native code]` | Self: 1.2% (1.4ms) | Total: 2.5% (2.9ms) | Samples: 1

**Called by:**
- `transactActiveDirectiveTarget` (1)
- `closeSync` (1)

**Calls:**
- `closeSync` (1)

### `isPlainObject`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `withAgentNotes` (1)

### ``/`+ ?/g``
`[native code]` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `next` (1)

### `join`
`[native code]` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `statSync`
`[native code]` | Self: 1.2% (1.4ms) | Total: 2.4% (2.8ms) | Samples: 1

**Called by:**
- `knownActiveSpace` (1)
- `statSync` (1)

**Calls:**
- `statSync` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts` | Self: 1.2% (1.4ms) | Total: 1.2% (1.4ms) | Samples: 1

**Called by:**
- `map` (1)

### `explicitHarnessRoot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts` | Self: 1.1% (1.3ms) | Total: 1.1% (1.3ms) | Samples: 1

**Called by:**
- `resolveHarnessRoot` (1)

### `harnessDataPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` | Self: 1.1% (1.3ms) | Total: 1.1% (1.3ms) | Samples: 1

**Called by:**
- `readShippedHarnessData` (1)

### `html`
`[native code]` | Self: 1.1% (1.3ms) | Total: 1.1% (1.3ms) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `test`
`[native code]` | Self: 1.1% (1.2ms) | Total: 1.1% (1.2ms) | Samples: 1

**Called by:**
- `markdownHtmlKind` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `engineWorkflowSelection` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:865` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `exec`
`[native code]` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `/[\u0001-\u0004]/g`
`[native code]` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `clean` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` | Self: 1.0% (1.1ms) | Total: 1.0% (1.1ms) | Samples: 1

**Called by:**
- `findIndex` (1)

### `recordQuestionStep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts` | Self: 0.9% (1.0ms) | Total: 0.9% (1.0ms) | Samples: 1

**Called by:**
- `handleContinue` (1)

### `localeCompare`
`[native code]` | Self: 0.9% (1.0ms) | Total: 0.9% (1.0ms) | Samples: 1

**Called by:**
- `sort` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` | Self: 0.9% (1.0ms) | Total: 0.9% (1.0ms) | Samples: 1

**Called by:**
- `activeDirectiveMarkerPath` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:961` | Self: 0.8% (1.0ms) | Total: 0.8% (1.0ms) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `parse`
`[native code]` | Self: 0.8% (1.0ms) | Total: 0.8% (1.0ms) | Samples: 1

**Called by:**
- `parseJsoncNode` (1)

### `stringify`
`[native code]` | Self: 0.8% (1.0ms) | Total: 0.8% (1.0ms) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `activeSpace`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:93` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `knownActiveSpace` (1)

### `jsoncTree`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1488` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `jsoncDocumentValue` (1)

**Calls:**
- `parseJsoncNode` (1)

### `findIndex`
`[native code]` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `cursorPastStage` (1)

**Calls:**
- `(anonymous)` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:677` | Self: 0.0% (0us) | Total: 6.5% (7.6ms) | Samples: 0

**Called by:**
- `markdownBlocks` (6)

**Calls:**
- `probeMarkdown` (2)
- `probeMarkdown` (2)
- `probeMarkdown` (1)
- `probeMarkdown` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1482` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `unreadDocumentsOnce` (1)

**Calls:**
- `unreadDocumentsNotice` (1)

### `readShippedHarnessData`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:1021` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `pluginsEnabled` (1)

**Calls:**
- `harnessDataPath` (1)

### `run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30501` | Self: 0.0% (0us) | Total: 48.6% (56.6ms) | Samples: 0

**Called by:**
- `(module)` (41)

**Calls:**
- `main` (40)
- `main` (1)

### `clean`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:163` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `text` (1)

**Calls:**
- `/[\u0001-\u0004]/g` (1)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:440` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `settle` (1)

### `activeDirectiveMarkerPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `markdownDefinedLabels`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:470` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `renderMarkdownTree` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `rulesContentEntries` (1)

**Calls:**
- `(anonymous)` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:786` | Self: 0.0% (0us) | Total: 1.1% (1.2ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `markdownHtmlKind` (1)

### `memoryGuardPolicyDeclarations`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39467` | Self: 0.0% (0us) | Total: 17.1% (19.9ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (12)

**Calls:**
- `memorySectionBody` (12)

### `loadScopeMapping`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `validScopes` (1)

**Calls:**
- `loadScopeMetadata` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:15327` | Self: 0.0% (0us) | Total: 1.2% (1.5ms) | Samples: 0

**Calls:**
- `toLocaleString` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `inspectContinuationCursor` (1)

**Calls:**
- `listIntents` (1)

### `parseJsoncNode`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1455` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `parseJsoncNode` (1)

**Calls:**
- `parse` (1)

### `unreadDocumentsOnce`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1486` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `(anonymous)` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29848` | Self: 0.0% (0us) | Total: 2.2% (2.6ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `writePrepared` (2)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:419` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `html` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `markdownFilesUnder` (1)

**Calls:**
- `localeCompare` (1)

### `replaceAtomically`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1926` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `writeFileAtomic` (1)

**Calls:**
- `renameSync` (1)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (1)

### `gitCommonDirOf`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-git.ts:167` | Self: 0.0% (0us) | Total: 5.0% (5.8ms) | Samples: 0

**Called by:**
- `mainCheckoutRepoName` (5)

**Calls:**
- `spawnSync` (5)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2632` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `withStepNotes` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:324` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `exec` (1)

### `writePrepared`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2978` | Self: 0.0% (0us) | Total: 2.2% (2.6ms) | Samples: 0

**Called by:**
- `handleContinue` (2)

**Calls:**
- `refreshActiveMemory` (2)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30495` | Self: 0.0% (0us) | Total: 48.6% (56.6ms) | Samples: 0

**Calls:**
- `run` (41)

### `markdownBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:556` | Self: 0.0% (0us) | Total: 18.4% (21.4ms) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (12)
- `withoutCommentBlocks` (1)

**Calls:**
- `classifyMarkdownLines` (6)
- `classifyMarkdownLines` (2)
- `classifyMarkdownLines` (2)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

### `rulesContentEntries`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts:116` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `map` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29697` | Self: 0.0% (0us) | Total: 3.2% (3.7ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `retiredGuardPolicyNotice` (3)

### `readRuleBundle`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts:408` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `withoutCommentBlocks` (1)

### `advanceContinuationCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:10493` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `handleContinue` (2)

**Calls:**
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirectiveTarget` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29708` | Self: 0.0% (0us) | Total: 7.8% (9.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (7)

**Calls:**
- `buildRunStageDirective` (3)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `readUnreadSaid`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-knowledge.ts:3435` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `unreadDocumentsNotice` (1)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `renderMarkdownTree`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:168` | Self: 0.0% (0us) | Total: 3.0% (3.5ms) | Samples: 0

**Called by:**
- `probeMarkdown` (2)
- `markdownDefinedLabels` (1)

**Calls:**
- `render` (3)

### `parseJsoncNode`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1464` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `jsoncTree` (1)

**Calls:**
- `parseJsoncNode` (1)

### `resolveHarnessRoot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1680` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `resolveHarnessPath` (1)

**Calls:**
- `explicitHarnessRoot` (1)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:549` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `activeMemoryCopyDrift` (1)

### `inspectContinuationCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:10440` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `refreshActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:517` | Self: 0.0% (0us) | Total: 2.2% (2.6ms) | Samples: 0

**Called by:**
- `refreshActiveMemory` (2)

**Calls:**
- `writeActiveMemoryCopy` (1)
- `writeActiveMemoryCopy` (1)

### `readIntentRegistry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readListedIntents` (1)

### `text`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:190` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `render` (1)

**Calls:**
- `clean` (1)

### `unreadDocumentsNotice`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-knowledge.ts:3457` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `readUnreadSaid` (1)

### `kiroLeadBrief`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1390` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `withStepNotes` (1)

**Calls:**
- `stateFilePath` (1)

### `jsoncDocumentValue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-distribution.ts:1506` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `registryList` (1)

**Calls:**
- `jsoncTree` (1)

### `resolveGuardPolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39564` | Self: 0.0% (0us) | Total: 18.1% (21.1ms) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (10)
- `retiredGuardPolicyNotice` (3)

**Calls:**
- `memoryGuardPolicyDeclarations` (12)
- `memoryGuardPolicyDeclarations` (1)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `markdownProbes` (2)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `loadGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-graph.ts:1444` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `nodeForSlug` (1)

**Calls:**
- `loadStageGraph` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:495` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `utf8Text` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2662` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `stringify` (1)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:447` | Self: 0.0% (0us) | Total: 1.9% (2.3ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (2)

**Calls:**
- `renderMarkdownTree` (2)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `acquireReapClaim` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:784` | Self: 0.0% (0us) | Total: 6.5% (7.6ms) | Samples: 0

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `withoutMarkdownProbes` (1)
- `renderedMarkdownText` (1)

### `readListedIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:364` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `readIntentRegistry` (1)

**Calls:**
- `registryList` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 7.0% (8.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `readActiveDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `activeDirectiveMarkerPath` (1)

### `loadStageGraphAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35915` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `stageGraphPath` (1)

### `loadScopeMetadata`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36210` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `pluginsEnabled` (1)

### `main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30233` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `engineWorkflowSelection` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13982` | Self: 0.0% (0us) | Total: 3.3% (3.9ms) | Samples: 0

**Called by:**
- `handleContinue` (3)

**Calls:**
- `guardPolicyAcceptsChanges` (3)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9087` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `advanceContinuationCursor` (1)

**Calls:**
- `acquireOwnerStampedLockFor` (1)

### `settle`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:432` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `probeMarkdown` (1)

**Calls:**
- `neutral` (1)

### `resolveHarnessPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1696` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `stageGraphPath` (1)

**Calls:**
- `resolveHarnessRoot` (1)

### `withWorkspaceSourceStateCache`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:24435` | Self: 0.0% (0us) | Total: 47.5% (55.3ms) | Samples: 0

**Called by:**
- `main` (40)

**Calls:**
- `(anonymous)` (40)

### `withoutCommentBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:1086` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `readRuleBundle` (1)

**Calls:**
- `markdownBlocks` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29666` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `steeringRouteHash` (1)

### `retiredGuardPolicyNotice`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:26315` | Self: 0.0% (0us) | Total: 3.2% (3.7ms) | Samples: 0

**Called by:**
- `handleContinue` (3)

**Calls:**
- `resolveGuardPolicy` (3)

### `stateFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:2092` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `kiroLeadBrief` (1)

**Calls:**
- `resolveRecordDir` (1)

### `subgraphForScope`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-graph.ts:1713` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `steeringRouteHash` (1)

**Calls:**
- `validScopes` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2602` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `transportRunStage` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13763` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `cursorPastStage` (1)

### `validScopes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:36320` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `subgraphForScope` (1)

**Calls:**
- `loadScopeMapping` (1)

### `shippedInlineContextEntries`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-inline-context.ts:423` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `inlineContextEntries` (1)

**Calls:**
- `markdownFilesUnder` (1)

### `next`
`[native code]` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- ``/`+ ?/g`` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30425` | Self: 0.0% (0us) | Total: 47.5% (55.3ms) | Samples: 0

**Called by:**
- `withWorkspaceSourceStateCache` (40)

**Calls:**
- `handleContinue` (9)
- `handleContinue` (7)
- `handleContinue` (7)
- `handleContinue` (5)
- `handleContinue` (3)
- `handleContinue` (2)
- `handleContinue` (2)
- `handleContinue` (1)
- `handleContinue` (1)
- `handleContinue` (1)
- `handleContinue` (1)
- `handleContinue` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29803` | Self: 0.0% (0us) | Total: 10.2% (11.9ms) | Samples: 0

**Called by:**
- `(anonymous)` (9)

**Calls:**
- `prepareEmission` (4)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2402` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `unreadDocumentsOnce` (1)

### `inlineContextEntries`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13575` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `inlineContextRoster` (1)

**Calls:**
- `shippedInlineContextEntries` (1)

### `refreshActiveMemory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:582` | Self: 0.0% (0us) | Total: 2.2% (2.6ms) | Samples: 0

**Called by:**
- `writePrepared` (2)

**Calls:**
- `refreshActiveMemoryCopy` (2)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:1864` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (1)

**Calls:**
- `activeSpace` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1236` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `renameSync` (1)

### `codekbCtxFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13172` | Self: 0.0% (0us) | Total: 5.0% (5.8ms) | Samples: 0

**Called by:**
- `handleContinue` (5)

**Calls:**
- `codekbRepoName` (5)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:354` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `next` (1)

### `memoryGuardPolicyDeclarations`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39465` | Self: 0.0% (0us) | Total: 0.9% (1.1ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)

**Calls:**
- `readFileSync` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29661` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `nodeForSlug` (1)

### `nodeForSlug`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14956` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `loadGraph` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 7.0% (8.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 9.3% (10.8ms) | Samples: 0

**Called by:**
- `gitCommonDirOf` (5)
- `levelDue` (4)

**Calls:**
- `spawnSync` (9)

### `guardPolicyAcceptsChanges`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:39625` | Self: 0.0% (0us) | Total: 14.9% (17.3ms) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (7)
- `buildRunStageDirective` (3)

**Calls:**
- `resolveGuardPolicy` (10)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:418` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (2)

**Calls:**
- `markdownProbes` (2)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:9131` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `advanceContinuationCursor` (1)

**Calls:**
- `closeSync` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29702` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `inspectContinuationCursor` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29694` | Self: 0.0% (0us) | Total: 11.5% (13.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (7)

**Calls:**
- `projectStageValidityAdvisory` (7)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29847` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `recordQuestionStep` (1)

### `withAgentNotes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-directive.ts:2181` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `isPlainObject` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:679` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `join` (1)
- `markdownDefinedLabels` (1)

### `engineWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30131` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `neutral`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:425` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `settle` (1)

**Calls:**
- `withoutMarkdownProbes` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14021` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `isFirstRunStageOfWorkflow` (1)

### `withStepNotes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1374` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `kiroLeadBrief` (1)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29715` | Self: 0.0% (0us) | Total: 5.0% (5.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (5)

**Calls:**
- `codekbCtxFor` (5)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:565` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `writeFileAtomic` (1)

### `codekbRepoName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:4331` | Self: 0.0% (0us) | Total: 5.0% (5.8ms) | Samples: 0

**Called by:**
- `codekbCtxFor` (5)

**Calls:**
- `mainCheckoutRepoName` (5)

### `markdownFilesUnder`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-inline-context.ts:59` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `shippedInlineContextEntries` (1)

**Calls:**
- `sort` (1)

### `visibleMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:999` | Self: 0.0% (0us) | Total: 17.1% (19.9ms) | Samples: 0

**Called by:**
- `memorySectionBody` (12)

**Calls:**
- `markdownBlocks` (12)

### `markdownProbes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:319` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `probeMarkdown` (2)

**Calls:**
- `forEach` (2)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2596` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `withAgentNotes` (1)

### `cursorPastStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:37619` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `findIndex` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13790` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `inlineContextRoster` (1)

### `activeMemoryCopyDrift`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:495` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `filter` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 7.0% (8.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `loadStageGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `loadGraph` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `projectStageValidityAdvisory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:1523` | Self: 0.0% (0us) | Total: 11.5% (13.4ms) | Samples: 0

**Called by:**
- `handleContinue` (7)

**Calls:**
- `guardPolicyAcceptsChanges` (7)

### `levelDue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-unit-teams.ts:1041` | Self: 0.0% (0us) | Total: 4.2% (5.0ms) | Samples: 0

**Called by:**
- `levelOfferNote` (4)

**Calls:**
- `spawnSync` (4)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29635` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `readActiveDirectiveMarker` (1)

### `isFirstRunStageOfWorkflow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:12896` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `parseCheckboxes` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13792` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `rulesContentEntries` (1)

### `utf8Text`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-includes.ts:469` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `readFileSync` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:2435` | Self: 0.0% (0us) | Total: 4.2% (5.0ms) | Samples: 0

**Called by:**
- `handleContinue` (4)

**Calls:**
- `levelOfferNote` (4)

### `acquireOwnerStampedLockFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `create` (1)

### `memorySectionBody`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:38699` | Self: 0.0% (0us) | Total: 17.1% (19.9ms) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (12)

**Calls:**
- `visibleMarkdownLines` (12)

### `handleContinue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:29818` | Self: 0.0% (0us) | Total: 2.3% (2.6ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `advanceContinuationCursor` (2)

### `main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:30419` | Self: 0.0% (0us) | Total: 47.5% (55.3ms) | Samples: 0

**Called by:**
- `run` (40)

**Calls:**
- `withWorkspaceSourceStateCache` (40)

### `knownActiveSpace`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts:1759` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `activeSpace` (1)

**Calls:**
- `statSync` (1)

### `inlineContextRoster`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:13656` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `inlineContextEntries` (1)

### `registryList`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:334` | Self: 0.0% (0us) | Total: 0.8% (1.0ms) | Samples: 0

**Called by:**
- `readListedIntents` (1)

**Calls:**
- `jsoncDocumentValue` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `activeMemoryCopyDrift` (1)

**Calls:**
- `(anonymous)` (1)

### `resolveRecordDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `stateFilePath` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `transportRunStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14768` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `readRuleBundle` (1)

### `pluginsEnabled`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:1266` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `readShippedHarnessData` (1)

### `anonymous`
`[native code]` | Self: 0.0% (0us) | Total: 28.0% (32.7ms) | Samples: 0

**Called by:**
- `node:crypto` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/readable` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

### `withoutMarkdownProbes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:380` | Self: 0.0% (0us) | Total: 2.3% (2.7ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)
- `neutral` (1)

**Calls:**
- `/( ?)aidlcprobe(\d+)z( ?)/g` (2)

### `markdownHtmlKind`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts:494` | Self: 0.0% (0us) | Total: 1.1% (1.2ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `test` (1)

### `internal:streams/readable`
`internal:streams/readable:49` | Self: 0.0% (0us) | Total: 7.0% (8.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `defineProperties` (1)

### `levelOfferNote`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:11890` | Self: 0.0% (0us) | Total: 4.2% (5.0ms) | Samples: 0

**Called by:**
- `prepareEmission` (4)

**Calls:**
- `levelDue` (4)

### `mainCheckoutRepoName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:4268` | Self: 0.0% (0us) | Total: 5.0% (5.8ms) | Samples: 0

**Called by:**
- `codekbRepoName` (5)

**Calls:**
- `gitCommonDirOf` (5)

### `steeringRouteHash`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts:14636` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `handleContinue` (1)

**Calls:**
- `subgraphForScope` (1)

### `writeFileAtomic`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts:1953` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `replaceAtomically` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc.ts:787` | Self: 0.0% (0us) | Total: 43.0% (50.1ms) | Samples: 0

**Calls:**
- `copyDataProperties` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 7.0% (8.1ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `stageGraphPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts:35852` | Self: 0.0% (0us) | Total: 1.1% (1.3ms) | Samples: 0

**Called by:**
- `loadStageGraphAll` (1)

**Calls:**
- `resolveHarnessPath` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 81.3% | 94.7ms | `[native code]` |
| 7.2% | 8.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-markdown.ts` |
| 3.1% | 3.6ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-lib.ts` |
| 2.5% | 2.9ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-locks.ts` |
| 2.3% | 2.7ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-record-core.ts` |
| 1.2% | 1.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-steering.ts` |
| 1.1% | 1.3ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-runtime-paths.ts` |
| 0.9% | 1.0ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-copilot-1798575708785/.aidlc/tools/aidlc-orchestrate.ts` |
