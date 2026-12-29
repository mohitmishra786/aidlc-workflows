# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 496.9ms | 392 | 500us | 583 |

**Top 10:** `spawnSync` 21.4%, `@lazy` 15.3%, `test` 11.4%, `record` 5.5%, `anonymous` 5.2%, `renderMarkdownTree` 2.7%, `html` 2.4%, `bound` 2.2%, `readFileSync` 1.6%, `render` 1.5%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 21.4% | 106.3ms | 21.4% | 106.3ms | `spawnSync` | `[native code]` |
| 15.3% | 76.0ms | 15.3% | 76.0ms | `@lazy` | `[native code]` |
| 11.4% | 57.0ms | 11.4% | 57.0ms | `test` | `[native code]` |
| 5.5% | 27.5ms | 5.5% | 27.5ms | `record` | `<project>/.claude/tools/aidlc-markdown.ts:395` |
| 5.2% | 26.3ms | 14.6% | 72.7ms | `anonymous` | `[native code]` |
| 2.7% | 13.4ms | 2.7% | 13.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 2.4% | 12.2ms | 2.4% | 12.2ms | `html` | `[native code]` |
| 2.2% | 11.0ms | 2.2% | 11.0ms | `bound` | `node:os:123` |
| 1.6% | 8.1ms | 3.2% | 16.2ms | `readFileSync` | `[native code]` |
| 1.5% | 7.9ms | 2.6% | 13.1ms | `render` | `[native code]` |
| 0.9% | 4.4ms | 0.9% | 4.4ms | `rmSync` | `[native code]` |
| 0.7% | 3.9ms | 0.7% | 3.9ms | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.7% | 3.8ms | 0.7% | 3.8ms | `clean` | `<project>/.claude/tools/aidlc-markdown.ts:163` |
| 0.7% | 3.5ms | 0.7% | 3.5ms | `nearest` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.6% | 2.9ms | 0.7% | 3.5ms | `match` | `[native code]` |
| 0.5% | 2.9ms | 0.5% | 2.9ms | `writePrepared` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.5% | 2.7ms | 0.5% | 2.7ms | `levelOfferAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.5% | 2.7ms | 0.5% | 2.7ms | `parse` | `[native code]` |
| 0.5% | 2.6ms | 0.5% | 2.6ms | `copyDataProperties` | `[native code]` |
| 0.5% | 2.5ms | 0.5% | 2.5ms | `next` | `[native code]` |
| 0.4% | 2.4ms | 0.4% | 2.4ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:373` |
| 0.4% | 2.3ms | 0.4% | 2.3ms | `pathOf` | `<project>/.claude/tools/aidlc-markdown.ts:696` |
| 0.4% | 2.2ms | 0.4% | 2.2ms | `setName` | `node:fs:673` |
| 0.4% | 2.2ms | 6.5% | 32.3ms | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:403` |
| 0.4% | 2.1ms | 1.0% | 5.2ms | `withoutMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:380` |
| 0.4% | 2.0ms | 0.4% | 2.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.4% | 2.0ms | 0.4% | 2.0ms | `existsSync` | `[native code]` |
| 0.3% | 1.9ms | 0.3% | 1.9ms | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.3% | 1.8ms | 0.3% | 1.8ms | `toLocaleString` | `[native code]` |
| 0.3% | 1.8ms | 0.3% | 1.8ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:381` |
| 0.3% | 1.7ms | 0.3% | 1.7ms | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.3% | 1.7ms | 0.3% | 1.7ms | `set` | `[native code]` |
| 0.3% | 1.6ms | 0.3% | 1.6ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:671` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `readAllAuditShards` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `checkOptionalStageValidity` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `releaseAuditLock` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `RegExp` | `[native code]` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | ``/`+ ?/g`` | `[native code]` |
| 0.2% | 1.3ms | 0.5% | 2.6ms | `readdirSync` | `[native code]` |
| 0.2% | 1.2ms | 0.3% | 1.9ms | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1527` |
| 0.2% | 1.2ms | 0.5% | 2.5ms | `exec` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `replace` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `push` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `join` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:961` |
| 0.2% | 1.1ms | 0.3% | 1.7ms | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:369` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `split` | `[native code]` |
| 0.1% | 937us | 0.1% | 937us | `fromCodePoint` | `[native code]` |
| 0.1% | 910us | 0.1% | 910us | `(anonymous)` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 908us | 0.1% | 908us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:824` |
| 0.1% | 893us | 0.1% | 893us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 841us | 0.1% | 841us | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38704` |
| 0.1% | 818us | 0.1% | 818us | `markdownContentStart` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 802us | 0.1% | 802us | `tryEmitSwarm` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 795us | 0.1% | 795us | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 0.1% | 792us | 0.1% | 792us | `withAgentNotes` | `<project>/.claude/tools/aidlc-directive.ts:2259` |
| 0.1% | 754us | 0.1% | 754us | `Set` | `[native code]` |
| 0.1% | 752us | 0.1% | 752us | `(module)` | `<project>/.claude/tools/aidlc-guard-fences.ts:43` |
| 0.1% | 749us | 0.1% | 749us | `recordQuestionStep` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 743us | 0.1% | 743us | `spawnSync` | `node:child_process` |
| 0.1% | 743us | 0.1% | 743us | `getField` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 733us | 0.1% | 733us | `aidlcToolInvocation` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 733us | 0.1% | 733us | `retainedTransportForCurrentState` | `<project>/.claude/tools/aidlc-orchestrate.ts:14692` |
| 0.1% | 732us | 0.1% | 732us | `body` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 723us | 0.1% | 723us | `startsWith` | `[native code]` |
| 0.1% | 722us | 0.1% | 722us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1057` |
| 0.1% | 721us | 0.1% | 721us | `checkOptionalRevisionCycle` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 717us | 0.1% | 717us | `readSync` | `[native code]` |
| 0.1% | 716us | 0.1% | 716us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:197` |
| 0.1% | 707us | 0.1% | 707us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:372` |
| 0.1% | 705us | 0.1% | 705us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 691us | 0.1% | 691us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 686us | 0.1% | 686us | `markdownSections` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 683us | 0.1% | 683us | `owedJumpBack` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 683us | 0.1% | 683us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:598` |
| 0.1% | 681us | 0.1% | 681us | `normalizeProjectFlagsRecord` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.1% | 675us | 0.8% | 4.2ms | `every` | `[native code]` |
| 0.1% | 674us | 0.1% | 674us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 672us | 0.1% | 672us | `assign` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 670us | 0.1% | 670us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1022` |
| 0.1% | 666us | 0.1% | 666us | `rmSync` | `node:fs` |
| 0.1% | 665us | 0.1% | 665us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:353` |
| 0.1% | 660us | 0.1% | 660us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:324` |
| 0.1% | 656us | 0.1% | 656us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 656us | 0.1% | 656us | `hookHealthNotice` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 654us | 0.1% | 654us | `rulesContentEntries` | `<project>/.claude/tools/aidlc-steering.ts` |
| 0.1% | 653us | 0.1% | 653us | `/^## Rules every agent follows[ \t]*$/m` | `[native code]` |
| 0.1% | 653us | 0.1% | 653us | `directiveLimitFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1306` |
| 0.1% | 650us | 0.1% | 650us | `(anonymous)` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 650us | 0.1% | 650us | `settleConflictedState` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 648us | 0.7% | 3.4ms | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1853` |
| 0.1% | 646us | 0.1% | 646us | `markKiroHooksOffSaid` | `<project>/.claude/tools/aidlc-kiro-hooks-off.ts` |
| 0.1% | 644us | 0.1% | 644us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1039` |
| 0.1% | 643us | 0.1% | 643us | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:592` |
| 0.1% | 642us | 0.1% | 642us | `markdownProbeColumn` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 640us | 0.1% | 640us | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 636us | 0.2% | 1.3ms | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts:597` |
| 0.1% | 634us | 0.1% | 634us | `explicitRuntimeProjectDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:718` |
| 0.1% | 631us | 0.1% | 631us | `dispatchStep` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 630us | 0.1% | 630us | `stringify` | `[native code]` |
| 0.1% | 626us | 0.1% | 626us | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.1% | 625us | 0.1% | 625us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 623us | 0.1% | 623us | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 621us | 0.1% | 621us | `parseCloneIdFile` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 619us | 0.1% | 619us | `heading` | `<project>/.claude/tools/aidlc-markdown.ts:169` |
| 0.1% | 616us | 0.1% | 616us | `get` | `[native code]` |
| 0.1% | 614us | 0.1% | 614us | `auditLockRequestKey` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 611us | 0.1% | 611us | `normalizeSpawnArguments` | `node:child_process:474` |
| 0.1% | 611us | 0.1% | 611us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1010` |
| 0.1% | 608us | 0.1% | 608us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:951` |
| 0.1% | 607us | 0.1% | 607us | `stateDigest` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 607us | 0.1% | 607us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30405` |
| 0.1% | 606us | 0.1% | 606us | `distributionFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 605us | 0.2% | 1.2ms | `statSync` | `[native code]` |
| 0.1% | 603us | 0.1% | 603us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 603us | 0.1% | 603us | `file` | `[native code]` |
| 0.1% | 602us | 0.1% | 602us | `orderedMainWorkflowEvents` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.1% | 601us | 0.1% | 601us | `reduce` | `[native code]` |
| 0.1% | 600us | 0.1% | 600us | `blockingSensorPicks` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 598us | 0.1% | 598us | `deliveryRecordPath` | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 597us | 0.1% | 597us | `touchTurnMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 595us | 0.1% | 595us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:201` |
| 0.1% | 593us | 0.1% | 593us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 591us | 0.1% | 591us | `readNextLine` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 589us | 0.1% | 589us | `splitConsumesByPresence` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 588us | 0.1% | 588us | `checkEnum` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 588us | 0.1% | 588us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:782` |
| 0.1% | 587us | 0.1% | 587us | `toString` | `[native code]` |
| 0.1% | 586us | 0.1% | 586us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 586us | 0.1% | 586us | `listField` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 584us | 0.1% | 584us | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.1% | 582us | 0.1% | 582us | `completedPipelineLinks` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 582us | 0.1% | 582us | `/^(?:[ \t]{0,3}(?:>[ \t]?\|(?:[-*+]\|\d{1,9}[.)])(?:[ \t]+\|$)))*[ \t]*/` | `[native code]` |
| 0.1% | 580us | 3.4% | 16.9ms | `map` | `[native code]` |
| 0.1% | 580us | 0.2% | 1.1ms | `closeSync` | `[native code]` |
| 0.1% | 576us | 0.1% | 576us | `update` | `[native code]` |
| 0.1% | 576us | 0.1% | 576us | `parseNextFlags` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 576us | 0.1% | 576us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts:149` |
| 0.1% | 575us | 0.1% | 575us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:822` |
| 0.1% | 573us | 0.4% | 2.3ms | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.1% | 570us | 0.1% | 570us | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.1% | 568us | 0.1% | 568us | `pendingBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.1% | 568us | 0.1% | 568us | `(anonymous)` | `node:zlib:485` |
| 0.1% | 565us | 0.1% | 565us | `namedRestartRequest` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 564us | 0.1% | 564us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:383` |
| 0.1% | 562us | 0.1% | 562us | `unreadDocumentsNotice` | `<project>/.claude/tools/aidlc-knowledge.ts:3456` |
| 0.1% | 560us | 0.1% | 560us | `lockAcquireEpochMs` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 560us | 0.1% | 560us | `buildClaimNotes` | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.1% | 558us | 0.1% | 558us | `observedDependencyEdges` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.1% | 555us | 0.1% | 555us | `_kill` | `[native code]` |
| 0.1% | 550us | 0.1% | 550us | `rootIntegrationTarget` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.1% | 546us | 0.1% | 546us | `/^plugin:\s*(.+?)\s*$/m` | `[native code]` |
| 0.1% | 540us | 0.1% | 540us | `parseStateStageSuffixes` | `<project>/.claude/tools/aidlc-lib.ts:37835` |
| 0.1% | 536us | 0.1% | 536us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:199` |
| 0.1% | 532us | 0.1% | 532us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:678` |
| 0.1% | 530us | 0.2% | 1.0ms | `realpathSync` | `[native code]` |
| 0.1% | 526us | 0.1% | 526us | `pathOf` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 519us | 0.1% | 519us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 514us | 0.1% | 514us | `reverse` | `[native code]` |
| 0.1% | 505us | 0.1% | 505us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13814` |
| 0.0% | 495us | 0.0% | 495us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:446` |
| 0.0% | 480us | 15.5% | 77.1ms | `node:zlib` | `node:zlib:2` |
| 0.0% | 473us | 11.1% | 55.3ms | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:447` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 64.4% | 320.3ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-orchestrate.ts:30495` |
| 64.4% | 320.3ms | 0.0% | 0us | `run` | `<project>/.claude/tools/aidlc-orchestrate.ts:30501` |
| 62.8% | 312.2ms | 0.0% | 0us | `withWorkspaceSourceStateCache` | `<project>/.claude/tools/aidlc-lib.ts:24435` |
| 62.8% | 312.2ms | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30419` |
| 62.8% | 312.2ms | 0.0% | 0us | `handleNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:15104` |
| 62.8% | 312.2ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-orchestrate.ts:30422` |
| 26.3% | 131.1ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18862` |
| 26.3% | 131.1ms | 0.0% | 0us | `emitRunStageForSlug` | `<project>/.claude/tools/aidlc-orchestrate.ts:19609` |
| 26.3% | 131.1ms | 0.0% | 0us | `emitForSlug` | `<project>/.claude/tools/aidlc-orchestrate.ts:24474` |
| 22.7% | 113.1ms | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `<project>/.claude/tools/aidlc-lib.ts:39467` |
| 22.7% | 113.0ms | 0.0% | 0us | `markdownBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:556` |
| 22.6% | 112.3ms | 0.0% | 0us | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38699` |
| 22.0% | 109.7ms | 0.0% | 0us | `visibleMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:999` |
| 21.4% | 106.3ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 21.4% | 106.3ms | 21.4% | 106.3ms | `spawnSync` | `[native code]` |
| 21.1% | 105.1ms | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39564` |
| 18.6% | 92.5ms | 0.0% | 0us | `levelDue` | `<project>/.claude/tools/aidlc-unit-teams.ts:1041` |
| 16.7% | 83.3ms | 0.0% | 0us | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:402` |
| 15.5% | 77.1ms | 0.0% | 480us | `node:zlib` | `node:zlib:2` |
| 15.3% | 76.0ms | 15.3% | 76.0ms | `@lazy` | `[native code]` |
| 15.1% | 75.3ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3692` |
| 14.9% | 74.0ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:677` |
| 14.6% | 72.7ms | 5.2% | 26.3ms | `anonymous` | `[native code]` |
| 13.1% | 65.5ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16704` |
| 13.1% | 65.5ms | 0.0% | 0us | `settleGuardPolicyConflict` | `<project>/.claude/tools/aidlc-guard-switch.ts:229` |
| 11.4% | 57.1ms | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2527` |
| 11.4% | 57.1ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-guard-switch.ts:231` |
| 11.4% | 57.0ms | 11.4% | 57.0ms | `test` | `[native code]` |
| 11.1% | 55.3ms | 0.0% | 473us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:447` |
| 10.8% | 53.9ms | 0.0% | 0us | `dropDotenvNames` | `<project>/.claude/tools/aidlc-runtime-paths.ts:175` |
| 10.8% | 53.9ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:195` |
| 10.8% | 53.9ms | 0.0% | 0us | `dotenvLoaded` | `<project>/.claude/tools/aidlc-runtime-paths.ts:140` |
| 9.9% | 49.4ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2435` |
| 9.9% | 49.4ms | 0.0% | 0us | `levelOfferNote` | `<project>/.claude/tools/aidlc-orchestrate.ts:11890` |
| 9.2% | 45.8ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16965` |
| 8.6% | 43.1ms | 0.0% | 0us | `levelOfferAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:11800` |
| 7.6% | 37.9ms | 0.0% | 0us | `guardPolicyAcceptsChanges` | `<project>/.claude/tools/aidlc-lib.ts:39625` |
| 6.5% | 32.3ms | 0.4% | 2.2ms | `visit` | `<project>/.claude/tools/aidlc-markdown.ts:403` |
| 6.5% | 32.3ms | 0.0% | 0us | `locateMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:406` |
| 5.5% | 27.5ms | 5.5% | 27.5ms | `record` | `<project>/.claude/tools/aidlc-markdown.ts:395` |
| 4.5% | 22.5ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 4.5% | 22.5ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 4.4% | 21.9ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13876` |
| 4.1% | 20.4ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18147` |
| 3.7% | 18.8ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2602` |
| 3.5% | 17.7ms | 0.0% | 0us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts:1523` |
| 3.4% | 16.9ms | 0.1% | 580us | `map` | `[native code]` |
| 3.2% | 16.2ms | 1.6% | 8.1ms | `readFileSync` | `[native code]` |
| 2.9% | 14.4ms | 0.0% | 0us | `retiredGuardPolicyNotice` | `<project>/.claude/tools/aidlc-orchestrate.ts:26315` |
| 2.9% | 14.4ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16768` |
| 2.7% | 13.4ms | 2.7% | 13.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 2.6% | 13.1ms | 1.5% | 7.9ms | `render` | `[native code]` |
| 2.6% | 13.1ms | 0.0% | 0us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:168` |
| 2.5% | 12.4ms | 0.0% | 0us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33754` |
| 2.4% | 12.2ms | 2.4% | 12.2ms | `html` | `[native code]` |
| 2.3% | 11.9ms | 0.0% | 0us | `currentPipelineLinkReceipts` | `<project>/.claude/tools/aidlc-lib.ts:33580` |
| 2.2% | 11.3ms | 0.0% | 0us | `codekbRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4331` |
| 2.2% | 11.0ms | 2.2% | 11.0ms | `bound` | `node:os:123` |
| 2.2% | 11.0ms | 0.0% | 0us | `node:os` | `node:os:126` |
| 2.1% | 10.8ms | 0.0% | 0us | `mainCheckoutRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4268` |
| 2.1% | 10.8ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:679` |
| 2.0% | 10.2ms | 0.0% | 0us | `gitCommonDirOf` | `<project>/.claude/tools/aidlc-git.ts:167` |
| 1.7% | 8.9ms | 0.0% | 0us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33794` |
| 1.7% | 8.9ms | 0.0% | 0us | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts:470` |
| 1.7% | 8.7ms | 0.0% | 0us | `installedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:116` |
| 1.7% | 8.6ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13800` |
| 1.7% | 8.6ms | 0.0% | 0us | `resolvePlanApprovalSetting` | `<project>/.claude/tools/aidlc-guard-switch.ts:984` |
| 1.7% | 8.6ms | 0.0% | 0us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:440` |
| 1.7% | 8.6ms | 0.0% | 0us | `neutral` | `<project>/.claude/tools/aidlc-markdown.ts:425` |
| 1.7% | 8.6ms | 0.0% | 0us | `settle` | `<project>/.claude/tools/aidlc-markdown.ts:432` |
| 1.6% | 8.3ms | 0.0% | 0us | `currentPipelineReuseEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33711` |
| 1.6% | 8.1ms | 0.0% | 0us | `rulesContentEntries` | `<project>/.claude/tools/aidlc-steering.ts:115` |
| 1.4% | 7.4ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14763` |
| 1.3% | 6.8ms | 0.0% | 0us | `soloElsewhereAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:12302` |
| 1.3% | 6.8ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16731` |
| 1.3% | 6.7ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14768` |
| 1.3% | 6.6ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3936` |
| 1.3% | 6.4ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:33896` |
| 1.3% | 6.4ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13883` |
| 1.3% | 6.4ms | 0.0% | 0us | `pipelineLinkCommand` | `<project>/.claude/tools/aidlc-lib.ts:33877` |
| 1.2% | 6.3ms | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:105` |
| 1.1% | 5.9ms | 0.0% | 0us | `developerHandoffPaths` | `<project>/.claude/tools/aidlc-lib.ts:33863` |
| 1.1% | 5.9ms | 0.0% | 0us | `workspaceHomeLocation` | `<project>/.claude/tools/aidlc-unit-teams.ts:174` |
| 1.1% | 5.9ms | 0.0% | 0us | `git` | `<project>/.claude/tools/aidlc-git.ts:32` |
| 1.1% | 5.9ms | 0.0% | 0us | `projectInRepo` | `<project>/.claude/tools/aidlc-git.ts:131` |
| 1.1% | 5.8ms | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2532` |
| 1.1% | 5.5ms | 0.0% | 0us | `forEach` | `[native code]` |
| 1.1% | 5.4ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1857` |
| 1.0% | 5.4ms | 0.0% | 0us | `codekbCtxFor` | `<project>/.claude/tools/aidlc-orchestrate.ts:13172` |
| 1.0% | 5.4ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:17023` |
| 1.0% | 5.2ms | 0.4% | 2.1ms | `withoutMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:380` |
| 1.0% | 5.1ms | 0.0% | 0us | `releaseOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1573` |
| 1.0% | 4.9ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 1.0% | 4.9ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.9% | 4.8ms | 0.0% | 0us | `markdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:319` |
| 0.9% | 4.8ms | 0.0% | 0us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:418` |
| 0.9% | 4.7ms | 0.0% | 0us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:419` |
| 0.9% | 4.7ms | 0.0% | 0us | `readRuleBundle` | `<project>/.claude/tools/aidlc-steering.ts:408` |
| 0.9% | 4.4ms | 0.0% | 0us | `releaseAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1865` |
| 0.9% | 4.4ms | 0.0% | 0us | `releaseAuditReceipt` | `<project>/.claude/tools/aidlc-locks.ts:1787` |
| 0.9% | 4.4ms | 0.9% | 4.4ms | `rmSync` | `[native code]` |
| 0.8% | 4.3ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:674` |
| 0.8% | 4.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.8% | 4.2ms | 0.1% | 675us | `every` | `[native code]` |
| 0.8% | 4.0ms | 0.0% | 0us | `resolveRecordDir` | `<project>/.claude/tools/aidlc-record-core.ts:145` |
| 0.8% | 4.0ms | 0.0% | 0us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:1086` |
| 0.7% | 3.9ms | 0.7% | 3.9ms | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.7% | 3.8ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1602` |
| 0.7% | 3.8ms | 0.0% | 0us | `text` | `<project>/.claude/tools/aidlc-markdown.ts:190` |
| 0.7% | 3.8ms | 0.7% | 3.8ms | `clean` | `<project>/.claude/tools/aidlc-markdown.ts:163` |
| 0.7% | 3.5ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.7% | 3.5ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.7% | 3.5ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:757` |
| 0.7% | 3.5ms | 0.7% | 3.5ms | `nearest` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.7% | 3.5ms | 0.6% | 2.9ms | `match` | `[native code]` |
| 0.7% | 3.5ms | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1528` |
| 0.7% | 3.4ms | 0.1% | 648us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1853` |
| 0.6% | 3.3ms | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2655` |
| 0.6% | 3.1ms | 0.0% | 0us | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:370` |
| 0.6% | 3.1ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:858` |
| 0.6% | 3.1ms | 0.0% | 0us | `filter` | `[native code]` |
| 0.6% | 3.0ms | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30368` |
| 0.5% | 2.9ms | 0.5% | 2.9ms | `writePrepared` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.5% | 2.8ms | 0.0% | 0us | `assign` | `<project>/.claude/tools/aidlc-markdown.ts:743` |
| 0.5% | 2.7ms | 0.5% | 2.7ms | `levelOfferAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.5% | 2.7ms | 0.5% | 2.7ms | `parse` | `[native code]` |
| 0.5% | 2.6ms | 0.0% | 0us | `projectStageValidityAdvisory` | `<project>/.claude/tools/aidlc-orchestrate.ts:1522` |
| 0.5% | 2.6ms | 0.5% | 2.6ms | `copyDataProperties` | `[native code]` |
| 0.5% | 2.6ms | 0.2% | 1.3ms | `readdirSync` | `[native code]` |
| 0.5% | 2.5ms | 0.0% | 0us | `spawnSync` | `node:child_process:216` |
| 0.5% | 2.5ms | 0.5% | 2.5ms | `next` | `[native code]` |
| 0.5% | 2.5ms | 0.2% | 1.2ms | `exec` | `[native code]` |
| 0.5% | 2.5ms | 0.0% | 0us | `loadScopeMapping` | `<project>/.claude/tools/aidlc-lib.ts:36268` |
| 0.5% | 2.5ms | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39543` |
| 0.5% | 2.5ms | 0.0% | 0us | `scopeGuardPolicyDefault` | `<project>/.claude/tools/aidlc-lib.ts:39501` |
| 0.4% | 2.4ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-workspace-sync.ts:75` |
| 0.4% | 2.4ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.4% | 2.4ms | 0.4% | 2.4ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:373` |
| 0.4% | 2.4ms | 0.0% | 0us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2987` |
| 0.4% | 2.4ms | 0.0% | 0us | `writePrepared` | `<project>/.claude/tools/aidlc-orchestrate.ts:2978` |
| 0.4% | 2.4ms | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:109` |
| 0.4% | 2.4ms | 0.0% | 0us | `agentRulesSection` | `<project>/.claude/tools/aidlc-includes.ts:94` |
| 0.4% | 2.3ms | 0.1% | 573us | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.4% | 2.3ms | 0.0% | 0us | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:594` |
| 0.4% | 2.3ms | 0.0% | 0us | `getField` | `<project>/.claude/tools/aidlc-record-core.ts:3483` |
| 0.4% | 2.3ms | 0.4% | 2.3ms | `pathOf` | `<project>/.claude/tools/aidlc-markdown.ts:696` |
| 0.4% | 2.2ms | 0.0% | 0us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.4% | 2.2ms | 0.0% | 0us | `node:fs` | `node:fs:716` |
| 0.4% | 2.2ms | 0.4% | 2.2ms | `setName` | `node:fs:673` |
| 0.4% | 2.1ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:770` |
| 0.4% | 2.0ms | 0.4% | 2.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.4% | 2.0ms | 0.0% | 0us | `withoutCarriedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:149` |
| 0.4% | 2.0ms | 0.0% | 0us | `readRuleBundle` | `<project>/.claude/tools/aidlc-steering.ts:407` |
| 0.4% | 2.0ms | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.4% | 2.0ms | 0.4% | 2.0ms | `existsSync` | `[native code]` |
| 0.3% | 1.9ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:979` |
| 0.3% | 1.9ms | 0.2% | 1.2ms | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1527` |
| 0.3% | 1.9ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `<project>/.claude/tools/aidlc-locks.ts:1677` |
| 0.3% | 1.9ms | 0.0% | 0us | `acquireOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1625` |
| 0.3% | 1.9ms | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2502` |
| 0.3% | 1.9ms | 0.0% | 0us | `acquireAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1840` |
| 0.3% | 1.9ms | 0.3% | 1.9ms | `markdownDefinedLabels` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.3% | 1.8ms | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1676` |
| 0.3% | 1.8ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.3% | 1.8ms | 0.0% | 0us | `stateFilePath` | `<project>/.claude/tools/aidlc-record-core.ts:2092` |
| 0.3% | 1.8ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-orchestrate.ts:15327` |
| 0.3% | 1.8ms | 0.3% | 1.8ms | `toLocaleString` | `[native code]` |
| 0.3% | 1.8ms | 0.0% | 0us | `refreshActiveMemory` | `<project>/.claude/tools/aidlc-includes.ts:582` |
| 0.3% | 1.8ms | 0.3% | 1.8ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:381` |
| 0.3% | 1.8ms | 0.0% | 0us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts:36209` |
| 0.3% | 1.7ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18564` |
| 0.3% | 1.7ms | 0.0% | 0us | `pendingGuardRecoveryDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:26350` |
| 0.3% | 1.7ms | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:660` |
| 0.3% | 1.7ms | 0.0% | 0us | `sessionBindingPath` | `<project>/.claude/tools/aidlc-record-core.ts:638` |
| 0.3% | 1.7ms | 0.0% | 0us | `resolveInvokingSessionId` | `<project>/.claude/tools/aidlc-record-core.ts:1790` |
| 0.3% | 1.7ms | 0.3% | 1.7ms | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.3% | 1.7ms | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:53` |
| 0.3% | 1.7ms | 0.3% | 1.7ms | `set` | `[native code]` |
| 0.3% | 1.7ms | 0.2% | 1.1ms | `withMarkdownProbes` | `<project>/.claude/tools/aidlc-markdown.ts:369` |
| 0.3% | 1.7ms | 0.0% | 0us | `isTeamUnitOwnership` | `<project>/.claude/tools/aidlc-record-core.ts:3489` |
| 0.3% | 1.7ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16710` |
| 0.3% | 1.7ms | 0.0% | 0us | `switchSoloToTeams` | `<project>/.claude/tools/aidlc-unit.ts:20652` |
| 0.3% | 1.6ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:671` |
| 0.3% | 1.6ms | 0.3% | 1.6ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:671` |
| 0.3% | 1.5ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:332` |
| 0.3% | 1.4ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13775` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `readAllAuditShards` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 1.4ms | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1091` |
| 0.2% | 1.4ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:834` |
| 0.2% | 1.4ms | 0.0% | 0us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts:2308` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `checkOptionalStageValidity` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.2% | 1.4ms | 0.0% | 0us | `auditShards` | `<project>/.claude/tools/aidlc-record-core.ts:2664` |
| 0.2% | 1.4ms | 0.0% | 0us | `jsoncNodeValue` | `<project>/.claude/tools/aidlc-distribution.ts:1494` |
| 0.2% | 1.4ms | 0.0% | 0us | `registryList` | `<project>/.claude/tools/aidlc-record-core.ts:334` |
| 0.2% | 1.4ms | 0.0% | 0us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts:364` |
| 0.2% | 1.4ms | 0.0% | 0us | `readIntentRegistry` | `<project>/.claude/tools/aidlc-record-core.ts:353` |
| 0.2% | 1.3ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3935` |
| 0.2% | 1.3ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:15824` |
| 0.2% | 1.3ms | 0.0% | 0us | `takePersonsOwnLine` | `<project>/.claude/tools/aidlc-orchestrate.ts:15255` |
| 0.2% | 1.3ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18595` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `releaseAuditLock` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.2% | 1.3ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13792` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `RegExp` | `[native code]` |
| 0.2% | 1.3ms | 0.0% | 0us | `getField` | `<project>/.claude/tools/aidlc-record-core.ts:3479` |
| 0.2% | 1.3ms | 0.1% | 636us | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts:597` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | ``/`+ ?/g`` | `[native code]` |
| 0.2% | 1.3ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:354` |
| 0.2% | 1.3ms | 0.0% | 0us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts:2359` |
| 0.2% | 1.3ms | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30233` |
| 0.2% | 1.3ms | 0.0% | 0us | `engineWorkflowSelection` | `<project>/.claude/tools/aidlc-orchestrate.ts:30131` |
| 0.2% | 1.3ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18824` |
| 0.2% | 1.2ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18853` |
| 0.2% | 1.2ms | 0.0% | 0us | `reposManifestAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:6519` |
| 0.2% | 1.2ms | 0.0% | 0us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts:27227` |
| 0.2% | 1.2ms | 0.0% | 0us | `harnessDirectiveLimit` | `<project>/.claude/tools/aidlc-lib.ts:1336` |
| 0.2% | 1.2ms | 0.0% | 0us | `directiveMaxBytes` | `<project>/.claude/tools/aidlc-orchestrate.ts:12699` |
| 0.2% | 1.2ms | 0.0% | 0us | `directiveLimit` | `<project>/.claude/tools/aidlc-orchestrate.ts:12690` |
| 0.2% | 1.2ms | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14805` |
| 0.2% | 1.2ms | 0.0% | 0us | `fitPipelineRecord` | `<project>/.claude/tools/aidlc-orchestrate.ts:14397` |
| 0.2% | 1.2ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16690` |
| 0.2% | 1.2ms | 0.0% | 0us | `pruneQuestions` | `<project>/.claude/tools/aidlc-orchestrate.ts:16005` |
| 0.2% | 1.2ms | 0.0% | 0us | `pruneExpiredQuestions` | `<project>/.claude/tools/aidlc-question-store.ts:308` |
| 0.2% | 1.2ms | 0.0% | 0us | `retentionDays` | `<project>/.claude/tools/aidlc-question-store.ts:293` |
| 0.2% | 1.2ms | 0.0% | 0us | `builtHereCode` | `<project>/.claude/tools/aidlc-unit.ts:8036` |
| 0.2% | 1.2ms | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:950` |
| 0.2% | 1.2ms | 0.0% | 0us | `readStateFile` | `<project>/.claude/tools/aidlc-record-core.ts:3318` |
| 0.2% | 1.2ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16915` |
| 0.2% | 1.2ms | 0.0% | 0us | `leadsOwnDoneNow` | `<project>/.claude/tools/aidlc-unit.ts:17594` |
| 0.2% | 1.2ms | 0.0% | 0us | `builtHereNotDone` | `<project>/.claude/tools/aidlc-unit.ts:17576` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `replace` | `[native code]` |
| 0.2% | 1.2ms | 0.0% | 0us | `writeActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:549` |
| 0.2% | 1.2ms | 0.0% | 0us | `refreshActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:517` |
| 0.2% | 1.2ms | 0.0% | 0us | `hookLiveness` | `<project>/.claude/tools/aidlc-lib.ts:27814` |
| 0.2% | 1.2ms | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1655` |
| 0.2% | 1.2ms | 0.0% | 0us | `loadScopeMetadataAll` | `<project>/.claude/tools/aidlc-lib.ts:36067` |
| 0.2% | 1.2ms | 0.0% | 0us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:203` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `push` | `[native code]` |
| 0.2% | 1.2ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1431` |
| 0.2% | 1.2ms | 0.0% | 0us | `helperSessionPath` | `<project>/.claude/tools/aidlc-record-core.ts:991` |
| 0.2% | 1.2ms | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:996` |
| 0.2% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `join` | `[native code]` |
| 0.2% | 1.2ms | 0.0% | 0us | `bound join` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:961` |
| 0.2% | 1.2ms | 0.1% | 605us | `statSync` | `[native code]` |
| 0.2% | 1.1ms | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9809` |
| 0.2% | 1.1ms | 0.0% | 0us | `markEngineTouch` | `<project>/.claude/tools/aidlc-lib.ts:28108` |
| 0.2% | 1.1ms | 0.0% | 0us | `touchEngineMarker` | `<project>/.claude/tools/aidlc-orchestrate.ts:4315` |
| 0.2% | 1.1ms | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:15865` |
| 0.2% | 1.1ms | 0.1% | 580us | `closeSync` | `[native code]` |
| 0.2% | 1.1ms | 0.0% | 0us | `parseStateStageSuffixes` | `<project>/.claude/tools/aidlc-lib.ts:37836` |
| 0.2% | 1.1ms | 0.0% | 0us | `orderedPipelineEvidenceEvents` | `<project>/.claude/tools/aidlc-lib.ts:33291` |
| 0.2% | 1.1ms | 0.0% | 0us | `docsRoot` | `<project>/.claude/tools/aidlc-record-core.ts:161` |
| 0.2% | 1.1ms | 0.0% | 0us | `withBuiltPlanReviewRoute` | `<project>/.claude/tools/aidlc-orchestrate.ts:3441` |
| 0.2% | 1.1ms | 0.0% | 0us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts:3684` |
| 0.2% | 1.1ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:37514` |
| 0.2% | 1.1ms | 0.0% | 0us | `effectivePlanAction` | `<project>/.claude/tools/aidlc-lib.ts:37479` |
| 0.2% | 1.1ms | 0.0% | 0us | `stageOfPlan` | `<project>/.claude/tools/aidlc-orchestrate.ts:27963` |
| 0.2% | 1.1ms | 0.0% | 0us | `narrateSpecialistStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:4226` |
| 0.2% | 1.1ms | 0.0% | 0us | `runs` | `<project>/.claude/tools/aidlc-lib.ts:37502` |
| 0.2% | 1.1ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:14046` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `split` | `[native code]` |
| 0.2% | 1.1ms | 0.0% | 0us | `relativeCodekbDir` | `<project>/.claude/tools/aidlc-lib.ts:4246` |
| 0.2% | 1.1ms | 0.0% | 0us | `resolveArtifactPath` | `<project>/.claude/tools/aidlc-orchestrate.ts:13220` |
| 0.2% | 1.1ms | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13817` |
| 0.2% | 1.1ms | 0.0% | 0us | `resolveArtifactPaths` | `<project>/.claude/tools/aidlc-orchestrate.ts:13243` |
| 0.2% | 1.0ms | 0.0% | 0us | `resolveInvokingSessionId` | `<project>/.claude/tools/aidlc-record-core.ts:1789` |
| 0.2% | 1.0ms | 0.1% | 530us | `realpathSync` | `[native code]` |
| 0.2% | 1.0ms | 0.0% | 0us | `auditShards` | `<project>/.claude/tools/aidlc-record-core.ts:2651` |
| 0.1% | 959us | 0.0% | 0us | `soleRemote` | `<project>/.claude/tools/aidlc-unit-teams.ts:183` |
| 0.1% | 959us | 0.0% | 0us | `workspaceHomeLocation` | `<project>/.claude/tools/aidlc-unit-teams.ts:176` |
| 0.1% | 937us | 0.0% | 0us | `markdownProbeColumn` | `<project>/.claude/tools/aidlc-markdown.ts:258` |
| 0.1% | 937us | 0.1% | 937us | `fromCodePoint` | `[native code]` |
| 0.1% | 910us | 0.0% | 0us | `conditionalRuntimeSkipStages` | `<project>/.claude/tools/aidlc-orchestrate.ts:13426` |
| 0.1% | 910us | 0.0% | 0us | `splitConsumesByPresence` | `<project>/.claude/tools/aidlc-orchestrate.ts:13448` |
| 0.1% | 910us | 0.1% | 910us | `(anonymous)` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 908us | 0.1% | 908us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:824` |
| 0.1% | 893us | 0.1% | 893us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 841us | 0.1% | 841us | `memorySectionBody` | `<project>/.claude/tools/aidlc-lib.ts:38704` |
| 0.1% | 818us | 0.0% | 0us | `assign` | `<project>/.claude/tools/aidlc-markdown.ts:744` |
| 0.1% | 818us | 0.1% | 818us | `markdownContentStart` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 802us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18861` |
| 0.1% | 802us | 0.1% | 802us | `tryEmitSwarm` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 795us | 0.1% | 795us | `/( ?)aidlcprobe(\d+)z( ?)/g` | `[native code]` |
| 0.1% | 792us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2632` |
| 0.1% | 792us | 0.1% | 792us | `withAgentNotes` | `<project>/.claude/tools/aidlc-directive.ts:2259` |
| 0.1% | 769us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:937` |
| 0.1% | 768us | 0.0% | 0us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts:27234` |
| 0.1% | 768us | 0.0% | 0us | `reverseEngineeringScopeAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:7477` |
| 0.1% | 768us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18851` |
| 0.1% | 754us | 0.1% | 754us | `Set` | `[native code]` |
| 0.1% | 754us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-transaction.ts:866` |
| 0.1% | 752us | 0.1% | 752us | `(module)` | `<project>/.claude/tools/aidlc-guard-fences.ts:43` |
| 0.1% | 749us | 0.1% | 749us | `recordQuestionStep` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 743us | 0.1% | 743us | `getField` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 743us | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39544` |
| 0.1% | 743us | 0.1% | 743us | `spawnSync` | `node:child_process` |
| 0.1% | 733us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14771` |
| 0.1% | 733us | 0.1% | 733us | `retainedTransportForCurrentState` | `<project>/.claude/tools/aidlc-orchestrate.ts:14692` |
| 0.1% | 733us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14878` |
| 0.1% | 733us | 0.1% | 733us | `aidlcToolInvocation` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 732us | 0.1% | 732us | `body` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 732us | 0.0% | 0us | `withoutCommentBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:1095` |
| 0.1% | 723us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:14796` |
| 0.1% | 723us | 0.0% | 0us | `openStageQuestion` | `<project>/.claude/tools/aidlc-orchestrate.ts:5037` |
| 0.1% | 723us | 0.1% | 723us | `startsWith` | `[native code]` |
| 0.1% | 723us | 0.0% | 0us | `openDecisionMenu` | `<project>/.claude/tools/aidlc-lib.ts:14794` |
| 0.1% | 723us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:18296` |
| 0.1% | 723us | 0.0% | 0us | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts:2458` |
| 0.1% | 722us | 0.1% | 722us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1057` |
| 0.1% | 721us | 0.0% | 0us | `checkRunStageShared` | `<project>/.claude/tools/aidlc-directive.ts:2822` |
| 0.1% | 721us | 0.1% | 721us | `checkOptionalRevisionCycle` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 717us | 0.0% | 0us | `chatLatestMessage` | `<project>/.claude/tools/aidlc-unit.ts:19826` |
| 0.1% | 717us | 0.0% | 0us | `readStoredMessage` | `<project>/.claude/tools/aidlc-message-store.ts:210` |
| 0.1% | 717us | 0.1% | 717us | `readSync` | `[native code]` |
| 0.1% | 717us | 0.0% | 0us | `readRegularFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2314` |
| 0.1% | 717us | 0.0% | 0us | `latestMessage` | `<project>/.claude/tools/aidlc-message-store.ts:322` |
| 0.1% | 716us | 0.1% | 716us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:197` |
| 0.1% | 714us | 0.0% | 0us | `listIntentDirs` | `<project>/.claude/tools/aidlc-locks.ts:259` |
| 0.1% | 714us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16717` |
| 0.1% | 714us | 0.0% | 0us | `otherBuildsTurnedDown` | `<project>/.claude/tools/aidlc-unit.ts:18615` |
| 0.1% | 713us | 0.0% | 0us | `text` | `<project>/.claude/tools/aidlc-markdown.ts:191` |
| 0.1% | 712us | 0.0% | 0us | `boundaryRelativePartsOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2075` |
| 0.1% | 712us | 0.0% | 0us | `bound parse` | `[native code]` |
| 0.1% | 712us | 0.0% | 0us | `assertNoSymlinkInChainOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2119` |
| 0.1% | 707us | 0.1% | 707us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:372` |
| 0.1% | 705us | 0.1% | 705us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 704us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:760` |
| 0.1% | 702us | 0.0% | 0us | `posixGateLibraryCandidates` | `<project>/.claude/tools/aidlc-locks.ts:677` |
| 0.1% | 702us | 0.0% | 0us | `acquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:882` |
| 0.1% | 702us | 0.0% | 0us | `loadPosixGateApi` | `<project>/.claude/tools/aidlc-locks.ts:694` |
| 0.1% | 702us | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1380` |
| 0.1% | 702us | 0.0% | 0us | `tryAcquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:860` |
| 0.1% | 701us | 0.0% | 0us | `hasBlockingSensorOverrideAuthorization` | `<project>/.claude/tools/aidlc-lib.ts:11741` |
| 0.1% | 701us | 0.0% | 0us | `assertNoSymlinkInChainOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2123` |
| 0.1% | 691us | 0.1% | 691us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 686us | 0.1% | 686us | `markdownSections` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 686us | 0.0% | 0us | `resolveCeremony` | `<project>/.claude/tools/aidlc-lib.ts:39265` |
| 0.1% | 686us | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13794` |
| 0.1% | 686us | 0.0% | 0us | `ceremonyPolicyValues` | `<project>/.claude/tools/aidlc-lib.ts:39297` |
| 0.1% | 686us | 0.0% | 0us | `resolveCeremonyPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39289` |
| 0.1% | 686us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14817` |
| 0.1% | 686us | 0.0% | 0us | `steeringPieces` | `<project>/.claude/tools/aidlc-orchestrate.ts:14175` |
| 0.1% | 686us | 0.0% | 0us | `steeringChunks` | `<project>/.claude/tools/aidlc-orchestrate.ts:14191` |
| 0.1% | 683us | 0.1% | 683us | `owedJumpBack` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 683us | 0.1% | 683us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:598` |
| 0.1% | 681us | 0.0% | 0us | `normalizeAidlcSettings` | `<project>/.claude/tools/aidlc-settings.ts:452` |
| 0.1% | 681us | 0.0% | 0us | `resolveWithLayers` | `<project>/.claude/tools/aidlc-settings.ts:620` |
| 0.1% | 681us | 0.1% | 681us | `normalizeProjectFlagsRecord` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.1% | 676us | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39528` |
| 0.1% | 675us | 0.0% | 0us | `stagesOwedBehindCursor` | `<project>/.claude/tools/aidlc-lib.ts:37781` |
| 0.1% | 675us | 0.0% | 0us | `stagesPassedOverJustNow` | `<project>/.claude/tools/aidlc-lib.ts:37692` |
| 0.1% | 675us | 0.0% | 0us | `addedStagesPassedOver` | `<project>/.claude/tools/aidlc-lib.ts:37759` |
| 0.1% | 675us | 0.0% | 0us | `owedJumpBack` | `<project>/.claude/tools/aidlc-lib.ts:37798` |
| 0.1% | 675us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:37693` |
| 0.1% | 674us | 0.1% | 674us | `validateDirective` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 674us | 0.0% | 0us | `listField` | `<project>/.claude/tools/aidlc-lib.ts:36609` |
| 0.1% | 673us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30182` |
| 0.1% | 673us | 0.0% | 0us | `some` | `[native code]` |
| 0.1% | 673us | 0.0% | 0us | `settleClaudeTurnsFirst` | `<project>/.claude/tools/aidlc-claude-turn-pending.ts:50` |
| 0.1% | 673us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-claude-turn-pending.ts:17` |
| 0.1% | 672us | 0.1% | 672us | `assign` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 672us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:865` |
| 0.1% | 671us | 0.0% | 0us | `node:crypto` | `node:crypto:64` |
| 0.1% | 670us | 0.1% | 670us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1022` |
| 0.1% | 666us | 0.1% | 666us | `rmSync` | `node:fs` |
| 0.1% | 666us | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1661` |
| 0.1% | 665us | 0.1% | 665us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:353` |
| 0.1% | 660us | 0.1% | 660us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:324` |
| 0.1% | 656us | 0.1% | 656us | `emit` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 656us | 0.1% | 656us | `hookHealthNotice` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 656us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2386` |
| 0.1% | 654us | 0.1% | 654us | `rulesContentEntries` | `<project>/.claude/tools/aidlc-steering.ts` |
| 0.1% | 653us | 0.1% | 653us | `/^## Rules every agent follows[ \t]*$/m` | `[native code]` |
| 0.1% | 653us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts:497` |
| 0.1% | 653us | 0.0% | 0us | `copiedText` | `<project>/.claude/tools/aidlc-includes.ts:482` |
| 0.1% | 653us | 0.1% | 653us | `directiveLimitFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1306` |
| 0.1% | 653us | 0.0% | 0us | `activeMemoryCopyDrift` | `<project>/.claude/tools/aidlc-includes.ts:497` |
| 0.1% | 653us | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:58` |
| 0.1% | 650us | 0.1% | 650us | `(anonymous)` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 650us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-directive.ts:1311` |
| 0.1% | 650us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30316` |
| 0.1% | 650us | 0.1% | 650us | `settleConflictedState` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 646us | 0.0% | 0us | `writePrepared` | `<project>/.claude/tools/aidlc-orchestrate.ts:3036` |
| 0.1% | 646us | 0.1% | 646us | `markKiroHooksOffSaid` | `<project>/.claude/tools/aidlc-kiro-hooks-off.ts` |
| 0.1% | 644us | 0.1% | 644us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1039` |
| 0.1% | 644us | 0.0% | 0us | `bound require` | `[native code]` |
| 0.1% | 644us | 0.0% | 0us | `chatLatestMessage` | `<project>/.claude/tools/aidlc-unit.ts:19825` |
| 0.1% | 644us | 0.0% | 0us | `require` | `[native code]` |
| 0.1% | 643us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16730` |
| 0.1% | 643us | 0.1% | 643us | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:592` |
| 0.1% | 643us | 0.0% | 0us | `listIntents` | `<project>/.claude/tools/aidlc-record-core.ts:500` |
| 0.1% | 642us | 0.1% | 642us | `markdownProbeColumn` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 640us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16934` |
| 0.1% | 640us | 0.1% | 640us | `markdownRepairs` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 640us | 0.0% | 0us | `unitProposeAsk` | `<project>/.claude/tools/aidlc-orchestrate.ts:11769` |
| 0.1% | 640us | 0.0% | 0us | `unitBuildOf` | `<project>/.claude/tools/aidlc-unit-teams.ts:923` |
| 0.1% | 634us | 0.0% | 0us | `classifyStateVersion` | `<project>/.claude/tools/aidlc-state-upgrade.ts:90` |
| 0.1% | 634us | 0.0% | 0us | `treeEntrySkillInvocation` | `<project>/.claude/tools/aidlc-runtime-paths.ts:626` |
| 0.1% | 634us | 0.0% | 0us | `waitsToBeBroughtUp` | `<project>/.claude/tools/aidlc-state-upgrade.ts:214` |
| 0.1% | 634us | 0.0% | 0us | `whoBuildsNote` | `<project>/.claude/tools/aidlc-orchestrate.ts:6678` |
| 0.1% | 634us | 0.0% | 0us | `bringStateUpToDate` | `<project>/.claude/tools/aidlc-state-upgrade.ts:232` |
| 0.1% | 634us | 0.1% | 634us | `explicitRuntimeProjectDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:718` |
| 0.1% | 634us | 0.0% | 0us | `runtimeHarnessDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:896` |
| 0.1% | 634us | 0.0% | 0us | `runtimeProjectDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:888` |
| 0.1% | 634us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2428` |
| 0.1% | 631us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-lib.ts:3730` |
| 0.1% | 631us | 0.0% | 0us | `directiveLimitFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1298` |
| 0.1% | 631us | 0.1% | 631us | `dispatchStep` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 631us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:406` |
| 0.1% | 630us | 0.1% | 630us | `stringify` | `[native code]` |
| 0.1% | 630us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14826` |
| 0.1% | 626us | 0.1% | 626us | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.1% | 625us | 0.1% | 625us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 623us | 0.0% | 0us | `currentPipelineReuseEvidence` | `<project>/.claude/tools/aidlc-lib.ts:33710` |
| 0.1% | 623us | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2972` |
| 0.1% | 623us | 0.1% | 623us | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 621us | 0.0% | 0us | `noteQuestionsFile` | `<project>/.claude/tools/aidlc-questions.ts:642` |
| 0.1% | 621us | 0.0% | 0us | `cloneIdentity` | `<project>/.claude/tools/aidlc-record-core.ts:2406` |
| 0.1% | 621us | 0.1% | 621us | `parseCloneIdFile` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 621us | 0.0% | 0us | `auditFilePath` | `<project>/.claude/tools/aidlc-record-core.ts:2254` |
| 0.1% | 621us | 0.0% | 0us | `recordQuestionStep` | `<project>/.claude/tools/aidlc-orchestrate.ts:4012` |
| 0.1% | 621us | 0.0% | 0us | `questionsFilePath` | `<project>/.claude/tools/aidlc-questions.ts:476` |
| 0.1% | 621us | 0.0% | 0us | `auditShardName` | `<project>/.claude/tools/aidlc-record-core.ts:2508` |
| 0.1% | 620us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:663` |
| 0.1% | 620us | 0.0% | 0us | `hooksHealthReadDir` | `<project>/.claude/tools/aidlc-lib.ts:27502` |
| 0.1% | 620us | 0.0% | 0us | `hookLiveness` | `<project>/.claude/tools/aidlc-lib.ts:27813` |
| 0.1% | 619us | 0.0% | 0us | `activeMemoryCopyDrift` | `<project>/.claude/tools/aidlc-includes.ts:495` |
| 0.1% | 619us | 0.0% | 0us | `extra` | `<project>/.claude/tools/aidlc-includes.ts:206` |
| 0.1% | 619us | 0.1% | 619us | `heading` | `<project>/.claude/tools/aidlc-markdown.ts:169` |
| 0.1% | 619us | 0.0% | 0us | `memoryLayerFiles` | `<project>/.claude/tools/aidlc-includes.ts:213` |
| 0.1% | 616us | 0.1% | 616us | `get` | `[native code]` |
| 0.1% | 614us | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2495` |
| 0.1% | 614us | 0.1% | 614us | `auditLockRequestKey` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 614us | 0.0% | 0us | `markdownBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:541` |
| 0.1% | 612us | 0.0% | 0us | `readHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:910` |
| 0.1% | 612us | 0.0% | 0us | `kiroIdeTree` | `<project>/.claude/tools/aidlc-includes.ts:312` |
| 0.1% | 612us | 0.0% | 0us | `refreshKiroIdeSteering` | `<project>/.claude/tools/aidlc-includes.ts:321` |
| 0.1% | 612us | 0.0% | 0us | `runtimeHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1069` |
| 0.1% | 612us | 0.0% | 0us | `refreshActiveMemory` | `<project>/.claude/tools/aidlc-includes.ts:583` |
| 0.1% | 611us | 0.1% | 611us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:1010` |
| 0.1% | 611us | 0.1% | 611us | `normalizeSpawnArguments` | `node:child_process:474` |
| 0.1% | 608us | 0.1% | 608us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:951` |
| 0.1% | 607us | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9810` |
| 0.1% | 607us | 0.1% | 607us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30405` |
| 0.1% | 607us | 0.1% | 607us | `stateDigest` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 607us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:337` |
| 0.1% | 606us | 0.0% | 0us | `hookActivation` | `<project>/.claude/tools/aidlc-lib.ts:27521` |
| 0.1% | 606us | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1656` |
| 0.1% | 606us | 0.1% | 606us | `distributionFor` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.1% | 606us | 0.0% | 0us | `resolveHarnessPath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1696` |
| 0.1% | 606us | 0.0% | 0us | `resolveHarnessRoot` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1661` |
| 0.1% | 606us | 0.0% | 0us | `readShippedHarnessData` | `<project>/.claude/tools/aidlc-lib.ts:1021` |
| 0.1% | 606us | 0.0% | 0us | `harnessDataPath` | `<project>/.claude/tools/aidlc-lib.ts:1013` |
| 0.1% | 605us | 0.0% | 0us | `planEndsOwed` | `<project>/.claude/tools/aidlc-orchestrate.ts:11176` |
| 0.1% | 605us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16909` |
| 0.1% | 605us | 0.0% | 0us | `activeSpace` | `<project>/.claude/tools/aidlc-locks.ts:93` |
| 0.1% | 605us | 0.0% | 0us | `knownActiveSpace` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1759` |
| 0.1% | 605us | 0.0% | 0us | `listSpaces` | `<project>/.claude/tools/aidlc-record-core.ts:472` |
| 0.1% | 605us | 0.0% | 0us | `homesOnDisk` | `<project>/.claude/tools/aidlc-orchestrate.ts:11151` |
| 0.1% | 603us | 0.1% | 603us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 603us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:17100` |
| 0.1% | 603us | 0.1% | 603us | `file` | `[native code]` |
| 0.1% | 603us | 0.0% | 0us | `activeDirectiveMarkerPath` | `<project>/.claude/tools/aidlc-lib.ts:8690` |
| 0.1% | 603us | 0.0% | 0us | `parkAnswersPlainNext` | `<project>/.claude/tools/aidlc-state-upgrade.ts:131` |
| 0.1% | 603us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:251` |
| 0.1% | 603us | 0.0% | 0us | `parkedWhereItStands` | `<project>/.claude/tools/aidlc-testing-posture.ts:4097` |
| 0.1% | 602us | 0.1% | 602us | `orderedMainWorkflowEvents` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.1% | 602us | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1092` |
| 0.1% | 602us | 0.0% | 0us | `completionReceiptsFromAudit` | `<project>/.claude/tools/aidlc-validity.ts:672` |
| 0.1% | 601us | 0.0% | 0us | `machineSettingsPath` | `<project>/.claude/tools/aidlc-settings.ts:472` |
| 0.1% | 601us | 0.1% | 601us | `reduce` | `[native code]` |
| 0.1% | 601us | 0.0% | 0us | `resolveAidlcSettings` | `<project>/.claude/tools/aidlc-settings.ts:636` |
| 0.1% | 600us | 0.1% | 600us | `blockingSensorPicks` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 600us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:768` |
| 0.1% | 600us | 0.0% | 0us | `hasBlockingSensorOverrideAuthorization` | `<project>/.claude/tools/aidlc-lib.ts:11782` |
| 0.1% | 599us | 0.0% | 0us | `memoryGuardPolicyDeclarations` | `<project>/.claude/tools/aidlc-lib.ts:39465` |
| 0.1% | 598us | 0.0% | 0us | `noteRulesDelivered` | `<project>/.claude/tools/aidlc-rules-held.ts:464` |
| 0.1% | 598us | 0.0% | 0us | `writePrepared` | `<project>/.claude/tools/aidlc-orchestrate.ts:2966` |
| 0.1% | 598us | 0.1% | 598us | `deliveryRecordPath` | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 598us | 0.0% | 0us | `readDelivery` | `<project>/.claude/tools/aidlc-rules-held.ts:113` |
| 0.1% | 597us | 0.1% | 597us | `touchTurnMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 595us | 0.1% | 595us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:201` |
| 0.1% | 593us | 0.1% | 593us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 591us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30276` |
| 0.1% | 591us | 0.1% | 591us | `readNextLine` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 591us | 0.0% | 0us | `isReadOnlyNextArgv` | `<project>/.claude/tools/aidlc-lib.ts:1699` |
| 0.1% | 589us | 0.1% | 589us | `splitConsumesByPresence` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 588us | 0.0% | 0us | `sort` | `[native code]` |
| 0.1% | 588us | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1606` |
| 0.1% | 588us | 0.0% | 0us | `checkRunStageShared` | `<project>/.claude/tools/aidlc-directive.ts:2741` |
| 0.1% | 588us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:782` |
| 0.1% | 588us | 0.1% | 588us | `checkEnum` | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.1% | 588us | 0.1% | 588us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:782` |
| 0.1% | 588us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:785` |
| 0.1% | 587us | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.claude/tools/aidlc-lib.ts:8993` |
| 0.1% | 587us | 0.1% | 587us | `toString` | `[native code]` |
| 0.1% | 587us | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9019` |
| 0.1% | 586us | 0.1% | 586us | `listField` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 586us | 0.1% | 586us | `pipelineLinkEvidence` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 584us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-utility.ts:8180` |
| 0.1% | 584us | 0.1% | 584us | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.1% | 582us | 0.1% | 582us | `completedPipelineLinks` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 582us | 0.1% | 582us | `/^(?:[ \t]{0,3}(?:>[ \t]?\|(?:[-*+]\|\d{1,9}[.)])(?:[ \t]+\|$)))*[ \t]*/` | `[native code]` |
| 0.1% | 582us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:901` |
| 0.1% | 582us | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13882` |
| 0.1% | 580us | 0.0% | 0us | `touchTurnMarker` | `<project>/.claude/tools/aidlc-lib.ts:27997` |
| 0.1% | 580us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-pdf.ts:457` |
| 0.1% | 576us | 0.1% | 576us | `parseNextFlags` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 576us | 0.0% | 0us | `sha256` | `<project>/.claude/tools/aidlc-orchestrate.ts:14071` |
| 0.1% | 576us | 0.0% | 0us | `transportRunStage` | `<project>/.claude/tools/aidlc-orchestrate.ts:14781` |
| 0.1% | 576us | 0.1% | 576us | `update` | `[native code]` |
| 0.1% | 576us | 0.1% | 576us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts:149` |
| 0.1% | 576us | 0.0% | 0us | `hooksOffStop` | `<project>/.claude/tools/aidlc-orchestrate.ts:1650` |
| 0.1% | 575us | 0.1% | 575us | `join` | `<project>/.claude/tools/aidlc-markdown.ts:822` |
| 0.1% | 573us | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 0.1% | 573us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.1% | 571us | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13952` |
| 0.1% | 571us | 0.0% | 0us | `nextInScopeStage` | `<project>/.claude/tools/aidlc-lib.ts:37394` |
| 0.1% | 570us | 0.0% | 0us | `intentIdFor` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts:1459` |
| 0.1% | 570us | 0.0% | 0us | `withBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts:3105` |
| 0.1% | 570us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:670` |
| 0.1% | 570us | 0.1% | 570us | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.1% | 568us | 0.1% | 568us | `(anonymous)` | `node:zlib:485` |
| 0.1% | 568us | 0.1% | 568us | `pendingBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.1% | 568us | 0.0% | 0us | `withBuiltPlanReviews` | `<project>/.claude/tools/aidlc-plan-approval-ask.ts:3106` |
| 0.1% | 568us | 0.0% | 0us | `gitCommonDirOf` | `<project>/.claude/tools/aidlc-git.ts:173` |
| 0.1% | 568us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.1% | 565us | 0.0% | 0us | `main` | `<project>/.claude/tools/aidlc-orchestrate.ts:30353` |
| 0.1% | 565us | 0.1% | 565us | `namedRestartRequest` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 564us | 0.1% | 564us | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:383` |
| 0.1% | 562us | 0.1% | 562us | `unreadDocumentsNotice` | `<project>/.claude/tools/aidlc-knowledge.ts:3456` |
| 0.1% | 562us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-orchestrate.ts:1482` |
| 0.1% | 562us | 0.0% | 0us | `unreadDocumentsOnce` | `<project>/.claude/tools/aidlc-orchestrate.ts:1484` |
| 0.1% | 562us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2402` |
| 0.1% | 560us | 0.0% | 0us | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts:16917` |
| 0.1% | 560us | 0.0% | 0us | `sayBuildNotes` | `<project>/.claude/tools/aidlc-orchestrate.ts:11205` |
| 0.1% | 560us | 0.0% | 0us | `tryCreateOwnerStampedDir` | `<project>/.claude/tools/aidlc-locks.ts:1233` |
| 0.1% | 560us | 0.1% | 560us | `buildClaimNotes` | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.1% | 560us | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1385` |
| 0.1% | 560us | 0.0% | 0us | `writeOwnerStamp` | `<project>/.claude/tools/aidlc-locks.ts:964` |
| 0.1% | 560us | 0.1% | 560us | `lockAcquireEpochMs` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 558us | 0.1% | 558us | `observedDependencyEdges` | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.1% | 558us | 0.0% | 0us | `inspectStageValidity` | `<project>/.claude/tools/aidlc-validity.ts:1150` |
| 0.1% | 558us | 0.0% | 0us | `propagateStageInvalidation` | `<project>/.claude/tools/aidlc-validity.ts:910` |
| 0.1% | 557us | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2968` |
| 0.1% | 555us | 0.0% | 0us | `personTurnAndWork` | `<project>/.claude/tools/aidlc-record-core.ts:3668` |
| 0.1% | 555us | 0.1% | 555us | `_kill` | `[native code]` |
| 0.1% | 555us | 0.0% | 0us | `pendingPersonLines` | `<project>/.claude/tools/aidlc-record-core.ts:3772` |
| 0.1% | 555us | 0.0% | 0us | `hostNamedChat` | `<project>/.claude/tools/aidlc-record-core.ts:1635` |
| 0.1% | 555us | 0.0% | 0us | `kill` | `[native code]` |
| 0.1% | 555us | 0.0% | 0us | `processProbe` | `<project>/.claude/tools/aidlc-record-core.ts:1252` |
| 0.1% | 555us | 0.0% | 0us | `claudeNamedChat` | `<project>/.claude/tools/aidlc-record-core.ts:1778` |
| 0.1% | 555us | 0.0% | 0us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts:2638` |
| 0.1% | 555us | 0.0% | 0us | `sayPendingPersonLines` | `<project>/.claude/tools/aidlc-orchestrate.ts:2240` |
| 0.1% | 550us | 0.0% | 0us | `refreshActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:511` |
| 0.1% | 550us | 0.0% | 0us | `activeMemoryCopyDirs` | `<project>/.claude/tools/aidlc-includes.ts:389` |
| 0.1% | 550us | 0.1% | 550us | `rootIntegrationTarget` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.1% | 546us | 0.0% | 0us | `loadScopeMetadataAll` | `<project>/.claude/tools/aidlc-lib.ts:36070` |
| 0.1% | 546us | 0.1% | 546us | `/^plugin:\s*(.+?)\s*$/m` | `[native code]` |
| 0.1% | 546us | 0.0% | 0us | `scalarField` | `<project>/.claude/tools/aidlc-lib.ts:36582` |
| 0.1% | 540us | 0.1% | 540us | `parseStateStageSuffixes` | `<project>/.claude/tools/aidlc-lib.ts:37835` |
| 0.1% | 536us | 0.1% | 536us | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:199` |
| 0.1% | 532us | 0.1% | 532us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:678` |
| 0.1% | 530us | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1585` |
| 0.1% | 530us | 0.0% | 0us | `mainCheckoutRepoName` | `<project>/.claude/tools/aidlc-lib.ts:4273` |
| 0.1% | 530us | 0.0% | 0us | `currentPipelineLinkReceipts` | `<project>/.claude/tools/aidlc-lib.ts:33575` |
| 0.1% | 526us | 0.0% | 0us | `classifyMarkdownLines` | `<project>/.claude/tools/aidlc-markdown.ts:786` |
| 0.1% | 526us | 0.1% | 526us | `pathOf` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.1% | 522us | 0.0% | 0us | `developerHandoffPaths` | `<project>/.claude/tools/aidlc-lib.ts:33860` |
| 0.1% | 522us | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:999` |
| 0.1% | 519us | 0.1% | 519us | `prepareEmission` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 0.1% | 514us | 0.0% | 0us | `resolveGuardPolicy` | `<project>/.claude/tools/aidlc-lib.ts:39585` |
| 0.1% | 514us | 0.1% | 514us | `reverse` | `[native code]` |
| 0.1% | 509us | 0.0% | 0us | `resolveStageAnswerMode` | `<project>/.claude/tools/aidlc-answer-mode.ts:221` |
| 0.1% | 509us | 0.0% | 0us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13830` |
| 0.1% | 509us | 0.0% | 0us | `hostNamedChat` | `<project>/.claude/tools/aidlc-record-core.ts:1631` |
| 0.1% | 509us | 0.0% | 0us | `recordedAnswerModes` | `<project>/.claude/tools/aidlc-answer-mode.ts:183` |
| 0.1% | 509us | 0.0% | 0us | `runtimeHarnessDir` | `<project>/.claude/tools/aidlc-runtime-paths.ts:902` |
| 0.1% | 509us | 0.0% | 0us | `stageAnswerMode` | `<project>/.claude/tools/aidlc-answer-mode.ts:228` |
| 0.1% | 509us | 0.0% | 0us | `wayRows` | `<project>/.claude/tools/aidlc-answer-mode.ts:136` |
| 0.1% | 505us | 0.1% | 505us | `buildRunStageDirective` | `<project>/.claude/tools/aidlc-orchestrate.ts:13814` |
| 0.0% | 495us | 0.0% | 495us | `probeMarkdown` | `<project>/.claude/tools/aidlc-markdown.ts:446` |

