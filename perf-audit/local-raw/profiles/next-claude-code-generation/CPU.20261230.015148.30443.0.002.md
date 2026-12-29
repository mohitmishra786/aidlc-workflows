# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 992.8ms | 730 | 1.0ms | 336 |

**Top 10:** `sleepSync` 81.6%, `performIteration` 5.1%, `spawnSync` 2.9%, `readFileSync` 1.1%, `anonymous` 0.9%, `(anonymous)` 0.5%, `openSync` 0.5%, `render` 0.3%, `Set` 0.2%, `writeFileSync` 0.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 81.6% | 810.2ms | 81.6% | 810.2ms | `sleepSync` | `[native code]` |
| 5.1% | 50.7ms | 5.1% | 50.7ms | `performIteration` | `[native code]` |
| 2.9% | 29.6ms | 2.9% | 29.6ms | `spawnSync` | `[native code]` |
| 1.1% | 11.1ms | 2.2% | 22.3ms | `readFileSync` | `[native code]` |
| 0.9% | 9.0ms | 3.6% | 36.1ms | `anonymous` | `[native code]` |
| 0.5% | 5.5ms | 0.5% | 5.5ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:852` |
| 0.5% | 5.0ms | 0.8% | 8.5ms | `openSync` | `[native code]` |
| 0.3% | 3.2ms | 0.3% | 3.2ms | `render` | `[native code]` |
| 0.2% | 2.9ms | 0.2% | 2.9ms | `Set` | `[native code]` |
| 0.2% | 2.6ms | 0.5% | 5.2ms | `writeFileSync` | `[native code]` |
| 0.2% | 2.5ms | 0.5% | 5.1ms | `mkdirSync` | `[native code]` |
| 0.2% | 2.5ms | 0.2% | 2.5ms | `decode` | `[native code]` |
| 0.2% | 2.4ms | 0.2% | 2.4ms | `rmSync` | `[native code]` |
| 0.2% | 2.4ms | 0.2% | 2.4ms | `localeCompare` | `[native code]` |
| 0.2% | 2.2ms | 0.2% | 2.2ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2214` |
| 0.1% | 1.5ms | 0.1% | 1.5ms | `visit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:398` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `Dir` | `node:fs:395` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `blockOf` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:819` |
| 0.1% | 1.4ms | 0.2% | 2.9ms | `readdirSync` | `[native code]` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `html` | `[native code]` |
| 0.1% | 1.4ms | 0.2% | 2.5ms | `exec` | `[native code]` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `reposCommitOffer` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit.ts` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `toLocaleString` | `[native code]` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `resolveConsumePaths` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `resolveCeremony` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39267` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `some` | `[native code]` |
| 0.1% | 1.3ms | 78.8% | 782.2ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2401` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `scalarField` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `readActiveDirectiveMarkerSnapshot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9009` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `parse` | `[native code]` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `normalizeCodeGenerationTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3186` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `takePersonsOwnLine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `loadGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1439` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `auditShards` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2648` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `freshReviewReceipts` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `replaceAtomically` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:918` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `checkOptionalStageValidity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` |
| 0.1% | 1.1ms | 0.2% | 2.5ms | `flatIntoArrayWithCallback` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `markdownBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `match` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:373` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^- \[[ xSR?-]\] (\S+)\s*\u2014\s*(EXECUTE\|SKIP)\b/gm` | `[native code]` |
| 0.1% | 1.0ms | 0.2% | 2.1ms | `lstatSync` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `neutral` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `clearTurnMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28017` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `renderMarkdownTree` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:211` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.2% | 2.0ms | `realpathSync` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `recordKeptEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 997us | 0.1% | 997us | `unitMajorWalkBeat` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 93.6% | 929.8ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30495` |
| 93.6% | 929.8ms | 0.0% | 0us | `run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30501` |
| 93.4% | 927.2ms | 0.0% | 0us | `handleNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15104` |
| 93.4% | 927.2ms | 0.0% | 0us | `main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30419` |
| 93.4% | 927.2ms | 0.0% | 0us | `withWorkspaceSourceStateCache` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24435` |
| 93.4% | 927.2ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30422` |
| 88.4% | 878.0ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18862` |
| 88.2% | 875.7ms | 0.0% | 0us | `emitRunStageForSlug` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:19609` |
| 88.2% | 875.7ms | 0.0% | 0us | `emitForSlug` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:24466` |
| 88.2% | 875.7ms | 0.0% | 0us | `emitPerUnitRunStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20724` |
| 81.6% | 810.2ms | 81.6% | 810.2ms | `sleepSync` | `[native code]` |
| 79.9% | 793.5ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3684` |
| 79.8% | 792.3ms | 0.0% | 0us | `withPlanApprovalRoute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3303` |
| 79.8% | 792.3ms | 0.0% | 0us | `routeCodeGenerationPlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1665` |
| 79.8% | 792.3ms | 0.0% | 0us | `routePlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3329` |
| 79.3% | 787.2ms | 0.0% | 0us | `readPlanApprovalRuntimeJson` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:5941` |
| 78.8% | 782.2ms | 0.1% | 1.3ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2401` |
| 63.2% | 628.2ms | 0.0% | 0us | `map` | `[native code]` |
| 63.0% | 626.0ms | 0.0% | 0us | `routedPlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1719` |
| 62.6% | 622.1ms | 0.0% | 0us | `reviewRequestAt` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:330` |
| 62.6% | 622.1ms | 0.0% | 0us | `targetState` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1587` |
| 32.0% | 318.1ms | 0.0% | 0us | `codeGenerationPlanReviewRequested` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:432` |
| 30.4% | 302.6ms | 0.0% | 0us | `planApprovalReviewRequested` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:459` |
| 16.6% | 165.1ms | 0.0% | 0us | `routedPlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1682` |
| 16.6% | 165.1ms | 0.0% | 0us | `readPlanApprovalAsk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:252` |
| 5.1% | 50.7ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1430` |
| 5.1% | 50.7ms | 5.1% | 50.7ms | `performIteration` | `[native code]` |
| 4.1% | 41.0ms | 0.0% | 0us | `writeActiveDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9392` |
| 4.1% | 41.0ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3727` |
| 3.6% | 36.1ms | 0.9% | 9.0ms | `anonymous` | `[native code]` |
| 3.4% | 34.5ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9104` |
| 3.3% | 33.0ms | 0.0% | 0us | `codeGenerationSourceFloorForPublication` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9316` |
| 3.3% | 33.0ms | 0.0% | 0us | `workspaceSourceFingerprint` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24712` |
| 3.3% | 33.0ms | 0.0% | 0us | `workspaceSourceStateUncached` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24475` |
| 3.3% | 33.0ms | 0.0% | 0us | `workspaceSourceState` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24464` |
| 3.3% | 33.0ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9578` |
| 3.3% | 33.0ms | 0.0% | 0us | `walkWorkspaceSource` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24575` |
| 3.0% | 30.5ms | 0.0% | 0us | `filesystemSourceIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24295` |
| 2.9% | 29.6ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 2.9% | 29.6ms | 2.9% | 29.6ms | `spawnSync` | `[native code]` |
| 2.9% | 29.3ms | 0.0% | 0us | `keep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:423` |
| 2.9% | 29.3ms | 0.0% | 0us | `changeTimeMoves` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:227` |
| 2.2% | 22.3ms | 1.1% | 11.1ms | `readFileSync` | `[native code]` |
| 2.1% | 21.7ms | 0.0% | 0us | `markdownBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:556` |
| 2.1% | 21.4ms | 0.0% | 0us | `memorySectionBody` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:38699` |
| 2.1% | 21.4ms | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39467` |
| 2.1% | 21.4ms | 0.0% | 0us | `resolveGuardPolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39564` |
| 2.1% | 21.4ms | 0.0% | 0us | `visibleMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:999` |
| 2.1% | 21.0ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3692` |
| 1.8% | 18.5ms | 0.0% | 0us | `levelDue` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit-teams.ts:1041` |
| 1.7% | 17.3ms | 0.0% | 0us | `settleGuardPolicyConflict` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-guard-switch.ts:229` |
| 1.7% | 17.3ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16704` |
| 1.5% | 15.0ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2527` |
| 1.5% | 15.0ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-guard-switch.ts:231` |
| 1.1% | 11.0ms | 0.0% | 0us | `codekbCtxFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13172` |
| 1.1% | 11.0ms | 0.0% | 0us | `codekbRepoName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:4331` |
| 1.1% | 11.0ms | 0.0% | 0us | `mainCheckoutRepoName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:4268` |
| 1.1% | 11.0ms | 0.0% | 0us | `gitCommonDirOf` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-git.ts:167` |
| 0.9% | 9.8ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:677` |
| 0.9% | 9.5ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2435` |
| 0.9% | 9.5ms | 0.0% | 0us | `levelOfferNote` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11890` |
| 0.9% | 9.0ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.9% | 9.0ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.9% | 9.0ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.9% | 9.0ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.9% | 9.0ms | 0.0% | 0us | `levelOfferAsk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11800` |
| 0.9% | 9.0ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16965` |
| 0.8% | 8.5ms | 0.5% | 5.0ms | `openSync` | `[native code]` |
| 0.8% | 8.0ms | 0.0% | 0us | `sort` | `[native code]` |
| 0.7% | 7.5ms | 0.0% | 0us | `visit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:402` |
| 0.7% | 7.2ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3936` |
| 0.6% | 6.5ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3829` |
| 0.6% | 6.5ms | 0.0% | 0us | `prepareRecordFolders` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12594` |
| 0.6% | 6.4ms | 0.0% | 0us | `filter` | `[native code]` |
| 0.6% | 6.1ms | 0.0% | 0us | `refreshActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:517` |
| 0.6% | 6.1ms | 0.0% | 0us | `writePrepared` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2978` |
| 0.6% | 6.1ms | 0.0% | 0us | `refreshActiveMemory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:582` |
| 0.5% | 5.5ms | 0.5% | 5.5ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:852` |
| 0.5% | 5.5ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:852` |
| 0.5% | 5.3ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18147` |
| 0.5% | 5.2ms | 0.2% | 2.6ms | `writeFileSync` | `[native code]` |
| 0.5% | 5.1ms | 0.2% | 2.5ms | `mkdirSync` | `[native code]` |
| 0.5% | 5.1ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2602` |
| 0.5% | 4.9ms | 0.0% | 0us | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2386` |
| 0.4% | 4.7ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:447` |
| 0.4% | 4.5ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:17023` |
| 0.4% | 4.0ms | 0.0% | 0us | `guardPolicyAcceptsChanges` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39625` |
| 0.4% | 4.0ms | 0.0% | 0us | `projectStageValidityAdvisory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1523` |
| 0.3% | 3.9ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1677` |
| 0.3% | 3.6ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16768` |
| 0.3% | 3.6ms | 0.0% | 0us | `retiredGuardPolicyNotice` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:26315` |
| 0.3% | 3.6ms | 0.0% | 0us | `settle` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:432` |
| 0.3% | 3.6ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:440` |
| 0.3% | 3.5ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:560` |
| 0.3% | 3.2ms | 0.0% | 0us | `renderMarkdownTree` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:168` |
| 0.3% | 3.2ms | 0.3% | 3.2ms | `render` | `[native code]` |
| 0.2% | 2.9ms | 0.2% | 2.9ms | `Set` | `[native code]` |
| 0.2% | 2.9ms | 0.1% | 1.4ms | `readdirSync` | `[native code]` |
| 0.2% | 2.7ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2596` |
| 0.2% | 2.7ms | 0.0% | 0us | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2226` |
| 0.2% | 2.6ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1658` |
| 0.2% | 2.6ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9087` |
| 0.2% | 2.6ms | 0.0% | 0us | `writeOwnerStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:970` |
| 0.2% | 2.6ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1233` |
| 0.2% | 2.5ms | 0.1% | 1.1ms | `flatIntoArrayWithCallback` | `[native code]` |
| 0.2% | 2.5ms | 0.0% | 0us | `filesystemSourceIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24289` |
| 0.2% | 2.5ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8644` |
| 0.2% | 2.5ms | 0.0% | 0us | `copiedText` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:480` |
| 0.2% | 2.5ms | 0.0% | 0us | `utf8Text` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:469` |
| 0.2% | 2.5ms | 0.2% | 2.5ms | `decode` | `[native code]` |
| 0.2% | 2.5ms | 0.0% | 0us | `neutral` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:425` |
| 0.2% | 2.5ms | 0.0% | 0us | `transactActiveDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9040` |
| 0.2% | 2.5ms | 0.0% | 0us | `activeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:116` |
| 0.2% | 2.5ms | 0.0% | 0us | `readActiveIntentCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:57` |
| 0.2% | 2.5ms | 0.1% | 1.4ms | `exec` | `[native code]` |
| 0.2% | 2.4ms | 0.0% | 0us | `readIssuedDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9842` |
| 0.2% | 2.4ms | 0.0% | 0us | `codeGenerationAuthority` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3407` |
| 0.2% | 2.4ms | 0.0% | 0us | `intentIdFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1460` |
| 0.2% | 2.4ms | 0.0% | 0us | `readActiveDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9809` |
| 0.2% | 2.4ms | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8993` |
| 0.2% | 2.4ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1606` |
| 0.2% | 2.4ms | 0.0% | 0us | `releaseOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1573` |
| 0.2% | 2.4ms | 0.2% | 2.4ms | `rmSync` | `[native code]` |
| 0.2% | 2.4ms | 0.0% | 0us | `releaseReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1431` |
| 0.2% | 2.4ms | 0.0% | 0us | `directiveLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12690` |
| 0.2% | 2.4ms | 0.0% | 0us | `directiveLimitFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1298` |
| 0.2% | 2.4ms | 0.0% | 0us | `discoverProjectHarnesses` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:417` |
| 0.2% | 2.4ms | 0.0% | 0us | `steeringTextTargetBytes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14167` |
| 0.2% | 2.4ms | 0.0% | 0us | `harnessDirectiveLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1336` |
| 0.2% | 2.4ms | 0.0% | 0us | `transportRunStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14817` |
| 0.2% | 2.4ms | 0.0% | 0us | `directiveMaxBytes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12699` |
| 0.2% | 2.4ms | 0.2% | 2.4ms | `localeCompare` | `[native code]` |
| 0.2% | 2.3ms | 0.0% | 0us | `activeSpace` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:93` |
| 0.2% | 2.3ms | 0.0% | 0us | `resolveRecordDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:145` |
| 0.2% | 2.3ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:1864` |
| 0.2% | 2.3ms | 0.0% | 0us | `readAuditShardEvents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2987` |
| 0.2% | 2.3ms | 0.0% | 0us | `evaluateCodeGenerationApprovalOf` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:6357` |
| 0.2% | 2.2ms | 0.0% | 0us | `copiedText` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:482` |
| 0.2% | 2.2ms | 0.0% | 0us | `agentRules` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:105` |
| 0.2% | 2.2ms | 0.0% | 0us | `installedAgentRules` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:116` |
| 0.2% | 2.2ms | 0.0% | 0us | `emitForSlug` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:24437` |
| 0.2% | 2.2ms | 0.2% | 2.2ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2214` |
| 0.2% | 2.1ms | 0.1% | 1.0ms | `lstatSync` | `[native code]` |
| 0.2% | 2.0ms | 0.1% | 1.0ms | `realpathSync` | `[native code]` |
| 0.1% | 1.5ms | 0.0% | 0us | `locateMarkdownProbes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:406` |
| 0.1% | 1.5ms | 0.1% | 1.5ms | `visit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:398` |
| 0.1% | 1.5ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-stage-schema.ts:221` |
| 0.1% | 1.4ms | 0.0% | 0us | `walk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:23837` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `Dir` | `node:fs:395` |
| 0.1% | 1.4ms | 0.0% | 0us | `opendirSync` | `node:fs:369` |
| 0.1% | 1.4ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:832` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `blockOf` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:819` |
| 0.1% | 1.4ms | 0.0% | 0us | `resolveHarnessPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1696` |
| 0.1% | 1.4ms | 0.0% | 0us | `hooksOffStop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1656` |
| 0.1% | 1.4ms | 0.0% | 0us | `readShippedHarnessData` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1021` |
| 0.1% | 1.4ms | 0.0% | 0us | `probeMarkdown` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:443` |
| 0.1% | 1.4ms | 0.0% | 0us | `readHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:911` |
| 0.1% | 1.4ms | 0.0% | 0us | `resolveHarnessRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1661` |
| 0.1% | 1.4ms | 0.0% | 0us | `harnessDataPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1013` |
| 0.1% | 1.4ms | 0.0% | 0us | `main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30368` |
| 0.1% | 1.4ms | 0.0% | 0us | `hookActivation` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:27521` |
| 0.1% | 1.4ms | 0.0% | 0us | `runtimeHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1069` |
| 0.1% | 1.4ms | 0.0% | 0us | `earlierPlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3947` |
| 0.1% | 1.4ms | 0.0% | 0us | `targetState` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1588` |
| 0.1% | 1.4ms | 0.0% | 0us | `codeGenerationContinuation` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4029` |
| 0.1% | 1.4ms | 0.0% | 0us | `unpublishedStepBase` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3371` |
| 0.1% | 1.4ms | 0.0% | 0us | `listIntentDirs` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:251` |
| 0.1% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4089` |
| 0.1% | 1.4ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:501` |
| 0.1% | 1.4ms | 0.0% | 0us | `withoutCommentBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:1086` |
| 0.1% | 1.4ms | 0.0% | 0us | `transportRunStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14768` |
| 0.1% | 1.4ms | 0.0% | 0us | `readRuleBundle` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-steering.ts:408` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `html` | `[native code]` |
| 0.1% | 1.4ms | 0.0% | 0us | `aidlcHookRegistrations` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:225` |
| 0.1% | 1.4ms | 0.0% | 0us | `briefHandedByTool` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:2080` |
| 0.1% | 1.4ms | 0.0% | 0us | `aidlcDispatcherTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:127` |
| 0.1% | 1.4ms | 0.0% | 0us | `withAgentNotes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2211` |
| 0.1% | 1.4ms | 0.0% | 0us | `briefHandedAtStart` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:2061` |
| 0.1% | 1.4ms | 0.0% | 0us | `developerBriefSentence` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:1872` |
| 0.1% | 1.4ms | 0.0% | 0us | `aidlcHookTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:153` |
| 0.1% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:233` |
| 0.1% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:229` |
| 0.1% | 1.4ms | 0.0% | 0us | `freshActiveDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9172` |
| 0.1% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9567` |
| 0.1% | 1.4ms | 0.0% | 0us | `installedHarnessNameForTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:10406` |
| 0.1% | 1.4ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:1871` |
| 0.1% | 1.4ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8627` |
| 0.1% | 1.4ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9146` |
| 0.1% | 1.4ms | 0.0% | 0us | `reposCommitAsk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11823` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `reposCommitOffer` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit.ts` |
| 0.1% | 1.4ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18854` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `toLocaleString` | `[native code]` |
| 0.1% | 1.3ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15327` |
| 0.1% | 1.3ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13766` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `resolveConsumePaths` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.3ms | 0.0% | 0us | `resolveConsumes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13343` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `resolveCeremony` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39267` |
| 0.1% | 1.3ms | 0.0% | 0us | `summaryConfirmationOwed` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:13950` |
| 0.1% | 1.3ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13797` |
| 0.1% | 1.3ms | 0.0% | 0us | `switchOffNotices` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts:645` |
| 0.1% | 1.3ms | 0.0% | 0us | `switchOffNoticesOnce` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1366` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts` |
| 0.1% | 1.3ms | 0.0% | 0us | `switchesOff` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts:147` |
| 0.1% | 1.3ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2393` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` |
| 0.1% | 1.3ms | 0.0% | 0us | `withAgentNotes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2203` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `some` | `[native code]` |
| 0.1% | 1.3ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:676` |
| 0.1% | 1.3ms | 0.0% | 0us | `loadScopeMetadata` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36209` |
| 0.1% | 1.3ms | 0.0% | 0us | `scopeGuardPolicyDefault` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39501` |
| 0.1% | 1.3ms | 0.0% | 0us | `resolveGuardPolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39543` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `scalarField` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.3ms | 0.0% | 0us | `loadScopeMetadataAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36051` |
| 0.1% | 1.3ms | 0.0% | 0us | `loadScopeMapping` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36268` |
| 0.1% | 1.3ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:564` |
| 0.1% | 1.2ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2502` |
| 0.1% | 1.2ms | 0.0% | 0us | `acquireAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1840` |
| 0.1% | 1.2ms | 0.0% | 0us | `acquireOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1625` |
| 0.1% | 1.2ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1227` |
| 0.1% | 1.2ms | 0.0% | 0us | `settleBuiltPlanReviews` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:3136` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `readActiveDirectiveMarkerSnapshot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9009` |
| 0.1% | 1.2ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3833` |
| 0.1% | 1.2ms | 0.0% | 0us | `inspectStageValidity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-validity.ts:1084` |
| 0.1% | 1.2ms | 0.0% | 0us | `loadStageGraphAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:35932` |
| 0.1% | 1.2ms | 0.0% | 0us | `loadStageGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:35909` |
| 0.1% | 1.2ms | 0.0% | 0us | `loadGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1444` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `parse` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 0us | `projectStageValidityAdvisory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1522` |
| 0.1% | 1.2ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:549` |
| 0.1% | 1.2ms | 0.0% | 0us | `activeMemoryCopyDrift` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:497` |
| 0.1% | 1.2ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:497` |
| 0.1% | 1.2ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15824` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `normalizeCodeGenerationTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3186` |
| 0.1% | 1.2ms | 0.0% | 0us | `targetState` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1586` |
| 0.1% | 1.2ms | 0.0% | 0us | `codeGenerationAuthority` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3478` |
| 0.1% | 1.2ms | 0.0% | 0us | `codeGenerationTargetId` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3194` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `takePersonsOwnLine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.2ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1655` |
| 0.1% | 1.2ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1385` |
| 0.1% | 1.2ms | 0.0% | 0us | `subgraphForScope` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1724` |
| 0.1% | 1.2ms | 0.0% | 0us | `transportRunStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14906` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `loadGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1439` |
| 0.1% | 1.2ms | 0.0% | 0us | `steeringRouteHash` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14636` |
| 0.1% | 1.2ms | 0.0% | 0us | `steeringTokenPayload` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14605` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `auditShards` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2648` |
| 0.1% | 1.2ms | 0.0% | 0us | `targetState` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1601` |
| 0.1% | 1.2ms | 0.0% | 0us | `latestMainWorkflowStageRunFloorForProject` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:34298` |
| 0.1% | 1.2ms | 0.0% | 0us | `rejectionRevision` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1531` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 1.2ms | 0.0% | 0us | `stageReviewStep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20055` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `freshReviewReceipts` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.2ms | 0.0% | 0us | `markEngineTouch` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28108` |
| 0.1% | 1.2ms | 0.0% | 0us | `docsRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:161` |
| 0.1% | 1.2ms | 0.0% | 0us | `touchEngineMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4315` |
| 0.1% | 1.2ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15865` |
| 0.1% | 1.2ms | 0.0% | 0us | `touchTurnMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:27985` |
| 0.1% | 1.2ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:784` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 0us | `withoutMarkdownProbes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:380` |
| 0.1% | 1.1ms | 0.0% | 0us | `withBuiltPlanReviewRoute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3441` |
| 0.1% | 1.1ms | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9006` |
| 0.1% | 1.1ms | 0.0% | 0us | `withBuiltPlanReviews` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:3105` |
| 0.1% | 1.1ms | 0.0% | 0us | `keep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:437` |
| 0.1% | 1.1ms | 0.0% | 0us | `writeFileAtomic` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1953` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `replaceAtomically` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:918` |
| 0.1% | 1.1ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2655` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `checkOptionalStageValidity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` |
| 0.1% | 1.1ms | 0.0% | 0us | `validateDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2308` |
| 0.1% | 1.1ms | 0.0% | 0us | `isReadOnlyNextArgv` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1689` |
| 0.1% | 1.1ms | 0.0% | 0us | `main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30276` |
| 0.1% | 1.1ms | 0.0% | 0us | `splitFlagShapedArguments` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:38967` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `markdownBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 1.1ms | 0.0% | 0us | `questionsFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-questions.ts:476` |
| 0.1% | 1.1ms | 0.0% | 0us | `recordQuestionStep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4012` |
| 0.1% | 1.1ms | 0.0% | 0us | `emit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3935` |
| 0.1% | 1.1ms | 0.0% | 0us | `auditShardName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2508` |
| 0.1% | 1.1ms | 0.0% | 0us | `cloneIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2426` |
| 0.1% | 1.1ms | 0.0% | 0us | `auditFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2254` |
| 0.1% | 1.1ms | 0.0% | 0us | `noteQuestionsFile` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-questions.ts:642` |
| 0.1% | 1.1ms | 0.0% | 0us | `getField` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:3483` |
| 0.1% | 1.1ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16976` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `match` | `[native code]` |
| 0.1% | 1.1ms | 0.0% | 0us | `routedPlanApproval` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1705` |
| 0.1% | 1.1ms | 0.0% | 0us | `stateFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2092` |
| 0.1% | 1.1ms | 0.0% | 0us | `planApprovalSettingFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1992` |
| 0.1% | 1.1ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:505` |
| 0.1% | 1.1ms | 0.0% | 0us | `withMarkdownProbes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:370` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:373` |
| 0.1% | 1.0ms | 0.0% | 0us | `effectivePlanAction` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37479` |
| 0.1% | 1.0ms | 0.0% | 0us | `narrateSpecialistStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4226` |
| 0.1% | 1.0ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37514` |
| 0.1% | 1.0ms | 0.0% | 0us | `runs` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37502` |
| 0.1% | 1.0ms | 0.0% | 0us | `stageOfPlan` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:27963` |
| 0.1% | 1.0ms | 0.0% | 0us | `parseStateStageSuffixes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37838` |
| 0.1% | 1.0ms | 0.0% | 0us | `buildRunStageDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14046` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^- \[[ xSR?-]\] (\S+)\s*\u2014\s*(EXECUTE\|SKIP)\b/gm` | `[native code]` |
| 0.1% | 1.0ms | 0.0% | 0us | `startsWithShebang` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:408` |
| 0.1% | 1.0ms | 0.0% | 0us | `walk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24260` |
| 0.1% | 1.0ms | 0.0% | 0us | `fileStartsWithShebang` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:99` |
| 0.1% | 1.0ms | 0.0% | 0us | `assertNoSymlinkInChainOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2126` |
| 0.1% | 1.0ms | 0.0% | 0us | `broughtFileNames` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-brought-files.ts:890` |
| 0.1% | 1.0ms | 0.0% | 0us | `prepareEmission` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2529` |
| 0.1% | 1.0ms | 0.0% | 0us | `auditShards` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2664` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `neutral` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `markdownDefinedLabels` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:470` |
| 0.1% | 1.0ms | 0.0% | 0us | `classifyMarkdownLines` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:679` |
| 0.1% | 1.0ms | 0.0% | 0us | `markTurnEnd` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28057` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `clearTurnMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28017` |
| 0.1% | 1.0ms | 0.0% | 0us | `writePrepared` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2992` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `renderMarkdownTree` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:211` |
| 0.1% | 1.0ms | 0.0% | 0us | `releaseAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1865` |
| 0.1% | 1.0ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2532` |
| 0.1% | 1.0ms | 0.0% | 0us | `releaseAuditReceipt` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1787` |
| 0.1% | 1.0ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18595` |
| 0.1% | 1.0ms | 0.0% | 0us | `addedStagesPassedOver` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37759` |
| 0.1% | 1.0ms | 0.0% | 0us | `stagesPassedOverJustNow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37689` |
| 0.1% | 1.0ms | 0.0% | 0us | `stagesOwedBehindCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37781` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `owedJumpBack` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37798` |
| 0.1% | 1.0ms | 0.0% | 0us | `codeGenerationFinishedUnderPlanContract` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4218` |
| 0.1% | 1.0ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8617` |
| 0.1% | 1.0ms | 0.0% | 0us | `stageLevelReviewClass` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20032` |
| 0.1% | 1.0ms | 0.0% | 0us | `stageReviewStep` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20053` |
| 0.1% | 1.0ms | 0.0% | 0us | `codeGenerationFinishedBuild` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:446` |
| 0.1% | 1.0ms | 0.0% | 0us | `codeGenerationBuildFinishes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:455` |
| 0.1% | 1.0ms | 0.0% | 0us | `planEndsOwed` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11176` |
| 0.1% | 1.0ms | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16909` |
| 0.1% | 1.0ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:500` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `recordKeptEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `homesOnDisk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11152` |
| 0.1% | 1.0ms | 0.0% | 0us | `readIntentRegistry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:354` |
| 0.1% | 997us | 0.0% | 0us | `openStageQuestion` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:5040` |
| 0.1% | 997us | 0.0% | 0us | `unitMajorStopStage` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:5001` |
| 0.1% | 997us | 0.0% | 0us | `routeNext` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18296` |
| 0.1% | 997us | 0.1% | 997us | `unitMajorWalkBeat` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |

## Function Details

### `sleepSync`
`[native code]` | Self: 81.6% (810.2ms) | Total: 81.6% (810.2ms) | Samples: 635

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (612)
- `changeTimeMoves` (23)

### `performIteration`
`[native code]` | Self: 5.1% (50.7ms) | Total: 5.1% (50.7ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `spawnSync`
`[native code]` | Self: 2.9% (29.6ms) | Total: 2.9% (29.6ms) | Samples: 24

**Called by:**
- `spawnSync` (24)

### `readFileSync`
`[native code]` | Self: 1.1% (11.1ms) | Total: 2.2% (22.3ms) | Samples: 9

**Called by:**
- `readFileSync` (9)
- `activeSpace` (2)
- `agentRules` (2)
- `readActiveIntentCursor` (2)
- `readHarnessName` (1)
- `installedHarnessNameForTarget` (1)
- `cloneIdentity` (1)

**Calls:**
- `readFileSync` (9)

### `anonymous`
`[native code]` | Self: 0.9% (9.0ms) | Total: 3.6% (36.1ms) | Samples: 1

**Called by:**
- `node:crypto` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:852` | Self: 0.5% (5.5ms) | Total: 0.5% (5.5ms) | Samples: 1

