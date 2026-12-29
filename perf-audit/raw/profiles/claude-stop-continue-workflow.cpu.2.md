# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 328.7ms | 199 | 500us | 434 |

**Top 10:** `anonymous` 32.8%, `(module)` 16.9%, `exec` 6.5%, `render` 2.2%, `(anonymous)` 1.8%, `html` 1.7%, `spawnSync` 1.2%, `routeNext` 1.1%, `renderMarkdownTree` 1.0%, `(anonymous)` 0.9%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 32.8% | 107.9ms | 88.2% | 290.0ms | `anonymous` | `[native code]` |
| 16.9% | 55.6ms | 16.9% | 55.6ms | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1250` |
| 6.5% | 21.4ms | 6.5% | 21.4ms | `exec` | `[native code]` |
| 2.2% | 7.4ms | 3.0% | 10.1ms | `render` | `[native code]` |
| 1.8% | 5.9ms | 1.8% | 5.9ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 1.7% | 5.9ms | 1.7% | 5.9ms | `html` | `[native code]` |
| 1.2% | 4.1ms | 1.2% | 4.1ms | `spawnSync` | `[native code]` |
| 1.1% | 3.7ms | 1.1% | 3.7ms | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 1.0% | 3.4ms | 1.0% | 3.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 0.9% | 3.0ms | 0.9% | 3.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:373` |
| 0.8% | 2.6ms | 0.8% | 2.6ms | `test` | `[native code]` |
| 0.7% | 2.4ms | 0.7% | 2.4ms | `node:crypto` | `node:crypto:97` |
| 0.6% | 2.2ms | 0.6% | 2.2ms | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.6% | 2.1ms | 0.6% | 2.1ms | `completionReceiptsFromAudit` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.6% | 2.0ms | 0.6% | 2.0ms | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:369` |
| 0.6% | 2.0ms | 0.6% | 2.0ms | `toLocaleString` | `[native code]` |
| 0.6% | 1.9ms | 0.8% | 2.7ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:372` |
| 0.5% | 1.9ms | 0.5% | 1.9ms | `setName` | `node:fs:673` |
| 0.5% | 1.9ms | 1.1% | 3.8ms | `readFileSync` | `[native code]` |
| 0.5% | 1.8ms | 0.7% | 2.4ms | `withoutMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:380` |
| 0.5% | 1.8ms | 0.5% | 1.8ms | `split` | `[native code]` |
| 0.5% | 1.7ms | 0.5% | 1.7ms | `join` | `[native code]` |
| 0.4% | 1.5ms | 0.4% | 1.5ms | `getDeprecationWarningEmitter` | `internal:util/deprecate:3` |
| 0.4% | 1.4ms | 0.6% | 2.0ms | `assign` | `<project>/.claude/tools/aidlc-markdown.ts:744` |
| 0.4% | 1.4ms | 0.4% | 1.4ms | `runtimeHarnessDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.4% | 1.4ms | 0.4% | 1.4ms | `RegExp` | `[native code]` |
| 0.4% | 1.3ms | 0.8% | 2.7ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:757` |
| 0.4% | 1.3ms | 0.4% | 1.3ms | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38707` |
| 0.4% | 1.3ms | 0.4% | 1.3ms | `nearest` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.3% | 1.2ms | 0.3% | 1.2ms | `markdownContentStart` | `<project>/.claude/tools/aidlc-markdown.ts:523` |
| 0.3% | 1.2ms | 0.5% | 1.8ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:354` |
| 0.3% | 1.1ms | 0.6% | 2.2ms | `sort` | `[native code]` |
| 0.3% | 1.1ms | 0.3% | 1.1ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:166` |
| 0.3% | 1.1ms | 3.4% | 11.4ms | `map` | `[native code]` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `record` | `<project>/.claude/tools/aidlc-markdown.ts:395` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:177` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `typedSettingModifiers` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `replace` | `[native code]` |
| 0.3% | 991us | 0.3% | 991us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:938` |
| 0.2% | 836us | 0.2% | 836us | `text` | `<project>/.claude/tools/aidlc-markdown.ts:190` |
| 0.2% | 815us | 2.0% | 6.7ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:674` |
| 0.2% | 784us | 0.2% | 784us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.2% | 781us | 0.2% | 781us | `loadStageGraphAll` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 772us | 0.2% | 772us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:822` |
| 0.2% | 772us | 0.2% | 772us | `call` | `[native code]` |
| 0.2% | 763us | 0.2% | 763us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:398` |
| 0.2% | 756us | 0.2% | 756us | `parsePluginCommand` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 746us | 0.2% | 746us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:401` |
| 0.2% | 743us | 0.2% | 743us | `leadsOwnDoneNow` | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.2% | 743us | 0.4% | 1.4ms | `fstatSync` | `[native code]` |
| 0.2% | 736us | 0.2% | 736us | `spawnSync` | `node:child_process` |
| 0.2% | 735us | 0.4% | 1.4ms | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.2% | 735us | 0.2% | 735us | `/\[((?:\\.\|[^\\[\]])+)\]/g` | `[native code]` |
| 0.2% | 731us | 0.2% | 731us | `retainedTransportForCurrentState` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.2% | 729us | 0.2% | 729us | `pendingBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.2% | 719us | 0.2% | 719us | `writer` | `[native code]` |
| 0.2% | 718us | 0.2% | 718us | `match` | `[native code]` |
| 0.2% | 716us | 0.2% | 716us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.2% | 707us | 0.2% | 707us | `briefNote` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.2% | 704us | 0.2% | 704us | `resolveHarnessRoot` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 702us | 0.2% | 702us | `harnessDataLimit` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 702us | 0.2% | 702us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 698us | 0.2% | 698us | `runtimeProjectDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:888` |
| 0.2% | 696us | 0.2% | 696us | `hideFromStack` | `internal:shared` |
| 0.2% | 693us | 0.2% | 693us | `open` | `<project>/.claude/tools/aidlc-markdown.ts:165` |
| 0.2% | 693us | 0.2% | 693us | `existsSync` | `[native code]` |
| 0.2% | 691us | 0.2% | 691us | `isPlanApprovalBeat` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.2% | 691us | 0.2% | 691us | `withLead` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.2% | 690us | 0.2% | 690us | `indexOf` | `[native code]` |
| 0.2% | 688us | 0.2% | 688us | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.2% | 686us | 0.2% | 686us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 683us | 0.2% | 683us | `unitTeams` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 680us | 0.2% | 680us | `isKillSwitchSource` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 679us | 0.2% | 679us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:927` |
| 0.2% | 675us | 0.2% | 675us | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.2% | 674us | 0.2% | 674us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:961` |
| 0.2% | 666us | 0.4% | 1.3ms | `mkdirSync` | `[native code]` |
| 0.2% | 664us | 0.2% | 664us | `resolveProjectFlag` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 662us | 0.2% | 662us | `prefixesOf` | `<project>/.claude/tools/aidlc-markdown.ts:731` |
| 0.2% | 659us | 0.2% | 659us | `normalizeSettingsModels` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.2% | 658us | 0.2% | 658us | `checkOptionalPositiveInteger` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 657us | 0.1% | 657us | `hasBlockingSensorOverrideAuthorization` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 651us | 0.1% | 651us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:381` |
| 0.1% | 646us | 0.1% | 646us | `stringify` | `[native code]` |
| 0.1% | 640us | 0.1% | 640us | `readSync` | `node:fs` |
| 0.1% | 636us | 0.1% | 636us | `Set` | `[native code]` |
| 0.1% | 634us | 0.1% | 634us | `copiedAuditBlocks` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 631us | 0.1% | 631us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:314` |
| 0.1% | 631us | 0.1% | 631us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.1% | 630us | 0.3% | 1.2ms | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.1% | 627us | 0.1% | 627us | `markdownSections` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 621us | 0.1% | 621us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:320` |
| 0.1% | 615us | 0.1% | 615us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 613us | 0.1% | 613us | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 611us | 0.1% | 611us | `(anonymous)` | `node:zlib:485` |
| 0.1% | 606us | 0.1% | 606us | `markdownProbeColumn` | `<project>/.claude/tools/aidlc-markdown.ts:257` |
| 0.1% | 604us | 0.1% | 604us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 604us | 0.1% | 604us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 601us | 0.1% | 601us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1021` |
| 0.1% | 596us | 6.0% | 19.9ms | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:447` |
| 0.1% | 596us | 0.1% | 596us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 595us | 0.1% | 595us | `isReadOnlyNextArgv` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 595us | 0.1% | 595us | `chatHoldsRules` | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 593us | 0.1% | 593us | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.1% | 591us | 0.1% | 591us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:830` |
| 0.1% | 590us | 0.1% | 590us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:863` |
| 0.1% | 587us | 0.1% | 587us | `openDecisionMenu` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 586us | 0.1% | 586us | `recordQuestionStep` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 582us | 0.1% | 582us | `swarmWorkerWorktreeMeta` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 579us | 0.4% | 1.3ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:834` |
| 0.1% | 577us | 0.1% | 577us | `(anonymous)` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 576us | 0.1% | 576us | `renderedMarkdownText` | `<project>/.claude/tools/aidlc-markdown.ts:220` |
| 0.1% | 576us | 0.1% | 576us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.1% | 576us | 0.1% | 576us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9019` |
| 0.1% | 574us | 0.1% | 574us | `normalizeSpawnArguments` | `node:child_process:475` |
| 0.1% | 573us | 0.1% | 573us | `showsGateAgain` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 567us | 0.1% | 567us | `reposManifestPath` | `<project>/.claude/tools/aidlc-workspace-manifest.ts` |
| 0.1% | 566us | 0.1% | 566us | `slice` | `[native code]` |
| 0.1% | 565us | 0.1% | 565us | `beforeDelimiter` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 562us | 0.1% | 562us | `pipelineEventAfterFloor` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 562us | 0.1% | 562us | `checkRunStageShared` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 559us | 0.1% | 559us | `priority` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 552us | 0.1% | 552us | `readHeartbeats` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 552us | 0.1% | 552us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 550us | 0.1% | 550us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 546us | 0.5% | 1.7ms | `add` | `<project>/.claude/tools/aidlc-markdown.ts:317` |
| 0.1% | 545us | 0.1% | 545us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 539us | 0.1% | 539us | `lineCount` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 539us | 0.1% | 539us | `inlineContextRoster` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 538us | 0.1% | 538us | `add` | `[native code]` |
| 0.1% | 532us | 0.7% | 2.4ms | `(anonymous)` | `[native code]` |
| 0.1% | 532us | 0.1% | 532us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 532us | 0.1% | 532us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:678` |
| 0.1% | 529us | 0.1% | 529us | `loadScopeGrid` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.1% | 528us | 0.1% | 528us | `parse` | `[native code]` |
| 0.1% | 524us | 0.1% | 524us | `startsWith` | `[native code]` |
| 0.1% | 492us | 0.1% | 492us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 488us | 0.1% | 488us | `validGuardRecoveryAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 481us | 0.1% | 481us | `find` | `[native code]` |
| 0.1% | 480us | 0.1% | 480us | `blockingSensorPicks` | `<project>/.claude/tools/aidlc-lib.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 88.2% | 290.0ms | 32.8% | 107.9ms | `anonymous` | `[native code]` |
| 45.5% | 149.7ms | 0.0% | 0us | `run` | `<project>/.claude/tools/aidlc-orchestrate.ts:30501` |
| 45.5% | 149.7ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-orchestrate.ts:30495` |
| 43.6% | 143.3ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-orchestrate.ts:30422` |
| 43.6% | 143.3ms | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30419` |
| 43.6% | 143.3ms | 0.0% | 0us | `handleNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:15104` |
| 43.6% | 143.3ms | 0.0% | 0us | `withWorkspaceSourceStateCache` | `<project>/.claude/tools/aidlc-lib.ts:24435` |
| 26.1% | 85.9ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 26.1% | 85.9ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 24.2% | 79.7ms | 0.0% | 0us | `markdownBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:556` |
| 24.0% | 79.1ms | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `<project>/.claude/tools/aidlc-lib.ts:39467` |
| 23.6% | 77.7ms | 0.0% | 0us | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38699` |
| 23.4% | 77.1ms | 0.0% | 0us | `visibleMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:999` |
| 20.5% | 67.6ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18862` |
| 20.4% | 67.1ms | 0.0% | 0us | `emitRunStageForSlug` | `<project>/.claude/tools/aidlc-orchestrate.ts:19609` |
| 20.4% | 67.1ms | 0.0% | 0us | `emitForSlug` | `<project>/.claude/tools/aidlc-orchestrate.ts:24474` |
| 20.2% | 66.5ms | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39564` |
| 16.9% | 55.6ms | 16.9% | 55.6ms | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1250` |
| 12.2% | 40.1ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16768` |
| 12.2% | 40.1ms | 0.0% | 0us | `retiredGuardPolicyNotice` | `<project>/.claude/tools/aidlc-orchestrate.ts:26315` |
| 9.4% | 30.9ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:677` |
| 8.9% | 29.5ms | 0.0% | 0us | `guardPolicyAcceptsChanges` | `<project>/.claude/tools/aidlc-lib.ts:39625` |
| 7.1% | 23.3ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13876` |
| 6.9% | 22.8ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 6.9% | 22.8ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 6.9% | 22.8ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 6.9% | 22.8ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 6.5% | 21.4ms | 6.5% | 21.4ms | `exec` | `[native code]` |
| 6.1% | 20.0ms | 0.0% | 0us | `internal:streams/legacy` | `internal:streams/legacy:2` |
| 6.0% | 19.9ms | 0.1% | 596us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:447` |
| 5.0% | 16.6ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3692` |
| 4.4% | 14.7ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13800` |
| 4.3% | 14.4ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18147` |
| 4.3% | 14.3ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:901` |
| 4.2% | 14.0ms | 0.0% | 0us | `resolvePlanApprovalSetting` | `<project>/.claude/tools/aidlc-guard-switch.ts:984` |
| 3.4% | 11.4ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:679` |
| 3.4% | 11.4ms | 0.3% | 1.1ms | `map` | `[native code]` |
| 3.4% | 11.2ms | 0.0% | 0us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33754` |
| 3.0% | 10.1ms | 2.2% | 7.4ms | `render` | `[native code]` |
| 3.0% | 10.1ms | 0.0% | 0us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:168` |
| 3.0% | 9.9ms | 0.0% | 0us | `currentPipelineLinkReceipts` | `<project>/.claude/tools/aidlc-lib.ts:33580` |
| 3.0% | 9.8ms | 0.0% | 0us | `currentPipelineReuseEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33711` |
| 3.0% | 9.8ms | 0.0% | 0us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33794` |
| 2.9% | 9.7ms | 0.0% | 0us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts:1523` |
| 2.9% | 9.6ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2602` |
| 2.5% | 8.2ms | 0.0% | 0us | `forEach` | `[native code]` |
| 2.0% | 6.8ms | 0.0% | 0us | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:370` |
| 2.0% | 6.7ms | 0.2% | 815us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:674` |
| 2.0% | 6.6ms | 0.0% | 0us | `codekbCtxFor` | `<project>/.claude/tools/aidlc-orchestrate.ts:13172` |
| 2.0% | 6.6ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:17023` |
| 1.8% | 6.1ms | 0.0% | 0us | `gitCommonDirOf` | `<project>/.claude/tools/aidlc-git.ts:167` |
| 1.8% | 6.1ms | 0.0% | 0us | `mainCheckoutRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4268` |
| 1.8% | 6.1ms | 0.0% | 0us | `codekbRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4331` |
| 1.8% | 5.9ms | 1.8% | 5.9ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 1.7% | 5.9ms | 1.7% | 5.9ms | `html` | `[native code]` |
| 1.7% | 5.8ms | 0.0% | 0us | `stageOfPlan` | `<project>/.claude/tools/aidlc-orchestrate.ts:27963` |
| 1.7% | 5.8ms | 0.0% | 0us | `narrateSpecialistStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:4226` |
| 1.7% | 5.8ms | 0.0% | 0us | `parseStateStageSuffixes` | `<project>/.claude/tools/aidlc-lib.ts:37838` |
| 1.7% | 5.8ms | 0.0% | 0us | `filter` | `[native code]` |
| 1.7% | 5.8ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:14046` |
| 1.7% | 5.8ms | 0.0% | 0us | `effectivePlanAction` | `<project>/.claude/tools/aidlc-lib.ts:37479` |
| 1.7% | 5.8ms | 0.0% | 0us | `runs` | `<project>/.claude/tools/aidlc-lib.ts:37502` |
| 1.7% | 5.8ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:37514` |
| 1.6% | 5.5ms | 0.0% | 0us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:418` |
| 1.6% | 5.4ms | 0.0% | 0us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts:470` |
| 1.6% | 5.4ms | 0.0% | 0us | `settle` | `<project>/.claude/tools/aidlc-markdown.ts:432` |
| 1.6% | 5.4ms | 0.0% | 0us | `neutral` | `<project>/.claude/tools/aidlc-markdown.ts:425` |
| 1.6% | 5.4ms | 0.0% | 0us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:440` |
| 1.5% | 5.1ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14768` |
| 1.3% | 4.5ms | 0.0% | 0us | `readRuleBundle` | `<project>/.claude/tools/aidlc-steering.ts:408` |
| 1.2% | 4.1ms | 0.0% | 0us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:319` |
| 1.2% | 4.1ms | 1.2% | 4.1ms | `spawnSync` | `[native code]` |
| 1.2% | 4.1ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 1.2% | 4.1ms | 0.0% | 0us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts:1522` |
| 1.2% | 4.0ms | 0.0% | 0us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts:477` |
| 1.2% | 4.0ms | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30368` |
| 1.1% | 3.8ms | 0.5% | 1.9ms | `readFileSync` | `[native code]` |
| 1.1% | 3.7ms | 1.1% | 3.7ms | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 1.0% | 3.4ms | 1.0% | 3.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 1.0% | 3.3ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1857` |
| 0.9% | 3.2ms | 0.0% | 0us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:1086` |
| 0.9% | 3.0ms | 0.9% | 3.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:373` |
| 0.8% | 2.7ms | 0.4% | 1.3ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:757` |
| 0.8% | 2.7ms | 0.6% | 1.9ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:372` |
| 0.8% | 2.6ms | 0.0% | 0us | `loadScopeMetadataAll` | `<project>/.claude/tools/aidlc-lib.ts:36053` |
| 0.8% | 2.6ms | 0.0% | 0us | `loadScopeMapping` | `<project>/.claude/tools/aidlc-lib.ts:36268` |
| 0.8% | 2.6ms | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39543` |
| 0.8% | 2.6ms | 0.0% | 0us | `scopeGuardPolicyDefault` | `<project>/.claude/tools/aidlc-lib.ts:39501` |
| 0.8% | 2.6ms | 0.8% | 2.6ms | `test` | `[native code]` |
| 0.8% | 2.6ms | 0.0% | 0us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts:36209` |
| 0.8% | 2.6ms | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1092` |
| 0.7% | 2.5ms | 0.0% | 0us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:402` |
| 0.7% | 2.5ms | 0.0% | 0us | `locateMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:406` |
| 0.7% | 2.4ms | 0.5% | 1.8ms | `withoutMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:380` |
| 0.7% | 2.4ms | 0.1% | 532us | `(anonymous)` | `[native code]` |
| 0.7% | 2.4ms | 0.7% | 2.4ms | `node:crypto` | `node:crypto:97` |
| 0.6% | 2.2ms | 0.3% | 1.1ms | `sort` | `[native code]` |
| 0.6% | 2.2ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18564` |
| 0.6% | 2.2ms | 0.6% | 2.2ms | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.6% | 2.1ms | 0.6% | 2.1ms | `completionReceiptsFromAudit` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.6% | 2.0ms | 0.4% | 1.4ms | `assign` | `<project>/.claude/tools/aidlc-markdown.ts:744` |
| 0.6% | 2.0ms | 0.6% | 2.0ms | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:369` |
| 0.6% | 2.0ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-orchestrate.ts:15327` |
| 0.6% | 2.0ms | 0.6% | 2.0ms | `toLocaleString` | `[native code]` |
| 0.6% | 1.9ms | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1528` |
| 0.5% | 1.9ms | 0.5% | 1.9ms | `setName` | `node:fs:673` |
| 0.5% | 1.9ms | 0.0% | 0us | `node:fs` | `node:fs:716` |
| 0.5% | 1.9ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-workspace-sync.ts:75` |
| 0.5% | 1.8ms | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1676` |
| 0.5% | 1.8ms | 0.3% | 1.2ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:354` |
| 0.5% | 1.8ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:760` |
| 0.5% | 1.8ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2655` |
| 0.5% | 1.8ms | 0.5% | 1.8ms | `split` | `[native code]` |
| 0.5% | 1.7ms | 0.5% | 1.7ms | `join` | `[native code]` |
| 0.5% | 1.7ms | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9809` |
| 0.5% | 1.7ms | 0.0% | 0us | `pendingGuardRecoveryDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:26350` |
| 0.5% | 1.7ms | 0.1% | 546us | `add` | `<project>/.claude/tools/aidlc-markdown.ts:317` |
| 0.5% | 1.6ms | 0.0% | 0us | `rulesContentEntries` | `<project>/.claude/tools/aidlc-steering.ts:115` |
| 0.5% | 1.6ms | 0.0% | 0us | `installedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:116` |
| 0.4% | 1.5ms | 0.4% | 1.5ms | `getDeprecationWarningEmitter` | `internal:util/deprecate:3` |
| 0.4% | 1.5ms | 0.0% | 0us | `node:crypto` | `node:crypto:189` |
| 0.4% | 1.5ms | 0.0% | 0us | `deprecate` | `internal:util/deprecate:17` |
| 0.4% | 1.4ms | 0.2% | 743us | `fstatSync` | `[native code]` |
| 0.4% | 1.4ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.4% | 1.4ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:858` |
| 0.4% | 1.4ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3684` |
| 0.4% | 1.4ms | 0.0% | 0us | `treeEntrySkillInvocation` | `<project>/.claude/tools/aidlc-runtime-paths.ts:626` |
| 0.4% | 1.4ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-utility.ts:847` |
| 0.4% | 1.4ms | 0.4% | 1.4ms | `runtimeHarnessDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.4% | 1.4ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-audit.ts:957` |
| 0.4% | 1.4ms | 0.4% | 1.4ms | `RegExp` | `[native code]` |
| 0.4% | 1.4ms | 0.0% | 0us | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:594` |
| 0.4% | 1.4ms | 0.2% | 735us | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.4% | 1.3ms | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1527` |
| 0.4% | 1.3ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13883` |
| 0.4% | 1.3ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:33896` |
| 0.4% | 1.3ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14878` |
| 0.4% | 1.3ms | 0.4% | 1.3ms | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38707` |
| 0.4% | 1.3ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2596` |
| 0.4% | 1.3ms | 0.1% | 579us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:834` |
| 0.4% | 1.3ms | 0.0% | 0us | `bunLaunchFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:254` |
| 0.4% | 1.3ms | 0.0% | 0us | `aidlcToolInvocation` | `<project>/.claude/tools/aidlc-runtime-paths.ts:676` |
| 0.4% | 1.3ms | 0.4% | 1.3ms | `nearest` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.4% | 1.3ms | 0.0% | 0us | `hookLiveness` | `<project>/.claude/tools/aidlc-lib.ts:27814` |
| 0.4% | 1.3ms | 0.2% | 666us | `mkdirSync` | `[native code]` |
| 0.3% | 1.3ms | 0.0% | 0us | `every` | `[native code]` |
| 0.3% | 1.2ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:868` |
| 0.3% | 1.2ms | 0.3% | 1.2ms | `markdownContentStart` | `<project>/.claude/tools/aidlc-markdown.ts:523` |
| 0.3% | 1.2ms | 0.0% | 0us | `contentOf` | `<project>/.claude/tools/aidlc-markdown.ts:748` |
| 0.3% | 1.2ms | 0.0% | 0us | `spawnSync` | `node:child_process:216` |
| 0.3% | 1.2ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14805` |
| 0.3% | 1.2ms | 0.0% | 0us | `fitPipelineRecord` | `<project>/.claude/tools/aidlc-orchestrate.ts:14397` |
| 0.3% | 1.2ms | 0.0% | 0us | `harnessDirectiveLimit` | `<project>/.claude/tools/aidlc-lib.ts:1336` |
| 0.3% | 1.2ms | 0.0% | 0us | `directiveLimit` | `<project>/.claude/tools/aidlc-orchestrate.ts:12690` |
| 0.3% | 1.2ms | 0.0% | 0us | `directiveMaxBytes` | `<project>/.claude/tools/aidlc-orchestrate.ts:12699` |
| 0.3% | 1.2ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.3% | 1.2ms | 0.1% | 630us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.3% | 1.2ms | 0.0% | 0us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts:2359` |
| 0.3% | 1.2ms | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.claude/tools/aidlc-lib.ts:8993` |
| 0.3% | 1.1ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:786` |
| 0.3% | 1.1ms | 0.0% | 0us | `bound join` | `[native code]` |
| 0.3% | 1.1ms | 0.0% | 0us | `codekbRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4321` |
| 0.3% | 1.1ms | 0.0% | 0us | `runtimeHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1069` |
| 0.3% | 1.1ms | 0.3% | 1.1ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:166` |
| 0.3% | 1.1ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18824` |
| 0.3% | 1.1ms | 0.0% | 0us | `agentRulesSection` | `<project>/.claude/tools/aidlc-includes.ts:94` |
| 0.3% | 1.1ms | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:109` |
| 0.3% | 1.1ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13792` |
| 0.3% | 1.0ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:343` |
| 0.3% | 1.0ms | 0.0% | 0us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:403` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `record` | `<project>/.claude/tools/aidlc-markdown.ts:395` |
| 0.3% | 1.0ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13775` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:177` |
| 0.3% | 1.0ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18296` |
| 0.3% | 1.0ms | 0.0% | 0us | `openStageQuestion` | `<project>/.claude/tools/aidlc-orchestrate.ts:5037` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `typedSettingModifiers` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.3% | 1.0ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:17091` |
| 0.3% | 1.0ms | 0.3% | 1.0ms | `replace` | `[native code]` |
| 0.3% | 991us | 0.3% | 991us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:938` |
| 0.2% | 836us | 0.2% | 836us | `text` | `<project>/.claude/tools/aidlc-markdown.ts:190` |
| 0.2% | 784us | 0.2% | 784us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.2% | 781us | 0.2% | 781us | `loadStageGraphAll` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 781us | 0.0% | 0us | `loadGraph` | `<project>/.claude/tools/aidlc-graph.ts:1444` |
| 0.2% | 781us | 0.0% | 0us | `loadStageGraph` | `<project>/.claude/tools/aidlc-lib.ts:35909` |
| 0.2% | 781us | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1084` |
| 0.2% | 772us | 0.0% | 0us | `internal:primordials` | `internal:primordials:83` |
| 0.2% | 772us | 0.0% | 0us | `bound call` | `[native code]` |
| 0.2% | 772us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.2% | 772us | 0.2% | 772us | `call` | `[native code]` |
| 0.2% | 772us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.2% | 772us | 0.2% | 772us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:822` |
| 0.2% | 772us | 0.0% | 0us | `makeSafe` | `internal:primordials:35` |
| 0.2% | 763us | 0.2% | 763us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:398` |
| 0.2% | 756us | 0.2% | 756us | `parsePluginCommand` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 756us | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1650` |
| 0.2% | 756us | 0.0% | 0us | `parseNextFlags` | `<project>/.claude/tools/aidlc-orchestrate.ts:8804` |
| 0.2% | 746us | 0.2% | 746us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:401` |
| 0.2% | 743us | 0.0% | 0us | `orderedPipelineEvidenceEvents` | `<project>/.claude/tools/aidlc-lib.ts:33291` |
| 0.2% | 743us | 0.0% | 0us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2995` |
| 0.2% | 743us | 0.0% | 0us | `currentPipelineLinkReceipts` | `<project>/.claude/tools/aidlc-lib.ts:33575` |
| 0.2% | 743us | 0.2% | 743us | `leadsOwnDoneNow` | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.2% | 743us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16915` |
| 0.2% | 743us | 0.0% | 0us | `readAppendOnlyFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2445` |
| 0.2% | 743us | 0.0% | 0us | `readAuditShardTexts` | `<project>/.claude/tools/aidlc-record-core.ts:2700` |
| 0.2% | 736us | 0.2% | 736us | `spawnSync` | `node:child_process` |
| 0.2% | 735us | 0.0% | 0us | `performIteration` | `[native code]` |
| 0.2% | 735us | 0.0% | 0us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts:27227` |
| 0.2% | 735us | 0.0% | 0us | `sessionBindingPath` | `<project>/.claude/tools/aidlc-record-core.ts:638` |
| 0.2% | 735us | 0.0% | 0us | `next` | `[native code]` |
| 0.2% | 735us | 0.2% | 735us | `/\[((?:\\.\|[^\\[\]])+)\]/g` | `[native code]` |
| 0.2% | 735us | 0.0% | 0us | `reverseEngineeringScopeAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:7477` |
| 0.2% | 735us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:660` |
| 0.2% | 735us | 0.0% | 0us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts:462` |
| 0.2% | 735us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18851` |
| 0.2% | 733us | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1087` |
| 0.2% | 733us | 0.0% | 0us | `parseCheckboxes` | `<project>/.claude/tools/aidlc-record-core.ts:3533` |
| 0.2% | 731us | 0.2% | 731us | `retainedTransportForCurrentState` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.2% | 729us | 0.0% | 0us | `docsRoot` | `<project>/.claude/tools/aidlc-record-core.ts:161` |
| 0.2% | 729us | 0.0% | 0us | `withKeptReplies` | `<project>/.claude/tools/aidlc-orchestrate.ts:3582` |
| 0.2% | 729us | 0.0% | 0us | `stageDir` | `<project>/.claude/tools/aidlc-lib.ts:30015` |
| 0.2% | 729us | 0.0% | 0us | `resolveRecordDir` | `<project>/.claude/tools/aidlc-record-core.ts:145` |
| 0.2% | 729us | 0.0% | 0us | `withBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts:3106` |
| 0.2% | 729us | 0.2% | 729us | `pendingBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.2% | 729us | 0.0% | 0us | `withBuiltPlanReviewRoute` | `<project>/.claude/tools/aidlc-orchestrate.ts:3441` |
| 0.2% | 729us | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:999` |
| 0.2% | 729us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2592` |
| 0.2% | 719us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:251` |
| 0.2% | 719us | 0.2% | 719us | `writer` | `[native code]` |
| 0.2% | 718us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16710` |
| 0.2% | 718us | 0.0% | 0us | `homeLocation` | `<project>/.claude/tools/aidlc-unit-teams.ts:90` |
| 0.2% | 718us | 0.2% | 718us | `match` | `[native code]` |
| 0.2% | 718us | 0.0% | 0us | `getField` | `<project>/.claude/tools/aidlc-record-core.ts:3483` |
| 0.2% | 718us | 0.0% | 0us | `switchSoloToTeams` | `<project>/.claude/tools/aidlc-unit.ts:20652` |
| 0.2% | 716us | 0.2% | 716us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.2% | 714us | 0.0% | 0us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:1088` |
| 0.2% | 707us | 0.2% | 707us | `briefNote` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.2% | 707us | 0.0% | 0us | `withAgentNotes` | `<project>/.claude/tools/aidlc-directive.ts:2218` |
| 0.2% | 704us | 0.0% | 0us | `hookActivation` | `<project>/.claude/tools/aidlc-lib.ts:27521` |
| 0.2% | 704us | 0.2% | 704us | `resolveHarnessRoot` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 704us | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1656` |
| 0.2% | 704us | 0.0% | 0us | `harnessDataPath` | `<project>/.claude/tools/aidlc-lib.ts:1013` |
| 0.2% | 704us | 0.0% | 0us | `readShippedHarnessData` | `<project>/.claude/tools/aidlc-lib.ts:1021` |
| 0.2% | 704us | 0.0% | 0us | `resolveHarnessPath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1696` |
| 0.2% | 702us | 0.0% | 0us | `directiveLimitFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1307` |
| 0.2% | 702us | 0.2% | 702us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 702us | 0.2% | 702us | `harnessDataLimit` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 698us | 0.0% | 0us | `pipelineLinkCommand` | `<project>/.claude/tools/aidlc-lib.ts:33875` |
| 0.2% | 698us | 0.2% | 698us | `runtimeProjectDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:888` |
| 0.2% | 696us | 0.2% | 696us | `hideFromStack` | `internal:shared` |
| 0.2% | 696us | 0.0% | 0us | `node:events` | `node:events:10` |
| 0.2% | 696us | 0.0% | 0us | `internal:validators` | `internal:validators:67` |
| 0.2% | 693us | 0.2% | 693us | `open` | `<project>/.claude/tools/aidlc-markdown.ts:165` |
| 0.2% | 693us | 0.0% | 0us | `heading` | `<project>/.claude/tools/aidlc-markdown.ts:169` |
| 0.2% | 693us | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `<project>/.claude/tools/aidlc-lib.ts:39464` |
| 0.2% | 693us | 0.2% | 693us | `existsSync` | `[native code]` |
| 0.2% | 693us | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.2% | 691us | 0.0% | 0us | `sayPendingPersonLines` | `<project>/.claude/tools/aidlc-orchestrate.ts:2229` |
| 0.2% | 691us | 0.0% | 0us | `withPlanApprovalRoute` | `<project>/.claude/tools/aidlc-orchestrate.ts:3303` |
| 0.2% | 691us | 0.2% | 691us | `withLead` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.2% | 691us | 0.0% | 0us | `routePlanApproval` | `<project>/.claude/tools/aidlc-orchestrate.ts:3317` |
| 0.2% | 691us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2638` |
| 0.2% | 691us | 0.2% | 691us | `isPlanApprovalBeat` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.2% | 690us | 0.2% | 690us | `indexOf` | `[native code]` |
| 0.2% | 690us | 0.0% | 0us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:200` |
| 0.2% | 688us | 0.0% | 0us | `pipelineLinkCommand` | `<project>/.claude/tools/aidlc-lib.ts:33877` |
| 0.2% | 688us | 0.2% | 688us | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.2% | 688us | 0.0% | 0us | `developerHandoffPaths` | `<project>/.claude/tools/aidlc-lib.ts:33863` |
| 0.2% | 686us | 0.0% | 0us | `owedJumpBack` | `<project>/.claude/tools/aidlc-lib.ts:37798` |
| 0.2% | 686us | 0.0% | 0us | `stagesPassedOverJustNow` | `<project>/.claude/tools/aidlc-lib.ts:37689` |
| 0.2% | 686us | 0.0% | 0us | `stagesOwedBehindCursor` | `<project>/.claude/tools/aidlc-lib.ts:37781` |
| 0.2% | 686us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18595` |
| 0.2% | 686us | 0.2% | 686us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 686us | 0.0% | 0us | `addedStagesPassedOver` | `<project>/.claude/tools/aidlc-lib.ts:37759` |
| 0.2% | 683us | 0.0% | 0us | `whoBuildsNote` | `<project>/.claude/tools/aidlc-orchestrate.ts:6679` |
| 0.2% | 683us | 0.2% | 683us | `unitTeams` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 683us | 0.0% | 0us | `unitsToStaff` | `<project>/.claude/tools/aidlc-orchestrate.ts:6666` |
| 0.2% | 683us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2428` |
| 0.2% | 683us | 0.0% | 0us | `resolveBoltDag` | `<project>/.claude/tools/aidlc-lib.ts:40889` |
| 0.2% | 680us | 0.2% | 680us | `isKillSwitchSource` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 680us | 0.0% | 0us | `resolvePlanApprovalSetting` | `<project>/.claude/tools/aidlc-guard-switch.ts:974` |
| 0.2% | 679us | 0.2% | 679us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:927` |
| 0.2% | 675us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:670` |
| 0.2% | 675us | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `<project>/.claude/tools/aidlc-lib.ts:39460` |
| 0.2% | 675us | 0.2% | 675us | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.2% | 675us | 0.0% | 0us | `changeControlMemoryDir` | `<project>/.claude/tools/aidlc-lib.ts:39442` |
| 0.2% | 674us | 0.2% | 674us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:961` |
| 0.2% | 666us | 0.0% | 0us | `engineWorkflowSelection` | `<project>/.claude/tools/aidlc-orchestrate.ts:30131` |
| 0.2% | 666us | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:996` |
| 0.2% | 666us | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1592` |
| 0.2% | 666us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30233` |
| 0.2% | 666us | 0.0% | 0us | `helperSessionPath` | `<project>/.claude/tools/aidlc-record-core.ts:991` |
| 0.2% | 664us | 0.2% | 664us | `resolveProjectFlag` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 664us | 0.0% | 0us | `humanPresenceGuardDisabled` | `<project>/.claude/tools/aidlc-lib.ts:30541` |
| 0.2% | 664us | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1649` |
| 0.2% | 662us | 0.2% | 662us | `prefixesOf` | `<project>/.claude/tools/aidlc-markdown.ts:731` |
| 0.2% | 659us | 0.0% | 0us | `resolveWithLayers` | `<project>/.claude/tools/aidlc-settings.ts:620` |
| 0.2% | 659us | 0.0% | 0us | `switchOffNotices` | `<project>/.claude/tools/aidlc-recorded-switches.ts:645` |
| 0.2% | 659us | 0.0% | 0us | `normalizeAidlcSettings` | `<project>/.claude/tools/aidlc-settings.ts:451` |
| 0.2% | 659us | 0.0% | 0us | `switchesOff` | `<project>/.claude/tools/aidlc-recorded-switches.ts:139` |
| 0.2% | 659us | 0.0% | 0us | `switchOffNoticesOnce` | `<project>/.claude/tools/aidlc-orchestrate.ts:1366` |
| 0.2% | 659us | 0.2% | 659us | `normalizeSettingsModels` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.2% | 659us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2393` |
| 0.2% | 658us | 0.2% | 658us | `checkOptionalPositiveInteger` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.2% | 658us | 0.0% | 0us | `checkRunStageShared` | `<project>/.claude/tools/aidlc-directive.ts:2799` |
| 0.1% | 657us | 0.1% | 657us | `hasBlockingSensorOverrideAuthorization` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 656us | 0.0% | 0us | `internal:streams/compose` | `internal:streams/compose:2` |
| 0.1% | 656us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.1% | 651us | 0.1% | 651us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:381` |
| 0.1% | 647us | 0.0% | 0us | `withStepNotes` | `<project>/.claude/tools/aidlc-orchestrate.ts:1377` |
| 0.1% | 647us | 0.0% | 0us | `readHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:911` |
| 0.1% | 646us | 0.1% | 646us | `stringify` | `[native code]` |
| 0.1% | 646us | 0.0% | 0us | `retainedTransportForCurrentState` | `<project>/.claude/tools/aidlc-orchestrate.ts:14708` |
| 0.1% | 646us | 0.0% | 0us | `attachRulesIfTheyFit` | `<project>/.claude/tools/aidlc-orchestrate.ts:14369` |
| 0.1% | 646us | 0.0% | 0us | `rulesFitBeside` | `<project>/.claude/tools/aidlc-orchestrate.ts:14361` |
| 0.1% | 640us | 0.1% | 640us | `readSync` | `node:fs` |
| 0.1% | 640us | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9010` |
| 0.1% | 636us | 0.1% | 636us | `Set` | `[native code]` |
| 0.1% | 636us | 0.0% | 0us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts:461` |
| 0.1% | 634us | 0.0% | 0us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2996` |
| 0.1% | 634us | 0.1% | 634us | `copiedAuditBlocks` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 631us | 0.1% | 631us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:314` |
| 0.1% | 631us | 0.0% | 0us | `readRuleBundle` | `<project>/.claude/tools/aidlc-steering.ts:407` |
| 0.1% | 631us | 0.0% | 0us | `withoutCarriedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:149` |
| 0.1% | 631us | 0.1% | 631us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.1% | 627us | 0.0% | 0us | `steeringChunks` | `<project>/.claude/tools/aidlc-orchestrate.ts:14191` |
| 0.1% | 627us | 0.1% | 627us | `markdownSections` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 627us | 0.0% | 0us | `steeringPieces` | `<project>/.claude/tools/aidlc-orchestrate.ts:14175` |
| 0.1% | 627us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14817` |
| 0.1% | 625us | 0.0% | 0us | `markdownBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:541` |
| 0.1% | 621us | 0.1% | 621us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:320` |
| 0.1% | 617us | 0.0% | 0us | `loadStateFileIfPresent` | `<project>/.claude/tools/aidlc-orchestrate.ts:1290` |
| 0.1% | 617us | 0.0% | 0us | `stateFilePathForSelection` | `<project>/.claude/tools/aidlc-lib.ts:7593` |
| 0.1% | 617us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16921` |
| 0.1% | 617us | 0.0% | 0us | `intentsDir` | `<project>/.claude/tools/aidlc-locks.ts:238` |
| 0.1% | 615us | 0.1% | 615us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 613us | 0.1% | 613us | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 613us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:979` |
| 0.1% | 611us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.1% | 611us | 0.1% | 611us | `(anonymous)` | `node:zlib:485` |
| 0.1% | 606us | 0.1% | 606us | `markdownProbeColumn` | `<project>/.claude/tools/aidlc-markdown.ts:257` |
| 0.1% | 606us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:332` |
| 0.1% | 604us | 0.1% | 604us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 604us | 0.1% | 604us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 601us | 0.1% | 601us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1021` |
| 0.1% | 596us | 0.1% | 596us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 595us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:15835` |
| 0.1% | 595us | 0.1% | 595us | `chatHoldsRules` | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 595us | 0.1% | 595us | `isReadOnlyNextArgv` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 595us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14786` |
| 0.1% | 593us | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:53` |
| 0.1% | 593us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14763` |
| 0.1% | 593us | 0.1% | 593us | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.1% | 591us | 0.1% | 591us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:830` |
| 0.1% | 590us | 0.1% | 590us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:863` |
| 0.1% | 587us | 0.1% | 587us | `openDecisionMenu` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 586us | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3935` |
| 0.1% | 586us | 0.1% | 586us | `recordQuestionStep` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 582us | 0.1% | 582us | `swarmWorkerWorktreeMeta` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 582us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30221` |
| 0.1% | 580us | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39528` |
| 0.1% | 580us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:678` |
| 0.1% | 577us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc.ts:1176` |
| 0.1% | 577us | 0.1% | 577us | `(anonymous)` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 576us | 0.1% | 576us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.1% | 576us | 0.1% | 576us | `renderedMarkdownText` | `<project>/.claude/tools/aidlc-markdown.ts:220` |
| 0.1% | 576us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:933` |
| 0.1% | 576us | 0.1% | 576us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9019` |
| 0.1% | 576us | 0.0% | 0us | `readIntentRegistry` | `<project>/.claude/tools/aidlc-record-core.ts:353` |
| 0.1% | 576us | 0.0% | 0us | `jsoncDocumentValue` | `<project>/.claude/tools/aidlc-distribution.ts:1506` |
| 0.1% | 576us | 0.0% | 0us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts:364` |
| 0.1% | 576us | 0.0% | 0us | `parseJsoncNode` | `<project>/.claude/tools/aidlc-distribution.ts:1464` |
| 0.1% | 576us | 0.0% | 0us | `registryList` | `<project>/.claude/tools/aidlc-record-core.ts:334` |
| 0.1% | 576us | 0.0% | 0us | `jsoncTree` | `<project>/.claude/tools/aidlc-distribution.ts:1488` |
| 0.1% | 576us | 0.0% | 0us | `parseJsoncNode` | `<project>/.claude/tools/aidlc-distribution.ts:1452` |
| 0.1% | 576us | 0.0% | 0us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts:27234` |
| 0.1% | 574us | 0.1% | 574us | `normalizeSpawnArguments` | `node:child_process:475` |
| 0.1% | 573us | 0.1% | 573us | `showsGateAgain` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 573us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2360` |
| 0.1% | 571us | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:105` |
| 0.1% | 567us | 0.0% | 0us | `reposManifestAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:6515` |
| 0.1% | 567us | 0.1% | 567us | `reposManifestPath` | `<project>/.claude/tools/aidlc-workspace-manifest.ts` |
| 0.1% | 567us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18853` |
| 0.1% | 566us | 0.1% | 566us | `slice` | `[native code]` |
| 0.1% | 566us | 0.0% | 0us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:212` |
| 0.1% | 565us | 0.0% | 0us | `nextArgsWithRequestFile` | `<project>/.claude/tools/aidlc-orchestrate.ts:30155` |
| 0.1% | 565us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30255` |
| 0.1% | 565us | 0.1% | 565us | `beforeDelimiter` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 562us | 0.1% | 562us | `pipelineEventAfterFloor` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 562us | 0.0% | 0us | `currentPipelineLinkReceipts` | `<project>/.claude/tools/aidlc-lib.ts:33583` |
| 0.1% | 562us | 0.1% | 562us | `checkRunStageShared` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 559us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:417` |
| 0.1% | 559us | 0.1% | 559us | `priority` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 559us | 0.0% | 0us | `directiveLimitFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1298` |
| 0.1% | 559us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:418` |
| 0.1% | 552us | 0.1% | 552us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 552us | 0.1% | 552us | `readHeartbeats` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 552us | 0.0% | 0us | `hookLiveness` | `<project>/.claude/tools/aidlc-lib.ts:27815` |
| 0.1% | 550us | 0.1% | 550us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 545us | 0.1% | 545us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 539us | 0.1% | 539us | `lineCount` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 539us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:770` |
| 0.1% | 539us | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13790` |
| 0.1% | 539us | 0.1% | 539us | `inlineContextRoster` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 538us | 0.1% | 538us | `add` | `[native code]` |
| 0.1% | 538us | 0.0% | 0us | `assign` | `<project>/.claude/tools/aidlc-markdown.ts:741` |
| 0.1% | 532us | 0.1% | 532us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:678` |
| 0.1% | 532us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:678` |
| 0.1% | 532us | 0.1% | 532us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 532us | 0.0% | 0us | `node:zlib` | `node:zlib:162` |
| 0.1% | 532us | 0.0% | 0us | `activeDirectiveMarkerPath` | `<project>/.claude/tools/aidlc-lib.ts:8690` |
| 0.1% | 530us | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:58` |
| 0.1% | 529us | 0.0% | 0us | `subgraphForScope` | `<project>/.claude/tools/aidlc-graph.ts:1718` |
| 0.1% | 529us | 0.1% | 529us | `loadScopeGrid` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.1% | 529us | 0.0% | 0us | `splitConsumesByPresence` | `<project>/.claude/tools/aidlc-orchestrate.ts:13447` |
| 0.1% | 528us | 0.0% | 0us | `updateCommitStep` | `<project>/.claude/tools/aidlc-orchestrate.ts:11861` |
| 0.1% | 528us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18855` |
| 0.1% | 528us | 0.1% | 528us | `parse` | `[native code]` |
| 0.1% | 528us | 0.0% | 0us | `readHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:910` |
| 0.1% | 524us | 0.0% | 0us | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts:2459` |
| 0.1% | 524us | 0.0% | 0us | `completionReceiptsFromAudit` | `<project>/.claude/tools/aidlc-validity.ts:683` |
| 0.1% | 524us | 0.1% | 524us | `startsWith` | `[native code]` |
| 0.1% | 497us | 0.0% | 0us | `currentWorkflowRows` | `<project>/.claude/tools/aidlc-orchestrate.ts:13363` |
| 0.1% | 497us | 0.0% | 0us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.1% | 497us | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2968` |
| 0.1% | 497us | 0.0% | 0us | `splitConsumesByPresence` | `<project>/.claude/tools/aidlc-orchestrate.ts:13448` |
| 0.1% | 497us | 0.0% | 0us | `conditionalRuntimeSkipStages` | `<project>/.claude/tools/aidlc-orchestrate.ts:13404` |
| 0.1% | 492us | 0.1% | 492us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 488us | 0.0% | 0us | `pendingGuardRecoveryDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:26356` |
| 0.1% | 488us | 0.1% | 488us | `validGuardRecoveryAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 481us | 0.0% | 0us | `emitForSlug` | `<project>/.claude/tools/aidlc-orchestrate.ts:24436` |
| 0.1% | 481us | 0.1% | 481us | `find` | `[native code]` |
| 0.1% | 480us | 0.0% | 0us | `hasBlockingSensorOverrideAuthorization` | `<project>/.claude/tools/aidlc-lib.ts:11782` |
| 0.1% | 480us | 0.1% | 480us | `blockingSensorPicks` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 436us | 0.0% | 0us | `openDecisionMenu` | `<project>/.claude/tools/aidlc-lib.ts:14803` |

## Function Details

### `anonymous`
`[native code]` | Self: 32.8% (107.9ms) | Total: 88.2% (290.0ms) | Samples: 8

**Called by:**
- `node:crypto` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `internal:streams/legacy` (3)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `node:zlib` (2)
- `get WriteStream` (2)
- `internal:streams/destroy` (1)
- `node:events` (1)
- `internal:fs/streams` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/compose` (1)