## Function Details

### `spawnSync`
`[native code]` | Self: 21.4% (106.3ms) | Total: 21.4% (106.3ms) | Samples: 134

**Called by:**
- `spawnSync` (134)

### `@lazy`
`[native code]` | Self: 15.3% (76.0ms) | Total: 15.3% (76.0ms) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `test`
`[native code]` | Self: 11.4% (57.0ms) | Total: 11.4% (57.0ms) | Samples: 6

**Called by:**
- `(anonymous)` (1)
- `classifyMarkdownLines` (1)
- `dotenvLoaded` (1)
- `posixGateLibraryCandidates` (1)
- `runtimeHarnessDir` (1)
- `text` (1)

### `record`
`<project>/.claude/tools/aidlc-markdown.ts:395` | Self: 5.5% (27.5ms) | Total: 5.5% (27.5ms) | Samples: 9

**Called by:**
- `visit` (9)

### `anonymous`
`[native code]` | Self: 5.2% (26.3ms) | Total: 14.6% (72.7ms) | Samples: 10

**Called by:**
- `node:crypto` (4)
- `internal:streams/lazy_transform` (4)
- `internal:streams/duplex` (3)
- `internal:streams/transform` (3)
- `get WriteStream` (3)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `internal:streams/destroy` (1)
- `node:crypto` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `node:stream` (1)
- `node:zlib` (1)
- `require` (1)