**Called by:**
- `sort` (1)

### `openSync`
`[native code]` | Self: 0.5% (5.0ms) | Total: 0.8% (8.5ms) | Samples: 4

**Called by:**
- `openSync` (3)
- `readRegularFileNoFollowOrThrow` (2)
- `fileStartsWithShebang` (1)
- `readActiveDirectiveMarkerSnapshot` (1)

**Calls:**
- `openSync` (3)

### `render`
`[native code]` | Self: 0.3% (3.2ms) | Total: 0.3% (3.2ms) | Samples: 3

**Called by:**
- `renderMarkdownTree` (3)

### `Set`
`[native code]` | Self: 0.2% (2.9ms) | Total: 0.2% (2.9ms) | Samples: 2

**Called by:**
- `probeMarkdown` (1)
- `(module)` (1)

### `writeFileSync`
`[native code]` | Self: 0.2% (2.6ms) | Total: 0.5% (5.2ms) | Samples: 2

**Called by:**
- `writeOwnerStamp` (2)
- `writeFileSync` (2)

**Calls:**
- `writeFileSync` (2)

### `mkdirSync`
`[native code]` | Self: 0.2% (2.5ms) | Total: 0.5% (5.1ms) | Samples: 2

**Called by:**
- `mkdirSync` (2)
- `writeActiveMemoryCopy` (1)
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `mkdirSync` (2)