**Calls:**
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `internal:streams/legacy` (3)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `internal:streams/destroy` (1)
- `node:events` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:primordials` (1)
- `internal:streams/compose` (1)
- `internal:validators` (1)

### `(module)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1250` | Self: 16.9% (55.6ms) | Total: 16.9% (55.6ms) | Samples: 1

### `exec`
`[native code]` | Self: 6.5% (21.4ms) | Total: 6.5% (21.4ms) | Samples: 7

**Called by:**
- `classifyMarkdownLines` (4)
- `extractMarkdownSection` (1)
- `parseCheckboxes` (1)
- `parseStateStageSuffixes` (1)

### `render`
`[native code]` | Self: 2.2% (7.4ms) | Total: 3.0% (10.1ms) | Samples: 9

**Called by:**
- `renderMarkdownTree` (12)

**Calls:**
- `heading` (1)
- `(anonymous)` (1)
- `text` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 1.8% (5.9ms) | Total: 1.8% (5.9ms) | Samples: 4

**Called by:**
- `add` (2)
- `map` (1)
- `forEach` (1)

### `html`
`[native code]` | Self: 1.7% (5.9ms) | Total: 1.7% (5.9ms) | Samples: 4

**Called by:**
- `classifyMarkdownLines` (3)
- `neutral` (1)

### `spawnSync`
`[native code]` | Self: 1.2% (4.1ms) | Total: 1.2% (4.1ms) | Samples: 6

**Called by:**
- `spawnSync` (6)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 1.1% (3.7ms) | Total: 1.1% (3.7ms) | Samples: 6

**Called by:**
- `handleNext` (6)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:211` | Self: 1.0% (3.4ms) | Total: 1.0% (3.4ms) | Samples: 5