**Calls:**
- `internal:streams/lazy_transform` (4)
- `internal:streams/duplex` (3)
- `internal:streams/transform` (3)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `internal:streams/destroy` (1)
- `node:stream` (1)
- `internal:stream` (1)
- `internal:errors` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:211` | Self: 2.7% (13.4ms) | Total: 2.7% (13.4ms) | Samples: 11

**Called by:**
- `probeMarkdown` (8)
- `markdownDefinedLabels` (3)

### `html`
`[native code]` | Self: 2.4% (12.2ms) | Total: 2.4% (12.2ms) | Samples: 13

**Called by:**
- `classifyMarkdownLines` (7)
- `probeMarkdown` (3)
- `neutral` (3)

### `bound`
`node:os:123` | Self: 2.2% (11.0ms) | Total: 2.2% (11.0ms) | Samples: 1

**Called by:**
- `node:os` (1)

### `readFileSync`
`[native code]` | Self: 1.6% (8.1ms) | Total: 3.2% (16.2ms) | Samples: 6

**Called by:**
- `readFileSync` (6)
- `agentRules` (3)
- `readSessionBinding` (1)
- `memoryGuardPolicyDeclarations` (1)
- `helperSessionRoot` (1)

**Calls:**
- `readFileSync` (6)

### `render`
`[native code]` | Self: 1.5% (7.9ms) | Total: 2.6% (13.1ms) | Samples: 11

**Called by:**
- `renderMarkdownTree` (14)

**Calls:**
- `heading` (1)
- `text` (1)
- `text` (1)

### `rmSync`
`[native code]` | Self: 0.9% (4.4ms) | Total: 0.9% (4.4ms) | Samples: 2

**Called by:**
- `releaseOwnerStampedLock` (2)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.7% (3.9ms) | Total: 0.7% (3.9ms) | Samples: 6

**Called by:**
- `handleNext` (6)

### `clean`
`<project>/.claude/tools/aidlc-markdown.ts:163` | Self: 0.7% (3.8ms) | Total: 0.7% (3.8ms) | Samples: 1

**Called by:**
- `text` (1)

### `nearest`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.7% (3.5ms) | Total: 0.7% (3.5ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `match`
`[native code]` | Self: 0.6% (2.9ms) | Total: 0.7% (3.5ms) | Samples: 3

**Called by:**
- `getField` (2)
- `listField` (1)
- `scalarField` (1)

**Calls:**
- `/^plugin:\s*(.+?)\s*$/m` (1)

### `writePrepared`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.5% (2.9ms) | Total: 0.5% (2.9ms) | Samples: 1

**Called by:**
- `emit` (1)

### `levelOfferAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.5% (2.7ms) | Total: 0.5% (2.7ms) | Samples: 1