### `decode`
`[native code]` | Self: 0.2% (2.5ms) | Total: 0.2% (2.5ms) | Samples: 1

**Called by:**
- `utf8Text` (1)

### `rmSync`
`[native code]` | Self: 0.2% (2.4ms) | Total: 0.2% (2.4ms) | Samples: 2

**Called by:**
- `releaseOwnerStampedLock` (2)

### `localeCompare`
`[native code]` | Self: 0.2% (2.4ms) | Total: 0.2% (2.4ms) | Samples: 1

**Called by:**
- `sort` (1)

### `readRegularFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2214` | Self: 0.2% (2.2ms) | Total: 0.2% (2.2ms) | Samples: 2

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (2)

### `visit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:398` | Self: 0.1% (1.5ms) | Total: 0.1% (1.5ms) | Samples: 1

**Called by:**
- `visit` (1)

### `Dir`
`node:fs:395` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `opendirSync` (1)

### `blockOf`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:819` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `readdirSync`
`[native code]` | Self: 0.1% (1.4ms) | Total: 0.2% (2.9ms) | Samples: 1

**Called by:**
- `readdirSync` (1)
- `listIntentDirs` (1)

**Calls:**
- `readdirSync` (1)

### `html`
`[native code]` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `neutral` (1)

### `exec`
`[native code]` | Self: 0.1% (1.4ms) | Total: 0.2% (2.5ms) | Samples: 1