**Called by:**
- `probeMarkdown` (3)
- `markdownDefinedLabels` (2)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:373` | Self: 0.9% (3.0ms) | Total: 0.9% (3.0ms) | Samples: 2

**Called by:**
- `map` (2)

### `test`
`[native code]` | Self: 0.8% (2.6ms) | Total: 0.8% (2.6ms) | Samples: 1

**Called by:**
- `loadScopeMetadataAll` (1)

### `node:crypto`
`node:crypto:97` | Self: 0.7% (2.4ms) | Total: 0.7% (2.4ms) | Samples: 1

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.6% (2.2ms) | Total: 0.6% (2.2ms) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `completionReceiptsFromAudit`
`<project>/.claude/tools/aidlc-validity.ts` | Self: 0.6% (2.1ms) | Total: 0.6% (2.1ms) | Samples: 1

**Called by:**
- `inspectStageValidity` (1)

### `withMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:369` | Self: 0.6% (2.0ms) | Total: 0.6% (2.0ms) | Samples: 3

**Called by:**
- `neutral` (3)

### `toLocaleString`
`[native code]` | Self: 0.6% (2.0ms) | Total: 0.6% (2.0ms) | Samples: 3

**Called by:**
- `(module)` (3)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:372` | Self: 0.6% (1.9ms) | Total: 0.8% (2.7ms) | Samples: 3