**Called by:**
- `routeNext` (1)

### `parse`
`[native code]` | Self: 0.5% (2.7ms) | Total: 0.5% (2.7ms) | Samples: 4

**Called by:**
- `jsoncNodeValue` (2)
- `readHarnessName` (1)
- `bound parse` (1)

### `copyDataProperties`
`[native code]` | Self: 0.5% (2.6ms) | Total: 0.5% (2.6ms) | Samples: 3

**Called by:**
- `markdownBlocks` (2)
- `spawnSync` (1)

### `next`
`[native code]` | Self: 0.5% (2.5ms) | Total: 0.5% (2.5ms) | Samples: 2

**Called by:**
- `visit` (2)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:373` | Self: 0.4% (2.4ms) | Total: 0.4% (2.4ms) | Samples: 3

**Called by:**
- `map` (3)

### `pathOf`
`<project>/.claude/tools/aidlc-markdown.ts:696` | Self: 0.4% (2.3ms) | Total: 0.4% (2.3ms) | Samples: 1

**Called by:**
- `assign` (1)

### `setName`
`node:fs:673` | Self: 0.4% (2.2ms) | Total: 0.4% (2.2ms) | Samples: 1

**Called by:**
- `node:fs` (1)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:403` | Self: 0.4% (2.2ms) | Total: 6.5% (32.3ms) | Samples: 3

**Called by:**
- `visit` (14)

**Calls:**
- `record` (9)
- `next` (2)

### `withoutMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:380` | Self: 0.4% (2.1ms) | Total: 1.0% (5.2ms) | Samples: 3

**Called by:**
- `classifyMarkdownLines` (3)
- `neutral` (3)
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

**Calls:**
- `(anonymous)` (3)
- `(anonymous)` (1)
- `/( ?)aidlcprobe(\d+)z( ?)/g` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts` | Self: 0.4% (2.0ms) | Total: 0.4% (2.0ms) | Samples: 2

**Called by:**
- `map` (1)
- `every` (1)

### `existsSync`
`[native code]` | Self: 0.4% (2.0ms) | Total: 0.4% (2.0ms) | Samples: 3

**Called by:**
- `existsSync` (3)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.3% (1.9ms) | Total: 0.3% (1.9ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `toLocaleString`
`[native code]` | Self: 0.3% (1.8ms) | Total: 0.3% (1.8ms) | Samples: 3

**Called by:**
- `(module)` (3)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:381` | Self: 0.3% (1.8ms) | Total: 0.3% (1.8ms) | Samples: 3

**Called by:**
- `withoutMarkdownProbes` (3)

### `stripFencedCodeBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:83` | Self: 0.3% (1.7ms) | Total: 0.3% (1.7ms) | Samples: 2

**Called by:**
- `extractMarkdownSection` (2)

### `set`
`[native code]` | Self: 0.3% (1.7ms) | Total: 0.3% (1.7ms) | Samples: 3

**Called by:**
- `parseStateStageSuffixes` (2)
- `classifyMarkdownLines` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:671` | Self: 0.3% (1.6ms) | Total: 0.3% (1.6ms) | Samples: 1

**Called by:**
- `map` (1)

### `readAllAuditShards`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `inspectStageValidity` (1)

### `checkOptionalStageValidity`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `validateDirective` (1)

### `releaseAuditLock`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.2% (1.3ms) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `withAuditLock` (1)

### `RegExp`
`[native code]` | Self: 0.2% (1.3ms) | Total: 0.2% (1.3ms) | Samples: 2

**Called by:**
- `getField` (2)

### ``/`+ ?/g``
`[native code]` | Self: 0.2% (1.3ms) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `readdirSync`
`[native code]` | Self: 0.2% (1.3ms) | Total: 0.5% (2.6ms) | Samples: 2

**Called by:**
- `readdirSync` (2)
- `discoverProjectHarnesses` (1)
- `(anonymous)` (1)

**Calls:**
- `readdirSync` (2)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1527` | Self: 0.2% (1.2ms) | Total: 0.3% (1.9ms) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `helperSessionRoot` (1)

### `exec`
`[native code]` | Self: 0.2% (1.2ms) | Total: 0.5% (2.5ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)
- `extractMarkdownSection` (1)
- `classifyMarkdownLines` (1)

**Calls:**
- `/^(?:[ \t]{0,3}(?:>[ \t]?\|(?:[-*+]\|\d{1,9}[.)])(?:[ \t]+\|$)))*[ \t]*/` (1)
- `/^## Rules every agent follows[ \t]*$/m` (1)

### `replace`
`[native code]` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 2

**Called by:**
- `markdownBlocks` (1)
- `neutral` (1)

### `push`
`[native code]` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 1

**Called by:**
- `renderMarkdownTree` (1)

### `join`
`[native code]` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 2

**Called by:**
- `bound join` (2)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:961` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 2

**Called by:**
- `markdownBlocks` (2)

### `withMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:369` | Self: 0.2% (1.1ms) | Total: 0.3% (1.7ms) | Samples: 2

**Called by:**
- `probeMarkdown` (3)

**Calls:**
- `get` (1)

### `split`
`[native code]` | Self: 0.2% (1.1ms) | Total: 0.2% (1.1ms) | Samples: 2

**Called by:**
- `parseAuditShardEvents` (1)
- `gitCommonDirOf` (1)

### `fromCodePoint`
`[native code]` | Self: 0.1% (937us) | Total: 0.1% (937us) | Samples: 1

**Called by:**
- `markdownProbeColumn` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (910us) | Total: 0.1% (910us) | Samples: 1

**Called by:**
- `every` (1)

### `join`
`<project>/.claude/tools/aidlc-markdown.ts:824` | Self: 0.1% (908us) | Total: 0.1% (908us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (893us) | Total: 0.1% (893us) | Samples: 1

**Called by:**
- `emitRunStageForSlug` (1)

### `memorySectionBody`
`<project>/.claude/tools/aidlc-lib.ts:38704` | Self: 0.1% (841us) | Total: 0.1% (841us) | Samples: 1

**Called by:**
- `memoryGuardPolicyDeclarations` (1)

### `markdownContentStart`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (818us) | Total: 0.1% (818us) | Samples: 1

**Called by:**
- `assign` (1)

### `tryEmitSwarm`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (802us) | Total: 0.1% (802us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `/( ?)aidlcprobe(\d+)z( ?)/g`
`[native code]` | Self: 0.1% (795us) | Total: 0.1% (795us) | Samples: 1

**Called by:**
- `withoutMarkdownProbes` (1)

### `withAgentNotes`
`<project>/.claude/tools/aidlc-directive.ts:2259` | Self: 0.1% (792us) | Total: 0.1% (792us) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `Set`
`[native code]` | Self: 0.1% (754us) | Total: 0.1% (754us) | Samples: 1

**Called by:**
- `(module)` (1)

### `(module)`
`<project>/.claude/tools/aidlc-guard-fences.ts:43` | Self: 0.1% (752us) | Total: 0.1% (752us) | Samples: 1

### `recordQuestionStep`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (749us) | Total: 0.1% (749us) | Samples: 1

**Called by:**
- `emit` (1)

### `spawnSync`
`node:child_process` | Self: 0.1% (743us) | Total: 0.1% (743us) | Samples: 1

**Called by:**
- `git` (1)

### `getField`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (743us) | Total: 0.1% (743us) | Samples: 1

**Called by:**
- `resolveGuardPolicy` (1)

### `aidlcToolInvocation`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.1% (733us) | Total: 0.1% (733us) | Samples: 1

**Called by:**
- `transportRunStage` (1)

### `retainedTransportForCurrentState`
`<project>/.claude/tools/aidlc-orchestrate.ts:14692` | Self: 0.1% (733us) | Total: 0.1% (733us) | Samples: 1

**Called by:**
- `transportRunStage` (1)

### `body`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (732us) | Total: 0.1% (732us) | Samples: 1

**Called by:**
- `withoutCommentBlocks` (1)

### `startsWith`
`[native code]` | Self: 0.1% (723us) | Total: 0.1% (723us) | Samples: 1

**Called by:**
- `auditBlockField` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:1057` | Self: 0.1% (722us) | Total: 0.1% (722us) | Samples: 1

**Called by:**
- `map` (1)

### `checkOptionalRevisionCycle`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (721us) | Total: 0.1% (721us) | Samples: 1

**Called by:**
- `checkRunStageShared` (1)

### `readSync`
`[native code]` | Self: 0.1% (717us) | Total: 0.1% (717us) | Samples: 1

**Called by:**
- `readRegularFileNoFollowOrThrow` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:197` | Self: 0.1% (716us) | Total: 0.1% (716us) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:372` | Self: 0.1% (707us) | Total: 0.1% (707us) | Samples: 1

**Called by:**
- `map` (1)

### `loadScopeMetadata`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (705us) | Total: 0.1% (705us) | Samples: 1

**Called by:**
- `loadScopeMapping` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (691us) | Total: 0.1% (691us) | Samples: 1

**Called by:**
- `resolveInvokingSessionId` (1)

### `markdownSections`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (686us) | Total: 0.1% (686us) | Samples: 1

**Called by:**
- `steeringPieces` (1)

### `owedJumpBack`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (683us) | Total: 0.1% (683us) | Samples: 1

**Called by:**
- `routeNext` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:598` | Self: 0.1% (683us) | Total: 0.1% (683us) | Samples: 1

**Called by:**
- `forEach` (1)

### `normalizeProjectFlagsRecord`
`<project>/.claude/tools/aidlc-settings.ts` | Self: 0.1% (681us) | Total: 0.1% (681us) | Samples: 1

**Called by:**
- `normalizeAidlcSettings` (1)

### `every`
`[native code]` | Self: 0.1% (675us) | Total: 0.8% (4.2ms) | Samples: 1

**Called by:**
- `withoutCarriedAgentRules` (2)
- `(anonymous)` (1)
- `conditionalRuntimeSkipStages` (1)
- `readSessionBinding` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `validateDirective`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (674us) | Total: 0.1% (674us) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `assign`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (672us) | Total: 0.1% (672us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:1022` | Self: 0.1% (670us) | Total: 0.1% (670us) | Samples: 1

**Called by:**
- `map` (1)

### `rmSync`
`node:fs` | Self: 0.1% (666us) | Total: 0.1% (666us) | Samples: 1

**Called by:**
- `releaseOwnerStampedLock` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:353` | Self: 0.1% (665us) | Total: 0.1% (665us) | Samples: 1

**Called by:**
- `forEach` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:324` | Self: 0.1% (660us) | Total: 0.1% (660us) | Samples: 1

**Called by:**
- `forEach` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (656us) | Total: 0.1% (656us) | Samples: 1

**Called by:**
- `emitRunStageForSlug` (1)

### `hookHealthNotice`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (656us) | Total: 0.1% (656us) | Samples: 1

**Called by:**
- `prepareEmission` (1)

### `rulesContentEntries`
`<project>/.claude/tools/aidlc-steering.ts` | Self: 0.1% (654us) | Total: 0.1% (654us) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `/^## Rules every agent follows[ \t]*$/m`
`[native code]` | Self: 0.1% (653us) | Total: 0.1% (653us) | Samples: 1

**Called by:**
- `exec` (1)

### `directiveLimitFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1306` | Self: 0.1% (653us) | Total: 0.1% (653us) | Samples: 1

**Called by:**
- `harnessDirectiveLimit` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (650us) | Total: 0.1% (650us) | Samples: 1

**Called by:**
- `filter` (1)

### `settleConflictedState`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (650us) | Total: 0.1% (650us) | Samples: 1

**Called by:**
- `main` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1853` | Self: 0.1% (648us) | Total: 0.7% (3.4ms) | Samples: 1

**Called by:**
- `resolveRecordDir` (2)
- `relativeCodekbDir` (1)
- `intentRepos` (1)
- `engineWorkflowSelection` (1)
- `personTurnAndWork` (1)

**Calls:**
- `resolveInvokingSessionId` (3)
- `resolveInvokingSessionId` (2)

### `markKiroHooksOffSaid`
`<project>/.claude/tools/aidlc-kiro-hooks-off.ts` | Self: 0.1% (646us) | Total: 0.1% (646us) | Samples: 1

**Called by:**
- `writePrepared` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:1039` | Self: 0.1% (644us) | Total: 0.1% (644us) | Samples: 1

**Called by:**
- `map` (1)

### `sessionRecordPath`
`<project>/.claude/tools/aidlc-record-core.ts:592` | Self: 0.1% (643us) | Total: 0.1% (643us) | Samples: 1

**Called by:**
- `sessionBindingPath` (1)

### `markdownProbeColumn`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (642us) | Total: 0.1% (642us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `markdownRepairs`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (640us) | Total: 0.1% (640us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `markdownRepairs`
`<project>/.claude/tools/aidlc-markdown.ts:597` | Self: 0.1% (636us) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (2)

**Calls:**
- `forEach` (1)

### `explicitRuntimeProjectDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts:718` | Self: 0.1% (634us) | Total: 0.1% (634us) | Samples: 1

**Called by:**
- `runtimeProjectDir` (1)

### `dispatchStep`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (631us) | Total: 0.1% (631us) | Samples: 1

**Called by:**
- `(module)` (1)

### `stringify`
`[native code]` | Self: 0.1% (630us) | Total: 0.1% (630us) | Samples: 1

**Called by:**
- `transportRunStage` (1)