**Called by:**
- `aidlcDispatcherTarget` (1)
- `parseStateStageSuffixes` (1)

**Calls:**
- `/^- \[[ xSR?-]\] (\S+)\s*\u2014\s*(EXECUTE\|SKIP)\b/gm` (1)

### `reposCommitOffer`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit.ts` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `reposCommitAsk` (1)

### `toLocaleString`
`[native code]` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `resolveConsumePaths`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `resolveConsumes` (1)

### `resolveCeremony`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39267` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `summaryConfirmationOwed` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `filter` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `filter` (1)

### `some`
`[native code]` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `readAtomicReplacedFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2401` | Self: 0.1% (1.3ms) | Total: 78.8% (782.2ms) | Samples: 1

**Called by:**
- `readPlanApprovalRuntimeJson` (613)

**Calls:**
- `sleepSync` (612)

### `scalarField`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `loadScopeMetadataAll` (1)

### `readActiveDirectiveMarkerSnapshot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9009` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

### `parse`
`[native code]` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `loadStageGraphAll` (1)

### `normalizeCodeGenerationTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3186` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `codeGenerationTargetId` (1)

### `takePersonsOwnLine`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `routeNext` (1)

### `loadGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1439` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `subgraphForScope` (1)

### `auditShards`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2648` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `readAuditShardEvents` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `handleNext` (1)

### `freshReviewReceipts`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `stageReviewStep` (1)

### `/( ?)aidlcprobe(\d+)z( ?)/g`
`[native code]` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `withoutMarkdownProbes` (1)

### `replaceAtomically`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `writeFileAtomic` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:918` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `checkOptionalStageValidity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `validateDirective` (1)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.1% (1.1ms) | Total: 0.2% (2.5ms) | Samples: 1

**Called by:**
- `splitFlagShapedArguments` (1)
- `aidlcHookRegistrations` (1)

**Calls:**
- `(anonymous)` (1)

### `markdownBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `visibleMarkdownLines` (1)

### `match`
`[native code]` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `getField` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:373` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `map` (1)

### `/^- \[[ xSR?-]\] (\S+)\s*\u2014\s*(EXECUTE\|SKIP)\b/gm`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `exec` (1)

### `lstatSync`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.2% (2.1ms) | Samples: 1

**Called by:**
- `assertNoSymlinkInChainOrThrow` (1)
- `lstatSync` (1)

**Calls:**
- `lstatSync` (1)

### `neutral`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `settle` (1)

### `clearTurnMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28017` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `markTurnEnd` (1)

### `renderMarkdownTree`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:211` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `map` (1)

### `realpathSync`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.2% (2.0ms) | Samples: 1

**Called by:**
- `realpathSync` (1)
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `realpathSync` (1)

### `recordKeptEntries`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `readIntentRegistry` (1)

### `unitMajorWalkBeat`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (997us) | Total: 0.1% (997us) | Samples: 1

**Called by:**
- `unitMajorStopStage` (1)

### `writeActiveDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9392` | Self: 0.0% (0us) | Total: 4.1% (41.0ms) | Samples: 0

**Called by:**
- `emit` (32)