**Called by:**
- `map` (4)

**Calls:**
- `sort` (1)

### `setName`
`node:fs:673` | Self: 0.5% (1.9ms) | Total: 0.5% (1.9ms) | Samples: 1

**Called by:**
- `node:fs` (1)

### `readFileSync`
`[native code]` | Self: 0.5% (1.9ms) | Total: 1.1% (3.8ms) | Samples: 3

**Called by:**
- `readFileSync` (3)
- `readHarnessName` (1)
- `agentRules` (1)
- `helperSessionRoot` (1)

**Calls:**
- `readFileSync` (3)

### `withoutMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:380` | Self: 0.5% (1.8ms) | Total: 0.7% (2.4ms) | Samples: 3

**Called by:**
- `classifyMarkdownLines` (2)
- `neutral` (2)

**Calls:**
- `(anonymous)` (1)

### `split`
`[native code]` | Self: 0.5% (1.8ms) | Total: 0.5% (1.8ms) | Samples: 3

**Called by:**
- `parseAuditShardEvents` (1)
- `classifyMarkdownLines` (1)
- `markdownBlocks` (1)

### `join`
`[native code]` | Self: 0.5% (1.7ms) | Total: 0.5% (1.7ms) | Samples: 3

**Called by:**
- `bound join` (2)
- `classifyMarkdownLines` (1)

### `getDeprecationWarningEmitter`
`internal:util/deprecate:3` | Self: 0.4% (1.5ms) | Total: 0.4% (1.5ms) | Samples: 1

**Called by:**
- `deprecate` (1)

