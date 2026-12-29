# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 115.8ms | 53 | 500us | 132 |

**Top 10:** `anonymous` 42.0%, `fileURLToPath` 25.6%, `node:fs` 5.2%, `installed` 4.3%, `async evaluate` 3.0%, `shellInvocation` 1.5%, `isHarnessDirName` 1.0%, `shellUsesDynamicEvaluation` 1.0%, `async mutationIntent` 0.9%, `(module)` 0.8%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 42.0% | 48.7ms | 100.0% | 154.1ms | `anonymous` | `[native code]` |
| 25.6% | 29.7ms | 25.6% | 29.7ms | `fileURLToPath` | `node:url` |
| 5.2% | 6.0ms | 5.2% | 6.0ms | `node:fs` | `node:fs:2` |
| 4.3% | 5.0ms | 4.3% | 5.0ms | `installed` | `<project>/.kiro/hooks/system-install.ts` |
| 3.0% | 3.5ms | 3.0% | 3.5ms | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 1.5% | 1.7ms | 1.5% | 1.7ms | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `isHarnessDirName` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `shellUsesDynamicEvaluation` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.8% | 956us | 0.8% | 956us | `(module)` | `<project>/.kiro/hooks/review-freeze-command.ts:843` |
| 0.6% | 769us | 0.6% | 769us | `node:crypto` | `node:crypto:293` |
| 0.6% | 738us | 0.6% | 738us | `call` | `[native code]` |
| 0.5% | 672us | 0.5% | 672us | `projectStateForDigest` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.5% | 659us | 0.5% | 659us | `has` | `[native code]` |
| 0.5% | 658us | 0.5% | 658us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.5% | 651us | 1.1% | 1.3ms | `openSync` | `[native code]` |
| 0.5% | 650us | 1.6% | 1.9ms | `some` | `[native code]` |
| 0.5% | 644us | 0.5% | 644us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.5% | 632us | 0.5% | 632us | `parseJsoncNode` | `<project>/.kiro/tools/aidlc-distribution.ts` |
| 0.5% | 610us | 0.5% | 610us | `findStageBySlug` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 609us | 0.5% | 609us | `test` | `[native code]` |
| 0.5% | 602us | 0.5% | 602us | `writeSync` | `node:fs` |
| 0.5% | 600us | 0.5% | 600us | `(module)` | `<project>/.kiro/tools/aidlc-guard-operation.ts:403` |
| 0.5% | 595us | 0.5% | 595us | `Uint32Array` | `[native code]` |
| 0.5% | 593us | 0.5% | 593us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1615` |
| 0.5% | 591us | 0.5% | 591us | `Readable` | `internal:streams/readable` |
| 0.5% | 586us | 0.5% | 586us | `internal:stream` | `internal:stream:18` |
| 0.5% | 583us | 0.5% | 583us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.4% | 576us | 0.4% | 576us | `parse` | `[native code]` |
| 0.4% | 569us | 0.4% | 569us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.4% | 568us | 0.4% | 568us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.4% | 567us | 0.4% | 567us | `defineProperties` | `[native code]` |
| 0.4% | 557us | 0.4% | 557us | `resolveActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 550us | 0.4% | 550us | `internal:fixed_queue` | `internal:fixed_queue:2` |
| 0.4% | 517us | 0.4% | 517us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 511us | 0.4% | 511us | `findIndex` | `[native code]` |
| 0.4% | 508us | 0.4% | 508us | `readActiveIntentCursor` | `<project>/.kiro/tools/aidlc-record-core.ts:57` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 154.1ms | 42.0% | 48.7ms | `anonymous` | `[native code]` |
| 30.1% | 34.8ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 30.1% | 34.8ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 29.6% | 34.2ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 25.6% | 29.7ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:197` |
| 25.6% | 29.7ms | 25.6% | 29.7ms | `fileURLToPath` | `node:url` |
| 14.7% | 17.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3645` |
| 14.7% | 17.0ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2717` |
| 12.6% | 14.6ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2715` |
| 12.2% | 14.1ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3640` |
| 6.6% | 7.7ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 6.6% | 7.7ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 6.6% | 7.7ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 6.1% | 7.1ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 5.3% | 6.2ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 5.2% | 6.0ms | 5.2% | 6.0ms | `node:fs` | `node:fs:2` |
| 4.9% | 5.6ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2734` |
| 4.6% | 5.4ms | 0.0% | 0us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1578` |
| 4.6% | 5.4ms | 0.0% | 0us | `refuseRuntimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1623` |
| 4.6% | 5.4ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2731` |
| 4.4% | 5.1ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2603` |
| 4.3% | 5.0ms | 4.3% | 5.0ms | `installed` | `<project>/.kiro/hooks/system-install.ts` |
| 4.3% | 5.0ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2846` |
| 4.3% | 5.0ms | 0.0% | 0us | `systemInstalls` | `<project>/.kiro/hooks/system-install.ts:107` |
| 4.3% | 5.0ms | 0.0% | 0us | `unaskedSystemInstall` | `<project>/.kiro/hooks/system-install.ts:219` |
| 3.7% | 4.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 3.0% | 3.5ms | 3.0% | 3.5ms | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 3.0% | 3.5ms | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2188` |
| 2.9% | 3.3ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2590` |
| 2.5% | 2.9ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3644` |
| 2.5% | 2.9ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 2.5% | 2.9ms | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1012` |
| 2.4% | 2.8ms | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 2.0% | 2.4ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2713` |
| 2.0% | 2.3ms | 0.0% | 0us | `shellDirectoryRoots` | `<project>/.kiro/hooks/review-freeze-command.ts:1763` |
| 1.9% | 2.2ms | 0.0% | 0us | `workBeforeCodeGeneration` | `<project>/.kiro/tools/aidlc-before-pick.ts:201` |
| 1.6% | 1.9ms | 0.5% | 650us | `some` | `[native code]` |
| 1.5% | 1.7ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 1.5% | 1.7ms | 0.0% | 0us | `shellDirectoryChanges` | `<project>/.kiro/hooks/review-freeze-command.ts:1779` |
| 1.5% | 1.7ms | 1.5% | 1.7ms | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 1.4% | 1.6ms | 0.0% | 0us | `readIssuedDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9842` |
| 1.2% | 1.4ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 1.2% | 1.4ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 1.1% | 1.3ms | 0.5% | 651us | `openSync` | `[native code]` |
| 1.0% | 1.2ms | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1011` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `isHarnessDirName` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.0% | 1.2ms | 0.0% | 0us | `scriptProjectDir` | `<project>/.kiro/tools/aidlc-lib.ts:1489` |
| 1.0% | 1.2ms | 0.0% | 0us | `stripHarnessLeaf` | `<project>/.kiro/tools/aidlc-lib.ts:1478` |
| 1.0% | 1.2ms | 0.0% | 0us | `resolveProjectDirFromHook` | `<project>/.kiro/tools/aidlc-lib.ts:1524` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `shellUsesDynamicEvaluation` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 1.0% | 1.2ms | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2480` |
| 1.0% | 1.1ms | 0.0% | 0us | `workBeforeCodeGeneration` | `<project>/.kiro/tools/aidlc-before-pick.ts:198` |
| 1.0% | 1.1ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 1.0% | 1.1ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/review-freeze-command.ts:2189` |
| 1.0% | 1.1ms | 0.0% | 0us | `forEach` | `[native code]` |
| 0.9% | 1.1ms | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.9% | 1.1ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts:8644` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.9% | 1.0ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2597` |
| 0.8% | 956us | 0.8% | 956us | `(module)` | `<project>/.kiro/hooks/review-freeze-command.ts:843` |
| 0.6% | 769us | 0.6% | 769us | `node:crypto` | `node:crypto:293` |
| 0.6% | 738us | 0.0% | 0us | `makeSafe` | `internal:primordials:35` |
| 0.6% | 738us | 0.0% | 0us | `bound call` | `[native code]` |
| 0.6% | 738us | 0.0% | 0us | `internal:primordials` | `internal:primordials:83` |
| 0.6% | 738us | 0.6% | 738us | `call` | `[native code]` |
| 0.5% | 672us | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3003` |
| 0.5% | 672us | 0.5% | 672us | `projectStateForDigest` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.5% | 672us | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9810` |
| 0.5% | 672us | 0.0% | 0us | `stateDigest` | `<project>/.kiro/tools/aidlc-record-core.ts:2226` |
| 0.5% | 659us | 0.0% | 0us | `shellDirectoryChanges` | `<project>/.kiro/hooks/review-freeze-command.ts:1780` |
| 0.5% | 659us | 0.0% | 0us | `unresolvedAuditTrailWrite` | `<project>/.kiro/hooks/runtime-integrity.ts:1202` |
| 0.5% | 659us | 0.5% | 659us | `has` | `[native code]` |
| 0.5% | 659us | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1032` |
| 0.5% | 658us | 0.5% | 658us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.5% | 651us | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2588` |
| 0.5% | 651us | 0.0% | 0us | `openPlanQuestion` | `<project>/.kiro/tools/aidlc-question-store.ts:584` |
| 0.5% | 651us | 0.0% | 0us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2226` |
| 0.5% | 644us | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2538` |
| 0.5% | 644us | 0.5% | 644us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.5% | 632us | 0.0% | 0us | `jsoncDocumentValue` | `<project>/.kiro/tools/aidlc-distribution.ts:1506` |
| 0.5% | 632us | 0.5% | 632us | `parseJsoncNode` | `<project>/.kiro/tools/aidlc-distribution.ts` |
| 0.5% | 632us | 0.0% | 0us | `listIntents` | `<project>/.kiro/tools/aidlc-record-core.ts:500` |
| 0.5% | 632us | 0.0% | 0us | `readListedIntents` | `<project>/.kiro/tools/aidlc-record-core.ts:364` |
| 0.5% | 632us | 0.0% | 0us | `jsoncTree` | `<project>/.kiro/tools/aidlc-distribution.ts:1488` |
| 0.5% | 632us | 0.0% | 0us | `registryList` | `<project>/.kiro/tools/aidlc-record-core.ts:334` |
| 0.5% | 632us | 0.0% | 0us | `readIntentRegistry` | `<project>/.kiro/tools/aidlc-record-core.ts:353` |
| 0.5% | 610us | 0.5% | 610us | `findStageBySlug` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 609us | 0.5% | 609us | `test` | `[native code]` |
| 0.5% | 602us | 0.0% | 0us | `writeHookStatusFile` | `<project>/.kiro/tools/aidlc-lib.ts:38211` |
| 0.5% | 602us | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2762` |
| 0.5% | 602us | 0.5% | 602us | `writeSync` | `node:fs` |
| 0.5% | 600us | 0.5% | 600us | `(module)` | `<project>/.kiro/tools/aidlc-guard-operation.ts:403` |
| 0.5% | 595us | 0.5% | 595us | `Uint32Array` | `[native code]` |
| 0.5% | 595us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.5% | 593us | 0.5% | 593us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1615` |
| 0.5% | 593us | 0.0% | 0us | `helperSessionRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:996` |
| 0.5% | 593us | 0.0% | 0us | `helperSessionPath` | `<project>/.kiro/tools/aidlc-record-core.ts:991` |
| 0.5% | 593us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` |
| 0.5% | 593us | 0.0% | 0us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:594` |
| 0.5% | 593us | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1527` |
| 0.5% | 593us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7499` |
| 0.5% | 591us | 0.5% | 591us | `Readable` | `internal:streams/readable` |
| 0.5% | 586us | 0.5% | 586us | `internal:stream` | `internal:stream:18` |
| 0.5% | 583us | 0.5% | 583us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.4% | 576us | 0.4% | 576us | `parse` | `[native code]` |
| 0.4% | 576us | 0.0% | 0us | `findStageBySlug` | `<project>/.kiro/tools/aidlc-lib.ts:37364` |
| 0.4% | 576us | 0.0% | 0us | `loadStageGraphAll` | `<project>/.kiro/tools/aidlc-lib.ts:35932` |
| 0.4% | 576us | 0.0% | 0us | `loadStageGraph` | `<project>/.kiro/tools/aidlc-lib.ts:35909` |
| 0.4% | 569us | 0.4% | 569us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.4% | 569us | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts:1838` |
| 0.4% | 569us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7518` |
| 0.4% | 568us | 0.4% | 568us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.4% | 567us | 0.4% | 567us | `defineProperties` | `[native code]` |
| 0.4% | 567us | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:51` |
| 0.4% | 557us | 0.4% | 557us | `resolveActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 550us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.4% | 550us | 0.0% | 0us | `setup` | `[native code]` |
| 0.4% | 550us | 0.0% | 0us | `nextTick` | `[native code]` |
| 0.4% | 550us | 0.0% | 0us | `construct` | `internal:streams/destroy:124` |
| 0.4% | 550us | 0.4% | 550us | `internal:fixed_queue` | `internal:fixed_queue:2` |
| 0.4% | 523us | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2567` |
| 0.4% | 517us | 0.4% | 517us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 517us | 0.0% | 0us | `readIssuedDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9843` |
| 0.4% | 517us | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.kiro/tools/aidlc-lib.ts:8993` |
| 0.4% | 517us | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.kiro/tools/aidlc-lib.ts:9019` |
| 0.4% | 511us | 0.0% | 0us | `traceabilityTableWrite` | `<project>/.kiro/hooks/review-freeze-command.ts:1855` |
| 0.4% | 511us | 0.0% | 0us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2518` |
| 0.4% | 511us | 0.0% | 0us | `invocationTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2248` |
| 0.4% | 511us | 0.4% | 511us | `findIndex` | `[native code]` |
| 0.4% | 508us | 0.0% | 0us | `listIntents` | `<project>/.kiro/tools/aidlc-record-core.ts:505` |
| 0.4% | 508us | 0.4% | 508us | `readActiveIntentCursor` | `<project>/.kiro/tools/aidlc-record-core.ts:57` |
| 0.4% | 508us | 0.0% | 0us | `activeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts:116` |