**Calls:**
- `transactActiveDirectiveTarget` (27)
- `transactActiveDirectiveTarget` (2)
- `transactActiveDirective` (2)
- `transactActiveDirectiveTarget` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (1)

**Calls:**
- `releaseAuditLock` (1)

### `routePlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3329` | Self: 0.0% (0us) | Total: 79.8% (792.3ms) | Samples: 0

**Called by:**
- `withPlanApprovalRoute` (621)

**Calls:**
- `routeCodeGenerationPlanApproval` (621)

### `readActiveDirectiveMarkerSnapshot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9006` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `openSync` (1)

### `withoutMarkdownProbes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:380` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `/( ?)aidlcprobe(\d+)z( ?)/g` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16909` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `planEndsOwed` (1)

### `withMarkdownProbes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:370` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `neutral` (1)

**Calls:**
- `map` (1)

### `unitMajorStopStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:5001` | Self: 0.0% (0us) | Total: 0.1% (997us) | Samples: 0

**Called by:**
- `openStageQuestion` (1)

**Calls:**
- `unitMajorWalkBeat` (1)

### `withBuiltPlanReviews`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:3105` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `withBuiltPlanReviewRoute` (1)

**Calls:**
- `intentIdFor` (1)

### `briefHandedByTool`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:2080` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `developerBriefSentence` (1)

**Calls:**
- `briefHandedAtStart` (1)

### `withWorkspaceSourceStateCache`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24435` | Self: 0.0% (0us) | Total: 93.4% (927.2ms) | Samples: 0

**Called by:**
- `main` (724)

**Calls:**
- `(anonymous)` (724)

### `recordQuestionStep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4012` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `noteQuestionsFile` (1)

### `codeGenerationBuildFinishes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:455` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `stageLevelReviewClass` (1)

**Calls:**
- `codeGenerationFinishedBuild` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16704` | Self: 0.0% (0us) | Total: 1.7% (17.3ms) | Samples: 0

**Called by:**
- `handleNext` (11)

**Calls:**
- `settleGuardPolicyConflict` (11)

### `auditShards`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2664` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `assertNoSymlinkInChainOrThrow` (1)

### `auditFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `questionsFilePath` (1)

**Calls:**
- `auditShardName` (1)

### `locateMarkdownProbes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:406` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `probeMarkdown` (1)

**Calls:**
- `visit` (1)

### `installedAgentRules`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:116` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `copiedText` (2)

**Calls:**
- `agentRules` (2)

### `targetState`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1601` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `rejectionRevision` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `copiedText` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `acquireOwnerStampedLockFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 0.3% (3.9ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (2)
- `acquireOwnerStampedLock` (1)

**Calls:**
- `create` (2)
- `create` (1)

### `loadScopeMapping`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `scopeGuardPolicyDefault` (1)

**Calls:**
- `loadScopeMetadata` (1)

### `retiredGuardPolicyNotice`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:26315` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `routeNext` (3)

**Calls:**
- `resolveGuardPolicy` (3)

### `resolveHarnessPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1696` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `harnessDataPath` (1)

**Calls:**
- `resolveHarnessRoot` (1)

### `stateFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2092` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `planApprovalSettingFor` (1)

**Calls:**
- `resolveRecordDir` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:832` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `blockOf` (1)

### `cloneIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2426` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `auditShardName` (1)

**Calls:**
- `readFileSync` (1)

### `subgraphForScope`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1724` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `steeringRouteHash` (1)

**Calls:**
- `loadGraph` (1)

### `stageOfPlan`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:27963` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `narrateSpecialistStage` (1)

**Calls:**
- `filter` (1)

### `targetState`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1586` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `evaluateCodeGenerationApprovalOf` (1)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9087` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `writeActiveDirectiveMarker` (2)

**Calls:**
- `acquireOwnerStampedLockFor` (2)

### `fileStartsWithShebang`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:99` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `startsWithShebang` (1)

**Calls:**
- `openSync` (1)

### `withAgentNotes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2203` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `filter` (1)

### `steeringRouteHash`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14636` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `steeringTokenPayload` (1)

**Calls:**
- `subgraphForScope` (1)

### `effectivePlanAction`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37479` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `runs` (1)

**Calls:**
- `parseStateStageSuffixes` (1)

### `directiveLimitFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1298` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `harnessDirectiveLimit` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `runs`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37502` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `effectivePlanAction` (1)

### `releaseAuditReceipt`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)

### `markdownBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:556` | Self: 0.0% (0us) | Total: 2.1% (21.7ms) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (13)
- `withoutCommentBlocks` (1)

**Calls:**
- `classifyMarkdownLines` (8)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2435` | Self: 0.0% (0us) | Total: 0.9% (9.5ms) | Samples: 0

**Called by:**
- `emit` (8)

**Calls:**
- `levelOfferNote` (8)

### `loadStageGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `loadGraph` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `rejectionRevision`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1531` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `targetState` (1)

**Calls:**
- `latestMainWorkflowStageRunFloorForProject` (1)

### `scopeGuardPolicyDefault`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39501` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)

**Calls:**
- `loadScopeMapping` (1)

### `getField`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:3483` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `match` (1)

### `routedPlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1682` | Self: 0.0% (0us) | Total: 16.6% (165.1ms) | Samples: 0

**Called by:**
- `routeCodeGenerationPlanApproval` (130)

**Calls:**
- `readPlanApprovalAsk` (130)

### `resolveConsumes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13343` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `resolveConsumePaths` (1)

### `routedPlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1705` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `routeCodeGenerationPlanApproval` (1)

**Calls:**
- `planApprovalSettingFor` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 2.9% (29.6ms) | Samples: 0

**Called by:**
- `levelDue` (15)
- `gitCommonDirOf` (9)

**Calls:**
- `spawnSync` (24)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 63.2% (628.2ms) | Samples: 0

**Called by:**
- `routedPlanApproval` (490)
- `withMarkdownProbes` (1)
- `stagesPassedOverJustNow` (1)