### `normalizeSpawnArguments`
`node:child_process:477` | Self: 0.1% (626us) | Total: 0.1% (626us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (625us) | Total: 0.1% (625us) | Samples: 1

**Called by:**
- `run` (1)

### `auditBlockField`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (623us) | Total: 0.1% (623us) | Samples: 1

**Called by:**
- `parseAuditShardEvents` (1)

### `parseCloneIdFile`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (621us) | Total: 0.1% (621us) | Samples: 1

**Called by:**
- `cloneIdentity` (1)

### `heading`
`<project>/.claude/tools/aidlc-markdown.ts:169` | Self: 0.1% (619us) | Total: 0.1% (619us) | Samples: 1

**Called by:**
- `render` (1)

### `get`
`[native code]` | Self: 0.1% (616us) | Total: 0.1% (616us) | Samples: 1

**Called by:**
- `withMarkdownProbes` (1)

### `auditLockRequestKey`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (614us) | Total: 0.1% (614us) | Samples: 1

**Called by:**
- `withAuditLock` (1)

### `normalizeSpawnArguments`
`node:child_process:474` | Self: 0.1% (611us) | Total: 0.1% (611us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:1010` | Self: 0.1% (611us) | Total: 0.1% (611us) | Samples: 1

**Called by:**
- `map` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:951` | Self: 0.1% (608us) | Total: 0.1% (608us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `stateDigest`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (607us) | Total: 0.1% (607us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarker` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30405` | Self: 0.1% (607us) | Total: 0.1% (607us) | Samples: 1

**Called by:**
- `run` (1)

### `distributionFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.1% (606us) | Total: 0.1% (606us) | Samples: 1

**Called by:**
- `resolveHarnessRoot` (1)

### `statSync`
`[native code]` | Self: 0.1% (605us) | Total: 0.2% (1.2ms) | Samples: 1

**Called by:**
- `knownActiveSpace` (1)
- `statSync` (1)

**Calls:**
- `statSync` (1)

### `resolveActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (603us) | Total: 0.1% (603us) | Samples: 1

**Called by:**
- `activeDirectiveMarkerPath` (1)

### `file`
`[native code]` | Self: 0.1% (603us) | Total: 0.1% (603us) | Samples: 1

**Called by:**
- `WriteStream` (1)

### `orderedMainWorkflowEvents`
`<project>/.claude/tools/aidlc-validity.ts` | Self: 0.1% (602us) | Total: 0.1% (602us) | Samples: 1

**Called by:**
- `completionReceiptsFromAudit` (1)

### `reduce`
`[native code]` | Self: 0.1% (601us) | Total: 0.1% (601us) | Samples: 1

**Called by:**
- `machineSettingsPath` (1)

### `blockingSensorPicks`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (600us) | Total: 0.1% (600us) | Samples: 1

**Called by:**
- `hasBlockingSensorOverrideAuthorization` (1)

### `deliveryRecordPath`
`<project>/.claude/tools/aidlc-rules-held.ts` | Self: 0.1% (598us) | Total: 0.1% (598us) | Samples: 1

**Called by:**
- `readDelivery` (1)

### `touchTurnMarker`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (597us) | Total: 0.1% (597us) | Samples: 1

**Called by:**
- `markEngineTouch` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:201` | Self: 0.1% (595us) | Total: 0.1% (595us) | Samples: 1

**Called by:**
- `probeMarkdown` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (593us) | Total: 0.1% (593us) | Samples: 1

**Called by:**
- `markdownBlocks` (1)

### `readNextLine`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (591us) | Total: 0.1% (591us) | Samples: 1

**Called by:**
- `isReadOnlyNextArgv` (1)

### `splitConsumesByPresence`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (589us) | Total: 0.1% (589us) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `checkEnum`
`<project>/.claude/tools/aidlc-directive.ts` | Self: 0.1% (588us) | Total: 0.1% (588us) | Samples: 1

**Called by:**
- `checkRunStageShared` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:782` | Self: 0.1% (588us) | Total: 0.1% (588us) | Samples: 1

**Called by:**
- `sort` (1)

### `toString`
`[native code]` | Self: 0.1% (587us) | Total: 0.1% (587us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (586us) | Total: 0.1% (586us) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `listField`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (586us) | Total: 0.1% (586us) | Samples: 1

**Called by:**
- `loadScopeMetadataAll` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.1% (584us) | Total: 0.1% (584us) | Samples: 1

**Called by:**
- `map` (1)

### `completedPipelineLinks`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (582us) | Total: 0.1% (582us) | Samples: 1

**Called by:**
- `buildRunStageDirective` (1)

### `/^(?:[ \t]{0,3}(?:>[ \t]?\|(?:[-*+]\|\d{1,9}[.)])(?:[ \t]+\|$)))*[ \t]*/`
`[native code]` | Self: 0.1% (582us) | Total: 0.1% (582us) | Samples: 1

**Called by:**
- `exec` (1)

### `map`
`[native code]` | Self: 0.1% (580us) | Total: 3.4% (16.9ms) | Samples: 1

**Called by:**
- `buildRunStageDirective` (7)
- `memorySectionBody` (4)
- `withMarkdownProbes` (4)
- `openDecisionMenu` (1)
- `(module)` (1)
- `classifyMarkdownLines` (1)
- `node:zlib` (1)
- `extra` (1)
- `(module)` (1)

**Calls:**
- `(anonymous)` (7)
- `(anonymous)` (3)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `closeSync`
`[native code]` | Self: 0.1% (580us) | Total: 0.2% (1.1ms) | Samples: 1

**Called by:**
- `touchTurnMarker` (1)
- `closeSync` (1)

**Calls:**
- `closeSync` (1)

### `update`
`[native code]` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `sha256` (1)

### `parseNextFlags`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `hooksOffStop` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts:149` | Self: 0.1% (576us) | Total: 0.1% (576us) | Samples: 1

**Called by:**
- `every` (1)

### `join`
`<project>/.claude/tools/aidlc-markdown.ts:822` | Self: 0.1% (575us) | Total: 0.1% (575us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `workspaceEnginePath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1636` | Self: 0.1% (573us) | Total: 0.4% (2.3ms) | Samples: 1

**Called by:**
- `sessionRecordPath` (4)

**Calls:**
- `existsSync` (2)
- `ensureWorkspaceEngineFolder` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-record-core.ts:652` | Self: 0.1% (570us) | Total: 0.1% (570us) | Samples: 1

**Called by:**
- `every` (1)

### `pendingBuiltPlanReviews`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts` | Self: 0.1% (568us) | Total: 0.1% (568us) | Samples: 1

**Called by:**
- `withBuiltPlanReviews` (1)

### `(anonymous)`
`node:zlib:485` | Self: 0.1% (568us) | Total: 0.1% (568us) | Samples: 1

**Called by:**
- `map` (1)

### `namedRestartRequest`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (565us) | Total: 0.1% (565us) | Samples: 1

**Called by:**
- `main` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:383` | Self: 0.1% (564us) | Total: 0.1% (564us) | Samples: 1

**Called by:**
- `withoutMarkdownProbes` (1)

### `unreadDocumentsNotice`
`<project>/.claude/tools/aidlc-knowledge.ts:3456` | Self: 0.1% (562us) | Total: 0.1% (562us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `lockAcquireEpochMs`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (560us) | Total: 0.1% (560us) | Samples: 1

**Called by:**
- `writeOwnerStamp` (1)

### `buildClaimNotes`
`<project>/.claude/tools/aidlc-unit.ts` | Self: 0.1% (560us) | Total: 0.1% (560us) | Samples: 1

**Called by:**
- `sayBuildNotes` (1)

### `observedDependencyEdges`
`<project>/.claude/tools/aidlc-validity.ts` | Self: 0.1% (558us) | Total: 0.1% (558us) | Samples: 1

**Called by:**
- `propagateStageInvalidation` (1)

### `_kill`
`[native code]` | Self: 0.1% (555us) | Total: 0.1% (555us) | Samples: 1

**Called by:**
- `kill` (1)

### `rootIntegrationTarget`
`<project>/.claude/tools/aidlc-distribution.ts` | Self: 0.1% (550us) | Total: 0.1% (550us) | Samples: 1

**Called by:**
- `activeMemoryCopyDirs` (1)

### `/^plugin:\s*(.+?)\s*$/m`
`[native code]` | Self: 0.1% (546us) | Total: 0.1% (546us) | Samples: 1

**Called by:**
- `match` (1)

### `parseStateStageSuffixes`
`<project>/.claude/tools/aidlc-lib.ts:37835` | Self: 0.1% (540us) | Total: 0.1% (540us) | Samples: 1

**Called by:**
- `effectivePlanAction` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:199` | Self: 0.1% (536us) | Total: 0.1% (536us) | Samples: 1

**Called by:**
- `markdownDefinedLabels` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:678` | Self: 0.1% (532us) | Total: 0.1% (532us) | Samples: 1

**Called by:**
- `resolveChat` (1)

### `realpathSync`
`[native code]` | Self: 0.1% (530us) | Total: 0.2% (1.0ms) | Samples: 1

**Called by:**
- `realpathSync` (1)
- `mainCheckoutRepoName` (1)

**Calls:**
- `realpathSync` (1)

### `pathOf`
`<project>/.claude/tools/aidlc-markdown.ts` | Self: 0.1% (526us) | Total: 0.1% (526us) | Samples: 1

**Called by:**
- `assign` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts` | Self: 0.1% (519us) | Total: 0.1% (519us) | Samples: 1

**Called by:**
- `emit` (1)

### `reverse`
`[native code]` | Self: 0.1% (514us) | Total: 0.1% (514us) | Samples: 1

**Called by:**
- `resolveGuardPolicy` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13814` | Self: 0.1% (505us) | Total: 0.1% (505us) | Samples: 1

**Called by:**
- `emitRunStageForSlug` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:446` | Self: 0.0% (495us) | Total: 0.0% (495us) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (480us) | Total: 15.5% (77.1ms) | Samples: 1

**Calls:**
- `@lazy` (1)
- `anonymous` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:447` | Self: 0.0% (473us) | Total: 11.1% (55.3ms) | Samples: 1

**Called by:**
- `classifyMarkdownLines` (35)

**Calls:**
- `locateMarkdownProbes` (14)
- `renderMarkdownTree` (8)
- `renderMarkdownTree` (7)
- `withMarkdownProbes` (3)
- `renderMarkdownTree` (1)
- `renderMarkdownTree` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 21.4% (106.3ms) | Samples: 0

**Called by:**
- `levelDue` (115)
- `gitCommonDirOf` (11)
- `git` (7)
- `soleRemote` (1)

**Calls:**
- `spawnSync` (134)

### `visit`
`<project>/.claude/tools/aidlc-markdown.ts:402` | Self: 0.0% (0us) | Total: 16.7% (83.3ms) | Samples: 0

**Called by:**
- `visit` (17)
- `locateMarkdownProbes` (14)

**Calls:**
- `visit` (17)
- `visit` (14)

### `nextInScopeStage`
`<project>/.claude/tools/aidlc-lib.ts:37394` | Self: 0.0% (0us) | Total: 0.1% (571us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `parseStateStageSuffixes` (1)

### `text`
`<project>/.claude/tools/aidlc-markdown.ts:191` | Self: 0.0% (0us) | Total: 0.1% (713us) | Samples: 0

**Called by:**
- `render` (1)

**Calls:**
- `test` (1)

### `resolveArtifactPaths`
`<project>/.claude/tools/aidlc-orchestrate.ts:13243` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (2)

**Calls:**
- `resolveArtifactPath` (2)

### `reverseEngineeringScopeAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:7477` | Self: 0.0% (0us) | Total: 0.1% (768us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `intentRepos` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:203` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `markdownDefinedLabels` (1)

**Calls:**
- `push` (1)

### `markdownDefinedLabels`
`<project>/.claude/tools/aidlc-markdown.ts:470` | Self: 0.0% (0us) | Total: 1.7% (8.9ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (12)

**Calls:**
- `renderMarkdownTree` (7)
- `renderMarkdownTree` (3)
- `renderMarkdownTree` (1)
- `renderMarkdownTree` (1)

### `levelOfferNote`
`<project>/.claude/tools/aidlc-orchestrate.ts:11890` | Self: 0.0% (0us) | Total: 9.9% (49.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (66)

**Calls:**
- `levelDue` (66)

### `reposManifestAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:6519` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `intentRepos` (2)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:834` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `join` (1)
- `join` (1)

### `mainCheckoutRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4268` | Self: 0.0% (0us) | Total: 2.1% (10.8ms) | Samples: 0

**Called by:**
- `codekbRepoName` (13)

**Calls:**
- `gitCommonDirOf` (12)
- `gitCommonDirOf` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30353` | Self: 0.0% (0us) | Total: 0.1% (565us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `namedRestartRequest` (1)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.1% (560us) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `refreshActiveMemory`
`<project>/.claude/tools/aidlc-includes.ts:582` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `writePrepared` (3)

**Calls:**
- `refreshActiveMemoryCopy` (2)
- `refreshActiveMemoryCopy` (1)

### `steeringChunks`
`<project>/.claude/tools/aidlc-orchestrate.ts:14191` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `steeringPieces` (1)

### `soleRemote`
`<project>/.claude/tools/aidlc-unit-teams.ts:183` | Self: 0.0% (0us) | Total: 0.1% (959us) | Samples: 0

**Called by:**
- `workspaceHomeLocation` (1)

**Calls:**
- `spawnSync` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:105` | Self: 0.0% (0us) | Total: 1.2% (6.3ms) | Samples: 0

**Called by:**
- `installedAgentRules` (3)

**Calls:**
- `readFileSync` (3)

### `releaseAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.9% (4.4ms) | Samples: 0

**Called by:**
- `withAuditLock` (2)

**Calls:**
- `releaseAuditReceipt` (2)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9810` | Self: 0.0% (0us) | Total: 0.1% (607us) | Samples: 0

**Called by:**
- `pendingGuardRecoveryDirective` (1)

**Calls:**
- `stateDigest` (1)

### `directiveMaxBytes`
`<project>/.claude/tools/aidlc-orchestrate.ts:12699` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `fitPipelineRecord` (2)

**Calls:**
- `directiveLimit` (2)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:354` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- ``/`+ ?/g`` (1)

### `memorySectionBody`
`<project>/.claude/tools/aidlc-lib.ts:38699` | Self: 0.0% (0us) | Total: 22.6% (112.3ms) | Samples: 0

**Called by:**
- `memoryGuardPolicyDeclarations` (103)

**Calls:**
- `visibleMarkdownLines` (99)
- `map` (4)

### `emitRunStageForSlug`
`<project>/.claude/tools/aidlc-orchestrate.ts:19609` | Self: 0.0% (0us) | Total: 26.3% (131.1ms) | Samples: 0

**Called by:**
- `emitForSlug` (173)

**Calls:**
- `emit` (95)
- `buildRunStageDirective` (35)
- `buildRunStageDirective` (10)
- `buildRunStageDirective` (7)
- `emit` (7)
- `buildRunStageDirective` (2)
- `buildRunStageDirective` (2)
- `buildRunStageDirective` (2)
- `emit` (2)
- `buildRunStageDirective` (2)
- `emit` (2)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)
- `emit` (1)
- `buildRunStageDirective` (1)
- `buildRunStageDirective` (1)

### `writePrepared`
`<project>/.claude/tools/aidlc-orchestrate.ts:3036` | Self: 0.0% (0us) | Total: 0.1% (646us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `markKiroHooksOffSaid` (1)

### `listField`
`<project>/.claude/tools/aidlc-lib.ts:36609` | Self: 0.0% (0us) | Total: 0.1% (674us) | Samples: 0

**Called by:**
- `loadScopeMetadataAll` (1)

**Calls:**
- `match` (1)

### `switchSoloToTeams`
`<project>/.claude/tools/aidlc-unit.ts:20652` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `isTeamUnitOwnership` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2655` | Self: 0.0% (0us) | Total: 0.6% (3.3ms) | Samples: 0

**Called by:**
- `emit` (4)

**Calls:**
- `validateDirective` (2)
- `validateDirective` (1)
- `validateDirective` (1)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2527` | Self: 0.0% (0us) | Total: 11.4% (57.1ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (40)

**Calls:**
- `(anonymous)` (40)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (3)

**Calls:**
- `acquireAuditLock` (3)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.8% (4.3ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14781` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `sha256` (1)

### `parkAnswersPlainNext`
`<project>/.claude/tools/aidlc-state-upgrade.ts:131` | Self: 0.0% (0us) | Total: 0.1% (603us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `parkedWhereItStands` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:109` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `installedAgentRules` (3)

**Calls:**
- `agentRulesSection` (3)

### `runtimeProjectDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts:888` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `runtimeHarnessDir` (1)

**Calls:**
- `explicitRuntimeProjectDir` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2402` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `unreadDocumentsOnce` (1)

### `stagesPassedOverJustNow`
`<project>/.claude/tools/aidlc-lib.ts:37692` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `addedStagesPassedOver` (1)

**Calls:**
- `filter` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16909` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `planEndsOwed` (1)

### `acquireAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `withAuditLock` (3)

**Calls:**
- `acquireOwnerStampedLock` (3)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:679` | Self: 0.0% (0us) | Total: 2.1% (10.8ms) | Samples: 0

**Called by:**
- `markdownBlocks` (13)

**Calls:**
- `markdownDefinedLabels` (12)
- `markdownDefinedLabels` (1)

### `normalizeAidlcSettings`
`<project>/.claude/tools/aidlc-settings.ts:452` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `resolveWithLayers` (1)

**Calls:**
- `normalizeProjectFlagsRecord` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 0.1% (573us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `harnessDirectiveLimit`
`<project>/.claude/tools/aidlc-lib.ts:1336` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `directiveLimit` (2)

**Calls:**
- `directiveLimitFor` (1)
- `directiveLimitFor` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18296` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `openStageQuestion` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:17100` | Self: 0.0% (0us) | Total: 0.1% (603us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `parkAnswersPlainNext` (1)

### `runs`
`<project>/.claude/tools/aidlc-lib.ts:37502` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `effectivePlanAction` (2)

### `parseAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2972` | Self: 0.0% (0us) | Total: 0.1% (623us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `auditBlockField` (1)

### `sha256`
`<project>/.claude/tools/aidlc-orchestrate.ts:14071` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `transportRunStage` (1)

**Calls:**
- `update` (1)

### `steeringPieces`
`<project>/.claude/tools/aidlc-orchestrate.ts:14175` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `steeringChunks` (1)

**Calls:**
- `markdownSections` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2632` | Self: 0.0% (0us) | Total: 0.1% (792us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `withAgentNotes` (1)

### `resolveArtifactPath`
`<project>/.claude/tools/aidlc-orchestrate.ts:13220` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `resolveArtifactPaths` (2)

**Calls:**
- `relativeCodekbDir` (2)

### `projectStageValidityAdvisory`
`<project>/.claude/tools/aidlc-orchestrate.ts:1523` | Self: 0.0% (0us) | Total: 3.5% (17.7ms) | Samples: 0

**Called by:**
- `routeNext` (16)

**Calls:**
- `guardPolicyAcceptsChanges` (16)

### `gitCommonDirOf`
`<project>/.claude/tools/aidlc-git.ts:167` | Self: 0.0% (0us) | Total: 2.0% (10.2ms) | Samples: 0

**Called by:**
- `mainCheckoutRepoName` (12)

**Calls:**
- `spawnSync` (11)
- `spawnSync` (1)

### `bound require`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (644us) | Samples: 0

**Called by:**
- `chatLatestMessage` (1)

**Calls:**
- `require` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16704` | Self: 0.0% (0us) | Total: 13.1% (65.5ms) | Samples: 0

**Called by:**
- `handleNext` (47)

**Calls:**
- `settleGuardPolicyConflict` (47)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `runtimeHarnessDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts:902` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `hostNamedChat` (1)

**Calls:**
- `test` (1)

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33754` | Self: 0.0% (0us) | Total: 2.5% (12.4ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (20)

**Calls:**
- `currentPipelineLinkReceipts` (19)
- `currentPipelineLinkReceipts` (1)

### `(module)`
`<project>/.claude/tools/aidlc-transaction.ts:866` | Self: 0.0% (0us) | Total: 0.1% (754us) | Samples: 0

**Calls:**
- `Set` (1)

### `engineWorkflowSelection`
`<project>/.claude/tools/aidlc-orchestrate.ts:30131` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `main` (2)

**Calls:**
- `resolveWorkflowSelection` (1)
- `resolveWorkflowSelection` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:37514` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `filter` (2)

**Calls:**
- `runs` (2)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 1.1% (5.5ms) | Samples: 0

**Called by:**
- `markdownProbes` (6)
- `markdownRepairs` (1)

**Calls:**
- `(anonymous)` (2)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `stateFilePath`
`<project>/.claude/tools/aidlc-record-core.ts:2092` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `readStateFile` (1)
- `intentIdFor` (1)

**Calls:**
- `resolveRecordDir` (2)

### `resolveCeremonyPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39289` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `ceremonyPolicyValues` (1)

**Calls:**
- `resolveCeremony` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14817` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `steeringChunks` (1)

### `helperSessionPath`
`<project>/.claude/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `helperSessionRoot` (2)

**Calls:**
- `sessionRecordPath` (2)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:419` | Self: 0.0% (0us) | Total: 0.9% (4.7ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (3)

**Calls:**
- `html` (3)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18861` | Self: 0.0% (0us) | Total: 0.1% (802us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `tryEmitSwarm` (1)

### `agentRulesSection`
`<project>/.claude/tools/aidlc-includes.ts:94` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `agentRules` (3)

**Calls:**
- `extractMarkdownSection` (2)
- `extractMarkdownSection` (1)

### `readIntentRegistry`
`<project>/.claude/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `intentRepos` (1)
- `listIntents` (1)

**Calls:**
- `readListedIntents` (2)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (673us) | Samples: 0

**Called by:**
- `settleClaudeTurnsFirst` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.7% (3.5ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `validateDirective`
`<project>/.claude/tools/aidlc-directive.ts:2359` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `prepareEmission` (2)

**Calls:**
- `checkRunStageShared` (1)
- `checkRunStageShared` (1)

### `memoryGuardPolicyDeclarations`
`<project>/.claude/tools/aidlc-lib.ts:39465` | Self: 0.0% (0us) | Total: 0.1% (599us) | Samples: 0

**Called by:**
- `resolvePlanApprovalSetting` (1)

**Calls:**
- `readFileSync` (1)

### `projectInRepo`
`<project>/.claude/tools/aidlc-git.ts:131` | Self: 0.0% (0us) | Total: 1.1% (5.9ms) | Samples: 0

**Called by:**
- `workspaceHomeLocation` (9)

**Calls:**
- `git` (9)

### `listIntentDirs`
`<project>/.claude/tools/aidlc-locks.ts:259` | Self: 0.0% (0us) | Total: 0.1% (714us) | Samples: 0

**Called by:**
- `otherBuildsTurnedDown` (1)

**Calls:**
- `existsSync` (1)

### `openDecisionMenu`
`<project>/.claude/tools/aidlc-lib.ts:14794` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `openStageQuestion` (1)

**Calls:**
- `map` (1)

### `sayBuildNotes`
`<project>/.claude/tools/aidlc-orchestrate.ts:11205` | Self: 0.0% (0us) | Total: 0.1% (560us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `buildClaimNotes` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30182` | Self: 0.0% (0us) | Total: 0.1% (673us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `settleClaudeTurnsFirst` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16710` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `switchSoloToTeams` (1)

### `checkRunStageShared`
`<project>/.claude/tools/aidlc-directive.ts:2822` | Self: 0.0% (0us) | Total: 0.1% (721us) | Samples: 0

**Called by:**
- `validateDirective` (1)

**Calls:**
- `checkOptionalRevisionCycle` (1)

### `treeEntrySkillInvocation`
`<project>/.claude/tools/aidlc-runtime-paths.ts:626` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `classifyStateVersion` (1)

**Calls:**
- `runtimeHarnessDir` (1)

### `readStoredMessage`
`<project>/.claude/tools/aidlc-message-store.ts:210` | Self: 0.0% (0us) | Total: 0.1% (717us) | Samples: 0

**Called by:**
- `latestMessage` (1)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:999` | Self: 0.0% (0us) | Total: 0.1% (522us) | Samples: 0

**Called by:**
- `resolveInvokingSessionId` (1)

**Calls:**
- `readFileSync` (1)

### `wayRows`
`<project>/.claude/tools/aidlc-answer-mode.ts:136` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `recordedAnswerModes` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `resolveRecordDir`
`<project>/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Called by:**
- `docsRoot` (2)
- `stateFilePath` (2)
- `auditShards` (2)

**Calls:**
- `resolveWorkflowSelection` (4)
- `resolveWorkflowSelection` (2)

### `soloElsewhereAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:12302` | Self: 0.0% (0us) | Total: 1.3% (6.8ms) | Samples: 0

**Called by:**
- `routeNext` (10)

**Calls:**
- `workspaceHomeLocation` (9)
- `workspaceHomeLocation` (1)

### `resolveAidlcSettings`
`<project>/.claude/tools/aidlc-settings.ts:636` | Self: 0.0% (0us) | Total: 0.1% (601us) | Samples: 0

**Called by:**
- `retentionDays` (1)

**Calls:**
- `machineSettingsPath` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.4% (2.0ms) | Samples: 0

**Called by:**
- `workspaceEnginePath` (2)
- `listIntentDirs` (1)

**Calls:**
- `existsSync` (3)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `(module)` (4)

**Calls:**
- `get WriteStream` (3)
- `WriteStream` (1)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts:27227` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `reposManifestAsk` (2)

**Calls:**
- `resolveWorkflowSelection` (1)
- `resolveWorkflowSelection` (1)

### `renderMarkdownTree`
`<project>/.claude/tools/aidlc-markdown.ts:168` | Self: 0.0% (0us) | Total: 2.6% (13.1ms) | Samples: 0

**Called by:**
- `markdownDefinedLabels` (7)
- `probeMarkdown` (7)

**Calls:**
- `render` (14)

### `WriteStream`
`internal:fs/streams:251` | Self: 0.0% (0us) | Total: 0.1% (603us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `file` (1)

### `workspaceHomeLocation`
`<project>/.claude/tools/aidlc-unit-teams.ts:174` | Self: 0.0% (0us) | Total: 1.1% (5.9ms) | Samples: 0

**Called by:**
- `soloElsewhereAsk` (9)

**Calls:**
- `projectInRepo` (9)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18564` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `handleNext` (3)

**Calls:**
- `pendingGuardRecoveryDirective` (3)

### `readDelivery`
`<project>/.claude/tools/aidlc-rules-held.ts:113` | Self: 0.0% (0us) | Total: 0.1% (598us) | Samples: 0

**Called by:**
- `noteRulesDelivered` (1)

**Calls:**
- `deliveryRecordPath` (1)

### `loadScopeMetadata`
`<project>/.claude/tools/aidlc-lib.ts:36209` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (3)

**Calls:**
- `loadScopeMetadataAll` (2)
- `loadScopeMetadataAll` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16965` | Self: 0.0% (0us) | Total: 9.2% (45.8ms) | Samples: 0

**Called by:**
- `handleNext` (51)

**Calls:**
- `levelOfferAsk` (50)
- `levelOfferAsk` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:14796` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `auditBlockField` (1)

### `hostNamedChat`
`<project>/.claude/tools/aidlc-record-core.ts:1635` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `resolveInvokingSessionId` (1)

**Calls:**
- `claudeNamedChat` (1)

### `withBuiltPlanReviews`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts:3105` | Self: 0.0% (0us) | Total: 0.1% (570us) | Samples: 0

**Called by:**
- `withBuiltPlanReviewRoute` (1)

**Calls:**
- `intentIdFor` (1)

### `sessionRecordPath`
`<project>/.claude/tools/aidlc-record-core.ts:594` | Self: 0.0% (0us) | Total: 0.4% (2.3ms) | Samples: 0

**Called by:**
- `helperSessionPath` (2)
- `sessionBindingPath` (2)

**Calls:**
- `workspaceEnginePath` (4)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1150` | Self: 0.0% (0us) | Total: 0.1% (558us) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `propagateStageInvalidation` (1)

### `withBuiltPlanReviewRoute`
`<project>/.claude/tools/aidlc-orchestrate.ts:3441` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `emit` (2)

**Calls:**
- `withBuiltPlanReviews` (1)
- `withBuiltPlanReviews` (1)

### `rulesContentEntries`
`<project>/.claude/tools/aidlc-steering.ts:115` | Self: 0.0% (0us) | Total: 1.6% (8.1ms) | Samples: 0

**Called by:**
- `transportRunStage` (4)
- `buildRunStageDirective` (1)

**Calls:**
- `installedAgentRules` (5)

### `acquireOwnerStampedLockFor`
`<project>/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (3)

**Calls:**
- `create` (2)
- `create` (1)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:58` | Self: 0.0% (0us) | Total: 0.1% (653us) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `exec` (1)

### `writeActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:549` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (2)

**Calls:**
- `activeMemoryCopyDrift` (1)
- `activeMemoryCopyDrift` (1)

### `orderedPipelineEvidenceEvents`
`<project>/.claude/tools/aidlc-lib.ts:33291` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `currentPipelineReuseEvidence` (1)
- `currentPipelineLinkReceipts` (1)

**Calls:**
- `readAuditShardEvents` (1)
- `flatIntoArrayWithCallback` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-claude-turn-pending.ts:17` | Self: 0.0% (0us) | Total: 0.1% (673us) | Samples: 0

**Called by:**
- `some` (1)

**Calls:**
- `readdirSync` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13794` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `ceremonyPolicyValues` (1)

### `withBuiltPlanReviews`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts:3106` | Self: 0.0% (0us) | Total: 0.1% (568us) | Samples: 0

**Called by:**
- `withBuiltPlanReviewRoute` (1)

**Calls:**
- `pendingBuiltPlanReviews` (1)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1380` | Self: 0.0% (0us) | Total: 0.1% (702us) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `acquireNativeGateMutex` (1)

### `settleGuardPolicyConflict`
`<project>/.claude/tools/aidlc-guard-switch.ts:229` | Self: 0.0% (0us) | Total: 13.1% (65.5ms) | Samples: 0

**Called by:**
- `routeNext` (47)

**Calls:**
- `withAuditLock` (40)
- `withAuditLock` (3)
- `withAuditLock` (3)
- `withAuditLock` (1)

### `relativeCodekbDir`
`<project>/.claude/tools/aidlc-lib.ts:4246` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `resolveArtifactPath` (2)

**Calls:**
- `resolveWorkflowSelection` (1)
- `resolveWorkflowSelection` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30233` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `run` (2)

**Calls:**
- `engineWorkflowSelection` (2)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 1.0% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `installedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:116` | Self: 0.0% (0us) | Total: 1.7% (8.7ms) | Samples: 0

**Called by:**
- `rulesContentEntries` (5)
- `copiedText` (1)

**Calls:**
- `agentRules` (3)
- `agentRules` (3)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.7% (3.8ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `pipelineLinkCommand`
`<project>/.claude/tools/aidlc-lib.ts:33877` | Self: 0.0% (0us) | Total: 1.3% (6.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (7)

**Calls:**
- `developerHandoffPaths` (6)
- `developerHandoffPaths` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18853` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `reposManifestAsk` (2)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `assertNoSymlinkInChainOrThrow` (1)
- `ensureWorkspaceEngineFolder` (1)

**Calls:**
- `join` (2)

### `owedJumpBack`
`<project>/.claude/tools/aidlc-lib.ts:37798` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `stagesOwedBehindCursor` (1)

### `markEngineTouch`
`<project>/.claude/tools/aidlc-lib.ts:28108` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `touchEngineMarker` (2)

**Calls:**
- `touchTurnMarker` (1)
- `touchTurnMarker` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13800` | Self: 0.0% (0us) | Total: 1.7% (8.6ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (10)

**Calls:**
- `resolvePlanApprovalSetting` (10)

### `retiredGuardPolicyNotice`
`<project>/.claude/tools/aidlc-orchestrate.ts:26315` | Self: 0.0% (0us) | Total: 2.9% (14.4ms) | Samples: 0

**Called by:**
- `routeNext` (14)

**Calls:**
- `resolveGuardPolicy` (14)

### `activeMemoryCopyDrift`
`<project>/.claude/tools/aidlc-includes.ts:495` | Self: 0.0% (0us) | Total: 0.1% (619us) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `memoryLayerFiles` (1)

### `readRuleBundle`
`<project>/.claude/tools/aidlc-steering.ts:407` | Self: 0.0% (0us) | Total: 0.4% (2.0ms) | Samples: 0

**Called by:**
- `transportRunStage` (2)

**Calls:**
- `withoutCarriedAgentRules` (2)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:33896` | Self: 0.0% (0us) | Total: 1.3% (6.4ms) | Samples: 0

**Called by:**
- `map` (7)

**Calls:**
- `pipelineLinkCommand` (7)

### `noteRulesDelivered`
`<project>/.claude/tools/aidlc-rules-held.ts:464` | Self: 0.0% (0us) | Total: 0.1% (598us) | Samples: 0

**Called by:**
- `writePrepared` (1)

**Calls:**
- `readDelivery` (1)

### `questionsFilePath`
`<project>/.claude/tools/aidlc-questions.ts:476` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `noteQuestionsFile` (1)

**Calls:**
- `auditFilePath` (1)

### `jsoncNodeValue`
`<project>/.claude/tools/aidlc-distribution.ts:1494` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `registryList` (2)

**Calls:**
- `parse` (2)

### `readRegularFileNoFollowOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2314` | Self: 0.0% (0us) | Total: 0.1% (717us) | Samples: 0

**Called by:**
- `readStoredMessage` (1)

**Calls:**
- `readSync` (1)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39543` | Self: 0.0% (0us) | Total: 0.5% (2.5ms) | Samples: 0

**Called by:**
- `(anonymous)` (4)

**Calls:**
- `scopeGuardPolicyDefault` (4)

### `builtHereNotDone`
`<project>/.claude/tools/aidlc-unit.ts:17576` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `leadsOwnDoneNow` (1)

**Calls:**
- `builtHereCode` (1)

### `(module)`
`<project>/.claude/tools/aidlc-directive.ts:1311` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Calls:**
- `filter` (1)

### `processProbe`
`<project>/.claude/tools/aidlc-record-core.ts:1252` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `claudeNamedChat` (1)

**Calls:**
- `kill` (1)

### `memoryLayerFiles`
`<project>/.claude/tools/aidlc-includes.ts:213` | Self: 0.0% (0us) | Total: 0.1% (619us) | Samples: 0

**Called by:**
- `activeMemoryCopyDrift` (1)

**Calls:**
- `extra` (1)

### `scalarField`
`<project>/.claude/tools/aidlc-lib.ts:36582` | Self: 0.0% (0us) | Total: 0.1% (546us) | Samples: 0

**Called by:**
- `loadScopeMetadataAll` (1)

**Calls:**
- `match` (1)

### `checkRunStageShared`
`<project>/.claude/tools/aidlc-directive.ts:2741` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `validateDirective` (1)

**Calls:**
- `checkEnum` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:406` | Self: 0.0% (0us) | Total: 0.1% (631us) | Samples: 0

**Called by:**
- `directiveLimitFor` (1)

**Calls:**
- `readdirSync` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1650` | Self: 0.0% (0us) | Total: 0.1% (576us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `parseNextFlags` (1)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:53` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `agentRulesSection` (2)

**Calls:**
- `stripFencedCodeBlocks` (2)

### `text`
`<project>/.claude/tools/aidlc-markdown.ts:190` | Self: 0.0% (0us) | Total: 0.7% (3.8ms) | Samples: 0

**Called by:**
- `render` (1)

**Calls:**
- `clean` (1)

### `homesOnDisk`
`<project>/.claude/tools/aidlc-orchestrate.ts:11151` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `planEndsOwed` (1)

**Calls:**
- `listSpaces` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:671` | Self: 0.0% (0us) | Total: 0.3% (1.6ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `map` (1)

### `readRuleBundle`
`<project>/.claude/tools/aidlc-steering.ts:408` | Self: 0.0% (0us) | Total: 0.9% (4.7ms) | Samples: 0

**Called by:**
- `transportRunStage` (6)

**Calls:**
- `withoutCommentBlocks` (5)
- `withoutCommentBlocks` (1)

### `ceremonyPolicyValues`
`<project>/.claude/tools/aidlc-lib.ts:39297` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `resolveCeremonyPolicy` (1)

### `acquireOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (3)

**Calls:**
- `acquireOwnerStampedLockFor` (3)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16717` | Self: 0.0% (0us) | Total: 0.1% (714us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `otherBuildsTurnedDown` (1)

### `directiveLimitFor`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1298` | Self: 0.0% (0us) | Total: 0.1% (631us) | Samples: 0

**Called by:**
- `harnessDirectiveLimit` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `(anonymous)` (1)

### `withoutCarriedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:149` | Self: 0.0% (0us) | Total: 0.4% (2.0ms) | Samples: 0

**Called by:**
- `readRuleBundle` (2)

**Calls:**
- `every` (2)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:950` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `exec` (1)

### `withoutCommentBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:1095` | Self: 0.0% (0us) | Total: 0.1% (732us) | Samples: 0

**Called by:**
- `readRuleBundle` (1)

**Calls:**
- `body` (1)

### `cloneIdentity`
`<project>/.claude/tools/aidlc-record-core.ts:2406` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `auditShardName` (1)

**Calls:**
- `parseCloneIdFile` (1)

### `readHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:910` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `parse` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1585` | Self: 0.0% (0us) | Total: 0.1% (530us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `bound join` (1)

### `resolveInvokingSessionId`
`<project>/.claude/tools/aidlc-record-core.ts:1789` | Self: 0.0% (0us) | Total: 0.2% (1.0ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `hostNamedChat` (1)
- `hostNamedChat` (1)

### `levelDue`
`<project>/.claude/tools/aidlc-unit-teams.ts:1041` | Self: 0.0% (0us) | Total: 18.6% (92.5ms) | Samples: 0

**Called by:**
- `levelOfferNote` (66)
- `levelOfferAsk` (50)

**Calls:**
- `spawnSync` (115)
- `spawnSync` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30368` | Self: 0.0% (0us) | Total: 0.6% (3.0ms) | Samples: 0

**Called by:**
- `run` (5)

**Calls:**
- `hooksOffStop` (3)
- `hooksOffStop` (1)
- `hooksOffStop` (1)

### `node:crypto`
`node:crypto:64` | Self: 0.0% (0us) | Total: 0.1% (671us) | Samples: 0

**Calls:**
- `anonymous` (1)

### `emitForSlug`
`<project>/.claude/tools/aidlc-orchestrate.ts:24474` | Self: 0.0% (0us) | Total: 26.3% (131.1ms) | Samples: 0

**Called by:**
- `routeNext` (173)

**Calls:**
- `emitRunStageForSlug` (173)

### `hasBlockingSensorOverrideAuthorization`
`<project>/.claude/tools/aidlc-lib.ts:11782` | Self: 0.0% (0us) | Total: 0.1% (600us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `blockingSensorPicks` (1)

### `getField`
`<project>/.claude/tools/aidlc-record-core.ts:3479` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `resolveCeremony` (1)
- `unitBuildOf` (1)

**Calls:**
- `RegExp` (2)

### `(module)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 10.8% (53.9ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-orchestrate.ts:1482` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `unreadDocumentsOnce` (1)

**Calls:**
- `unreadDocumentsNotice` (1)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1092` | Self: 0.0% (0us) | Total: 0.1% (602us) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `completionReceiptsFromAudit` (1)

### `listIntents`
`<project>/.claude/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `readIntentRegistry` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:865` | Self: 0.0% (0us) | Total: 0.1% (672us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `assign` (1)

### `parkedWhereItStands`
`<project>/.claude/tools/aidlc-testing-posture.ts:4097` | Self: 0.0% (0us) | Total: 0.1% (603us) | Samples: 0

**Called by:**
- `parkAnswersPlainNext` (1)

**Calls:**
- `getField` (1)

### `assign`
`<project>/.claude/tools/aidlc-markdown.ts:743` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)
- `classifyMarkdownLines` (1)

**Calls:**
- `pathOf` (1)
- `pathOf` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3936` | Self: 0.0% (0us) | Total: 1.3% (6.6ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (7)

**Calls:**
- `writePrepared` (4)
- `writePrepared` (1)
- `writePrepared` (1)
- `writePrepared` (1)

### `(module)`
`<project>/.claude/tools/aidlc-utility.ts:8180` | Self: 0.0% (0us) | Total: 0.1% (584us) | Samples: 0

**Calls:**
- `map` (1)

### `visibleMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:999` | Self: 0.0% (0us) | Total: 22.0% (109.7ms) | Samples: 0

**Called by:**
- `memorySectionBody` (99)

**Calls:**
- `markdownBlocks` (98)
- `markdownBlocks` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2386` | Self: 0.0% (0us) | Total: 0.1% (656us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `hookHealthNotice` (1)

### `currentPipelineReuseEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33711` | Self: 0.0% (0us) | Total: 1.6% (8.3ms) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (13)

**Calls:**
- `guardPolicyAcceptsChanges` (13)

### `withWorkspaceSourceStateCache`
`<project>/.claude/tools/aidlc-lib.ts:24435` | Self: 0.0% (0us) | Total: 62.8% (312.2ms) | Samples: 0

**Called by:**
- `main` (354)

**Calls:**
- `(anonymous)` (354)

### `harnessDataPath`
`<project>/.claude/tools/aidlc-lib.ts:1013` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `readShippedHarnessData` (1)

**Calls:**
- `resolveHarnessPath` (1)

### `hostNamedChat`
`<project>/.claude/tools/aidlc-record-core.ts:1631` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `resolveInvokingSessionId` (1)

**Calls:**
- `runtimeHarnessDir` (1)

### `activeMemoryCopyDirs`
`<project>/.claude/tools/aidlc-includes.ts:389` | Self: 0.0% (0us) | Total: 0.1% (550us) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `rootIntegrationTarget` (1)

### `takePersonsOwnLine`
`<project>/.claude/tools/aidlc-orchestrate.ts:15255` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `chatLatestMessage` (1)
- `chatLatestMessage` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:760` | Self: 0.0% (0us) | Total: 0.1% (704us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `withoutMarkdownProbes` (1)

### `auditFilePath`
`<project>/.claude/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `questionsFilePath` (1)

**Calls:**
- `auditShardName` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:332` | Self: 0.0% (0us) | Total: 0.3% (1.5ms) | Samples: 0

**Called by:**
- `forEach` (2)

**Calls:**
- `markdownProbeColumn` (1)
- `markdownProbeColumn` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2602` | Self: 0.0% (0us) | Total: 3.7% (18.8ms) | Samples: 0

**Called by:**
- `emit` (19)

**Calls:**
- `transportRunStage` (8)
- `transportRunStage` (4)
- `transportRunStage` (2)
- `transportRunStage` (1)
- `transportRunStage` (1)
- `transportRunStage` (1)
- `transportRunStage` (1)
- `transportRunStage` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:418` | Self: 0.0% (0us) | Total: 0.9% (4.8ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (6)

**Calls:**
- `markdownProbes` (6)

### `(anonymous)`
`<project>/.claude/tools/aidlc-markdown.ts:337` | Self: 0.0% (0us) | Total: 0.1% (607us) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `test` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:15865` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `touchEngineMarker` (2)

### `markdownBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:541` | Self: 0.0% (0us) | Total: 0.1% (614us) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (1)

**Calls:**
- `replace` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30316` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `settleConflictedState` (1)

### `auditShards`
`<project>/.claude/tools/aidlc-record-core.ts:2651` | Self: 0.0% (0us) | Total: 0.2% (1.0ms) | Samples: 0

**Called by:**
- `readAuditShardEvents` (2)

**Calls:**
- `resolveRecordDir` (2)

### `hasBlockingSensorOverrideAuthorization`
`<project>/.claude/tools/aidlc-lib.ts:11741` | Self: 0.0% (0us) | Total: 0.1% (701us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `levelOfferAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:11800` | Self: 0.0% (0us) | Total: 8.6% (43.1ms) | Samples: 0

**Called by:**
- `routeNext` (50)

**Calls:**
- `levelDue` (50)

### `latestMessage`
`<project>/.claude/tools/aidlc-message-store.ts:322` | Self: 0.0% (0us) | Total: 0.1% (717us) | Samples: 0

**Called by:**
- `chatLatestMessage` (1)

**Calls:**
- `readStoredMessage` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:17023` | Self: 0.0% (0us) | Total: 1.0% (5.4ms) | Samples: 0

**Called by:**
- `handleNext` (8)

**Calls:**
- `codekbCtxFor` (8)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (2.2ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (2)
- `hookLiveness` (1)
- `orderedPipelineEvidenceEvents` (1)

**Calls:**
- `resolveArtifactPaths` (2)
- `parseAuditShardEvents` (1)
- `parseAuditShardEvents` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:786` | Self: 0.0% (0us) | Total: 0.1% (526us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `assign` (1)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39585` | Self: 0.0% (0us) | Total: 0.1% (514us) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (1)

**Calls:**
- `reverse` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:937` | Self: 0.0% (0us) | Total: 0.1% (769us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `withoutMarkdownProbes` (1)

### `registryList`
`<project>/.claude/tools/aidlc-record-core.ts:334` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `readListedIntents` (2)

**Calls:**
- `jsoncNodeValue` (2)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:770` | Self: 0.0% (0us) | Total: 0.4% (2.1ms) | Samples: 0

**Called by:**
- `markdownBlocks` (3)

**Calls:**
- `withoutMarkdownProbes` (3)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13882` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `completedPipelineLinks` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14805` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `prepareEmission` (2)

**Calls:**
- `fitPipelineRecord` (2)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14826` | Self: 0.0% (0us) | Total: 0.1% (630us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `stringify` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14771` | Self: 0.0% (0us) | Total: 0.1% (733us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `aidlcToolInvocation` (1)

### `currentPipelineLinkReceipts`
`<project>/.claude/tools/aidlc-lib.ts:33580` | Self: 0.0% (0us) | Total: 2.3% (11.9ms) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (19)

**Calls:**
- `guardPolicyAcceptsChanges` (19)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts:27234` | Self: 0.0% (0us) | Total: 0.1% (768us) | Samples: 0

**Called by:**
- `reverseEngineeringScopeAsk` (1)

**Calls:**
- `readIntentRegistry` (1)

### `scopeGuardPolicyDefault`
`<project>/.claude/tools/aidlc-lib.ts:39501` | Self: 0.0% (0us) | Total: 0.5% (2.5ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (4)

**Calls:**
- `loadScopeMapping` (4)

### `touchEngineMarker`
`<project>/.claude/tools/aidlc-orchestrate.ts:4315` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `markEngineTouch` (2)

### `releaseReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)
- `create` (1)

**Calls:**
- `releaseOwnerStampedLock` (2)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2987` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `hookLiveness` (1)
- `orderedPipelineEvidenceEvents` (1)
- `hasBlockingSensorOverrideAuthorization` (1)
- `wayRows` (1)

**Calls:**
- `auditShards` (2)
- `auditShards` (2)

### `refreshActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:517` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemory` (2)

**Calls:**
- `writeActiveMemoryCopy` (2)

### `directiveLimit`
`<project>/.claude/tools/aidlc-orchestrate.ts:12690` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `directiveMaxBytes` (2)

**Calls:**
- `harnessDirectiveLimit` (2)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16934` | Self: 0.0% (0us) | Total: 0.1% (640us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `unitProposeAsk` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-guard-switch.ts:231` | Self: 0.0% (0us) | Total: 11.4% (57.1ms) | Samples: 0

**Called by:**
- `withAuditLock` (40)

**Calls:**
- `resolveGuardPolicy` (35)
- `resolveGuardPolicy` (4)
- `resolveGuardPolicy` (1)

### `parseStateStageSuffixes`
`<project>/.claude/tools/aidlc-lib.ts:37836` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `nextInScopeStage` (1)
- `effectivePlanAction` (1)

**Calls:**
- `set` (2)

### `refreshActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:511` | Self: 0.0% (0us) | Total: 0.1% (550us) | Samples: 0

**Called by:**
- `refreshActiveMemory` (1)

**Calls:**
- `activeMemoryCopyDirs` (1)

### `loadScopeMetadataAll`
`<project>/.claude/tools/aidlc-lib.ts:36067` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (2)

**Calls:**
- `listField` (1)
- `listField` (1)

### `bound parse`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (712us) | Samples: 0

**Called by:**
- `boundaryRelativePartsOrThrow` (1)

**Calls:**
- `parse` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18862` | Self: 0.0% (0us) | Total: 26.3% (131.1ms) | Samples: 0

**Called by:**
- `handleNext` (173)

**Calls:**
- `emitForSlug` (173)

### `auditBlockField`
`<project>/.claude/tools/aidlc-record-core.ts:2458` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `startsWith` (1)

### `writePrepared`
`<project>/.claude/tools/aidlc-orchestrate.ts:2966` | Self: 0.0% (0us) | Total: 0.1% (598us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `noteRulesDelivered` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 0.6% (3.1ms) | Samples: 0

**Called by:**
- `stageOfPlan` (2)
- `stagesPassedOverJustNow` (1)
- `(module)` (1)
- `activeMemoryCopyDrift` (1)

**Calls:**
- `(anonymous)` (2)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `claudeNamedChat`
`<project>/.claude/tools/aidlc-record-core.ts:1778` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `hostNamedChat` (1)

**Calls:**
- `processProbe` (1)

### `noteQuestionsFile`
`<project>/.claude/tools/aidlc-questions.ts:642` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `recordQuestionStep` (1)

**Calls:**
- `questionsFilePath` (1)

### `knownActiveSpace`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1759` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `activeSpace` (1)

**Calls:**
- `statSync` (1)

### `inspectStageValidity`
`<project>/.claude/tools/aidlc-validity.ts:1091` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `projectStageValidityAdvisory` (1)

**Calls:**
- `readAllAuditShards` (1)

### `posixGateLibraryCandidates`
`<project>/.claude/tools/aidlc-locks.ts:677` | Self: 0.0% (0us) | Total: 0.1% (702us) | Samples: 0

**Called by:**
- `loadPosixGateApi` (1)

**Calls:**
- `test` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14768` | Self: 0.0% (0us) | Total: 1.3% (6.7ms) | Samples: 0

**Called by:**
- `prepareEmission` (8)

**Calls:**
- `readRuleBundle` (6)
- `readRuleBundle` (2)

### `sayPendingPersonLines`
`<project>/.claude/tools/aidlc-orchestrate.ts:2240` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `pendingPersonLines` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:14046` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `narrateSpecialistStage` (2)

### `otherBuildsTurnedDown`
`<project>/.claude/tools/aidlc-unit.ts:18615` | Self: 0.0% (0us) | Total: 0.1% (714us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `listIntentDirs` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.claude/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 0.1% (587us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `toString` (1)

### `waitsToBeBroughtUp`
`<project>/.claude/tools/aidlc-state-upgrade.ts:214` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `bringStateUpToDate` (1)

**Calls:**
- `classifyStateVersion` (1)

### `hookLiveness`
`<project>/.claude/tools/aidlc-lib.ts:27813` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `hooksHealthReadDir` (1)

### `settleClaudeTurnsFirst`
`<project>/.claude/tools/aidlc-claude-turn-pending.ts:50` | Self: 0.0% (0us) | Total: 0.1% (673us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `some` (1)

### `intentIdFor`
`<project>/.claude/tools/aidlc-plan-approval-ask.ts:1459` | Self: 0.0% (0us) | Total: 0.1% (570us) | Samples: 0

**Called by:**
- `withBuiltPlanReviews` (1)

**Calls:**
- `stateFilePath` (1)

### `writePrepared`
`<project>/.claude/tools/aidlc-orchestrate.ts:2978` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `emit` (4)

**Calls:**
- `refreshActiveMemory` (3)
- `refreshActiveMemory` (1)

### `unreadDocumentsOnce`
`<project>/.claude/tools/aidlc-orchestrate.ts:1484` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `(anonymous)` (1)

### `probeMarkdown`
`<project>/.claude/tools/aidlc-markdown.ts:440` | Self: 0.0% (0us) | Total: 1.7% (8.6ms) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (11)

**Calls:**
- `settle` (11)

### `(module)`
`<project>/.claude/tools/aidlc-lib.ts:3730` | Self: 0.0% (0us) | Total: 0.1% (631us) | Samples: 0

**Calls:**
- `dispatchStep` (1)

### `releaseAuditReceipt`
`<project>/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.9% (4.4ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (2)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39528` | Self: 0.0% (0us) | Total: 0.1% (676us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `fitPipelineRecord`
`<project>/.claude/tools/aidlc-orchestrate.ts:14397` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `transportRunStage` (2)

**Calls:**
- `directiveMaxBytes` (2)

### `gitCommonDirOf`
`<project>/.claude/tools/aidlc-git.ts:173` | Self: 0.0% (0us) | Total: 0.1% (568us) | Samples: 0

**Called by:**
- `mainCheckoutRepoName` (1)

**Calls:**
- `split` (1)

### `assertNoSymlinkInChainOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2119` | Self: 0.0% (0us) | Total: 0.1% (712us) | Samples: 0

**Called by:**
- `auditShards` (1)

**Calls:**
- `boundaryRelativePartsOrThrow` (1)

### `codekbRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4331` | Self: 0.0% (0us) | Total: 2.2% (11.3ms) | Samples: 0

**Called by:**
- `codekbCtxFor` (8)
- `developerHandoffPaths` (6)

**Calls:**
- `mainCheckoutRepoName` (13)
- `mainCheckoutRepoName` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2638` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `sayPendingPersonLines` (1)

### `extra`
`<project>/.claude/tools/aidlc-includes.ts:206` | Self: 0.0% (0us) | Total: 0.1% (619us) | Samples: 0

**Called by:**
- `memoryLayerFiles` (1)

**Calls:**
- `map` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16731` | Self: 0.0% (0us) | Total: 1.3% (6.8ms) | Samples: 0

**Called by:**
- `handleNext` (10)

**Calls:**
- `soloElsewhereAsk` (10)

### `acquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:882` | Self: 0.0% (0us) | Total: 0.1% (702us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `tryAcquireNativeGateMutex` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13775` | Self: 0.0% (0us) | Total: 0.3% (1.4ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `splitConsumesByPresence` (1)
- `splitConsumesByPresence` (1)

### `pruneQuestions`
`<project>/.claude/tools/aidlc-orchestrate.ts:16005` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `routeNext` (2)

**Calls:**
- `pruneExpiredQuestions` (2)

### `dotenvLoaded`
`<project>/.claude/tools/aidlc-runtime-paths.ts:140` | Self: 0.0% (0us) | Total: 10.8% (53.9ms) | Samples: 0

**Called by:**
- `dropDotenvNames` (1)

**Calls:**
- `test` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3684` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `withBuiltPlanReviewRoute` (2)

### `refreshActiveMemory`
`<project>/.claude/tools/aidlc-includes.ts:583` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `writePrepared` (1)

**Calls:**
- `refreshKiroIdeSteering` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1656` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `hookActivation` (1)

### `stageAnswerMode`
`<project>/.claude/tools/aidlc-answer-mode.ts:228` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `resolveStageAnswerMode` (1)

**Calls:**
- `recordedAnswerModes` (1)

### `loadPosixGateApi`
`<project>/.claude/tools/aidlc-locks.ts:694` | Self: 0.0% (0us) | Total: 0.1% (702us) | Samples: 0

**Called by:**
- `tryAcquireNativeGateMutex` (1)

**Calls:**
- `posixGateLibraryCandidates` (1)

### `chatLatestMessage`
`<project>/.claude/tools/aidlc-unit.ts:19826` | Self: 0.0% (0us) | Total: 0.1% (717us) | Samples: 0

**Called by:**
- `takePersonsOwnLine` (1)

**Calls:**
- `latestMessage` (1)

### `spawnSync`
`node:child_process:216` | Self: 0.0% (0us) | Total: 0.5% (2.5ms) | Samples: 0

**Called by:**
- `levelDue` (1)
- `git` (1)
- `gitCommonDirOf` (1)

**Calls:**
- `normalizeSpawnArguments` (1)
- `copyDataProperties` (1)
- `normalizeSpawnArguments` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16915` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `leadsOwnDoneNow` (1)

### `loadScopeMetadataAll`
`<project>/.claude/tools/aidlc-lib.ts:36070` | Self: 0.0% (0us) | Total: 0.1% (546us) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `scalarField` (1)

### `dropDotenvNames`
`<project>/.claude/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 10.8% (53.9ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 4.5% (22.5ms) | Samples: 0

**Calls:**
- `anonymous` (4)

### `openStageQuestion`
`<project>/.claude/tools/aidlc-orchestrate.ts:5037` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `openDecisionMenu` (1)

### `sessionBindingPath`
`<project>/.claude/tools/aidlc-record-core.ts:638` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `readSessionBinding` (3)

**Calls:**
- `sessionRecordPath` (2)
- `sessionRecordPath` (1)

### `withoutCommentBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:1086` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Called by:**
- `readRuleBundle` (5)

**Calls:**
- `markdownBlocks` (5)

### `readShippedHarnessData`
`<project>/.claude/tools/aidlc-lib.ts:1021` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `hookActivation` (1)

**Calls:**
- `harnessDataPath` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 4.5% (22.5ms) | Samples: 0

**Called by:**
- `anonymous` (4)

**Calls:**
- `anonymous` (4)

### `docsRoot`
`<project>/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `developerHandoffPaths` (1)
- `hooksHealthReadDir` (1)

**Calls:**
- `resolveRecordDir` (2)

### `(module)`
`<project>/.claude/tools/aidlc-orchestrate.ts:15327` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Calls:**
- `toLocaleString` (3)

### `completionReceiptsFromAudit`
`<project>/.claude/tools/aidlc-validity.ts:672` | Self: 0.0% (0us) | Total: 0.1% (602us) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `orderedMainWorkflowEvents` (1)

### `auditShardName`
`<project>/.claude/tools/aidlc-record-core.ts:2508` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `cloneIdentity` (1)

### `unitProposeAsk`
`<project>/.claude/tools/aidlc-orchestrate.ts:11769` | Self: 0.0% (0us) | Total: 0.1% (640us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `unitBuildOf` (1)

### `resolveInvokingSessionId`
`<project>/.claude/tools/aidlc-record-core.ts:1790` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (3)

**Calls:**
- `helperSessionRoot` (1)
- `helperSessionRoot` (1)
- `helperSessionRoot` (1)

### `pipelineLinkEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33794` | Self: 0.0% (0us) | Total: 1.7% (8.9ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (14)

**Calls:**
- `currentPipelineReuseEvidence` (13)
- `currentPipelineReuseEvidence` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:677` | Self: 0.0% (0us) | Total: 14.9% (74.0ms) | Samples: 0

**Called by:**
- `markdownBlocks` (56)

**Calls:**
- `probeMarkdown` (35)
- `probeMarkdown` (11)
- `probeMarkdown` (6)
- `probeMarkdown` (3)
- `probeMarkdown` (1)

### `resolveStageAnswerMode`
`<project>/.claude/tools/aidlc-answer-mode.ts:221` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `stageAnswerMode` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:782` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `sort` (1)

### `parseAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2968` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `split` (1)

### `auditShards`
`<project>/.claude/tools/aidlc-record-core.ts:2664` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `readAuditShardEvents` (2)

**Calls:**
- `assertNoSymlinkInChainOrThrow` (1)
- `assertNoSymlinkInChainOrThrow` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:785` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `test` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:37693` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `every` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.7% (3.5ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18824` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `hasBlockingSensorOverrideAuthorization` (1)
- `hasBlockingSensorOverrideAuthorization` (1)

### `recordQuestionStep`
`<project>/.claude/tools/aidlc-orchestrate.ts:4012` | Self: 0.0% (0us) | Total: 0.1% (621us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `noteQuestionsFile` (1)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2495` | Self: 0.0% (0us) | Total: 0.1% (614us) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (1)

**Calls:**
- `auditLockRequestKey` (1)

### `unitBuildOf`
`<project>/.claude/tools/aidlc-unit-teams.ts:923` | Self: 0.0% (0us) | Total: 0.1% (640us) | Samples: 0

**Called by:**
- `unitProposeAsk` (1)

**Calls:**
- `getField` (1)

### `hooksHealthReadDir`
`<project>/.claude/tools/aidlc-lib.ts:27502` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `hookLiveness` (1)

**Calls:**
- `docsRoot` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16690` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `pruneQuestions` (2)

### `addedStagesPassedOver`
`<project>/.claude/tools/aidlc-lib.ts:37759` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `stagesOwedBehindCursor` (1)

**Calls:**
- `stagesPassedOverJustNow` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13792` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `rulesContentEntries` (1)
- `rulesContentEntries` (1)

### `writeOwnerStamp`
`<project>/.claude/tools/aidlc-locks.ts:964` | Self: 0.0% (0us) | Total: 0.1% (560us) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `lockAcquireEpochMs` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:757` | Self: 0.0% (0us) | Total: 0.7% (3.5ms) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `nearest` (1)

### `git`
`<project>/.claude/tools/aidlc-git.ts:32` | Self: 0.0% (0us) | Total: 1.1% (5.9ms) | Samples: 0

**Called by:**
- `projectInRepo` (9)

**Calls:**
- `spawnSync` (7)
- `spawnSync` (1)
- `spawnSync` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3692` | Self: 0.0% (0us) | Total: 15.1% (75.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (95)

**Calls:**
- `prepareEmission` (66)
- `prepareEmission` (19)
- `prepareEmission` (4)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)
- `prepareEmission` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14878` | Self: 0.0% (0us) | Total: 0.1% (733us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `retainedTransportForCurrentState` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 1.0% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `assertNoSymlinkInChainOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2123` | Self: 0.0% (0us) | Total: 0.1% (701us) | Samples: 0

**Called by:**
- `auditShards` (1)

**Calls:**
- `bound join` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:858` | Self: 0.0% (0us) | Total: 0.6% (3.1ms) | Samples: 0

**Called by:**
- `markdownBlocks` (2)

**Calls:**
- `assign` (1)
- `assign` (1)

### `workspaceHomeLocation`
`<project>/.claude/tools/aidlc-unit-teams.ts:176` | Self: 0.0% (0us) | Total: 0.1% (959us) | Samples: 0

**Called by:**
- `soloElsewhereAsk` (1)

**Calls:**
- `soleRemote` (1)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30276` | Self: 0.0% (0us) | Total: 0.1% (591us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `isReadOnlyNextArgv` (1)

### `resolveHarnessRoot`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1661` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `resolveHarnessPath` (1)

**Calls:**
- `distributionFor` (1)

### `activeMemoryCopyDrift`
`<project>/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 0.1% (653us) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (1)

**Calls:**
- `filter` (1)

### `locateMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:406` | Self: 0.0% (0us) | Total: 6.5% (32.3ms) | Samples: 0

**Called by:**
- `probeMarkdown` (14)

**Calls:**
- `visit` (14)

### `tryAcquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:860` | Self: 0.0% (0us) | Total: 0.1% (702us) | Samples: 0

**Called by:**
- `acquireNativeGateMutex` (1)

**Calls:**
- `loadPosixGateApi` (1)

### `settle`
`<project>/.claude/tools/aidlc-markdown.ts:432` | Self: 0.0% (0us) | Total: 1.7% (8.6ms) | Samples: 0

**Called by:**
- `probeMarkdown` (11)

**Calls:**
- `neutral` (11)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13883` | Self: 0.0% (0us) | Total: 1.3% (6.4ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (7)

**Calls:**
- `map` (7)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16730` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `listIntents` (1)

### `propagateStageInvalidation`
`<project>/.claude/tools/aidlc-validity.ts:910` | Self: 0.0% (0us) | Total: 0.1% (558us) | Samples: 0

**Called by:**
- `inspectStageValidity` (1)

**Calls:**
- `observedDependencyEdges` (1)

### `whoBuildsNote`
`<project>/.claude/tools/aidlc-orchestrate.ts:6678` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `bringStateUpToDate` (1)

### `planEndsOwed`
`<project>/.claude/tools/aidlc-orchestrate.ts:11176` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `homesOnDisk` (1)

### `memoryGuardPolicyDeclarations`
`<project>/.claude/tools/aidlc-lib.ts:39467` | Self: 0.0% (0us) | Total: 22.7% (113.1ms) | Samples: 0

**Called by:**
- `resolveGuardPolicy` (95)
- `resolvePlanApprovalSetting` (9)

**Calls:**
- `memorySectionBody` (103)
- `memorySectionBody` (1)

### `hookLiveness`
`<project>/.claude/tools/aidlc-lib.ts:27814` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `hooksOffStop` (2)

**Calls:**
- `readAuditShardEvents` (1)
- `flatIntoArrayWithCallback` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:663` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `readFileSync` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16768` | Self: 0.0% (0us) | Total: 2.9% (14.4ms) | Samples: 0

**Called by:**
- `handleNext` (14)

**Calls:**
- `retiredGuardPolicyNotice` (14)

### `codekbCtxFor`
`<project>/.claude/tools/aidlc-orchestrate.ts:13172` | Self: 0.0% (0us) | Total: 1.0% (5.4ms) | Samples: 0

**Called by:**
- `routeNext` (8)

**Calls:**
- `codekbRepoName` (8)

### `hookActivation`
`<project>/.claude/tools/aidlc-lib.ts:27521` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `hooksOffStop` (1)

**Calls:**
- `readShippedHarnessData` (1)

### `markdownBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:556` | Self: 0.0% (0us) | Total: 22.7% (113.0ms) | Samples: 0

**Called by:**
- `visibleMarkdownLines` (98)
- `withoutCommentBlocks` (5)

**Calls:**
- `classifyMarkdownLines` (56)
- `classifyMarkdownLines` (13)
- `classifyMarkdownLines` (7)
- `classifyMarkdownLines` (3)
- `classifyMarkdownLines` (3)
- `classifyMarkdownLines` (2)
- `copyDataProperties` (2)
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
- `classifyMarkdownLines` (1)

### `currentPipelineLinkReceipts`
`<project>/.claude/tools/aidlc-lib.ts:33575` | Self: 0.0% (0us) | Total: 0.1% (530us) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (1)

**Calls:**
- `orderedPipelineEvidenceEvents` (1)

### `runtimeHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1069` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `kiroIdeTree` (1)

**Calls:**
- `readHarnessName` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:901` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `exec` (1)

### `(module)`
`<project>/.claude/tools/aidlc-orchestrate.ts:30495` | Self: 0.0% (0us) | Total: 64.4% (320.3ms) | Samples: 0

**Calls:**
- `run` (367)

### `(module)`
`<project>/.claude/tools/aidlc-workspace-sync.ts:75` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Calls:**
- `(anonymous)` (4)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39564` | Self: 0.0% (0us) | Total: 21.1% (105.1ms) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (46)
- `(anonymous)` (35)
- `retiredGuardPolicyNotice` (14)

**Calls:**
- `memoryGuardPolicyDeclarations` (95)

### `retentionDays`
`<project>/.claude/tools/aidlc-question-store.ts:293` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `pruneExpiredQuestions` (2)

**Calls:**
- `resolveWithLayers` (1)
- `resolveAidlcSettings` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.1% (568us) | Samples: 0

**Calls:**
- `map` (1)

### `emit`
`<project>/.claude/tools/aidlc-orchestrate.ts:3935` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `recordQuestionStep` (1)
- `recordQuestionStep` (1)

### `developerHandoffPaths`
`<project>/.claude/tools/aidlc-lib.ts:33863` | Self: 0.0% (0us) | Total: 1.1% (5.9ms) | Samples: 0

**Called by:**
- `pipelineLinkCommand` (6)

**Calls:**
- `codekbRepoName` (6)

### `main`
`<project>/.claude/tools/aidlc-orchestrate.ts:30419` | Self: 0.0% (0us) | Total: 62.8% (312.2ms) | Samples: 0

**Called by:**
- `run` (354)

**Calls:**
- `withWorkspaceSourceStateCache` (354)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:979` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `markdownBlocks` (3)

**Calls:**
- `markdownRepairs` (2)
- `markdownRepairs` (1)

### `handleNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:15104` | Self: 0.0% (0us) | Total: 62.8% (312.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (354)

**Calls:**
- `routeNext` (173)
- `routeNext` (51)
- `routeNext` (47)
- `routeNext` (19)
- `routeNext` (14)
- `routeNext` (10)
- `routeNext` (8)
- `routeNext` (6)
- `routeNext` (3)
- `routeNext` (2)
- `routeNext` (2)
- `routeNext` (2)
- `routeNext` (2)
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
- `routeNext` (1)
- `routeNext` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.claude/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.1% (587us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `node:os`
`node:os:126` | Self: 0.0% (0us) | Total: 2.2% (11.0ms) | Samples: 0

**Calls:**
- `bound` (1)

### `neutral`
`<project>/.claude/tools/aidlc-markdown.ts:425` | Self: 0.0% (0us) | Total: 1.7% (8.6ms) | Samples: 0

**Called by:**
- `settle` (11)

**Calls:**
- `withMarkdownProbes` (4)
- `html` (3)
- `withoutMarkdownProbes` (3)
- `replace` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 1.1% (5.4ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (4)
- `resolveGuardPolicy` (1)
- `relativeCodekbDir` (1)
- `intentRepos` (1)
- `engineWorkflowSelection` (1)

**Calls:**
- `resolveChat` (6)
- `resolveChat` (2)

### `kill`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `processProbe` (1)

**Calls:**
- `_kill` (1)

### `activeDirectiveMarkerPath`
`<project>/.claude/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.1% (603us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `resolveChat` (1)
- `resolveInvokingSessionId` (1)

**Calls:**
- `helperSessionPath` (2)

### `developerHandoffPaths`
`<project>/.claude/tools/aidlc-lib.ts:33860` | Self: 0.0% (0us) | Total: 0.1% (522us) | Samples: 0

**Called by:**
- `pipelineLinkCommand` (1)

**Calls:**
- `docsRoot` (1)

### `readStateFile`
`<project>/.claude/tools/aidlc-record-core.ts:3318` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `builtHereCode` (1)

**Calls:**
- `stateFilePath` (1)

### `pendingPersonLines`
`<project>/.claude/tools/aidlc-record-core.ts:3772` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `sayPendingPersonLines` (1)

**Calls:**
- `personTurnAndWork` (1)

### `resolveHarnessPath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1696` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `harnessDataPath` (1)

**Calls:**
- `resolveHarnessRoot` (1)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `assign`
`<project>/.claude/tools/aidlc-markdown.ts:744` | Self: 0.0% (0us) | Total: 0.1% (818us) | Samples: 0

**Called by:**
- `classifyMarkdownLines` (1)

**Calls:**
- `markdownContentStart` (1)

### `conditionalRuntimeSkipStages`
`<project>/.claude/tools/aidlc-orchestrate.ts:13426` | Self: 0.0% (0us) | Total: 0.1% (910us) | Samples: 0

**Called by:**
- `splitConsumesByPresence` (1)

**Calls:**
- `every` (1)

### `stagesOwedBehindCursor`
`<project>/.claude/tools/aidlc-lib.ts:37781` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `owedJumpBack` (1)

**Calls:**
- `addedStagesPassedOver` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13876` | Self: 0.0% (0us) | Total: 4.4% (21.9ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (35)

**Calls:**
- `pipelineLinkEvidence` (20)
- `pipelineLinkEvidence` (14)
- `pipelineLinkEvidence` (1)

### `projectStageValidityAdvisory`
`<project>/.claude/tools/aidlc-orchestrate.ts:1522` | Self: 0.0% (0us) | Total: 0.5% (2.6ms) | Samples: 0

**Called by:**
- `routeNext` (3)

**Calls:**
- `inspectStageValidity` (1)
- `inspectStageValidity` (1)
- `inspectStageValidity` (1)

### `releaseOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 1.0% (5.1ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (2)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `rmSync` (2)
- `rmSync` (1)

### `tryCreateOwnerStampedDir`
`<project>/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 0.1% (560us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `writeOwnerStamp` (1)

### `mainCheckoutRepoName`
`<project>/.claude/tools/aidlc-lib.ts:4273` | Self: 0.0% (0us) | Total: 0.1% (530us) | Samples: 0

**Called by:**
- `codekbRepoName` (1)

**Calls:**
- `realpathSync` (1)

### `kiroIdeTree`
`<project>/.claude/tools/aidlc-includes.ts:312` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `refreshKiroIdeSteering` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `resolveWithLayers`
`<project>/.claude/tools/aidlc-settings.ts:620` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `retentionDays` (1)

**Calls:**
- `normalizeAidlcSettings` (1)

### `recordedAnswerModes`
`<project>/.claude/tools/aidlc-answer-mode.ts:183` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `stageAnswerMode` (1)

**Calls:**
- `wayRows` (1)

### `splitConsumesByPresence`
`<project>/.claude/tools/aidlc-orchestrate.ts:13448` | Self: 0.0% (0us) | Total: 0.1% (910us) | Samples: 0

**Called by:**
- `buildRunStageDirective` (1)

**Calls:**
- `conditionalRuntimeSkipStages` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-orchestrate.ts:30422` | Self: 0.0% (0us) | Total: 62.8% (312.2ms) | Samples: 0

**Called by:**
- `withWorkspaceSourceStateCache` (354)

**Calls:**
- `handleNext` (354)

### `classifyStateVersion`
`<project>/.claude/tools/aidlc-state-upgrade.ts:90` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `waitsToBeBroughtUp` (1)

**Calls:**
- `treeEntrySkillInvocation` (1)

### `isReadOnlyNextArgv`
`<project>/.claude/tools/aidlc-lib.ts:1699` | Self: 0.0% (0us) | Total: 0.1% (591us) | Samples: 0

**Called by:**
- `main` (1)

**Calls:**
- `readNextLine` (1)

### `isTeamUnitOwnership`
`<project>/.claude/tools/aidlc-record-core.ts:3489` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `switchSoloToTeams` (1)

**Calls:**
- `getField` (1)

### `pendingGuardRecoveryDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:26350` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `routeNext` (3)

**Calls:**
- `readActiveDirectiveMarker` (2)
- `readActiveDirectiveMarker` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18851` | Self: 0.0% (0us) | Total: 0.1% (768us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `reverseEngineeringScopeAsk` (1)

### `personTurnAndWork`
`<project>/.claude/tools/aidlc-record-core.ts:3668` | Self: 0.0% (0us) | Total: 0.1% (555us) | Samples: 0

**Called by:**
- `pendingPersonLines` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `markdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:319` | Self: 0.0% (0us) | Total: 0.9% (4.8ms) | Samples: 0

**Called by:**
- `probeMarkdown` (6)

**Calls:**
- `forEach` (6)

### `bringStateUpToDate`
`<project>/.claude/tools/aidlc-state-upgrade.ts:232` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `whoBuildsNote` (1)

**Calls:**
- `waitsToBeBroughtUp` (1)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1661` | Self: 0.0% (0us) | Total: 0.1% (666us) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `releaseReapClaim` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:768` | Self: 0.0% (0us) | Total: 0.1% (600us) | Samples: 0

**Called by:**
- `markdownBlocks` (1)

**Calls:**
- `set` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseReapClaim` (1)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 1.1% (5.8ms) | Samples: 0

**Called by:**
- `settleGuardPolicyConflict` (3)

**Calls:**
- `releaseAuditLock` (2)
- `releaseAuditLock` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2428` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `whoBuildsNote` (1)

### `chatLatestMessage`
`<project>/.claude/tools/aidlc-unit.ts:19825` | Self: 0.0% (0us) | Total: 0.1% (644us) | Samples: 0

**Called by:**
- `takePersonsOwnLine` (1)

**Calls:**
- `bound require` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:670` | Self: 0.0% (0us) | Total: 0.1% (570us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `every` (1)

### `loadScopeMapping`
`<project>/.claude/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 0.5% (2.5ms) | Samples: 0

**Called by:**
- `scopeGuardPolicyDefault` (4)

**Calls:**
- `loadScopeMetadata` (3)
- `loadScopeMetadata` (1)

### `hooksOffStop`
`<project>/.claude/tools/aidlc-orchestrate.ts:1676` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `main` (3)

**Calls:**
- `hookLiveness` (2)
- `hookLiveness` (1)

### `leadsOwnDoneNow`
`<project>/.claude/tools/aidlc-unit.ts:17594` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `routeNext` (1)

**Calls:**
- `builtHereNotDone` (1)

### `prepareEmission`
`<project>/.claude/tools/aidlc-orchestrate.ts:2435` | Self: 0.0% (0us) | Total: 9.9% (49.4ms) | Samples: 0

**Called by:**
- `emit` (66)

**Calls:**
- `levelOfferNote` (66)

### `effectivePlanAction`
`<project>/.claude/tools/aidlc-lib.ts:37479` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `runs` (2)

**Calls:**
- `parseStateStageSuffixes` (1)
- `parseStateStageSuffixes` (1)

### `refreshKiroIdeSteering`
`<project>/.claude/tools/aidlc-includes.ts:321` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `refreshActiveMemory` (1)

**Calls:**
- `kiroIdeTree` (1)

### `withMarkdownProbes`
`<project>/.claude/tools/aidlc-markdown.ts:370` | Self: 0.0% (0us) | Total: 0.6% (3.1ms) | Samples: 0

**Called by:**
- `neutral` (4)

**Calls:**
- `map` (4)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.1% (573us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `boundaryRelativePartsOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2075` | Self: 0.0% (0us) | Total: 0.1% (712us) | Samples: 0

**Called by:**
- `assertNoSymlinkInChainOrThrow` (1)

**Calls:**
- `bound parse` (1)

### `copiedText`
`<project>/.claude/tools/aidlc-includes.ts:482` | Self: 0.0% (0us) | Total: 0.1% (653us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `installedAgentRules` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18595` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `owedJumpBack` (1)
- `owedJumpBack` (1)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:18147` | Self: 0.0% (0us) | Total: 4.1% (20.4ms) | Samples: 0

**Called by:**
- `handleNext` (19)

**Calls:**
- `projectStageValidityAdvisory` (16)
- `projectStageValidityAdvisory` (3)

### `pruneExpiredQuestions`
`<project>/.claude/tools/aidlc-question-store.ts:308` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `pruneQuestions` (2)

**Calls:**
- `retentionDays` (2)

### `resolveCeremony`
`<project>/.claude/tools/aidlc-lib.ts:39265` | Self: 0.0% (0us) | Total: 0.1% (686us) | Samples: 0

**Called by:**
- `resolveCeremonyPolicy` (1)

**Calls:**
- `getField` (1)

### `builtHereCode`
`<project>/.claude/tools/aidlc-unit.ts:8036` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `builtHereNotDone` (1)

**Calls:**
- `readStateFile` (1)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `pendingGuardRecoveryDirective` (2)

**Calls:**
- `readActiveDirectiveMarkerRaw` (1)
- `activeDirectiveMarkerPath` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13817` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (2)

**Calls:**
- `flatIntoArrayWithCallback` (2)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:16917` | Self: 0.0% (0us) | Total: 0.1% (560us) | Samples: 0

**Called by:**
- `handleNext` (1)

**Calls:**
- `sayBuildNotes` (1)

### `node:fs`
`node:fs:716` | Self: 0.0% (0us) | Total: 0.4% (2.2ms) | Samples: 0

**Calls:**
- `setName` (1)

### `activeSpace`
`<project>/.claude/tools/aidlc-locks.ts:93` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `listSpaces` (1)

**Calls:**
- `knownActiveSpace` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13952` | Self: 0.0% (0us) | Total: 0.1% (571us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `nextInScopeStage` (1)

### `run`
`<project>/.claude/tools/aidlc-orchestrate.ts:30501` | Self: 0.0% (0us) | Total: 64.4% (320.3ms) | Samples: 0

**Called by:**
- `(module)` (367)

**Calls:**
- `main` (354)
- `main` (5)
- `main` (2)
- `main` (1)
- `main` (1)
- `main` (1)
- `main` (1)
- `main` (1)
- `main` (1)

### `guardPolicyAcceptsChanges`
`<project>/.claude/tools/aidlc-lib.ts:39625` | Self: 0.0% (0us) | Total: 7.6% (37.9ms) | Samples: 0

**Called by:**
- `currentPipelineLinkReceipts` (19)
- `projectStageValidityAdvisory` (16)
- `currentPipelineReuseEvidence` (13)

**Calls:**
- `resolveGuardPolicy` (46)
- `resolveGuardPolicy` (1)
- `resolveGuardPolicy` (1)

### `machineSettingsPath`
`<project>/.claude/tools/aidlc-settings.ts:472` | Self: 0.0% (0us) | Total: 0.1% (601us) | Samples: 0

**Called by:**
- `resolveAidlcSettings` (1)

**Calls:**
- `reduce` (1)

### `classifyMarkdownLines`
`<project>/.claude/tools/aidlc-markdown.ts:674` | Self: 0.0% (0us) | Total: 0.8% (4.3ms) | Samples: 0

**Called by:**
- `markdownBlocks` (7)

**Calls:**
- `html` (7)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 0.1% (653us) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `copiedText` (1)

### `currentPipelineReuseEvidence`
`<project>/.claude/tools/aidlc-lib.ts:33710` | Self: 0.0% (0us) | Total: 0.1% (623us) | Samples: 0

**Called by:**
- `pipelineLinkEvidence` (1)

**Calls:**
- `orderedPipelineEvidenceEvents` (1)

### `resolvePlanApprovalSetting`
`<project>/.claude/tools/aidlc-guard-switch.ts:984` | Self: 0.0% (0us) | Total: 1.7% (8.6ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (10)

**Calls:**
- `memoryGuardPolicyDeclarations` (9)
- `memoryGuardPolicyDeclarations` (1)

### `runtimeHarnessDir`
`<project>/.claude/tools/aidlc-runtime-paths.ts:896` | Self: 0.0% (0us) | Total: 0.1% (634us) | Samples: 0

**Called by:**
- `treeEntrySkillInvocation` (1)

**Calls:**
- `runtimeProjectDir` (1)

### `buildRunStageDirective`
`<project>/.claude/tools/aidlc-orchestrate.ts:13830` | Self: 0.0% (0us) | Total: 0.1% (509us) | Samples: 0

**Called by:**
- `emitRunStageForSlug` (1)

**Calls:**
- `resolveStageAnswerMode` (1)

### `getField`
`<project>/.claude/tools/aidlc-record-core.ts:3483` | Self: 0.0% (0us) | Total: 0.4% (2.3ms) | Samples: 0

**Called by:**
- `isTeamUnitOwnership` (1)
- `parkedWhereItStands` (1)

**Calls:**
- `match` (2)

### `routeNext`
`<project>/.claude/tools/aidlc-orchestrate.ts:15824` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `handleNext` (2)

**Calls:**
- `takePersonsOwnLine` (2)

### `touchTurnMarker`
`<project>/.claude/tools/aidlc-lib.ts:27997` | Self: 0.0% (0us) | Total: 0.1% (580us) | Samples: 0

**Called by:**
- `markEngineTouch` (1)

**Calls:**
- `closeSync` (1)

### `require`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (644us) | Samples: 0

**Called by:**
- `bound require` (1)

**Calls:**
- `anonymous` (1)

### `transportRunStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:14763` | Self: 0.0% (0us) | Total: 1.4% (7.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (4)

**Calls:**
- `rulesContentEntries` (4)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.7% (3.5ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (6)

**Calls:**
- `readSessionBinding` (3)
- `readSessionBinding` (1)
- `readSessionBinding` (1)
- `readSessionBinding` (1)

### `readListedIntents`
`<project>/.claude/tools/aidlc-record-core.ts:364` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `readIntentRegistry` (2)

**Calls:**
- `registryList` (2)

### `validateDirective`
`<project>/.claude/tools/aidlc-directive.ts:2308` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `prepareEmission` (1)

**Calls:**
- `checkOptionalStageValidity` (1)

### `(module)`
`<project>/.claude/tools/aidlc-pdf.ts:457` | Self: 0.0% (0us) | Total: 0.1% (580us) | Samples: 0

**Calls:**
- `map` (1)

### `listSpaces`
`<project>/.claude/tools/aidlc-record-core.ts:472` | Self: 0.0% (0us) | Total: 0.1% (605us) | Samples: 0

**Called by:**
- `homesOnDisk` (1)

**Calls:**
- `activeSpace` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:660` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `resolveChat` (3)

**Calls:**
- `sessionBindingPath` (3)

### `markdownProbeColumn`
`<project>/.claude/tools/aidlc-markdown.ts:258` | Self: 0.0% (0us) | Total: 0.1% (937us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `fromCodePoint` (1)

### `stageOfPlan`
`<project>/.claude/tools/aidlc-orchestrate.ts:27963` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `narrateSpecialistStage` (2)

**Calls:**
- `filter` (2)

### `narrateSpecialistStage`
`<project>/.claude/tools/aidlc-orchestrate.ts:4226` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `buildRunStageDirective` (2)

**Calls:**
- `stageOfPlan` (2)

### `resolveGuardPolicy`
`<project>/.claude/tools/aidlc-lib.ts:39544` | Self: 0.0% (0us) | Total: 0.1% (743us) | Samples: 0

**Called by:**
- `guardPolicyAcceptsChanges` (1)

**Calls:**
- `getField` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 68.1% | 338.6ms | `[native code]` |
| 16.9% | 84.2ms | `<project>/.claude/tools/aidlc-markdown.ts` |
| 3.9% | 19.7ms | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 2.2% | 11.0ms | `node:os` |
| 1.9% | 9.6ms | `<project>/.claude/tools/aidlc-lib.ts` |
| 1.4% | 6.9ms | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.9% | 4.8ms | `<project>/.claude/tools/aidlc-directive.ts` |
| 0.6% | 3.1ms | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.5% | 2.9ms | `node:fs` |
| 0.5% | 2.6ms | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.5% | 2.5ms | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.3% | 1.9ms | `node:child_process` |
| 0.2% | 1.1ms | `<project>/.claude/tools/aidlc-validity.ts` |
| 0.2% | 1.0ms | `node:zlib` |
| 0.1% | 752us | `<project>/.claude/tools/aidlc-guard-fences.ts` |
| 0.1% | 681us | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.1% | 654us | `<project>/.claude/tools/aidlc-steering.ts` |
| 0.1% | 646us | `<project>/.claude/tools/aidlc-kiro-hooks-off.ts` |
| 0.1% | 598us | `<project>/.claude/tools/aidlc-rules-held.ts` |
| 0.1% | 584us | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.1% | 568us | `<project>/.claude/tools/aidlc-plan-approval-ask.ts` |
| 0.1% | 562us | `<project>/.claude/tools/aidlc-knowledge.ts` |
| 0.1% | 560us | `<project>/.claude/tools/aidlc-unit.ts` |
| 0.1% | 550us | `<project>/.claude/tools/aidlc-distribution.ts` |