## Function Details

### `anonymous`
`[native code]` | Self: 42.0% (48.7ms) | Total: 100.0% (154.1ms) | Samples: 11

**Called by:**
- `node:crypto` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/transform` (7)
- `internal:streams/duplex` (6)
- `internal:streams/readable` (3)
- `get ReadStream` (3)
- `internal:streams/destroy` (2)
- `internal:fs/streams` (2)
- `internal:errors` (2)
- `node:child_process` (2)
- `node:stream` (2)
- `node:zlib` (2)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `setup` (1)

**Calls:**
- `internal:streams/lazy_transform` (7)
- `internal:streams/transform` (7)
- `internal:streams/duplex` (6)
- `internal:streams/readable` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (2)
- `internal:errors` (2)
- `node:stream` (2)
- `internal:streams/duplex` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:stream` (1)
- `internal:fixed_queue` (1)
- `internal:primordials` (1)
- `internal:stream` (1)

### `fileURLToPath`
`node:url` | Self: 25.6% (29.7ms) | Total: 25.6% (29.7ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `node:fs`
`node:fs:2` | Self: 5.2% (6.0ms) | Total: 5.2% (6.0ms) | Samples: 1

### `installed`
`<project>/.kiro/hooks/system-install.ts` | Self: 4.3% (5.0ms) | Total: 4.3% (5.0ms) | Samples: 1

**Called by:**
- `systemInstalls` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 3.0% (3.5ms) | Total: 3.0% (3.5ms) | Samples: 6

**Called by:**
- `async evaluate` (5)
- `async run` (1)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 1.5% (1.7ms) | Total: 1.5% (1.7ms) | Samples: 1

**Called by:**
- `shellDirectoryChanges` (1)

### `isHarnessDirName`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `stripHarnessLeaf` (1)

### `shellUsesDynamicEvaluation`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 1.0% (1.2ms) | Total: 1.0% (1.2ms) | Samples: 1

**Called by:**
- `async mutationIntent` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 0.9% (1.0ms) | Total: 0.9% (1.0ms) | Samples: 2

**Called by:**
- `async keepWriteBeforePick` (1)
- `async mutationIntent` (1)

### `(module)`
`<project>/.kiro/hooks/review-freeze-command.ts:843` | Self: 0.8% (956us) | Total: 0.8% (956us) | Samples: 1

### `node:crypto`
`node:crypto:293` | Self: 0.6% (769us) | Total: 0.6% (769us) | Samples: 1

### `call`
`[native code]` | Self: 0.6% (738us) | Total: 0.6% (738us) | Samples: 1

**Called by:**
- `bound call` (1)

### `projectStateForDigest`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.5% (672us) | Total: 0.5% (672us) | Samples: 1

**Called by:**
- `stateDigest` (1)

### `has`
`[native code]` | Self: 0.5% (659us) | Total: 0.5% (659us) | Samples: 1

**Called by:**
- `shellDirectoryChanges` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.5% (658us) | Total: 0.5% (658us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `openSync`
`[native code]` | Self: 0.5% (651us) | Total: 1.1% (1.3ms) | Samples: 1

**Called by:**
- `openSync` (1)
- `readRegularFileNoFollowOrThrow` (1)

**Calls:**
- `openSync` (1)

### `some`
`[native code]` | Self: 0.5% (650us) | Total: 1.6% (1.9ms) | Samples: 1

**Called by:**
- `protectedShell` (2)
- `async mutationIntent` (1)

**Calls:**
- `test` (1)
- `(anonymous)` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 0.5% (644us) | Total: 0.5% (644us) | Samples: 1

**Called by:**
- `some` (1)

### `parseJsoncNode`
`<project>/.kiro/tools/aidlc-distribution.ts` | Self: 0.5% (632us) | Total: 0.5% (632us) | Samples: 1

**Called by:**
- `jsoncTree` (1)

### `findStageBySlug`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.5% (610us) | Total: 0.5% (610us) | Samples: 1

**Called by:**
- `workBeforeCodeGeneration` (1)

### `test`
`[native code]` | Self: 0.5% (609us) | Total: 0.5% (609us) | Samples: 1

**Called by:**
- `some` (1)

### `writeSync`
`node:fs` | Self: 0.5% (602us) | Total: 0.5% (602us) | Samples: 1

**Called by:**
- `writeHookStatusFile` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-guard-operation.ts:403` | Self: 0.5% (600us) | Total: 0.5% (600us) | Samples: 1

### `Uint32Array`
`[native code]` | Self: 0.5% (595us) | Total: 0.5% (595us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1615` | Self: 0.5% (593us) | Total: 0.5% (593us) | Samples: 1

**Called by:**
- `workspaceEnginePath` (1)

### `Readable`
`internal:streams/readable` | Self: 0.5% (591us) | Total: 0.5% (591us) | Samples: 1

**Called by:**
- `ReadStream` (1)

### `internal:stream`
`internal:stream:18` | Self: 0.5% (586us) | Total: 0.5% (586us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts` | Self: 0.5% (583us) | Total: 0.5% (583us) | Samples: 1

**Called by:**
- `runtimeIntegrityViolation` (1)

### `parse`
`[native code]` | Self: 0.4% (576us) | Total: 0.4% (576us) | Samples: 1

**Called by:**
- `loadStageGraphAll` (1)

### `delegatedWorktreeIntent`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.4% (569us) | Total: 0.4% (569us) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 0.4% (568us) | Total: 0.4% (568us) | Samples: 1

**Called by:**
- `async evaluate` (1)

### `defineProperties`
`[native code]` | Self: 0.4% (567us) | Total: 0.4% (567us) | Samples: 1

**Called by:**
- `internal:streams/duplex` (1)

### `resolveActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.4% (557us) | Total: 0.4% (557us) | Samples: 1

**Called by:**
- `readIssuedDirectiveMarker` (1)

### `internal:fixed_queue`
`internal:fixed_queue:2` | Self: 0.4% (550us) | Total: 0.4% (550us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `parseActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.4% (517us) | Total: 0.4% (517us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `findIndex`
`[native code]` | Self: 0.4% (511us) | Total: 0.4% (511us) | Samples: 1

**Called by:**
- `traceabilityTableWrite` (1)

### `readActiveIntentCursor`
`<project>/.kiro/tools/aidlc-record-core.ts:57` | Self: 0.4% (508us) | Total: 0.4% (508us) | Samples: 1

**Called by:**
- `activeIntent` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1012` | Self: 0.0% (0us) | Total: 2.5% (2.9ms) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (3)

**Calls:**
- `shellWriteTargets` (3)

### `loadStageGraphAll`
`<project>/.kiro/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 0.4% (576us) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `parse` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1032` | Self: 0.0% (0us) | Total: 0.5% (659us) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (1)

**Calls:**
- `unresolvedAuditTrailWrite` (1)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts:1838` | Self: 0.0% (0us) | Total: 0.4% (569us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `nextTick`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (550us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `setup` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 30.1% (34.8ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `workBeforeCodeGeneration`
`<project>/.kiro/tools/aidlc-before-pick.ts:198` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (2)

**Calls:**
- `findStageBySlug` (1)
- `findStageBySlug` (1)

### `helperSessionPath`
`<project>/.kiro/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `workspaceEnginePath`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `sessionRecordPath` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2538` | Self: 0.0% (0us) | Total: 0.5% (644us) | Samples: 0

**Calls:**
- `some` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 6.6% (7.7ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `jsoncDocumentValue`
`<project>/.kiro/tools/aidlc-distribution.ts:1506` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `registryList` (1)

**Calls:**
- `jsoncTree` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3645` | Self: 0.0% (0us) | Total: 14.7% (17.0ms) | Samples: 0

**Calls:**
- `async run` (26)

### `bound call`
`[native code]` | Self: 0.0% (0us) | Total: 0.6% (738us) | Samples: 0

**Called by:**
- `makeSafe` (1)

**Calls:**
- `call` (1)

### `registryList`
`<project>/.kiro/tools/aidlc-record-core.ts:334` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `readListedIntents` (1)

**Calls:**
- `jsoncDocumentValue` (1)

### `runtimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1578` | Self: 0.0% (0us) | Total: 4.6% (5.4ms) | Samples: 0

**Called by:**
- `refuseRuntimeIntegrityViolation` (7)

**Calls:**
- `protectedShell` (3)
- `protectedShell` (2)
- `protectedShell` (1)
- `protectedShell` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7518` | Self: 0.0% (0us) | Total: 0.4% (569us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `stripHarnessLeaf`
`<project>/.kiro/tools/aidlc-lib.ts:1478` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `scriptProjectDir` (1)

**Calls:**
- `isHarnessDirName` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 6.6% (7.7ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2480` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Calls:**
- `shellUsesDynamicEvaluation` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2715` | Self: 0.0% (0us) | Total: 12.6% (14.6ms) | Samples: 0

**Called by:**
- `async run` (23)

**Calls:**
- `async evaluate` (22)
- `async evaluate` (1)

### `listIntents`
`<project>/.kiro/tools/aidlc-record-core.ts:505` | Self: 0.0% (0us) | Total: 0.4% (508us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `activeIntent` (1)

### `shellDirectoryChanges`
`<project>/.kiro/hooks/review-freeze-command.ts:1779` | Self: 0.0% (0us) | Total: 1.5% (1.7ms) | Samples: 0

**Called by:**
- `shellDirectoryRoots` (1)

**Calls:**
- `shellInvocation` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.4% (550us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `internal:primordials`
`internal:primordials:83` | Self: 0.0% (0us) | Total: 0.6% (738us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `openPlanQuestion`
`<project>/.kiro/tools/aidlc-question-store.ts:584` | Self: 0.0% (0us) | Total: 0.5% (651us) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (1)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3003` | Self: 0.0% (0us) | Total: 0.5% (672us) | Samples: 0

**Calls:**
- `readActiveDirectiveMarker` (1)

### `listIntents`
`<project>/.kiro/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (1)

### `writeHookStatusFile`
`<project>/.kiro/tools/aidlc-lib.ts:38211` | Self: 0.0% (0us) | Total: 0.5% (602us) | Samples: 0

**Called by:**
- `async evaluate` (1)

**Calls:**
- `writeSync` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2846` | Self: 0.0% (0us) | Total: 4.3% (5.0ms) | Samples: 0

**Calls:**
- `unaskedSystemInstall` (1)

### `unresolvedAuditTrailWrite`
`<project>/.kiro/hooks/runtime-integrity.ts:1202` | Self: 0.0% (0us) | Total: 0.5% (659us) | Samples: 0

**Called by:**
- `protectedShell` (1)

**Calls:**
- `shellWriteTargets` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.9% (1.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `Readable` (1)
- `Readable` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 6.1% (7.1ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 5.3% (6.2ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `resolveActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.9% (1.1ms) | Samples: 0

**Called by:**
- `readIssuedDirectiveMarker` (2)

**Calls:**
- `listIntents` (1)
- `listIntents` (1)

### `jsoncTree`
`<project>/.kiro/tools/aidlc-distribution.ts:1488` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `jsoncDocumentValue` (1)

**Calls:**
- `parseJsoncNode` (1)

### `findStageBySlug`
`<project>/.kiro/tools/aidlc-lib.ts:37364` | Self: 0.0% (0us) | Total: 0.4% (576us) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (1)

**Calls:**
- `loadStageGraph` (1)

### `stateDigest`
`<project>/.kiro/tools/aidlc-record-core.ts:2226` | Self: 0.0% (0us) | Total: 0.5% (672us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `projectStateForDigest` (1)

### `traceabilityTableWrite`
`<project>/.kiro/hooks/review-freeze-command.ts:1855` | Self: 0.0% (0us) | Total: 0.4% (511us) | Samples: 0

**Called by:**
- `invocationTargets` (1)

**Calls:**
- `findIndex` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 3.7% (4.3ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `helperSessionRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `readListedIntents`
`<project>/.kiro/tools/aidlc-record-core.ts:364` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `readIntentRegistry` (1)

**Calls:**
- `registryList` (1)

### `readActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9810` | Self: 0.0% (0us) | Total: 0.5% (672us) | Samples: 0

**Called by:**
- `async evaluate` (1)

**Calls:**
- `stateDigest` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2603` | Self: 0.0% (0us) | Total: 4.4% (5.1ms) | Samples: 0

**Called by:**
- `async evaluate` (9)

**Calls:**
- `async keepWriteBeforePick` (6)
- `async keepWriteBeforePick` (2)
- `async keepWriteBeforePick` (1)

### `readIssuedDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9843` | Self: 0.0% (0us) | Total: 0.4% (517us) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (1)

**Calls:**
- `readActiveDirectiveMarkerRaw` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.5% (595us) | Samples: 0

**Calls:**
- `Uint32Array` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3640` | Self: 0.0% (0us) | Total: 12.2% (14.1ms) | Samples: 0

**Called by:**
- `async run` (22)

**Calls:**
- `async evaluate` (10)
- `async evaluate` (7)
- `async evaluate` (5)

### `shellDirectoryChanges`
`<project>/.kiro/hooks/review-freeze-command.ts:1780` | Self: 0.0% (0us) | Total: 0.5% (659us) | Samples: 0

**Called by:**
- `shellDirectoryRoots` (1)

**Calls:**
- `has` (1)

### `readIntentRegistry`
`<project>/.kiro/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.5% (632us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readListedIntents` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 29.6% (34.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1011` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (2)

**Calls:**
- `some` (2)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2717` | Self: 0.0% (0us) | Total: 14.7% (17.0ms) | Samples: 0

**Called by:**
- `(module)` (26)

**Calls:**
- `async run` (23)
- `async run` (3)

### `(anonymous)`
`<project>/.kiro/hooks/review-freeze-command.ts:2189` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `forEach` (2)

**Calls:**
- `shellWriteTargetsFrom` (1)
- `shellWriteTargetsFrom` (1)

### `setup`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (550us) | Samples: 0

**Called by:**
- `nextTick` (1)

**Calls:**
- `anonymous` (1)

### `shellDirectoryRoots`
`<project>/.kiro/hooks/review-freeze-command.ts:1763` | Self: 0.0% (0us) | Total: 2.0% (2.3ms) | Samples: 0

**Called by:**
- `shellWriteTargets` (2)

**Calls:**
- `shellDirectoryChanges` (1)
- `shellDirectoryChanges` (1)

### `activeIntent`
`<project>/.kiro/tools/aidlc-record-core.ts:116` | Self: 0.0% (0us) | Total: 0.4% (508us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readActiveIntentCursor` (1)

### `unaskedSystemInstall`
`<project>/.kiro/hooks/system-install.ts:219` | Self: 0.0% (0us) | Total: 4.3% (5.0ms) | Samples: 0

**Called by:**
- `async evaluate` (1)

**Calls:**
- `systemInstalls` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.kiro/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.4% (517us) | Samples: 0

**Called by:**
- `readIssuedDirectiveMarker` (1)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `scriptProjectDir`
`<project>/.kiro/tools/aidlc-lib.ts:1489` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `resolveProjectDirFromHook` (1)

**Calls:**
- `stripHarnessLeaf` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3644` | Self: 0.0% (0us) | Total: 2.5% (2.9ms) | Samples: 0

**Calls:**
- `(anonymous)` (5)

### `systemInstalls`
`<project>/.kiro/hooks/system-install.ts:107` | Self: 0.0% (0us) | Total: 4.3% (5.0ms) | Samples: 0

**Called by:**
- `unaskedSystemInstall` (1)

**Calls:**
- `installed` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2188` | Self: 0.0% (0us) | Total: 3.0% (3.5ms) | Samples: 0

**Called by:**
- `protectedShell` (3)
- `unresolvedAuditTrailWrite` (1)

**Calls:**
- `forEach` (2)
- `shellDirectoryRoots` (2)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2597` | Self: 0.0% (0us) | Total: 0.9% (1.0ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (2)

**Calls:**
- `async mutationIntent` (1)
- `async mutationIntent` (1)

### `internal:streams/duplex`
`internal:streams/duplex:51` | Self: 0.0% (0us) | Total: 0.4% (567us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `defineProperties` (1)

### `loadStageGraph`
`<project>/.kiro/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 0.4% (576us) | Samples: 0

**Called by:**
- `findStageBySlug` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 6.6% (7.7ms) | Samples: 0

**Calls:**
- `anonymous` (7)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 2.4% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `refuseRuntimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1623` | Self: 0.0% (0us) | Total: 4.6% (5.4ms) | Samples: 0

**Called by:**
- `async evaluate` (7)

**Calls:**
- `runtimeIntegrityViolation` (7)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2567` | Self: 0.0% (0us) | Total: 0.4% (523us) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (1)

**Calls:**
- `async mutationIntent` (1)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `shellWriteTargets` (2)

**Calls:**
- `(anonymous)` (2)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2731` | Self: 0.0% (0us) | Total: 4.6% (5.4ms) | Samples: 0

**Called by:**
- `async evaluate` (7)

**Calls:**
- `refuseRuntimeIntegrityViolation` (7)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 30.1% (34.8ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `resolveProjectDirFromHook`
`<project>/.kiro/tools/aidlc-lib.ts:1524` | Self: 0.0% (0us) | Total: 1.0% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `scriptProjectDir` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 1.5% (1.7ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.kiro/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 0.4% (517us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `parseActiveDirectiveMarker` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2588` | Self: 0.0% (0us) | Total: 0.5% (651us) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (1)

**Calls:**
- `openPlanQuestion` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7499` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveChat` (1)

### `workBeforeCodeGeneration`
`<project>/.kiro/tools/aidlc-before-pick.ts:201` | Self: 0.0% (0us) | Total: 1.9% (2.2ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (4)

**Calls:**
- `readIssuedDirectiveMarker` (3)
- `readIssuedDirectiveMarker` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:197` | Self: 0.0% (0us) | Total: 25.6% (29.7ms) | Samples: 0

**Calls:**
- `fileURLToPath` (1)

### `makeSafe`
`internal:primordials:35` | Self: 0.0% (0us) | Total: 0.6% (738us) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `bound call` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `helperSessionRoot` (1)

### `readRegularFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2226` | Self: 0.0% (0us) | Total: 0.5% (651us) | Samples: 0

**Called by:**
- `openPlanQuestion` (1)

**Calls:**
- `openSync` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 2.5% (2.9ms) | Samples: 0

**Called by:**
- `(module)` (5)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (2)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2734` | Self: 0.0% (0us) | Total: 4.9% (5.6ms) | Samples: 0

**Called by:**
- `async evaluate` (10)

**Calls:**
- `async keepWriteBeforePick` (9)
- `async keepWriteBeforePick` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2590` | Self: 0.0% (0us) | Total: 2.9% (3.3ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (6)

**Calls:**
- `workBeforeCodeGeneration` (4)
- `workBeforeCodeGeneration` (2)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:594` | Self: 0.0% (0us) | Total: 0.5% (593us) | Samples: 0

**Called by:**
- `helperSessionPath` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 1.2% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2713` | Self: 0.0% (0us) | Total: 2.0% (2.4ms) | Samples: 0

**Called by:**
- `async run` (3)

**Calls:**
- `resolveProjectDirFromHook` (1)
- `enterHookWorkflow` (1)
- `enterHookWorkflow` (1)

### `readIssuedDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9842` | Self: 0.0% (0us) | Total: 1.4% (1.6ms) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (3)

**Calls:**
- `resolveActiveDirectiveTarget` (2)
- `resolveActiveDirectiveTarget` (1)

### `construct`
`internal:streams/destroy:124` | Self: 0.0% (0us) | Total: 0.4% (550us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `nextTick` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2762` | Self: 0.0% (0us) | Total: 0.5% (602us) | Samples: 0

**Calls:**
- `writeHookStatusFile` (1)

### `invocationTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2248` | Self: 0.0% (0us) | Total: 0.4% (511us) | Samples: 0

**Called by:**
- `shellWriteTargetsFrom` (1)

**Calls:**
- `traceabilityTableWrite` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts:2518` | Self: 0.0% (0us) | Total: 0.4% (511us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `invocationTargets` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 46.8% | 54.2ms | `[native code]` |
| 25.6% | 29.7ms | `node:url` |
| 6.1% | 7.1ms | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 5.7% | 6.6ms | `node:fs` |
| 4.3% | 5.0ms | `<project>/.kiro/hooks/system-install.ts` |
| 2.8% | 3.3ms | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 2.5% | 2.9ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.5% | 1.7ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.6% | 769us | `node:crypto` |
| 0.5% | 632us | `<project>/.kiro/tools/aidlc-distribution.ts` |
| 0.5% | 600us | `<project>/.kiro/tools/aidlc-guard-operation.ts` |
| 0.5% | 593us | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.5% | 591us | `internal:streams/readable` |
| 0.5% | 586us | `internal:stream` |
| 0.5% | 583us | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.4% | 550us | `internal:fixed_queue` |