**Calls:**
- `targetState` (487)
- `targetState` (1)
- `targetState` (1)
- `(anonymous)` (1)
- `targetState` (1)
- `(anonymous)` (1)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8617` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `readIssuedDirectiveMarker` (1)

**Calls:**
- `realpathSync` (1)

### `touchEngineMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4315` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `markEngineTouch` (1)

### `transportRunStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14906` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `steeringTokenPayload` (1)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:560` | Self: 0.0% (0us) | Total: 0.3% (3.5ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (2)

**Calls:**
- `copiedText` (1)
- `copiedText` (1)

### `loadGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts:1444` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `loadStageGraph` (1)

### `questionsFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-questions.ts:476` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `noteQuestionsFile` (1)

**Calls:**
- `auditFilePath` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18296` | Self: 0.0% (0us) | Total: 0.1% (997us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `openStageQuestion` (1)

### `stagesOwedBehindCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37781` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `owedJumpBack` (1)

**Calls:**
- `addedStagesPassedOver` (1)

### `acquireAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `acquireOwnerStampedLock` (1)

### `switchOffNoticesOnce`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1366` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `switchOffNotices` (1)

### `writeOwnerStamp`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:970` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (2)

**Calls:**
- `writeFileSync` (2)

### `withAgentNotes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2211` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `developerBriefSentence` (1)

### `readAtomicReplacedFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2386` | Self: 0.0% (0us) | Total: 0.5% (4.9ms) | Samples: 0

**Called by:**
- `readPlanApprovalRuntimeJson` (4)

**Calls:**
- `readRegularFileNoFollowOrThrow` (2)
- `readRegularFileNoFollowOrThrow` (2)

### `withoutCommentBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:1086` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `readRuleBundle` (1)

**Calls:**
- `markdownBlocks` (1)

### `targetState`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1587` | Self: 0.0% (0us) | Total: 62.6% (622.1ms) | Samples: 0

**Called by:**
- `map` (487)

**Calls:**
- `codeGenerationPlanReviewRequested` (249)
- `reviewRequestAt` (121)
- `planApprovalReviewRequested` (117)

### `aidlcHookRegistrations`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:225` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `briefHandedAtStart` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `withPlanApprovalRoute`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3303` | Self: 0.0% (0us) | Total: 79.8% (792.3ms) | Samples: 0

**Called by:**
- `emit` (621)

**Calls:**
- `routePlanApproval` (621)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:501` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `listIntentDirs` (1)

### `splitFlagShapedArguments`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:38967` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `isReadOnlyNextArgv` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16965` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Called by:**
- `handleNext` (7)

**Calls:**
- `levelOfferAsk` (7)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2602` | Self: 0.0% (0us) | Total: 0.5% (5.1ms) | Samples: 0

**Called by:**
- `emit` (3)

**Calls:**
- `transportRunStage` (1)
- `transportRunStage` (1)
- `transportRunStage` (1)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13797` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `summaryConfirmationOwed` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2655` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `validateDirective` (1)

### `memoryGuardPolicyDeclarations`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39467` | Self: 0.0% (0us) | Total: 2.1% (21.4ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (14)

**Calls:**
- `memorySectionBody` (14)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:852` | Self: 0.0% (0us) | Total: 0.5% (5.5ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `sort` (1)

### `emitForSlug`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:24466` | Self: 0.0% (0us) | Total: 88.2% (875.7ms) | Samples: 0

**Called by:**
- `routeNext` (685)

**Calls:**
- `emitPerUnitRunStage` (685)

### `projectStageValidityAdvisory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1522` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `inspectStageValidity` (1)

### `harnessDirectiveLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1336` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `directiveLimit` (1)

**Calls:**
- `directiveLimitFor` (1)

### `switchesOff`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts:147` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `switchOffNotices` (1)

**Calls:**
- `filter` (1)

### `filesystemSourceIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24295` | Self: 0.0% (0us) | Total: 3.0% (30.5ms) | Samples: 0

**Called by:**
- `walkWorkspaceSource` (24)

**Calls:**
- `keep` (23)
- `keep` (1)

### `workspaceSourceStateUncached`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24475` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `workspaceSourceState` (26)

**Calls:**
- `walkWorkspaceSource` (26)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9104` | Self: 0.0% (0us) | Total: 3.4% (34.5ms) | Samples: 0

**Called by:**
- `writeActiveDirectiveMarker` (27)

**Calls:**
- `(anonymous)` (26)
- `(anonymous)` (1)

### `openStageQuestion`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:5040` | Self: 0.0% (0us) | Total: 0.1% (997us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `unitMajorStopStage` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:679` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `markdownDefinedLabels` (1)

### `activeIntent`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:116` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)
- `listIntents` (1)

**Calls:**
- `readActiveIntentCursor` (2)

### `reposCommitAsk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11823` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `reposCommitOffer` (1)

### `readActiveDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `intentIdFor` (2)

**Calls:**
- `readActiveDirectiveMarkerRaw` (2)

### `loadScopeMetadata`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36209` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `loadScopeMetadataAll` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16768` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `handleNext` (3)

**Calls:**
- `retiredGuardPolicyNotice` (3)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14046` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `narrateSpecialistStage` (1)

### `owedJumpBack`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37798` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `stagesOwedBehindCursor` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 0.6% (6.4ms) | Samples: 0

**Called by:**
- `stageOfPlan` (1)
- `(anonymous)` (1)
- `switchesOff` (1)
- `withAgentNotes` (1)
- `activeMemoryCopyDrift` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `codeGenerationFinishedBuild`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:446` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `codeGenerationBuildFinishes` (1)

**Calls:**
- `codeGenerationFinishedUnderPlanContract` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:1864` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (2)

**Calls:**
- `activeSpace` (2)

### `activeMemoryCopyDrift`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `filter` (1)

### `latestMainWorkflowStageRunFloorForProject`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:34298` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `rejectionRevision` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `codeGenerationAuthority`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3478` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `evaluateCodeGenerationApprovalOf` (1)

**Calls:**
- `codeGenerationTargetId` (1)

### `readActiveDirectiveMarkerRaw`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (2)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)
- `readActiveDirectiveMarkerSnapshot` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1227` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `mkdirSync` (1)

### `targetState`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1588` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `(anonymous)` (1)

### `walkWorkspaceSource`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24575` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `workspaceSourceStateUncached` (26)

**Calls:**
- `filesystemSourceIdentity` (24)
- `filesystemSourceIdentity` (2)

### `readPlanApprovalRuntimeJson`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:5941` | Self: 0.0% (0us) | Total: 79.3% (787.2ms) | Samples: 0

**Called by:**
- `reviewRequestAt` (487)
- `readPlanApprovalAsk` (130)

**Calls:**
- `readAtomicReplacedFileNoFollowOrThrow` (613)
- `readAtomicReplacedFileNoFollowOrThrow` (4)

### `walk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24260` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `startsWithShebang` (1)

### `codeGenerationFinishedUnderPlanContract`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4218` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `codeGenerationFinishedBuild` (1)

**Calls:**
- `evaluateCodeGenerationApprovalOf` (1)

### `readIssuedDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9842` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `unpublishedStepBase` (1)
- `codeGenerationAuthority` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)
- `resolveActiveDirectiveTarget` (1)

### `refreshActiveMemory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:582` | Self: 0.0% (0us) | Total: 0.6% (6.1ms) | Samples: 0

**Called by:**
- `writePrepared` (4)

**Calls:**
- `refreshActiveMemoryCopy` (4)

### `keep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:423` | Self: 0.0% (0us) | Total: 2.9% (29.3ms) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (23)

**Calls:**
- `changeTimeMoves` (23)

### `steeringTextTargetBytes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14167` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `directiveMaxBytes` (1)

### `readIntentRegistry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:354` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `recordKeptEntries` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2393` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `switchOffNoticesOnce` (1)

### `assertNoSymlinkInChainOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2126` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `auditShards` (1)

**Calls:**
- `lstatSync` (1)

### `routedPlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1719` | Self: 0.0% (0us) | Total: 63.0% (626.0ms) | Samples: 0

**Called by:**
- `routeCodeGenerationPlanApproval` (490)

**Calls:**
- `map` (490)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `prepareRecordFolders`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12594` | Self: 0.0% (0us) | Total: 0.6% (6.5ms) | Samples: 0

**Called by:**
- `emit` (5)

**Calls:**
- `codekbCtxFor` (5)

### `levelDue`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit-teams.ts:1041` | Self: 0.0% (0us) | Total: 1.8% (18.5ms) | Samples: 0

**Called by:**
- `levelOfferNote` (8)
- `levelOfferAsk` (7)

**Calls:**
- `spawnSync` (15)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1430` | Self: 0.0% (0us) | Total: 5.1% (50.7ms) | Samples: 0

**Calls:**
- `performIteration` (1)

### `readAuditShardEvents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2987` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `broughtFileNames` (1)
- `latestMainWorkflowStageRunFloorForProject` (1)

**Calls:**
- `auditShards` (1)
- `auditShards` (1)

### `markTurnEnd`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28057` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `writePrepared` (1)

**Calls:**
- `clearTurnMarker` (1)

### `utf8Text`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:469` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `copiedText` (1)

**Calls:**
- `decode` (1)

### `transportRunStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14768` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `readRuleBundle` (1)

### `switchOffNotices`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts:645` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `switchOffNoticesOnce` (1)

**Calls:**
- `switchesOff` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3727` | Self: 0.0% (0us) | Total: 4.1% (41.0ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (32)

**Calls:**
- `writeActiveDirectiveMarker` (32)

### `planApprovalSettingFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1992` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `routedPlanApproval` (1)

**Calls:**
- `stateFilePath` (1)

### `noteQuestionsFile`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-questions.ts:642` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `recordQuestionStep` (1)

**Calls:**
- `questionsFilePath` (1)

### `validateDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:2308` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `checkOptionalStageValidity` (1)

### `releaseReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (2)

**Calls:**
- `releaseOwnerStampedLock` (2)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18147` | Self: 0.0% (0us) | Total: 0.5% (5.3ms) | Samples: 0

**Called by:**
- `handleNext` (4)

**Calls:**
- `projectStageValidityAdvisory` (3)
- `projectStageValidityAdvisory` (1)

### `projectStageValidityAdvisory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1523` | Self: 0.0% (0us) | Total: 0.4% (4.0ms) | Samples: 0

**Called by:**
- `routeNext` (3)

**Calls:**
- `guardPolicyAcceptsChanges` (3)

### `gitCommonDirOf`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-git.ts:167` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `mainCheckoutRepoName` (9)

**Calls:**
- `spawnSync` (9)

### `isReadOnlyNextArgv`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1689` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `splitFlagShapedArguments` (1)

### `guardPolicyAcceptsChanges`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39625` | Self: 0.0% (0us) | Total: 0.4% (4.0ms) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (3)

**Calls:**
- `resolveGuardPolicy` (3)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18854` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `reposCommitAsk` (1)

### `main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30276` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `isReadOnlyNextArgv` (1)

### `hooksOffStop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:1656` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `hookActivation` (1)

### `readRegularFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2226` | Self: 0.0% (0us) | Total: 0.2% (2.7ms) | Samples: 0

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (2)

**Calls:**
- `openSync` (2)

### `parseStateStageSuffixes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37838` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `effectivePlanAction` (1)

**Calls:**
- `exec` (1)

### `filesystemSourceIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24289` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `walkWorkspaceSource` (2)

**Calls:**
- `walk` (1)
- `walk` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-guard-switch.ts:231` | Self: 0.0% (0us) | Total: 1.5% (15.0ms) | Samples: 0

**Called by:**
- `withAuditLock` (9)

**Calls:**
- `resolveGuardPolicy` (8)
- `resolveGuardPolicy` (1)

### `stagesPassedOverJustNow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37689` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `addedStagesPassedOver` (1)

**Calls:**
- `map` (1)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `homesOnDisk` (1)

**Calls:**
- `readIntentRegistry` (1)

### `mainCheckoutRepoName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:4268` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `codekbRepoName` (9)

**Calls:**
- `gitCommonDirOf` (9)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:676` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `some` (1)

### `aidlcHookTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:153` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `aidlcDispatcherTarget` (1)

### `walk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:23837` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `opendirSync` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:16976` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `getField` (1)

### `loadScopeMetadataAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:36051` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `scalarField` (1)