### `assign`
`<project>/.claude/tools/aidlc-markdown.ts:744` | Self: 0.4% (1.4ms) | Total: 0.6% (2.0ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

**Calls:**
- `prefixesOf` (1)

### `runtimeHarnessDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.4% (1.4ms) | Total: 0.4% (1.4ms) | Samples: 1

**Called by:**
- `treeEntrySkillInvocation` (1)

### `RegExp`
`[native code]` | Self: 0.4% (1.4ms) | Total: 0.4% (1.4ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:757` | Self: 0.4% (1.3ms) | Total: 0.8% (2.7ms) | Samples: 1

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `nearest` (1)

### `memorySectionBody`
`<project>/.claude/tools/aidlc-lib.ts:38707` | Self: 0.4% (1.3ms) | Total: 0.4% (1.3ms) | Samples: 1

**Called by:**
- `memoryGuardPolicyDeclarations` (1)

### `nearest`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.4% (1.3ms) | Total: 0.4% (1.3ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `markdownContentStart`
`<project>/.claude/tools/aidlc-markdown.ts:523` | Self: 0.3% (1.2ms) | Total: 0.3% (1.2ms) | Samples: 1

**Called by:**
- `contentOf` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:354` | Self: 0.3% (1.2ms) | Total: 0.5% (1.8ms) | Samples: 2

**Called by:**
- `forEach` (3)

**Calls:**
- `add` (1)

### `sort`
`[native code]` | Self: 0.3% (1.1ms) | Total: 0.6% (2.2ms) | Samples: 2

**Called by:**
- `openDecisionMenu` (1)
- `discoverProjectHarnesses` (1)
- `classifyMarkdownLines` (1)
- `(anonymous)` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:166` | Self: 0.3% (1.1ms) | Total: 0.3% (1.1ms) | Samples: 1

**Called by:**
- `render` (1)

### `map`
`[native code]` | Self: 0.3% (1.1ms) | Total: 3.4% (11.4ms) | Samples: 2

**Called by:**
- `withMarkdownProbes` (8)
- `buildRunStageDirective` (2)
- `stagesPassedOverJustNow` (1)
- `node:zlib` (1)
- `memorySectionBody` (1)
- `(module)` (1)
- `withoutCommentBlocks` (1)

**Calls:**
- `(anonymous)` (4)
- `(anonymous)` (2)
- `(anonymous)` (2)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `record`
`<project>/.claude/tools/aidlc-markdown.ts:395` | Self: 0.3% (1.0ms) | Total: 0.3% (1.0ms) | Samples: 1

**Called by:**
- `visit` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:177` | Self: 0.3% (1.0ms) | Total: 0.3% (1.0ms) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `typedSettingModifiers`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.3% (1.0ms) | Total: 0.3% (1.0ms) | Samples: 1

**Called by:**
- `routeNext` (1)

### `replace`
`[native code]` | Self: 0.3% (1.0ms) | Total: 0.3% (1.0ms) | Samples: 1

**Called by:**
- `neutral` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:938` | Self: 0.3% (991us) | Total: 0.3% (991us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `text`
`<project>/.claude/tools/aidlc-markdown.ts:190` | Self: 0.2% (836us) | Total: 0.2% (836us) | Samples: 1

**Called by:**
- `render` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:674` | Self: 0.2% (815us) | Total: 2.0% (6.7ms) | Samples: 1

**Called by:**
- `markdownBlocks` (5)

**Calls:**
- `html` (3)
- `join` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.2% (784us) | Total: 0.2% (784us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `loadStageGraphAll`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (781us) | Total: 0.2% (781us) | Samples: 1

**Called by:**
- `loadStageGraph` (1)

### `join`
`<project>/.claude/tools/aidlc-markdown.ts:822` | Self: 0.2% (772us) | Total: 0.2% (772us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `call`
`[native code]` | Self: 0.2% (772us) | Total: 0.2% (772us) | Samples: 1

**Called by:**
- `bound call` (1)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:398` | Self: 0.2% (763us) | Total: 0.2% (763us) | Samples: 1

**Called by:**
- `visit` (1)

### `parsePluginCommand`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (756us) | Total: 0.2% (756us) | Samples: 1

**Called by:**
- `parseNextFlags` (1)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:401` | Self: 0.2% (746us) | Total: 0.2% (746us) | Samples: 1

**Called by:**
- `visit` (1)

### `leadsOwnDoneNow`
`<project>/.claude/tools/aidlc-unit.ts` | Self: 0.2% (743us) | Total: 0.2% (743us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `fstatSync`
`[native code]` | Self: 0.2% (743us) | Total: 0.4% (1.4ms) | Samples: 1

**Called by:**
- `readAppendOnlyFileNoFollowOrThrow` (1)
- `fstatSync` (1)

**Calls:**
- `fstatSync` (1)

### `spawnSync`
`node:child_process` | Self: 0.2% (736us) | Total: 0.2% (736us) | Samples: 1

**Called by:**
- `gitCommonDirOf` (1)

### `workspaceEnginePath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1636` | Self: 0.2% (735us) | Total: 0.4% (1.4ms) | Samples: 1

**Called by:**
- `sessionRecordPath` (2)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `/\[((?:\\.\|[^\\[\]])+)\]/g`
`[native code]` | Self: 0.2% (735us) | Total: 0.2% (735us) | Samples: 1

**Called by:**
- `next` (1)

### `retainedTransportForCurrentState`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.2% (731us) | Total: 0.2% (731us) | Samples: 1

**Called by:**
- `transportRunStage` (1)

### `pendingBuiltPlanReviews`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts` | Self: 0.2% (729us) | Total: 0.2% (729us) | Samples: 1

**Called by:**
- `withBuiltPlanReviews` (1)

### `writer`
`[native code]` | Self: 0.2% (719us) | Total: 0.2% (719us) | Samples: 1

**Called by:**
- `WriteStream` (1)

### `match`
`[native code]` | Self: 0.2% (718us) | Total: 0.2% (718us) | Samples: 1

**Called by:**
- `getField` (1)

### `markdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.2% (716us) | Total: 0.2% (716us) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `briefNote`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.2% (707us) | Total: 0.2% (707us) | Samples: 1

**Called by:**
- `withAgentNotes` (1)

### `resolveHarnessRoot`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.2% (704us) | Total: 0.2% (704us) | Samples: 1

**Called by:**
- `resolveHarnessPath` (1)

### `harnessDataLimit`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.2% (702us) | Total: 0.2% (702us) | Samples: 1

**Called by:**
- `directiveLimitFor` (1)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.2% (702us) | Total: 0.2% (702us) | Samples: 1

**Called by:**
- `hookLiveness` (1)

### `runtimeProjectDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts:888` | Self: 0.2% (698us) | Total: 0.2% (698us) | Samples: 1

**Called by:**
- `bunLaunchFor` (1)

### `hideFromStack`
`internal:shared` | Self: 0.2% (696us) | Total: 0.2% (696us) | Samples: 1

**Called by:**
- `internal:validators` (1)

### `open`
`<project>/.claude/tools/aidlc-markdown.ts:165` | Self: 0.2% (693us) | Total: 0.2% (693us) | Samples: 1

**Called by:**
- `heading` (1)

### `existsSync`
`[native code]` | Self: 0.2% (693us) | Total: 0.2% (693us) | Samples: 1

**Called by:**
- `existsSync` (1)

### `isPlanApprovalBeat`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts` | Self: 0.2% (691us) | Total: 0.2% (691us) | Samples: 1

**Called by:**
- `routePlanApproval` (1)

### `withLead`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.2% (691us) | Total: 0.2% (691us) | Samples: 1

**Called by:**
- `sayPendingPersonLines` (1)

### `indexOf`
`[native code]` | Self: 0.2% (690us) | Total: 0.2% (690us) | Samples: 1

**Called by:**
- `renderMarkdownTree` (1)

### `normalizeSpawnArguments`
`node:child_process:477` | Self: 0.2% (688us) | Total: 0.2% (688us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (686us) | Total: 0.2% (686us) | Samples: 1

**Called by:**
- `map` (1)

### `unitTeams`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (683us) | Total: 0.2% (683us) | Samples: 1

**Called by:**
- `resolveBoltDag` (1)

### `isKillSwitchSource`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (680us) | Total: 0.2% (680us) | Samples: 1

**Called by:**
- `resolvePlanApprovalSetting` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:927` | Self: 0.2% (679us) | Total: 0.2% (679us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-record-core.ts:652` | Self: 0.2% (675us) | Total: 0.2% (675us) | Samples: 1

**Called by:**
- `every` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:961` | Self: 0.2% (674us) | Total: 0.2% (674us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `mkdirSync`
`[native code]` | Self: 0.2% (666us) | Total: 0.4% (1.3ms) | Samples: 1

**Called by:**
- `mkdirSync` (1)
- `ensureWorkspaceEngineFolder` (1)

**Calls:**
- `mkdirSync` (1)

### `resolveProjectFlag`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (664us) | Total: 0.2% (664us) | Samples: 1

**Called by:**
- `humanPresenceGuardDisabled` (1)

### `prefixesOf`
`<project>/.claude/tools/aidlc-markdown.ts:731` | Self: 0.2% (662us) | Total: 0.2% (662us) | Samples: 1

**Called by:**
- `assign` (1)

### `normalizeSettingsModels`
`<project>/.claude/tools/aidlc-settings.ts` | Self: 0.2% (659us) | Total: 0.2% (659us) | Samples: 1

**Called by:**
- `normalizeAidlcSettings` (1)

### `checkOptionalPositiveInteger`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.2% (658us) | Total: 0.2% (658us) | Samples: 1

**Called by:**
- `checkRunStageShared` (1)

### `hasBlockingSensorOverrideAuthorization`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (657us) | Total: 0.1% (657us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:381` | Self: 0.1% (651us) | Total: 0.1% (651us) | Samples: 1

**Called by:**
- `withoutMarkdownProbes` (1)

### `stringify`
`[native code]` | Self: 0.1% (646us) | Total: 0.1% (646us) | Samples: 1

**Called by:**
- `rulesFitBeside` (1)

### `readSync`
`node:fs` | Self: 0.1% (640us) | Total: 0.1% (640us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `Set`
`[native code]` | Self: 0.1% (636us) | Total: 0.1% (636us) | Samples: 1

**Called by:**
- `markdownDefinedLabels` (1)

### `copiedAuditBlocks`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (634us) | Total: 0.1% (634us) | Samples: 1

**Called by:**
- `readAuditShardEvents` (1)

### `markdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:314` | Self: 0.1% (631us) | Total: 0.1% (631us) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts` | Self: 0.1% (631us) | Total: 0.1% (631us) | Samples: 1

**Called by:**
- `every` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.1% (630us) | Total: 0.3% (1.2ms) | Samples: 1

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (1)

### `markdownSections`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (627us) | Total: 0.1% (627us) | Samples: 1

**Called by:**
- `steeringPieces` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:320` | Self: 0.1% (621us) | Total: 0.1% (621us) | Samples: 1

**Called by:**
- `forEach` (1)

### `withoutCommentBlocks`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (615us) | Total: 0.1% (615us) | Samples: 1

**Called by:**
- `readRuleBundle` (1)

### `markdownRepairs`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (613us) | Total: 0.1% (613us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `(anonymous)`
`node:zlib:485` | Self: 0.1% (611us) | Total: 0.1% (611us) | Samples: 1

**Called by:**
- `map` (1)

### `markdownProbeColumn`
`<project>/.claude/tools/aidlc-markdown.ts:257` | Self: 0.1% (606us) | Total: 0.1% (606us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (604us) | Total: 0.1% (604us) | Samples: 1

**Called by:**
- `codekbRepoName` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (604us) | Total: 0.1% (604us) | Samples: 1

**Called by:**
- `run` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:1021` | Self: 0.1% (601us) | Total: 0.1% (601us) | Samples: 1

**Called by:**
- `map` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:447` | Self: 0.1% (596us) | Total: 6.0% (19.9ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (25)

**Calls:**
- `renderMarkdownTree` (9)
- `withMarkdownProbes` (7)
- `renderMarkdownTree` (3)
- `locateMarkdownProbes` (3)
- `renderMarkdownTree` (1)
- `renderMarkdownTree` (1)

### `validateDirective`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (596us) | Total: 0.1% (596us) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `isReadOnlyNextArgv`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (595us) | Total: 0.1% (595us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `chatHoldsRules`
`<project>/.claude/tools/aidlc-rules-held.ts` | Self: 0.1% (595us) | Total: 0.1% (595us) | Samples: 1

**Called by:**
- `transportRunStage` (1)

### `stripFencedCodeBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:83` | Self: 0.1% (593us) | Total: 0.1% (593us) | Samples: 1

**Called by:**
- `extractMarkdownSection` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:830` | Self: 0.1% (591us) | Total: 0.1% (591us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:863` | Self: 0.1% (590us) | Total: 0.1% (590us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `openDecisionMenu`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (587us) | Total: 0.1% (587us) | Samples: 1

**Called by:**
- `openStageQuestion` (1)

### `recordQuestionStep`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (586us) | Total: 0.1% (586us) | Samples: 1

**Called by:**
- `emit` (1)

### `swarmWorkerWorktreeMeta`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (582us) | Total: 0.1% (582us) | Samples: 1

**Called by:**
- `main` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:834` | Self: 0.1% (579us) | Total: 0.4% (1.3ms) | Samples: 1

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `join` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (577us) | Total: 0.1% (577us) | Samples: 1

**Called by:**
- `map` (1)

### `renderedMarkdownText`
`<project>/.claude/tools/aidlc-markdown.ts:220` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `skipJsoncString`
`<project>/.claude/tools/aidlc-distribution.ts` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `parseJsoncNode` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.claude/tools/aidlc-lib.ts:9019` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

### `normalizeSpawnArguments`
`node:child_process:475` | Self: 0.1% (574us) | Total: 0.1% (574us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `showsGateAgain`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (573us) | Total: 0.1% (573us) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `reposManifestPath`
`<project>/.claude/tools/aidlc-workspace-manifest.ts` | Self: 0.1% (567us) | Total: 0.1% (567us) | Samples: 1

**Called by:**
- `reposManifestAsk` (1)

### `slice`
`[native code]` | Self: 0.1% (566us) | Total: 0.1% (566us) | Samples: 1

**Called by:**
- `renderMarkdownTree` (1)

### `beforeDelimiter`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (565us) | Total: 0.1% (565us) | Samples: 1

**Called by:**
- `nextArgsWithRequestFile` (1)

### `pipelineEventAfterFloor`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (562us) | Total: 0.1% (562us) | Samples: 1

**Called by:**
- `currentPipelineLinkReceipts` (1)

### `checkRunStageShared`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (562us) | Total: 0.1% (562us) | Samples: 1

**Called by:**
- `validateDirective` (1)

### `priority`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.1% (559us) | Total: 0.1% (559us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `readHeartbeats`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (552us) | Total: 0.1% (552us) | Samples: 1

**Called by:**
- `hookLiveness` (1)

### `projectStageValidityAdvisory`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (552us) | Total: 0.1% (552us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (550us) | Total: 0.1% (550us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `add`
`<project>/.claude/tools/aidlc-markdown.ts:317` | Self: 0.1% (546us) | Total: 0.5% (1.7ms) | Samples: 1

**Called by:**
- `(anonymous)` (2)
- `(anonymous)` (1)

**Calls:**
- `(anonymous)` (2)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (545us) | Total: 0.1% (545us) | Samples: 1

**Called by:**
- `emitRunStageForSlug` (1)

### `lineCount`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (539us) | Total: 0.1% (539us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `inlineContextRoster`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (539us) | Total: 0.1% (539us) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `add`
`[native code]` | Self: 0.1% (538us) | Total: 0.1% (538us) | Samples: 1

**Called by:**
- `assign` (1)

### `(anonymous)`
`[native code]` | Self: 0.1% (532us) | Total: 0.7% (2.4ms) | Samples: 1

**Called by:**
- `(module)` (3)
- `node:zlib` (1)

**Calls:**
- `get WriteStream` (2)
- `WriteStream` (1)

### `resolveActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (532us) | Total: 0.1% (532us) | Samples: 1

**Called by:**
- `activeDirectiveMarkerPath` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:678` | Self: 0.1% (532us) | Total: 0.1% (532us) | Samples: 1

**Called by:**
- `sort` (1)

### `loadScopeGrid`
`<project>/.claude/tools/aidlc-graph.ts` | Self: 0.1% (529us) | Total: 0.1% (529us) | Samples: 1

**Called by:**
- `subgraphForScope` (1)

### `parse`
`[native code]` | Self: 0.1% (528us) | Total: 0.1% (528us) | Samples: 1

**Called by:**
- `readHarnessName` (1)

### `startsWith`
`[native code]` | Self: 0.1% (524us) | Total: 0.1% (524us) | Samples: 1

**Called by:**
- `auditBlockField` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (492us) | Total: 0.1% (492us) | Samples: 1

**Called by:**
- `emit` (1)

### `validGuardRecoveryAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (488us) | Total: 0.1% (488us) | Samples: 1

**Called by:**
- `pendingGuardRecoveryDirective` (1)

### `find`
`[native code]` | Self: 0.1% (481us) | Total: 0.1% (481us) | Samples: 1

**Called by:**
- `emitForSlug` (1)

### `blockingSensorPicks`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (480us) | Total: 0.1% (480us) | Samples: 1

**Called by:**
- `hasBlockingSensorOverrideAuthorization` (1)

### `intentsDir`
`<project>/.claude/tools/aidlc-locks.ts:238` | Self: 0.0% (0us) | Total: 0.1% (617us) | Samples: 0

**Called by:**
- `stateFilePathForSelection` (1)

**Calls:**
- `bound join` (1)

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33754` | Self: 0.0% (0us) | Total: 3.4% (11.2ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (15)

**Calls:**
- `currentPipelineLinkReceipts` (13)
- `currentPipelineLinkReceipts` (1)
- `currentPipelineLinkReceipts` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1649` | Self: 0.0% (0us) | Total: 0.2% (664us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `humanPresenceGuardDisabled` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts:461` | Self: 0.0% (0us) | Total: 0.1% (636us) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `Set` (1)

### `memorySectionBody`
`<project>/.claude/tools/aidlc-lib.ts:38699` | Self: 0.0% (0us) | Total: 23.6% (77.7ms) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (79)

**Calls:**
- `visibleMarkdownLines` (78)
- `map` (1)

### `node:events`
`node:events:10` | Self: 0.0% (0us) | Total: 0.2% (696us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `hasBlockingSensorOverrideAuthorization`
`<project>/.claude/tools/aidlc-lib.ts:11782` | Self: 0.0% (0us) | Total: 0.1% (480us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `blockingSensorPicks` (1)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:402` | Self: 0.0% (0us) | Total: 0.7% (2.5ms) | Samples: 0

**Called by:**
- `locateMarkdownProbes` (3)

**Calls:**
- `visit` (1)
- `visit` (1)
- `visit` (1)

### `gitCommonDirOf`
`<project>/.claude/tools/aidlc-git.ts:167` | Self: 0.0% (0us) | Total: 1.8% (6.1ms) | Samples: 0

**Called by:**
- `mainCheckoutRepoName` (9)

**Calls:**
- `spawnSync` (6)
- `spawnSync` (2)
- `spawnSync` (1)

### `engineWorkflowSelection`
`<project>/.claude/tools/aidlc-orchestrate.ts:30131` | Self: 0.0% (0us) | Total: 0.2% (666us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `directiveMaxBytes`
`<project>/.claude/tools/aidlc-orchestrate.ts:12699` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `fitPipelineRecord` (2)

**Calls:**
- `directiveLimit` (2)

### `updateCommitStep`
`<project>/.claude/tools/aidlc-orchestrate.ts:11861` | Self: 0.0% (0us) | Total: 0.1% (528us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:105` | Self: 0.0% (0us) | Total: 0.1% (571us) | Samples: 0

**Called by:**
- `installedAgentRules` (1)

**Calls:**
- `readFileSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:37514` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `runs` (1)

### `emitRunStageForSlug`
`<project>/.claude/tools/aidlc-orchestrate.ts:19609` | Self: 0.0% (0us) | Total: 20.4% (67.1ms) | Samples: 0

**Called by:**
- `emitForSlug` (88)

**Calls:**
- `buildRunStageDirective` (32)
- `emit` (26)
- `buildRunStageDirective` (18)
- `buildRunStageDirective` (2)
- `emit` (2)
- `buildRunStageDirective` (2)
- `buildRunStageDirective` (2)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `emit` (1)
- `buildRunStageDirective` (1)

### `mainCheckoutRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4268` | Self: 0.0% (0us) | Total: 1.8% (6.1ms) | Samples: 0

**Called by:**
- `codekbRepoName` (9)

**Calls:**
- `gitCommonDirOf` (9)

### `steeringChunks`
`<project>/.claude/tools/aidlc-orchestrate.ts:14191` | Self: 0.0% (0us) | Total: 0.1% (627us) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `steeringPieces` (1)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts:477` | Self: 0.0% (0us) | Total: 1.2% (4.0ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `forEach` (1)

### `harnessDirectiveLimit`
`<project>/.claude/tools/aidlc-lib.ts:1336` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `directiveLimit` (2)

**Calls:**
- `directiveLimitFor` (1)
- `directiveLimitFor` (1)

### `readAppendOnlyFileNoFollowOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2445` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `readAuditShardTexts` (1)

**Calls:**
- `fstatSync` (1)

### `withAgentNotes`
`<project>/.claude/tools/aidlc-directive.ts:2218` | Self: 0.0% (0us) | Total: 0.2% (707us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `briefNote` (1)

### `performIteration`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `markdownDefinedLabels` (1)

**Calls:**
- `next` (1)

### `contentOf`
`<project>/.claude/tools/aidlc-markdown.ts:748` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `markdownContentStart` (1)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts:470` | Self: 0.0% (0us) | Total: 1.6% (5.4ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (6)

**Calls:**
- `renderMarkdownTree` (3)
- `renderMarkdownTree` (2)
- `renderMarkdownTree` (1)

### `completionReceiptsFromAudit`
`<project>/.claude/tools/aidlc-validity.ts:683` | Self: 0.0% (0us) | Total: 0.1% (524us) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `auditBlockField` (1)

### `readAuditShardTexts`
`<project>/.claude/tools/aidlc-record-core.ts:2700` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `readAppendOnlyFileNoFollowOrThrow` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:679` | Self: 0.0% (0us) | Total: 3.4% (11.4ms) | Samples: 0

**Called by:**
- `markdownBlocks` (10)

**Calls:**
- `markdownDefinedLabels` (6)
- `markdownDefinedLabels` (1)
- `markdownDefinedLabels` (1)
- `markdownDefinedLabels` (1)
- `markdownDefinedLabels` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 26.1% (85.9ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `directiveLimitFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1307` | Self: 0.0% (0us) | Total: 0.2% (702us) | Samples: 0

**Called by:**
- `harnessDirectiveLimit` (1)

**Calls:**
- `harnessDataLimit` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18296` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `openStageQuestion` (2)

### `switchSoloToTeams`
`<project>/.claude/tools/aidlc-unit.ts:20652` | Self: 0.0% (0us) | Total: 0.2% (718us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `homeLocation` (1)

### `runs`
`<project>/.claude/tools/aidlc-lib.ts:37502` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `effectivePlanAction` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2655` | Self: 0.0% (0us) | Total: 0.5% (1.8ms) | Samples: 0

**Called by:**
- `emit` (3)

**Calls:**
- `validateDirective` (2)
- `validateDirective` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 1.2% (4.1ms) | Samples: 0

**Called by:**
- `gitCommonDirOf` (6)

**Calls:**
- `spawnSync` (6)

### `reverseEngineeringScopeAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:7477` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `intentRepos` (1)

### `steeringPieces`
`<project>/.claude/tools/aidlc-orchestrate.ts:14175` | Self: 0.0% (0us) | Total: 0.1% (627us) | Samples: 0

**Called by:**
- `steeringChunks` (1)

**Calls:**
- `markdownSections` (1)

### `projectStageValidityAdvisory`
`<project>/.claude/tools/aidlc-orchestrate.ts:1523` | Self: 0.0% (0us) | Total: 2.9% (9.7ms) | Samples: 0

**Called by:**
- `routeNext` (9)

**Calls:**
- `guardPolicyAcceptsChanges` (9)

### `(module)`
`<project>/.claude/tools/aidlc.ts:1176` | Self: 0.0% (0us) | Total: 0.1% (577us) | Samples: 0

**Calls:**
- `map` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13790` | Self: 0.0% (0us) | Total: 0.1% (539us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `inlineContextRoster` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14817` | Self: 0.0% (0us) | Total: 0.1% (627us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `steeringChunks` (1)

### `helperSessionPath`
`<project>/.claude/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.2% (666us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `bunLaunchFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts:254` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `aidlcToolInvocation` (2)

**Calls:**
- `runtimeProjectDir` (1)
- `runtimeHarnessName` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30255` | Self: 0.0% (0us) | Total: 0.1% (565us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `nextArgsWithRequestFile` (1)

### `emitForSlug`
`<project>/.claude/tools/aidlc-orchestrate.ts:24436` | Self: 0.0% (0us) | Total: 0.1% (481us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `find` (1)

### `agentRulesSection`
`<project>/.claude/tools/aidlc-includes.ts:94` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `agentRules` (2)

**Calls:**
- `extractMarkdownSection` (1)
- `extractMarkdownSection` (1)

### `readIntentRegistry`
`<project>/.claude/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `intentRepos` (1)

**Calls:**
- `readListedIntents` (1)

### `assign`
`<project>/.claude/tools/aidlc-markdown.ts:741` | Self: 0.0% (0us) | Total: 0.1% (538us) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `add` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.2% (772us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `installedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:116` | Self: 0.0% (0us) | Total: 0.5% (1.6ms) | Samples: 0

**Called by:**
- `rulesContentEntries` (3)

**Calls:**
- `agentRules` (2)
- `agentRules` (1)

### `validateDirective`
`<project>/.claude/tools/aidlc-directive.ts:2359` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `prepareEmission` (2)

**Calls:**
- `checkRunStageShared` (1)
- `checkRunStageShared` (1)

### `conditionalRuntimeSkipStages`
`<project>/.claude/tools/aidlc-orchestrate.ts:13404` | Self: 0.0% (0us) | Total: 0.1% (497us) | Samples: 0

**Called by:**
- `splitConsumesByPresence` (1)

**Calls:**
- `currentWorkflowRows` (1)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 2.5% (8.2ms) | Samples: 0

**Called by:**
- `markdownProbes` (7)
- `markdownDefinedLabels` (1)

**Calls:**
- `(anonymous)` (3)
- `(anonymous)` (2)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `whoBuildsNote`
`<project>/.claude/tools/aidlc-orchestrate.ts:6679` | Self: 0.0% (0us) | Total: 0.2% (683us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `unitsToStaff` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16710` | Self: 0.0% (0us) | Total: 0.2% (718us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `switchSoloToTeams` (1)

### `treeEntrySkillInvocation`
`<project>/.claude/tools/aidlc-runtime-paths.ts:626` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `runtimeHarnessDir` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:933` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `renderedMarkdownText` (1)

### `checkRunStageShared`
`<project>/.claude/tools/aidlc-directive.ts:2799` | Self: 0.0% (0us) | Total: 0.2% (658us) | Samples: 0

**Called by:**
- `validateDirective` (1)

**Calls:**
- `checkOptionalPositiveInteger` (1)

### `resolveRecordDir`
`<project>/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `docsRoot` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `resolvePlanApprovalSetting`
`<project>/.claude/tools/aidlc-guard-switch.ts:974` | Self: 0.0% (0us) | Total: 0.2% (680us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `isKillSwitchSource` (1)

### `loadScopeMetadataAll`
`<project>/.claude/tools/aidlc-lib.ts:36053` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `test` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:168` | Self: 0.0% (0us) | Total: 3.0% (10.1ms) | Samples: 0

**Called by:**
- `probeMarkdown` (9)
- `markdownDefinedLabels` (3)

**Calls:**
- `render` (12)

### `WriteStream`
`internal:fs/streams:251` | Self: 0.0% (0us) | Total: 0.2% (719us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `writer` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18564` | Self: 0.0% (0us) | Total: 0.6% (2.2ms) | Samples: 0

**Called by:**
- `handleNext` (4)

**Calls:**
- `pendingGuardRecoveryDirective` (3)
- `pendingGuardRecoveryDirective` (1)

### `loadScopeMetadata`
`<project>/.claude/tools/aidlc-lib.ts:36209` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `loadScopeMetadataAll` (1)

### `routePlanApproval`
`<project>/.claude/tools/aidlc-orchestrate.ts:3317` | Self: 0.0% (0us) | Total: 0.2% (691us) | Samples: 0

**Called by:**
- `withPlanApprovalRoute` (1)

**Calls:**
- `isPlanApprovalBeat` (1)

### `sessionRecordPath`
`<project>/.claude/tools/aidlc-record-core.ts:594` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Called by:**
- `helperSessionPath` (1)
- `sessionBindingPath` (1)

**Calls:**
- `workspaceEnginePath` (2)

### `stagesPassedOverJustNow`
`<project>/.claude/tools/aidlc-lib.ts:37689` | Self: 0.0% (0us) | Total: 0.2% (686us) | Samples: 0

**Called by:**
- `addedStagesPassedOver` (1)

**Calls:**
- `map` (1)

### `withBuiltPlanReviewRoute`
`<project>/.claude/tools/aidlc-orchestrate.ts:3441` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `withBuiltPlanReviews` (1)

### `every`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (1.3ms) | Samples: 0

**Called by:**
- `readSessionBinding` (1)
- `withoutCarriedAgentRules` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts:27227` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `reverseEngineeringScopeAsk` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30221` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `swarmWorkerWorktreeMeta` (1)

### `parseCheckboxes`
`<project>/.claude/tools/aidlc-record-core.ts:3533` | Self: 0.0% (0us) | Total: 0.2% (733us) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `exec` (1)

### `orderedPipelineEvidenceEvents`
`<project>/.claude/tools/aidlc-lib.ts:33291` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `currentPipelineLinkReceipts` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:58` | Self: 0.0% (0us) | Total: 0.1% (530us) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `exec` (1)

### `withBuiltPlanReviews`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts:3106` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `withBuiltPlanReviewRoute` (1)

**Calls:**
- `pendingBuiltPlanReviews` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30233` | Self: 0.0% (0us) | Total: 0.2% (666us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `engineWorkflowSelection` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 6.9% (22.8ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts:462` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `performIteration` (1)

### `retiredGuardPolicyNotice`
`<project>/.claude/tools/aidlc-orchestrate.ts:26315` | Self: 0.0% (0us) | Total: 12.2% (40.1ms) | Samples: 0

**Called by:**
- `routeNext` (29)

**Calls:**
- `resolveGuardPolicy` (28)
- `resolveGuardPolicy` (1)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1087` | Self: 0.0% (0us) | Total: 0.2% (733us) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `parseCheckboxes` (1)

### `homeLocation`
`<project>/.claude/tools/aidlc-unit-teams.ts:90` | Self: 0.0% (0us) | Total: 0.2% (718us) | Samples: 0

**Called by:**
- `switchSoloToTeams` (1)

**Calls:**
- `getField` (1)

### `readRuleBundle`
`<project>/.claude/tools/aidlc-steering.ts:407` | Self: 0.0% (0us) | Total: 0.1% (631us) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `withoutCarriedAgentRules` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:33896` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `map` (2)

**Calls:**
- `pipelineLinkCommand` (1)
- `pipelineLinkCommand` (1)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2995` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `orderedPipelineEvidenceEvents` (1)

**Calls:**
- `readAuditShardTexts` (1)

### `withKeptReplies`
`<project>/.claude/tools/aidlc-orchestrate.ts:3582` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `stageDir` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:17091` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `typedSettingModifiers` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:15835` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `isReadOnlyNextArgv` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13800` | Self: 0.0% (0us) | Total: 4.4% (14.7ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (18)

**Calls:**
- `resolvePlanApprovalSetting` (17)
- `resolvePlanApprovalSetting` (1)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39543` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `retiredGuardPolicyNotice` (1)

**Calls:**
- `scopeGuardPolicyDefault` (1)

### `attachRulesIfTheyFit`
`<project>/.claude/tools/aidlc-orchestrate.ts:14369` | Self: 0.0% (0us) | Total: 0.1% (646us) | Samples: 0

**Called by:**
- `retainedTransportForCurrentState` (1)

**Calls:**
- `rulesFitBeside` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2592` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `withKeptReplies` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1650` | Self: 0.0% (0us) | Total: 0.2% (756us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `parseNextFlags` (1)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:53` | Self: 0.0% (0us) | Total: 0.1% (593us) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `stripFencedCodeBlocks` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18855` | Self: 0.0% (0us) | Total: 0.1% (528us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `updateCommitStep` (1)

### `normalizeAidlcSettings`
`<project>/.claude/tools/aidlc-settings.ts:451` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `resolveWithLayers` (1)

**Calls:**
- `normalizeSettingsModels` (1)

### `currentPipelineLinkReceipts`
`<project>/.claude/tools/aidlc-lib.ts:33583` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (1)

**Calls:**
- `pipelineEventAfterFloor` (1)

### `emitForSlug`
`<project>/.claude/tools/aidlc-orchestrate.ts:24474` | Self: 0.0% (0us) | Total: 20.4% (67.1ms) | Samples: 0

**Called by:**
- `routeNext` (88)

**Calls:**
- `emitRunStageForSlug` (88)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.2% (693us) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (1)

**Calls:**
- `existsSync` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:999` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `readFileSync` (1)

### `nextArgsWithRequestFile`
`<project>/.claude/tools/aidlc-orchestrate.ts:30155` | Self: 0.0% (0us) | Total: 0.1% (565us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `beforeDelimiter` (1)

### `rulesContentEntries`
`<project>/.claude/tools/aidlc-steering.ts:115` | Self: 0.0% (0us) | Total: 0.5% (1.6ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (2)
- `transportRunStage` (1)

**Calls:**
- `installedAgentRules` (3)

### `directiveLimitFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1298` | Self: 0.0% (0us) | Total: 0.1% (559us) | Samples: 0

**Called by:**
- `harnessDirectiveLimit` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `withoutCarriedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:149` | Self: 0.0% (0us) | Total: 0.1% (631us) | Samples: 0

**Called by:**
- `readRuleBundle` (1)

**Calls:**
- `every` (1)

### `readRuleBundle`
`<project>/.claude/tools/aidlc-steering.ts:408` | Self: 0.0% (0us) | Total: 1.3% (4.5ms) | Samples: 0

**Called by:**
- `transportRunStage` (7)

**Calls:**
- `withoutCommentBlocks` (5)
- `withoutCommentBlocks` (1)
- `withoutCommentBlocks` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30368` | Self: 0.0% (0us) | Total: 1.2% (4.0ms) | Samples: 0

**Called by:**
- `run` (6)

**Calls:**
- `hooksOffStop` (3)
- `hooksOffStop` (1)
- `hooksOffStop` (1)
- `hooksOffStop` (1)

### `readHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:910` | Self: 0.0% (0us) | Total: 0.1% (528us) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `parse` (1)

### `loadStageGraph`
`<project>/.claude/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 0.2% (781us) | Samples: 0

**Called by:**
- `loadGraph` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `projectStageValidityAdvisory`
`<project>/.claude/tools/aidlc-orchestrate.ts:1522` | Self: 0.0% (0us) | Total: 1.2% (4.1ms) | Samples: 0

**Called by:**
- `routeNext` (4)

**Calls:**
- `inspectStageValidity` (2)
- `inspectStageValidity` (1)
- `inspectStageValidity` (1)

### `switchOffNotices`
`<project>/.claude/tools/aidlc-recorded-switches.ts:645` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `switchOffNoticesOnce` (1)

**Calls:**
- `switchesOff` (1)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1092` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (2)

**Calls:**
- `completionReceiptsFromAudit` (1)
- `completionReceiptsFromAudit` (1)

### `pipelineLinkCommand`
`<project>/.claude/tools/aidlc-lib.ts:33877` | Self: 0.0% (0us) | Total: 0.2% (688us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `developerHandoffPaths` (1)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1084` | Self: 0.0% (0us) | Total: 0.2% (781us) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `loadGraph` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18853` | Self: 0.0% (0us) | Total: 0.1% (567us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `reposManifestAsk` (1)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `readSessionBinding` (1)
- `intentsDir` (1)

**Calls:**
- `join` (2)

### `owedJumpBack`
`<project>/.claude/tools/aidlc-lib.ts:37798` | Self: 0.0% (0us) | Total: 0.2% (686us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `stagesOwedBehindCursor` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:760` | Self: 0.0% (0us) | Total: 0.5% (1.8ms) | Samples: 0

**Called by:**
- `markdownBlocks` (3)

**Calls:**
- `withoutMarkdownProbes` (2)
- `split` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:14046` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `narrateSpecialistStage` (1)

### `openDecisionMenu`
`<project>/.claude/tools/aidlc-lib.ts:14803` | Self: 0.0% (0us) | Total: 0.1% (436us) | Samples: 0

**Called by:**
- `openStageQuestion` (1)

**Calls:**
- `sort` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14768` | Self: 0.0% (0us) | Total: 1.5% (5.1ms) | Samples: 0

**Called by:**
- `prepareEmission` (8)

**Calls:**
- `readRuleBundle` (7)
- `readRuleBundle` (1)

### `markdownBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:541` | Self: 0.0% (0us) | Total: 0.1% (625us) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (1)

**Calls:**
- `split` (1)

### `visibleMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:999` | Self: 0.0% (0us) | Total: 23.4% (77.1ms) | Samples: 0

**Called by:**
- `memorySectionBody` (78)

**Calls:**
- `markdownBlocks` (77)
- `markdownBlocks` (1)

### `internal:streams/legacy`
`internal:streams/legacy:2` | Self: 0.0% (0us) | Total: 6.1% (20.0ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `parseJsoncNode`
`<project>/.claude/tools/aidlc-distribution.ts:1452` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `parseJsoncNode` (1)

**Calls:**
- `skipJsoncString` (1)

### `currentPipelineReuseEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33711` | Self: 0.0% (0us) | Total: 3.0% (9.8ms) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (16)

**Calls:**
- `guardPolicyAcceptsChanges` (16)

### `withWorkspaceSourceStateCache`
`<project>/.claude/tools/aidlc-lib.ts:24435` | Self: 0.0% (0us) | Total: 43.6% (143.3ms) | Samples: 0

**Called by:**
- `main` (165)

**Calls:**
- `(anonymous)` (165)

### `harnessDataPath`
`<project>/.claude/tools/aidlc-lib.ts:1013` | Self: 0.0% (0us) | Total: 0.2% (704us) | Samples: 0

**Called by:**
- `readShippedHarnessData` (1)

**Calls:**
- `resolveHarnessPath` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14786` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `chatHoldsRules` (1)

### `sayPendingPersonLines`
`<project>/.claude/tools/aidlc-orchestrate.ts:2229` | Self: 0.0% (0us) | Total: 0.2% (691us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `withLead` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:332` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `markdownProbeColumn` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2602` | Self: 0.0% (0us) | Total: 2.9% (9.6ms) | Samples: 0

**Called by:**
- `emit` (15)

**Calls:**
- `transportRunStage` (8)
- `transportRunStage` (2)
- `transportRunStage` (2)
- `transportRunStage` (1)
- `transportRunStage` (1)
- `transportRunStage` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:418` | Self: 0.0% (0us) | Total: 1.6% (5.5ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (9)

**Calls:**
- `markdownProbes` (7)
- `markdownProbes` (1)
- `markdownProbes` (1)

### `memoryGuardPolicyDeclarations`
`<project>/.claude/tools/aidlc-lib.ts:39460` | Self: 0.0% (0us) | Total: 0.2% (675us) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)

**Calls:**
- `changeControlMemoryDir` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:212` | Self: 0.0% (0us) | Total: 0.1% (566us) | Samples: 0

**Called by:**
- `probeMarkdown` (1)

**Calls:**
- `slice` (1)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (497us) | Samples: 0

**Called by:**
- `currentWorkflowRows` (1)

**Calls:**
- `parseAuditShardEvents` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:17023` | Self: 0.0% (0us) | Total: 2.0% (6.6ms) | Samples: 0

**Called by:**
- `handleNext` (10)

**Calls:**
- `codekbCtxFor` (10)

### `auditBlockField`
`<project>/.claude/tools/aidlc-record-core.ts:2459` | Self: 0.0% (0us) | Total: 0.1% (524us) | Samples: 0

**Called by:**
- `completionReceiptsFromAudit` (1)

**Calls:**
- `startsWith` (1)

### `registryList`
`<project>/.claude/tools/aidlc-record-core.ts:334` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `readListedIntents` (1)

**Calls:**
- `jsoncDocumentValue` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:786` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `assign` (1)
- `assign` (1)

### `scopeGuardPolicyDefault`
`<project>/.claude/tools/aidlc-lib.ts:39501` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)

**Calls:**
- `loadScopeMapping` (1)

### `withMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:370` | Self: 0.0% (0us) | Total: 2.0% (6.8ms) | Samples: 0

**Called by:**
- `probeMarkdown` (7)
- `neutral` (1)

**Calls:**
- `map` (8)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.1% (656us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18595` | Self: 0.0% (0us) | Total: 0.2% (686us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `owedJumpBack` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18147` | Self: 0.0% (0us) | Total: 4.3% (14.4ms) | Samples: 0

**Called by:**
- `handleNext` (14)

**Calls:**
- `projectStageValidityAdvisory` (9)
- `projectStageValidityAdvisory` (4)
- `projectStageValidityAdvisory` (1)

### `memoryGuardPolicyDeclarations`
`<project>/.claude/tools/aidlc-lib.ts:39464` | Self: 0.0% (0us) | Total: 0.2% (693us) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)

**Calls:**
- `existsSync` (1)

### `jsoncDocumentValue`
`<project>/.claude/tools/aidlc-distribution.ts:1506` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `registryList` (1)

**Calls:**
- `jsoncTree` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:200` | Self: 0.0% (0us) | Total: 0.2% (690us) | Samples: 0

**Called by:**
- `markdownDefinedLabels` (1)

**Calls:**
- `indexOf` (1)

### `parseAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2968` | Self: 0.0% (0us) | Total: 0.1% (497us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `split` (1)

### `jsoncTree`
`<project>/.claude/tools/aidlc-distribution.ts:1488` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `jsoncDocumentValue` (1)

**Calls:**
- `parseJsoncNode` (1)

### `currentPipelineLinkReceipts`
`<project>/.claude/tools/aidlc-lib.ts:33580` | Self: 0.0% (0us) | Total: 3.0% (9.9ms) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (13)

**Calls:**
- `guardPolicyAcceptsChanges` (13)

### `next`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `performIteration` (1)

**Calls:**
- `/\[((?:\\.\|[^\\[\]])+)\]/g` (1)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts:27234` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `codekbRepoName` (1)

**Calls:**
- `readIntentRegistry` (1)

### `rulesFitBeside`
`<project>/.claude/tools/aidlc-orchestrate.ts:14361` | Self: 0.0% (0us) | Total: 0.1% (646us) | Samples: 0

**Called by:**
- `attachRulesIfTheyFit` (1)

**Calls:**
- `stringify` (1)

### `directiveLimit`
`<project>/.claude/tools/aidlc-orchestrate.ts:12690` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `directiveMaxBytes` (2)

**Calls:**
- `harnessDirectiveLimit` (2)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2596` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `emit` (2)

**Calls:**
- `withAgentNotes` (1)
- `withStepNotes` (1)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:403` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `visit` (1)

**Calls:**
- `record` (1)

### `humanPresenceGuardDisabled`
`<project>/.claude/tools/aidlc-lib.ts:30541` | Self: 0.0% (0us) | Total: 0.2% (664us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `resolveProjectFlag` (1)

### `unitsToStaff`
`<project>/.claude/tools/aidlc-orchestrate.ts:6666` | Self: 0.0% (0us) | Total: 0.2% (683us) | Samples: 0

**Called by:**
- `whoBuildsNote` (1)

**Calls:**
- `resolveBoltDag` (1)

### `retainedTransportForCurrentState`
`<project>/.claude/tools/aidlc-orchestrate.ts:14708` | Self: 0.0% (0us) | Total: 0.1% (646us) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `attachRulesIfTheyFit` (1)

### `parseNextFlags`
`<project>/.claude/tools/aidlc-orchestrate.ts:8804` | Self: 0.0% (0us) | Total: 0.2% (756us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `parsePluginCommand` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `stageOfPlan` (1)

**Calls:**
- `(anonymous)` (1)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39528` | Self: 0.0% (0us) | Total: 0.1% (580us) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18824` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `hasBlockingSensorOverrideAuthorization` (1)
- `hasBlockingSensorOverrideAuthorization` (1)

### `withStepNotes`
`<project>/.claude/tools/aidlc-orchestrate.ts:1377` | Self: 0.0% (0us) | Total: 0.1% (647us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `aidlcToolInvocation` (1)

### `withPlanApprovalRoute`
`<project>/.claude/tools/aidlc-orchestrate.ts:3303` | Self: 0.0% (0us) | Total: 0.2% (691us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `routePlanApproval` (1)

### `withoutCommentBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:1088` | Self: 0.0% (0us) | Total: 0.2% (714us) | Samples: 0

**Called by:**
- `readRuleBundle` (1)

**Calls:**
- `map` (1)

### `hookLiveness`
`<project>/.claude/tools/aidlc-lib.ts:27815` | Self: 0.0% (0us) | Total: 0.1% (552us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `readHeartbeats` (1)

### `addedStagesPassedOver`
`<project>/.claude/tools/aidlc-lib.ts:37759` | Self: 0.0% (0us) | Total: 0.2% (686us) | Samples: 0

**Called by:**
- `stagesOwedBehindCursor` (1)

**Calls:**
- `stagesPassedOverJustNow` (1)

### `readHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:911` | Self: 0.0% (0us) | Total: 0.1% (647us) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `readFileSync` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13792` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `rulesContentEntries` (2)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:440` | Self: 0.0% (0us) | Total: 1.6% (5.4ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (8)

**Calls:**
- `settle` (8)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.1% (559us) | Samples: 0

**Called by:**
- `directiveLimitFor` (1)

**Calls:**
- `sort` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:343` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `forEach` (2)

**Calls:**
- `add` (2)

### `fitPipelineRecord`
`<project>/.claude/tools/aidlc-orchestrate.ts:14397` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `transportRunStage` (2)

**Calls:**
- `directiveMaxBytes` (2)

### `codekbRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4331` | Self: 0.0% (0us) | Total: 1.8% (6.1ms) | Samples: 0

**Called by:**
- `codekbCtxFor` (8)
- `developerHandoffPaths` (1)

**Calls:**
- `mainCheckoutRepoName` (9)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2638` | Self: 0.0% (0us) | Total: 0.2% (691us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `sayPendingPersonLines` (1)

### `switchOffNoticesOnce`
`<project>/.claude/tools/aidlc-orchestrate.ts:1366` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `switchOffNotices` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13775` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `splitConsumesByPresence` (1)
- `splitConsumesByPresence` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3684` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `withPlanApprovalRoute` (1)
- `withBuiltPlanReviewRoute` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1656` | Self: 0.0% (0us) | Total: 0.2% (704us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `hookActivation` (1)

### `spawnSync`
`node:child_process:216` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `gitCommonDirOf` (2)

**Calls:**
- `normalizeSpawnArguments` (1)
- `normalizeSpawnArguments` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16915` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `leadsOwnDoneNow` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 6.9% (22.8ms) | Samples: 0

**Calls:**
- `anonymous` (7)

### `docsRoot`
`<project>/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `stageDir` (1)

**Calls:**
- `resolveRecordDir` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:770` | Self: 0.0% (0us) | Total: 0.1% (539us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `lineCount` (1)

### `(module)`
`<project>/.claude/tools/aidlc-audit.ts:957` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Calls:**
- `RegExp` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2393` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `switchOffNoticesOnce` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14805` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `prepareEmission` (2)

**Calls:**
- `fitPipelineRecord` (2)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18862` | Self: 0.0% (0us) | Total: 20.5% (67.6ms) | Samples: 0

**Called by:**
- `handleNext` (89)

**Calls:**
- `emitForSlug` (88)
- `emitForSlug` (1)

### `sessionBindingPath`
`<project>/.claude/tools/aidlc-record-core.ts:638` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `readSessionBinding` (1)

**Calls:**
- `sessionRecordPath` (1)

### `withoutCommentBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:1086` | Self: 0.0% (0us) | Total: 0.9% (3.2ms) | Samples: 0

**Called by:**
- `readRuleBundle` (5)

**Calls:**
- `markdownBlocks` (5)

### `readShippedHarnessData`
`<project>/.claude/tools/aidlc-lib.ts:1021` | Self: 0.0% (0us) | Total: 0.2% (704us) | Samples: 0

**Called by:**
- `hookActivation` (1)

**Calls:**
- `harnessDataPath` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 6.9% (22.8ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `pipelineLinkCommand`
`<project>/.claude/tools/aidlc-lib.ts:33875` | Self: 0.0% (0us) | Total: 0.2% (698us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `aidlcToolInvocation` (1)

### `effectivePlanAction`
`<project>/.claude/tools/aidlc-lib.ts:37479` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `runs` (1)

**Calls:**
- `parseStateStageSuffixes` (1)

### `makeSafe`
`internal:primordials:35` | Self: 0.0% (0us) | Total: 0.2% (772us) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `bound call` (1)

### `(module)`
`<project>/.claude/tools/aidlc-orchestrate.ts:15327` | Self: 0.0% (0us) | Total: 0.6% (2.0ms) | Samples: 0

**Calls:**
- `toLocaleString` (3)

### `loadStateFileIfPresent`
`<project>/.claude/tools/aidlc-orchestrate.ts:1290` | Self: 0.0% (0us) | Total: 0.1% (617us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `stateFilePathForSelection` (1)

### `changeControlMemoryDir`
`<project>/.claude/tools/aidlc-lib.ts:39442` | Self: 0.0% (0us) | Total: 0.2% (675us) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `subgraphForScope`
`<project>/.claude/tools/aidlc-graph.ts:1718` | Self: 0.0% (0us) | Total: 0.1% (529us) | Samples: 0

**Called by:**
- `splitConsumesByPresence` (1)

**Calls:**
- `loadScopeGrid` (1)

### `reposManifestAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:6515` | Self: 0.0% (0us) | Total: 0.1% (567us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `reposManifestPath` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:677` | Self: 0.0% (0us) | Total: 9.4% (30.9ms) | Samples: 0

**Called by:**
- `markdownBlocks` (42)

**Calls:**
- `probeMarkdown` (25)
- `probeMarkdown` (9)
- `probeMarkdown` (8)

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33794` | Self: 0.0% (0us) | Total: 3.0% (9.8ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (16)

**Calls:**
- `currentPipelineReuseEvidence` (16)

### `openStageQuestion`
`<project>/.claude/tools/aidlc-orchestrate.ts:5037` | Self: 0.0% (0us) | Total: 0.3% (1.0ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `openDecisionMenu` (1)
- `openDecisionMenu` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.2% (772us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:858` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `assign` (1)

### `deprecate`
`internal:util/deprecate:17` | Self: 0.0% (0us) | Total: 0.4% (1.5ms) | Samples: 0

**Called by:**
- `node:crypto` (1)

**Calls:**
- `getDeprecationWarningEmitter` (1)

### `stagesOwedBehindCursor`
`<project>/.claude/tools/aidlc-lib.ts:37781` | Self: 0.0% (0us) | Total: 0.2% (686us) | Samples: 0

**Called by:**
- `owedJumpBack` (1)

**Calls:**
- `addedStagesPassedOver` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13876` | Self: 0.0% (0us) | Total: 7.1% (23.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (32)

**Calls:**
- `pipelineLinkEvidence` (16)
- `pipelineLinkEvidence` (15)
- `pipelineLinkEvidence` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:418` | Self: 0.0% (0us) | Total: 0.1% (559us) | Samples: 0

**Called by:**
- `sort` (1)

**Calls:**
- `priority` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3692` | Self: 0.0% (0us) | Total: 5.0% (16.6ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (26)

**Calls:**
- `prepareEmission` (15)
- `prepareEmission` (3)
- `prepareEmission` (2)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)

### `resolveWithLayers`
`<project>/.claude/tools/aidlc-settings.ts:620` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `switchesOff` (1)

**Calls:**
- `normalizeAidlcSettings` (1)

### `splitConsumesByPresence`
`<project>/.claude/tools/aidlc-orchestrate.ts:13448` | Self: 0.0% (0us) | Total: 0.1% (497us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `conditionalRuntimeSkipStages` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `helperSessionRoot` (1)
- `helperSessionRoot` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14878` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `prepareEmission` (2)

**Calls:**
- `retainedTransportForCurrentState` (1)
- `retainedTransportForCurrentState` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16921` | Self: 0.0% (0us) | Total: 0.1% (617us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `loadStateFileIfPresent` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 6.9% (22.8ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `ensureWorkspaceEngineFolder`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1592` | Self: 0.0% (0us) | Total: 0.2% (666us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `mkdirSync` (1)

### `internal:primordials`
`internal:primordials:83` | Self: 0.0% (0us) | Total: 0.2% (772us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `bound call`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (772us) | Samples: 0

**Called by:**
- `makeSafe` (1)

**Calls:**
- `call` (1)

### `locateMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:406` | Self: 0.0% (0us) | Total: 0.7% (2.5ms) | Samples: 0

**Called by:**
- `probeMarkdown` (3)

**Calls:**
- `visit` (3)

### `settle`
`<project>/.claude/tools/aidlc-markdown.ts:432` | Self: 0.0% (0us) | Total: 1.6% (5.4ms) | Samples: 0

**Called by:**
- `probeMarkdown` (8)

**Calls:**
- `neutral` (8)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13883` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `map` (2)

### `heading`
`<project>/.claude/tools/aidlc-markdown.ts:169` | Self: 0.0% (0us) | Total: 0.2% (693us) | Samples: 0

**Called by:**
- `render` (1)

**Calls:**
- `open` (1)

### `stageDir`
`<project>/.claude/tools/aidlc-lib.ts:30015` | Self: 0.0% (0us) | Total: 0.2% (729us) | Samples: 0

**Called by:**
- `withKeptReplies` (1)

**Calls:**
- `docsRoot` (1)

### `memoryGuardPolicyDeclarations`
`<project>/.claude/tools/aidlc-lib.ts:39467` | Self: 0.0% (0us) | Total: 24.0% (79.1ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (63)
- `resolvePlanApprovalSetting` (17)

**Calls:**
- `memorySectionBody` (79)
- `memorySectionBody` (1)

### `currentPipelineLinkReceipts`
`<project>/.claude/tools/aidlc-lib.ts:33575` | Self: 0.0% (0us) | Total: 0.2% (743us) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (1)

**Calls:**
- `orderedPipelineEvidenceEvents` (1)

### `hookLiveness`
`<project>/.claude/tools/aidlc-lib.ts:27814` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `hooksOffStop` (2)

**Calls:**
- `readAuditShardEvents` (1)
- `readAuditShardEvents` (1)

### `neutral`
`<project>/.claude/tools/aidlc-markdown.ts:425` | Self: 0.0% (0us) | Total: 1.6% (5.4ms) | Samples: 0

**Called by:**
- `settle` (8)

**Calls:**
- `withMarkdownProbes` (3)
- `withoutMarkdownProbes` (2)
- `replace` (1)
- `withMarkdownProbes` (1)
- `html` (1)

### `getField`
`<project>/.claude/tools/aidlc-record-core.ts:3483` | Self: 0.0% (0us) | Total: 0.2% (718us) | Samples: 0

**Called by:**
- `homeLocation` (1)

**Calls:**
- `match` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.1% (611us) | Samples: 0

**Calls:**
- `map` (1)

### `pendingGuardRecoveryDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:26356` | Self: 0.0% (0us) | Total: 0.1% (488us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `validGuardRecoveryAsk` (1)

### `developerHandoffPaths`
`<project>/.claude/tools/aidlc-lib.ts:33863` | Self: 0.0% (0us) | Total: 0.2% (688us) | Samples: 0

**Called by:**
- `pipelineLinkCommand` (1)

**Calls:**
- `codekbRepoName` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:868` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `contentOf` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30419` | Self: 0.0% (0us) | Total: 43.6% (143.3ms) | Samples: 0

**Called by:**
- `run` (165)

**Calls:**
- `withWorkspaceSourceStateCache` (165)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:979` | Self: 0.0% (0us) | Total: 0.1% (613us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `markdownRepairs` (1)

### `handleNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:15104` | Self: 0.0% (0us) | Total: 43.6% (143.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (165)

**Calls:**
- `routeNext` (89)
- `routeNext` (29)
- `routeNext` (14)
- `routeNext` (10)
- `routeNext` (6)
- `routeNext` (4)
- `routeNext` (2)
- `routeNext` (2)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)
- `routeNext` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3935` | Self: 0.0% (0us) | Total: 0.1% (586us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `recordQuestionStep` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.claude/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (2)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)
- `readActiveDirectiveMarkerSnapshot` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16768` | Self: 0.0% (0us) | Total: 12.2% (40.1ms) | Samples: 0

**Called by:**
- `handleNext` (29)

**Calls:**
- `retiredGuardPolicyNotice` (29)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 1.0% (3.3ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (1)
- `intentRepos` (1)
- `changeControlMemoryDir` (1)
- `engineWorkflowSelection` (1)
- `resolveRecordDir` (1)

**Calls:**
- `resolveChat` (3)
- `resolveChat` (2)

### `activeDirectiveMarkerPath`
`<project>/.claude/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.1% (532us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `loadGraph`
`<project>/.claude/tools/aidlc-graph.ts:1444` | Self: 0.0% (0us) | Total: 0.2% (781us) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `loadStageGraph` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.2% (666us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `resolveBoltDag`
`<project>/.claude/tools/aidlc-lib.ts:40889` | Self: 0.0% (0us) | Total: 0.2% (683us) | Samples: 0

**Called by:**
- `unitsToStaff` (1)

**Calls:**
- `unitTeams` (1)

### `parseJsoncNode`
`<project>/.claude/tools/aidlc-distribution.ts:1464` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `jsoncTree` (1)

**Calls:**
- `parseJsoncNode` (1)

### `node:crypto`
`node:crypto:189` | Self: 0.0% (0us) | Total: 0.4% (1.5ms) | Samples: 0

**Calls:**
- `deprecate` (1)

### `splitConsumesByPresence`
`<project>/.claude/tools/aidlc-orchestrate.ts:13447` | Self: 0.0% (0us) | Total: 0.1% (529us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `subgraphForScope` (1)

### `resolveHarnessPath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1696` | Self: 0.0% (0us) | Total: 0.2% (704us) | Samples: 0

**Called by:**
- `harnessDataPath` (1)

**Calls:**
- `resolveHarnessRoot` (1)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.3% (1.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `anonymous` (2)

### `pendingGuardRecoveryDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:26350` | Self: 0.0% (0us) | Total: 0.5% (1.7ms) | Samples: 0

**Called by:**
- `routeNext` (3)

**Calls:**
- `readActiveDirectiveMarker` (3)

### `readListedIntents`
`<project>/.claude/tools/aidlc-record-core.ts:364` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `readIntentRegistry` (1)

**Calls:**
- `registryList` (1)

### `(module)`
`<project>/.claude/tools/aidlc-utility.ts:847` | Self: 0.0% (0us) | Total: 0.4% (1.4ms) | Samples: 0

**Calls:**
- `treeEntrySkillInvocation` (1)

### `codekbRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4321` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `codekbCtxFor` (2)

**Calls:**
- `intentRepos` (1)
- `intentRepos` (1)

### `stageOfPlan`
`<project>/.claude/tools/aidlc-orchestrate.ts:27963` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `narrateSpecialistStage` (1)

**Calls:**
- `filter` (1)

### `narrateSpecialistStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:4226` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `stageOfPlan` (1)

### `aidlcToolInvocation`
`<project>/.claude/tools/aidlc-runtime-paths.ts:676` | Self: 0.0% (0us) | Total: 0.4% (1.3ms) | Samples: 0

**Called by:**
- `pipelineLinkCommand` (1)
- `withStepNotes` (1)

**Calls:**
- `bunLaunchFor` (2)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.claude/tools/aidlc-lib.ts:9010` | Self: 0.0% (0us) | Total: 0.1% (640us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `readSync` (1)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2996` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `hookLiveness` (1)

**Calls:**
- `copiedAuditBlocks` (1)

### `loadScopeMapping`
`<project>/.claude/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 0.8% (2.6ms) | Samples: 0

**Called by:**
- `scopeGuardPolicyDefault` (1)

**Calls:**
- `loadScopeMetadata` (1)

### `parseStateStageSuffixes`
`<project>/.claude/tools/aidlc-lib.ts:37838` | Self: 0.0% (0us) | Total: 1.7% (5.8ms) | Samples: 0

**Called by:**
- `effectivePlanAction` (1)

**Calls:**
- `exec` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:660` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `sessionBindingPath` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18851` | Self: 0.0% (0us) | Total: 0.2% (735us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `reverseEngineeringScopeAsk` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:678` | Self: 0.0% (0us) | Total: 0.1% (580us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `bound join` (1)

### `markdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:319` | Self: 0.0% (0us) | Total: 1.2% (4.1ms) | Samples: 0

**Called by:**
- `probeMarkdown` (7)

**Calls:**
- `forEach` (7)

### `node:zlib`
`node:zlib:162` | Self: 0.0% (0us) | Total: 0.1% (532us) | Samples: 0

**Calls:**
- `(anonymous)` (1)

### `internal:validators`
`internal:validators:67` | Self: 0.0% (0us) | Total: 0.2% (696us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `hideFromStack` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2428` | Self: 0.0% (0us) | Total: 0.2% (683us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `whoBuildsNote` (1)

### `stateFilePathForSelection`
`<project>/.claude/tools/aidlc-lib.ts:7593` | Self: 0.0% (0us) | Total: 0.1% (617us) | Samples: 0

**Called by:**
- `loadStateFileIfPresent` (1)

**Calls:**
- `intentsDir` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:670` | Self: 0.0% (0us) | Total: 0.2% (675us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `every` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-orchestrate.ts:30422` | Self: 0.0% (0us) | Total: 43.6% (143.3ms) | Samples: 0

**Called by:**
- `withWorkspaceSourceStateCache` (165)

**Calls:**
- `handleNext` (165)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1676` | Self: 0.0% (0us) | Total: 0.5% (1.8ms) | Samples: 0

**Called by:**
- `main` (3)

**Calls:**
- `hookLiveness` (2)
- `hookLiveness` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:678` | Self: 0.0% (0us) | Total: 0.1% (532us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `sort` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2360` | Self: 0.0% (0us) | Total: 0.1% (573us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `showsGateAgain` (1)

### `codekbCtxFor`
`<project>/.claude/tools/aidlc-orchestrate.ts:13172` | Self: 0.0% (0us) | Total: 2.0% (6.6ms) | Samples: 0

**Called by:**
- `routeNext` (10)

**Calls:**
- `codekbRepoName` (8)
- `codekbRepoName` (2)

### `hookActivation`
`<project>/.claude/tools/aidlc-lib.ts:27521` | Self: 0.0% (0us) | Total: 0.2% (704us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `readShippedHarnessData` (1)

### `markdownBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:556` | Self: 0.0% (0us) | Total: 24.2% (79.7ms) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (77)
- `withoutCommentBlocks` (5)

**Calls:**
- `classifyMarkdownLines` (42)
- `classifyMarkdownLines` (10)
- `classifyMarkdownLines` (5)
- `classifyMarkdownLines` (4)
- `classifyMarkdownLines` (3)
- `classifyMarkdownLines` (2)
- `classifyMarkdownLines` (2)
- `classifyMarkdownLines` (2)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:901` | Self: 0.0% (0us) | Total: 4.3% (14.3ms) | Samples: 0

**Called by:**
- `markdownBlocks` (4)

**Calls:**
- `exec` (4)

### `(module)`
`<project>/.claude/tools/aidlc-orchestrate.ts:30495` | Self: 0.0% (0us) | Total: 45.5% (149.7ms) | Samples: 0

**Calls:**
- `run` (175)

### `(module)`
`<project>/.claude/tools/aidlc-workspace-sync.ts:75` | Self: 0.0% (0us) | Total: 0.5% (1.9ms) | Samples: 0

**Calls:**
- `(anonymous)` (3)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39564` | Self: 0.0% (0us) | Total: 20.2% (66.5ms) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (37)
- `retiredGuardPolicyNotice` (28)

**Calls:**
- `memoryGuardPolicyDeclarations` (63)
- `memoryGuardPolicyDeclarations` (1)
- `memoryGuardPolicyDeclarations` (1)

### `runtimeHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1069` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `bunLaunchFor` (1)
- `updateCommitStep` (1)

**Calls:**
- `readHarnessName` (1)
- `readHarnessName` (1)

### `node:fs`
`node:fs:716` | Self: 0.0% (0us) | Total: 0.5% (1.9ms) | Samples: 0

**Calls:**
- `setName` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:109` | Self: 0.0% (0us) | Total: 0.3% (1.1ms) | Samples: 0

**Called by:**
- `installedAgentRules` (2)

**Calls:**
- `agentRulesSection` (2)

### `run`
`<project>/.claude/tools/aidlc-orchestrate.ts:30501` | Self: 0.0% (0us) | Total: 45.5% (149.7ms) | Samples: 0

**Called by:**
- `(module)` (175)

**Calls:**
- `main` (165)
- `main` (6)
- `main` (1)
- `main` (1)
- `main` (1)
- `main` (1)

### `internal:streams/compose`
`internal:streams/compose:2` | Self: 0.0% (0us) | Total: 0.1% (656us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `guardPolicyAcceptsChanges`
`<project>/.claude/tools/aidlc-lib.ts:39625` | Self: 0.0% (0us) | Total: 8.9% (29.5ms) | Samples: 0

**Called by:**
- `currentPipelineReuseEvidence` (16)
- `currentPipelineLinkReceipts` (13)
- `projectStageValidityAdvisory` (9)

**Calls:**
- `resolveGuardPolicy` (37)
- `resolveGuardPolicy` (1)

### `resolvePlanApprovalSetting`
`<project>/.claude/tools/aidlc-guard-switch.ts:984` | Self: 0.0% (0us) | Total: 4.2% (14.0ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (17)

**Calls:**
- `memoryGuardPolicyDeclarations` (17)

### `currentWorkflowRows`
`<project>/.claude/tools/aidlc-orchestrate.ts:13363` | Self: 0.0% (0us) | Total: 0.1% (497us) | Samples: 0

**Called by:**
- `conditionalRuntimeSkipStages` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.5% (1.7ms) | Samples: 0

**Called by:**
- `pendingGuardRecoveryDirective` (3)

**Calls:**
- `readActiveDirectiveMarkerRaw` (2)
- `activeDirectiveMarkerPath` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 26.1% (85.9ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14763` | Self: 0.0% (0us) | Total: 0.1% (593us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `rulesContentEntries` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.6% (1.9ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (3)

**Calls:**
- `readSessionBinding` (1)
- `readSessionBinding` (1)
- `readSessionBinding` (1)

### `switchesOff`
`<project>/.claude/tools/aidlc-recorded-switches.ts:139` | Self: 0.0% (0us) | Total: 0.2% (659us) | Samples: 0

**Called by:**
- `switchOffNotices` (1)

**Calls:**
- `resolveWithLayers` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 52.3% | 171.9ms | `[native code]` |
| 18.4% | 60.4ms | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 14.4% | 47.3ms | `<project>/.claude/tools/aidlc-markdown.ts` |
| 4.3% | 14.1ms | `<project>/.claude/tools/aidlc-lib.ts` |
| 3.2% | 10.6ms | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.9% | 3.0ms | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.7% | 2.6ms | `node:fs` |
| 0.7% | 2.4ms | `node:crypto` |
| 0.6% | 2.1ms | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.6% | 2.0ms | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.6% | 1.9ms | `node:child_process` |
| 0.4% | 1.5ms | `internal:util/deprecate` |
| 0.4% | 1.4ms | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.2% | 743us | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.2% | 696us | `internal:shared` |
| 0.2% | 659us | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.1% | 631us | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.1% | 630us | `internal:fs/streams` |
| 0.1% | 611us | `node:zlib` |
| 0.1% | 595us | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 577us | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 576us | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.1% | 567us | `<project>/.claude/tools/aidlc-workspace-manifest.ts` |
| 0.1% | 529us | `<project>/.claude/tools/aidlc-graph.ts` |