### `codeGenerationAuthority`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3407` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `earlierPlanApproval` (1)
- `evaluateCodeGenerationApprovalOf` (1)

**Calls:**
- `readIssuedDirectiveMarker` (1)
- `unpublishedStepBase` (1)

### `intentIdFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1460` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `settleBuiltPlanReviews` (1)
- `withBuiltPlanReviews` (1)

**Calls:**
- `readActiveDirectiveMarker` (2)

### `writePrepared`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2978` | Self: 0.0% (0us) | Total: 0.6% (6.1ms) | Samples: 0

**Called by:**
- `emit` (4)

**Calls:**
- `refreshActiveMemory` (4)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:505` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `activeIntent` (1)

### `reviewRequestAt`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:330` | Self: 0.0% (0us) | Total: 62.6% (622.1ms) | Samples: 0

**Called by:**
- `planApprovalReviewRequested` (238)
- `codeGenerationPlanReviewRequested` (128)
- `targetState` (121)

**Calls:**
- `readPlanApprovalRuntimeJson` (487)

### `harnessDataPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1013` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `readShippedHarnessData` (1)

**Calls:**
- `resolveHarnessPath` (1)

### `unpublishedStepBase`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3371` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `codeGenerationAuthority` (1)

**Calls:**
- `readIssuedDirectiveMarker` (1)

### `codekbCtxFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13172` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `prepareRecordFolders` (5)
- `routeNext` (4)

**Calls:**
- `codekbRepoName` (9)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9578` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (26)

**Calls:**
- `codeGenerationSourceFloorForPublication` (26)

### `markdownDefinedLabels`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:470` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `renderMarkdownTree` (1)

### `visibleMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:999` | Self: 0.0% (0us) | Total: 2.1% (21.4ms) | Samples: 0

**Called by:**
- `memorySectionBody` (14)

**Calls:**
- `markdownBlocks` (13)
- `markdownBlocks` (1)

### `directiveLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12690` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `directiveMaxBytes` (1)

**Calls:**
- `harnessDirectiveLimit` (1)

### `hookActivation`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:27521` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `readShippedHarnessData` (1)

### `keep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:437` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `writeFileAtomic` (1)

### `transactActiveDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9040` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `writeActiveDirectiveMarker` (2)

**Calls:**
- `resolveActiveDirectiveTarget` (1)
- `resolveActiveDirectiveTarget` (1)

### `copiedText`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:482` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)
- `(anonymous)` (1)

**Calls:**
- `installedAgentRules` (2)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18595` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `owedJumpBack` (1)

### `directiveMaxBytes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:12699` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `steeringTextTargetBytes` (1)

**Calls:**
- `directiveLimit` (1)

### `releaseAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `releaseAuditReceipt` (1)

### `neutral`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:425` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `settle` (2)

**Calls:**
- `withMarkdownProbes` (1)
- `html` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30422` | Self: 0.0% (0us) | Total: 93.4% (927.2ms) | Samples: 0

**Called by:**
- `withWorkspaceSourceStateCache` (724)

**Calls:**
- `handleNext` (724)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:233` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `aidlcHookTarget` (1)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9146` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `writeActiveDirectiveMarker` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15327` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Calls:**
- `toLocaleString` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.8% (8.0ms) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)
- `classifyMarkdownLines` (1)

**Calls:**
- `(anonymous)` (1)
- `localeCompare` (1)

### `resolveRecordDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `stateFilePath` (1)
- `docsRoot` (1)

**Calls:**
- `resolveWorkflowSelection` (2)

### `settleBuiltPlanReviews`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:3136` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `intentIdFor` (1)

### `briefHandedAtStart`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:2061` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `briefHandedByTool` (1)

**Calls:**
- `aidlcHookRegistrations` (1)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:443` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `Set` (1)

### `transportRunStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14817` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `steeringTextTargetBytes` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3935` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `recordQuestionStep` (1)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:677` | Self: 0.0% (0us) | Total: 0.9% (9.8ms) | Samples: 0

**Called by:**
- `markdownBlocks` (8)

**Calls:**
- `probeMarkdown` (4)
- `probeMarkdown` (3)
- `probeMarkdown` (1)

### `stageReviewStep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20055` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `emitForSlug` (1)

**Calls:**
- `freshReviewReceipts` (1)

### `levelOfferNote`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11890` | Self: 0.0% (0us) | Total: 0.9% (9.5ms) | Samples: 0

**Called by:**
- `prepareEmission` (8)

**Calls:**
- `levelDue` (8)

### `readHarnessName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:911` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `readFileSync` (1)

### `copiedText`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:480` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `utf8Text` (1)

### `writeFileAtomic`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1953` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `keep` (1)

**Calls:**
- `replaceAtomically` (1)

### `readRuleBundle`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-steering.ts:408` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `withoutCommentBlocks` (1)

### `homesOnDisk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11152` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `planEndsOwed` (1)

**Calls:**
- `listIntents` (1)

### `emitForSlug`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:24437` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `stageReviewStep` (1)
- `stageReviewStep` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `readIssuedDirectiveMarker` (1)
- `transactActiveDirective` (1)

**Calls:**
- `listIntents` (1)
- `listIntents` (1)

### `handleNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15104` | Self: 0.0% (0us) | Total: 93.4% (927.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (724)

**Calls:**
- `routeNext` (687)
- `routeNext` (11)
- `routeNext` (7)
- `routeNext` (4)
- `routeNext` (4)
- `routeNext` (3)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1658` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `tryCreateOwnerStampedDir` (1)
- `tryCreateOwnerStampedDir` (1)

### `narrateSpecialistStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:4226` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `stageOfPlan` (1)

### `freshActiveDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9172` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `installedHarnessNameForTarget` (1)

### `refreshActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:517` | Self: 0.0% (0us) | Total: 0.6% (6.1ms) | Samples: 0

**Called by:**
- `refreshActiveMemory` (4)

**Calls:**
- `writeActiveMemoryCopy` (2)
- `writeActiveMemoryCopy` (1)
- `writeActiveMemoryCopy` (1)

### `codeGenerationSourceFloorForPublication`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9316` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (26)

**Calls:**
- `workspaceSourceFingerprint` (26)

### `developerBriefSentence`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts:1872` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `withAgentNotes` (1)

**Calls:**
- `briefHandedByTool` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30495` | Self: 0.0% (0us) | Total: 93.6% (929.8ms) | Samples: 0

**Calls:**
- `run` (726)

### `resolveGuardPolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39564` | Self: 0.0% (0us) | Total: 2.1% (21.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (8)
- `retiredGuardPolicyNotice` (3)
- `guardPolicyAcceptsChanges` (3)

**Calls:**
- `memoryGuardPolicyDeclarations` (14)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:229` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `filter` (1)

### `main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30368` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `hooksOffStop` (1)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:447` | Self: 0.0% (0us) | Total: 0.4% (4.7ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (4)

**Calls:**
- `renderMarkdownTree` (2)
- `renderMarkdownTree` (1)
- `locateMarkdownProbes` (1)

### `codeGenerationTargetId`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3194` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `codeGenerationAuthority` (1)

**Calls:**
- `normalizeCodeGenerationTarget` (1)

### `readActiveIntentCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:57` | Self: 0.0% (0us) | Total: 0.2% (2.5ms) | Samples: 0

**Called by:**
- `activeIntent` (2)

**Calls:**
- `readFileSync` (2)

### `emitRunStageForSlug`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:19609` | Self: 0.0% (0us) | Total: 88.2% (875.7ms) | Samples: 0

**Called by:**
- `emitPerUnitRunStage` (685)

**Calls:**
- `emit` (622)
- `emit` (32)
- `emit` (16)
- `emit` (5)
- `emit` (5)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `emit` (1)
- `emit` (1)
- `buildRunStageDirective` (1)

### `markEngineTouch`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:28108` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `touchEngineMarker` (1)

**Calls:**
- `touchTurnMarker` (1)

### `memorySectionBody`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:38699` | Self: 0.0% (0us) | Total: 2.1% (21.4ms) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (14)

**Calls:**
- `visibleMarkdownLines` (14)

### `startsWithShebang`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:408` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `walk` (1)

**Calls:**
- `fileStartsWithShebang` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-stage-schema.ts:221` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Calls:**
- `Set` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3833` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `settleBuiltPlanReviews` (1)

### `loadStageGraphAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `parse` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2529` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `broughtFileNames` (1)

### `opendirSync`
`node:fs:369` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `walk` (1)

**Calls:**
- `Dir` (1)

### `summaryConfirmationOwed`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:13950` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `resolveCeremony` (1)

### `changeTimeMoves`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-source-file-record.ts:227` | Self: 0.0% (0us) | Total: 2.9% (29.3ms) | Samples: 0

**Called by:**
- `keep` (23)

**Calls:**
- `sleepSync` (23)

### `emitPerUnitRunStage`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20724` | Self: 0.0% (0us) | Total: 88.2% (875.7ms) | Samples: 0

**Called by:**
- `emitForSlug` (685)

**Calls:**
- `emitRunStageForSlug` (685)

### `classifyMarkdownLines`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:784` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `withoutMarkdownProbes` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37514` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `runs` (1)

### `codeGenerationContinuation`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4029` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `earlierPlanApproval` (1)

### `earlierPlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:3947` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `codeGenerationContinuation` (1)

**Calls:**
- `codeGenerationAuthority` (1)

### `releaseOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (2)

**Calls:**
- `rmSync` (2)

### `levelOfferAsk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11800` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Called by:**
- `routeNext` (7)

**Calls:**
- `levelDue` (7)

### `listIntentDirs`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:251` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readdirSync` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3692` | Self: 0.0% (0us) | Total: 2.1% (21.0ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (16)

**Calls:**
- `prepareEmission` (8)
- `prepareEmission` (3)
- `prepareEmission` (2)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)

### `agentRules`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:105` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `installedAgentRules` (2)

**Calls:**
- `readFileSync` (2)

### `probeMarkdown`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:440` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (3)

**Calls:**
- `settle` (3)

### `buildRunStageDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:13766` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `resolveConsumes` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (1)

**Calls:**
- `acquireAuditLock` (1)

### `withBuiltPlanReviewRoute`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3441` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `withBuiltPlanReviews` (1)

### `auditShardName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:2508` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `cloneIdentity` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3936` | Self: 0.0% (0us) | Total: 0.7% (7.2ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (5)

**Calls:**
- `writePrepared` (4)
- `writePrepared` (1)

### `touchTurnMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:27985` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `markEngineTouch` (1)

**Calls:**
- `docsRoot` (1)

### `evaluateCodeGenerationApprovalOf`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:6357` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `targetState` (1)
- `codeGenerationFinishedUnderPlanContract` (1)

**Calls:**
- `codeGenerationAuthority` (1)
- `codeGenerationAuthority` (1)

### `discoverProjectHarnesses`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `directiveLimitFor` (1)

**Calls:**
- `sort` (1)

### `planApprovalReviewRequested`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:459` | Self: 0.0% (0us) | Total: 30.4% (302.6ms) | Samples: 0

**Called by:**
- `codeGenerationPlanReviewRequested` (121)
- `targetState` (117)

**Calls:**
- `reviewRequestAt` (238)

### `installedHarnessNameForTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:10406` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `freshActiveDirectiveMarker` (1)

**Calls:**
- `readFileSync` (1)

### `workspaceSourceFingerprint`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24712` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `codeGenerationSourceFloorForPublication` (26)

**Calls:**
- `workspaceSourceState` (26)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:2527` | Self: 0.0% (0us) | Total: 1.5% (15.0ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (9)

**Calls:**
- `(anonymous)` (9)

### `steeringTokenPayload`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:14605` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `steeringRouteHash` (1)

### `readShippedHarnessData`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:1021` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `hookActivation` (1)

**Calls:**
- `harnessDataPath` (1)

### `docsRoot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `touchTurnMarker` (1)

**Calls:**
- `resolveRecordDir` (1)

### `readPlanApprovalAsk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:252` | Self: 0.0% (0us) | Total: 16.6% (165.1ms) | Samples: 0

**Called by:**
- `routedPlanApproval` (130)

**Calls:**
- `readPlanApprovalRuntimeJson` (130)

### `aidlcDispatcherTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-distribution.ts:127` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `aidlcHookTarget` (1)

**Calls:**
- `exec` (1)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:564` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `mkdirSync` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15865` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `touchEngineMarker` (1)

### `addedStagesPassedOver`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:37759` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `stagesOwedBehindCursor` (1)

**Calls:**
- `stagesPassedOverJustNow` (1)

### `runtimeHarnessName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1069` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `resolveHarnessRoot` (1)

**Calls:**
- `readHarnessName` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)
- `create` (1)

**Calls:**
- `writeOwnerStamp` (2)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts:4089` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `targetState` (1)

**Calls:**
- `codeGenerationContinuation` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts:1871` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `activeIntent` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:18862` | Self: 0.0% (0us) | Total: 88.4% (878.0ms) | Samples: 0

**Called by:**
- `handleNext` (687)

**Calls:**
- `emitForSlug` (685)
- `emitForSlug` (2)

### `codeGenerationPlanReviewRequested`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:432` | Self: 0.0% (0us) | Total: 32.0% (318.1ms) | Samples: 0

**Called by:**
- `targetState` (249)

**Calls:**
- `reviewRequestAt` (128)
- `planApprovalReviewRequested` (121)

### `inspectStageValidity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-validity.ts:1084` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `loadGraph` (1)

### `visit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:402` | Self: 0.0% (0us) | Total: 0.7% (7.5ms) | Samples: 0

**Called by:**
- `visit` (4)
- `locateMarkdownProbes` (1)

**Calls:**
- `visit` (4)
- `visit` (1)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-includes.ts:549` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `activeMemoryCopyDrift` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.9% (9.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `renderMarkdownTree`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:168` | Self: 0.0% (0us) | Total: 0.3% (3.2ms) | Samples: 0

**Called by:**
- `probeMarkdown` (2)
- `markdownDefinedLabels` (1)

**Calls:**
- `render` (3)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `acquireReapClaim` (1)

### `resolveHarnessRoot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-runtime-paths.ts:1661` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `resolveHarnessPath` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30501` | Self: 0.0% (0us) | Total: 93.6% (929.8ms) | Samples: 0

**Called by:**
- `(module)` (726)

**Calls:**
- `main` (724)
- `main` (1)
- `main` (1)

### `workspaceSourceState`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:24464` | Self: 0.0% (0us) | Total: 3.3% (33.0ms) | Samples: 0

**Called by:**
- `workspaceSourceFingerprint` (26)

**Calls:**
- `workspaceSourceStateUncached` (26)

### `planEndsOwed`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:11176` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `homesOnDisk` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:8627` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `transactActiveDirective` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:15824` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `takePersonsOwnLine` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:9567` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `freshActiveDirectiveMarker` (1)

### `prepareEmission`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2596` | Self: 0.0% (0us) | Total: 0.2% (2.7ms) | Samples: 0

**Called by:**
- `emit` (2)

**Calls:**
- `withAgentNotes` (1)
- `withAgentNotes` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3829` | Self: 0.0% (0us) | Total: 0.6% (6.5ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (5)

**Calls:**
- `prepareRecordFolders` (5)

### `stageLevelReviewClass`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20032` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `stageReviewStep` (1)

**Calls:**
- `codeGenerationBuildFinishes` (1)

### `codekbRepoName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:4331` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `codekbCtxFor` (9)

**Calls:**
- `mainCheckoutRepoName` (9)

### `stageReviewStep`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:20053` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `emitForSlug` (1)

**Calls:**
- `stageLevelReviewClass` (1)

### `activeSpace`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:93` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `readFileSync` (2)

### `routeCodeGenerationPlanApproval`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-plan-approval-ask.ts:1665` | Self: 0.0% (0us) | Total: 79.8% (792.3ms) | Samples: 0

**Called by:**
- `routePlanApproval` (621)

**Calls:**
- `routedPlanApproval` (490)
- `routedPlanApproval` (130)
- `routedPlanApproval` (1)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.2% (2.4ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `releaseReapClaim` (2)

### `routeNext`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:17023` | Self: 0.0% (0us) | Total: 0.4% (4.5ms) | Samples: 0

**Called by:**
- `handleNext` (4)

**Calls:**
- `codekbCtxFor` (4)

### `broughtFileNames`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-brought-files.ts:890` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:30419` | Self: 0.0% (0us) | Total: 93.4% (927.2ms) | Samples: 0

**Called by:**
- `run` (724)

**Calls:**
- `withWorkspaceSourceStateCache` (724)

### `settleGuardPolicyConflict`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-guard-switch.ts:229` | Self: 0.0% (0us) | Total: 1.7% (17.3ms) | Samples: 0

**Called by:**
- `routeNext` (11)

**Calls:**
- `withAuditLock` (9)
- `withAuditLock` (1)
- `withAuditLock` (1)

### `resolveGuardPolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts:39543` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `scopeGuardPolicyDefault` (1)

### `writePrepared`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:2992` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `markTurnEnd` (1)

### `acquireOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (1)

**Calls:**
- `acquireOwnerStampedLockFor` (1)

### `settle`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts:432` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `probeMarkdown` (3)

**Calls:**
- `neutral` (2)
- `neutral` (1)

### `emit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts:3684` | Self: 0.0% (0us) | Total: 79.9% (793.5ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (622)

**Calls:**
- `withPlanApprovalRoute` (621)
- `withBuiltPlanReviewRoute` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 95.7% | 949.9ms | `[native code]` |
| 1.4% | 14.1ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-markdown.ts` |
| 0.7% | 7.3ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-lib.ts` |
| 0.4% | 4.8ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-orchestrate.ts` |
| 0.4% | 4.7ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-locks.ts` |
| 0.2% | 2.5ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-directive.ts` |
| 0.2% | 2.2ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 1.4ms | `node:fs` |
| 0.1% | 1.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-unit.ts` |
| 0.1% | 1.3ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-recorded-switches.ts` |
| 0.1% | 1.2ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-testing-posture.ts` |
| 0.1% | 1.2ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-next-codegen-1798575707368/.claude/tools/aidlc-graph.ts` |
