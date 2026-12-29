# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 101.5ms | 42 | 500us | 123 |

**Top 10:** `node:util` 29.9%, `fileURLToPath` 27.8%, `anonymous` 14.1%, `readFileSync` 4.5%, `test` 4.0%, `RegExp` 1.4%, `resolveWorkflowSelection` 1.4%, `importModule` 1.2%, `posixBackslashEscapes` 1.2%, `node:zlib` 1.1%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 29.9% | 30.4ms | 29.9% | 30.4ms | `node:util` | `node:util:19` |
| 27.8% | 28.2ms | 27.8% | 28.2ms | `fileURLToPath` | `node:url` |
| 14.1% | 14.3ms | 34.8% | 35.3ms | `anonymous` | `[native code]` |
| 4.5% | 4.6ms | 9.1% | 9.3ms | `readFileSync` | `[native code]` |
| 4.0% | 4.0ms | 4.0% | 4.0ms | `test` | `[native code]` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `RegExp` | `[native code]` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `importModule` | `[native code]` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `posixBackslashEscapes` | `<project>/.kiro/hooks/review-freeze-command.ts:17` |
| 1.1% | 1.1ms | 2.2% | 2.3ms | `node:zlib` | `node:zlib:2` |
| 0.8% | 877us | 0.8% | 877us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.7% | 747us | 0.7% | 747us | `@lazy` | `[native code]` |
| 0.7% | 742us | 0.7% | 742us | `hideFromStack` | `internal:shared` |
| 0.6% | 710us | 0.6% | 710us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.6% | 688us | 0.6% | 688us | `Symbol` | `[native code]` |
| 0.6% | 684us | 0.6% | 684us | `copyDataProperties` | `[native code]` |
| 0.6% | 671us | 0.6% | 671us | `parse` | `[native code]` |
| 0.6% | 670us | 0.6% | 670us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.6% | 658us | 0.6% | 658us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.6% | 637us | 0.6% | 637us | `shellInvocationNeedsApproval` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2273` |
| 0.6% | 629us | 0.6% | 629us | `codeGenerationStepOnRecord` | `<project>/.kiro/tools/aidlc-testing-posture.ts` |
| 0.6% | 617us | 0.6% | 617us | `loadStageGraphAll` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 601us | 0.5% | 601us | `readListedIntents` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.5% | 579us | 0.5% | 579us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 565us | 0.5% | 565us | `constructNT` | `internal:streams/destroy` |
| 0.5% | 544us | 0.5% | 544us | `(anonymous)` | `internal:streams/readable` |
| 0.5% | 524us | 0.5% | 524us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2518` |
| 0.5% | 521us | 0.5% | 521us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:592` |
| 0.5% | 513us | 0.5% | 513us | `existsSync` | `[native code]` |
| 0.4% | 494us | 0.4% | 494us | `map` | `[native code]` |
| 0.4% | 485us | 0.4% | 485us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 34.8% | 35.3ms | 14.1% | 14.3ms | `anonymous` | `[native code]` |
| 29.9% | 30.4ms | 29.9% | 30.4ms | `node:util` | `node:util:19` |
| 27.8% | 28.2ms | 27.8% | 28.2ms | `fileURLToPath` | `node:url` |
| 27.8% | 28.2ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:197` |
| 12.7% | 12.9ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2717` |
| 12.7% | 12.9ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3645` |
| 11.3% | 11.4ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3640` |
| 11.3% | 11.4ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2715` |
| 9.1% | 9.3ms | 4.5% | 4.6ms | `readFileSync` | `[native code]` |
| 6.0% | 6.1ms | 0.0% | 0us | `refuseRuntimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1623` |
| 6.0% | 6.1ms | 0.0% | 0us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1578` |
| 6.0% | 6.1ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2731` |
| 5.2% | 5.3ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2734` |
| 5.2% | 5.3ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2603` |
| 5.2% | 5.3ms | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3003` |
| 5.2% | 5.3ms | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9809` |
| 5.0% | 5.1ms | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1527` |
| 5.0% | 5.1ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts:1857` |
| 4.6% | 4.7ms | 0.0% | 0us | `some` | `[native code]` |
| 4.5% | 4.6ms | 0.0% | 0us | `activeDirectiveMarkerPath` | `<project>/.kiro/tools/aidlc-lib.ts:8690` |
| 4.5% | 4.6ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts:8627` |
| 4.5% | 4.6ms | 0.0% | 0us | `helperSessionRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:999` |
| 4.5% | 4.6ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 4.5% | 4.6ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 4.5% | 4.6ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 4.5% | 4.6ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 4.0% | 4.0ms | 4.0% | 4.0ms | `test` | `[native code]` |
| 4.0% | 4.0ms | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1011` |
| 3.6% | 3.6ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 3.3% | 3.4ms | 0.0% | 0us | `node:fs` | `node:fs:2` |
| 2.9% | 2.9ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2590` |
| 2.6% | 2.6ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 2.6% | 2.6ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3644` |
| 2.2% | 2.3ms | 1.1% | 1.1ms | `node:zlib` | `node:zlib:2` |
| 2.0% | 2.1ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 2.0% | 2.0ms | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1012` |
| 1.6% | 1.6ms | 0.0% | 0us | `workBeforeCodeGeneration` | `<project>/.kiro/tools/aidlc-before-pick.ts:201` |
| 1.4% | 1.4ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-audit.ts:957` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `RegExp` | `[native code]` |
| 1.4% | 1.4ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2713` |
| 1.4% | 1.4ms | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7518` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 1.3% | 1.4ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 1.3% | 1.4ms | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2188` |
| 1.2% | 1.2ms | 0.0% | 0us | `workBeforeCodeGeneration` | `<project>/.kiro/tools/aidlc-before-pick.ts:198` |
| 1.2% | 1.2ms | 0.0% | 0us | `loadStageGraph` | `<project>/.kiro/tools/aidlc-lib.ts:35909` |
| 1.2% | 1.2ms | 0.0% | 0us | `findStageBySlug` | `<project>/.kiro/tools/aidlc-lib.ts:37364` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `importModule` | `[native code]` |
| 1.2% | 1.2ms | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.kiro/tools/aidlc-lib.ts:8993` |
| 1.2% | 1.2ms | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.kiro/tools/aidlc-lib.ts:9019` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `posixBackslashEscapes` | `<project>/.kiro/hooks/review-freeze-command.ts:17` |
| 1.2% | 1.2ms | 0.0% | 0us | `leadingDirectoryChange` | `<project>/.kiro/hooks/review-freeze-command.ts:1884` |
| 1.2% | 1.2ms | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2451` |
| 1.2% | 1.2ms | 0.0% | 0us | `shellCommandSegments` | `<project>/.kiro/hooks/review-freeze-command.ts:90` |
| 1.1% | 1.1ms | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2597` |
| 1.1% | 1.1ms | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2567` |
| 1.1% | 1.1ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 1.0% | 1.1ms | 0.0% | 0us | `readIssuedDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9842` |
| 1.0% | 1.1ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts:8644` |
| 1.0% | 1.0ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.8% | 877us | 0.8% | 877us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.8% | 877us | 0.0% | 0us | `shellDirectoryRoots` | `<project>/.kiro/hooks/review-freeze-command.ts:1763` |
| 0.8% | 877us | 0.0% | 0us | `shellDirectoryChanges` | `<project>/.kiro/hooks/review-freeze-command.ts:1779` |
| 0.7% | 761us | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2797` |
| 0.7% | 747us | 0.0% | 0us | `node:crypto` | `node:crypto:39` |
| 0.7% | 747us | 0.7% | 747us | `@lazy` | `[native code]` |
| 0.7% | 742us | 0.7% | 742us | `hideFromStack` | `internal:shared` |
| 0.7% | 742us | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.7% | 742us | 0.0% | 0us | `internal:validators` | `internal:validators:67` |
| 0.6% | 710us | 0.6% | 710us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.6% | 688us | 0.6% | 688us | `Symbol` | `[native code]` |
| 0.6% | 684us | 0.0% | 0us | `normalizeLegacyGuardRecovery` | `<project>/.kiro/tools/aidlc-lib.ts:8823` |
| 0.6% | 684us | 0.6% | 684us | `copyDataProperties` | `[native code]` |
| 0.6% | 684us | 0.0% | 0us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:8837` |
| 0.6% | 671us | 0.0% | 0us | `loadStageGraphAll` | `<project>/.kiro/tools/aidlc-lib.ts:35932` |
| 0.6% | 671us | 0.6% | 671us | `parse` | `[native code]` |
| 0.6% | 670us | 0.0% | 0us | `shellPatchTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2147` |
| 0.6% | 670us | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2191` |
| 0.6% | 670us | 0.6% | 670us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.6% | 658us | 0.6% | 658us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.6% | 637us | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2486` |
| 0.6% | 637us | 0.6% | 637us | `shellInvocationNeedsApproval` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2273` |
| 0.6% | 629us | 0.6% | 629us | `codeGenerationStepOnRecord` | `<project>/.kiro/tools/aidlc-testing-posture.ts` |
| 0.6% | 629us | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3028` |
| 0.6% | 617us | 0.6% | 617us | `loadStageGraphAll` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 601us | 0.5% | 601us | `readListedIntents` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.5% | 601us | 0.0% | 0us | `readIntentRegistry` | `<project>/.kiro/tools/aidlc-record-core.ts:353` |
| 0.5% | 601us | 0.0% | 0us | `listIntents` | `<project>/.kiro/tools/aidlc-record-core.ts:500` |
| 0.5% | 591us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.5% | 579us | 0.5% | 579us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 579us | 0.0% | 0us | `readIssuedDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9843` |
| 0.5% | 568us | 0.0% | 0us | `internal:stream` | `internal:stream:48` |
| 0.5% | 565us | 0.5% | 565us | `constructNT` | `internal:streams/destroy` |
| 0.5% | 565us | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.5% | 544us | 0.0% | 0us | `construct` | `internal:streams/destroy:122` |
| 0.5% | 544us | 0.0% | 0us | `once` | `node:events:255` |
| 0.5% | 544us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.5% | 544us | 0.5% | 544us | `(anonymous)` | `internal:streams/readable` |
| 0.5% | 544us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.5% | 532us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.5% | 532us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.5% | 524us | 0.0% | 0us | `forEach` | `[native code]` |
| 0.5% | 524us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/review-freeze-command.ts:2189` |
| 0.5% | 524us | 0.5% | 524us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2518` |
| 0.5% | 521us | 0.0% | 0us | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2761` |
| 0.5% | 521us | 0.0% | 0us | `docsRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:161` |
| 0.5% | 521us | 0.5% | 521us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:592` |
| 0.5% | 521us | 0.0% | 0us | `resolveRecordDir` | `<project>/.kiro/tools/aidlc-record-core.ts:145` |
| 0.5% | 521us | 0.0% | 0us | `hooksHealthDir` | `<project>/.kiro/tools/aidlc-lib.ts:27491` |
| 0.5% | 521us | 0.0% | 0us | `helperSessionPath` | `<project>/.kiro/tools/aidlc-record-core.ts:991` |
| 0.5% | 521us | 0.0% | 0us | `helperSessionRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:996` |
| 0.5% | 521us | 0.0% | 0us | `engineDir` | `<project>/.kiro/tools/aidlc-record-core.ts:206` |
| 0.5% | 513us | 0.0% | 0us | `listIntents` | `<project>/.kiro/tools/aidlc-record-core.ts:501` |
| 0.5% | 513us | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.5% | 513us | 0.5% | 513us | `existsSync` | `[native code]` |
| 0.5% | 513us | 0.0% | 0us | `listIntentDirs` | `<project>/.kiro/tools/aidlc-locks.ts:259` |
| 0.5% | 510us | 0.0% | 0us | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2425` |
| 0.4% | 507us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.4% | 494us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.4% | 494us | 0.4% | 494us | `map` | `[native code]` |
| 0.4% | 485us | 0.0% | 0us | `async keepWriteBeforePick` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2588` |
| 0.4% | 485us | 0.0% | 0us | `openPlanQuestion` | `<project>/.kiro/tools/aidlc-question-store.ts:584` |
| 0.4% | 485us | 0.4% | 485us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts` |

## Function Details

### `node:util`
`node:util:19` | Self: 29.9% (30.4ms) | Total: 29.9% (30.4ms) | Samples: 1

### `fileURLToPath`
`node:url` | Self: 27.8% (28.2ms) | Total: 27.8% (28.2ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `anonymous`
`[native code]` | Self: 14.1% (14.3ms) | Total: 34.8% (35.3ms) | Samples: 11

**Called by:**
- `internal:streams/duplex` (5)
- `internal:streams/transform` (5)
- `node:crypto` (5)
- `internal:streams/lazy_transform` (5)
- `get ReadStream` (3)
- `node:zlib` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `node:child_process` (1)
- `node:fs` (1)
- `node:fs` (1)
- `internal:errors` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:stream` (1)
- `internal:fs/streams` (1)
- `internal:streams/destroy` (1)

**Calls:**
- `internal:streams/lazy_transform` (5)
- `internal:streams/duplex` (5)
- `internal:streams/transform` (5)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `internal:streams/destroy` (1)
- `internal:stream` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:errors` (1)
- `internal:validators` (1)

### `readFileSync`
`[native code]` | Self: 4.5% (4.6ms) | Total: 9.1% (9.3ms) | Samples: 1

**Called by:**
- `readFileSync` (1)
- `helperSessionRoot` (1)

**Calls:**
- `readFileSync` (1)

### `test`
`[native code]` | Self: 4.0% (4.0ms) | Total: 4.0% (4.0ms) | Samples: 1

**Called by:**
- `some` (1)

### `RegExp`
`[native code]` | Self: 1.4% (1.4ms) | Total: 1.4% (1.4ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 1.4% (1.4ms) | Total: 1.4% (1.4ms) | Samples: 1

**Called by:**
- `enterHookWorkflow` (1)

### `importModule`
`[native code]` | Self: 1.2% (1.2ms) | Total: 1.2% (1.2ms) | Samples: 2

**Called by:**
- `async evaluate` (1)
- `async mutationIntent` (1)

### `posixBackslashEscapes`
`<project>/.kiro/hooks/review-freeze-command.ts:17` | Self: 1.2% (1.2ms) | Total: 1.2% (1.2ms) | Samples: 1

**Called by:**
- `shellCommandSegments` (1)

### `node:zlib`
`node:zlib:2` | Self: 1.1% (1.1ms) | Total: 2.2% (2.3ms) | Samples: 1

**Calls:**
- `anonymous` (2)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.8% (877us) | Total: 0.8% (877us) | Samples: 1

**Called by:**
- `shellDirectoryChanges` (1)

### `@lazy`
`[native code]` | Self: 0.7% (747us) | Total: 0.7% (747us) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `hideFromStack`
`internal:shared` | Self: 0.7% (742us) | Total: 0.7% (742us) | Samples: 1

**Called by:**
- `internal:validators` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 0.6% (710us) | Total: 0.6% (710us) | Samples: 1

**Called by:**
- `async keepWriteBeforePick` (1)

### `Symbol`
`[native code]` | Self: 0.6% (688us) | Total: 0.6% (688us) | Samples: 1

**Called by:**
- `internal:fs/streams` (1)

### `copyDataProperties`
`[native code]` | Self: 0.6% (684us) | Total: 0.6% (684us) | Samples: 1

**Called by:**
- `normalizeLegacyGuardRecovery` (1)

### `parse`
`[native code]` | Self: 0.6% (671us) | Total: 0.6% (671us) | Samples: 1

**Called by:**
- `loadStageGraphAll` (1)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.6% (670us) | Total: 0.6% (670us) | Samples: 1

**Called by:**
- `shellPatchTargets` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` | Self: 0.6% (658us) | Total: 0.6% (658us) | Samples: 1

**Called by:**
- `async mutationIntent` (1)

### `shellInvocationNeedsApproval`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2273` | Self: 0.6% (637us) | Total: 0.6% (637us) | Samples: 1

**Called by:**
- `some` (1)

### `codeGenerationStepOnRecord`
`<project>/.kiro/tools/aidlc-testing-posture.ts` | Self: 0.6% (629us) | Total: 0.6% (629us) | Samples: 1

**Called by:**
- `async evaluate` (1)

### `loadStageGraphAll`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.6% (617us) | Total: 0.6% (617us) | Samples: 1

**Called by:**
- `loadStageGraph` (1)

### `readListedIntents`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.5% (601us) | Total: 0.5% (601us) | Samples: 1

**Called by:**
- `readIntentRegistry` (1)

### `parseActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.5% (579us) | Total: 0.5% (579us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `constructNT`
`internal:streams/destroy` | Self: 0.5% (565us) | Total: 0.5% (565us) | Samples: 1

**Called by:**
- `processTicksAndRejections` (1)

### `(anonymous)`
`internal:streams/readable` | Self: 0.5% (544us) | Total: 0.5% (544us) | Samples: 1

**Called by:**
- `once` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts:2518` | Self: 0.5% (524us) | Total: 0.5% (524us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:592` | Self: 0.5% (521us) | Total: 0.5% (521us) | Samples: 1

**Called by:**
- `helperSessionPath` (1)

### `existsSync`
`[native code]` | Self: 0.5% (513us) | Total: 0.5% (513us) | Samples: 1

**Called by:**
- `existsSync` (1)

### `map`
`[native code]` | Self: 0.4% (494us) | Total: 0.4% (494us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `readRegularFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts` | Self: 0.4% (485us) | Total: 0.4% (485us) | Samples: 1

**Called by:**
- `openPlanQuestion` (1)

### `listIntents`
`<project>/.kiro/tools/aidlc-record-core.ts:501` | Self: 0.0% (0us) | Total: 0.5% (513us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `listIntentDirs` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2486` | Self: 0.0% (0us) | Total: 0.6% (637us) | Samples: 0

**Calls:**
- `some` (1)

### `engineDir`
`<project>/.kiro/tools/aidlc-record-core.ts:206` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `hooksHealthDir` (1)

**Calls:**
- `docsRoot` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2567` | Self: 0.0% (0us) | Total: 1.1% (1.1ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (2)

**Calls:**
- `async mutationIntent` (1)
- `async mutationIntent` (1)

### `resolveActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts:8627` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `activeDirectiveMarkerPath` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.5% (544us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3644` | Self: 0.0% (0us) | Total: 2.6% (2.6ms) | Samples: 0

**Calls:**
- `(anonymous)` (4)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2713` | Self: 0.0% (0us) | Total: 1.4% (1.4ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `enterHookWorkflow` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2734` | Self: 0.0% (0us) | Total: 5.2% (5.3ms) | Samples: 0

**Called by:**
- `async evaluate` (9)

**Calls:**
- `async keepWriteBeforePick` (9)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 1.1% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2451` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Calls:**
- `leadingDirectoryChange` (1)

### `helperSessionRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.7% (742us) | Samples: 0

**Calls:**
- `anonymous` (1)

### `leadingDirectoryChange`
`<project>/.kiro/hooks/review-freeze-command.ts:1884` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `async mutationIntent` (1)

**Calls:**
- `shellCommandSegments` (1)

### `workBeforeCodeGeneration`
`<project>/.kiro/tools/aidlc-before-pick.ts:201` | Self: 0.0% (0us) | Total: 1.6% (1.6ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (3)

**Calls:**
- `readIssuedDirectiveMarker` (2)
- `readIssuedDirectiveMarker` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.kiro/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (2)

**Calls:**
- `parseActiveDirectiveMarker` (1)
- `parseActiveDirectiveMarker` (1)

### `internal:stream`
`internal:stream:48` | Self: 0.0% (0us) | Total: 0.5% (568us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2603` | Self: 0.0% (0us) | Total: 5.2% (5.3ms) | Samples: 0

**Called by:**
- `async evaluate` (9)

**Calls:**
- `async keepWriteBeforePick` (5)
- `async keepWriteBeforePick` (2)
- `async keepWriteBeforePick` (1)
- `async keepWriteBeforePick` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2588` | Self: 0.0% (0us) | Total: 0.4% (485us) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (1)

**Calls:**
- `openPlanQuestion` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `readIntentRegistry`
`<project>/.kiro/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.5% (601us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readListedIntents` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2715` | Self: 0.0% (0us) | Total: 11.3% (11.4ms) | Samples: 0

**Called by:**
- `async run` (13)

**Calls:**
- `async evaluate` (13)

### `readIssuedDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9843` | Self: 0.0% (0us) | Total: 0.5% (579us) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (1)

**Calls:**
- `readActiveDirectiveMarkerRaw` (1)

### `shellCommandSegments`
`<project>/.kiro/hooks/review-freeze-command.ts:90` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `leadingDirectoryChange` (1)

**Calls:**
- `posixBackslashEscapes` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3645` | Self: 0.0% (0us) | Total: 12.7% (12.9ms) | Samples: 0

**Calls:**
- `async run` (14)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 3.6% (3.6ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2191` | Self: 0.0% (0us) | Total: 0.6% (670us) | Samples: 0

**Called by:**
- `protectedShell` (1)

**Calls:**
- `shellPatchTargets` (1)

### `normalizeLegacyGuardRecovery`
`<project>/.kiro/tools/aidlc-lib.ts:8823` | Self: 0.0% (0us) | Total: 0.6% (684us) | Samples: 0

**Called by:**
- `parseActiveDirectiveMarker` (1)

**Calls:**
- `copyDataProperties` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1011` | Self: 0.0% (0us) | Total: 4.0% (4.0ms) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (1)

**Calls:**
- `some` (1)

### `activeDirectiveMarkerPath`
`<project>/.kiro/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3028` | Self: 0.0% (0us) | Total: 0.6% (629us) | Samples: 0

**Calls:**
- `codeGenerationStepOnRecord` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3003` | Self: 0.0% (0us) | Total: 5.2% (5.3ms) | Samples: 0

**Calls:**
- `readActiveDirectiveMarker` (2)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.5% (544us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2761` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Calls:**
- `hooksHealthDir` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `runtimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1578` | Self: 0.0% (0us) | Total: 6.0% (6.1ms) | Samples: 0

**Called by:**
- `refuseRuntimeIntegrityViolation` (4)

**Calls:**
- `protectedShell` (3)
- `protectedShell` (1)

### `internal:validators`
`internal:validators:67` | Self: 0.0% (0us) | Total: 0.7% (742us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `hideFromStack` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:3640` | Self: 0.0% (0us) | Total: 11.3% (11.4ms) | Samples: 0

**Called by:**
- `async run` (13)

**Calls:**
- `async evaluate` (9)
- `async evaluate` (4)

### `loadStageGraphAll`
`<project>/.kiro/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 0.6% (671us) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `parse` (1)

### `helperSessionRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:999` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `readFileSync` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2797` | Self: 0.0% (0us) | Total: 0.7% (761us) | Samples: 0

**Calls:**
- `importModule` (1)

### `findStageBySlug`
`<project>/.kiro/tools/aidlc-lib.ts:37364` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (2)

**Calls:**
- `loadStageGraph` (2)

### `listIntentDirs`
`<project>/.kiro/tools/aidlc-locks.ts:259` | Self: 0.0% (0us) | Total: 0.5% (513us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `existsSync` (1)

### `async mutationIntent`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2425` | Self: 0.0% (0us) | Total: 0.5% (510us) | Samples: 0

**Called by:**
- `async mutationIntent` (1)

**Calls:**
- `importModule` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 1.0% (1.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `(anonymous)`
`<project>/.kiro/hooks/review-freeze-command.ts:2189` | Self: 0.0% (0us) | Total: 0.5% (524us) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `shellWriteTargetsFrom` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7518` | Self: 0.0% (0us) | Total: 1.4% (1.4ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `openPlanQuestion`
`<project>/.kiro/tools/aidlc-question-store.ts:584` | Self: 0.0% (0us) | Total: 0.4% (485us) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (1)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `helperSessionPath`
`<project>/.kiro/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 5.0% (5.1ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `helperSessionRoot` (1)
- `helperSessionRoot` (1)

### `parseActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:8837` | Self: 0.0% (0us) | Total: 0.6% (684us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

**Calls:**
- `normalizeLegacyGuardRecovery` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.4% (494us) | Samples: 0

**Calls:**
- `map` (1)

### `node:crypto`
`node:crypto:39` | Self: 0.0% (0us) | Total: 0.7% (747us) | Samples: 0

**Calls:**
- `@lazy` (1)

### `once`
`node:events:255` | Self: 0.0% (0us) | Total: 0.5% (544us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.5% (591us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `listIntents`
`<project>/.kiro/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.5% (601us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (1)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2590` | Self: 0.0% (0us) | Total: 2.9% (2.9ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (5)

**Calls:**
- `workBeforeCodeGeneration` (3)
- `workBeforeCodeGeneration` (2)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:197` | Self: 0.0% (0us) | Total: 27.8% (28.2ms) | Samples: 0

**Calls:**
- `fileURLToPath` (1)

### `node:fs`
`node:fs:2` | Self: 0.0% (0us) | Total: 3.3% (3.4ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `refuseRuntimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1623` | Self: 0.0% (0us) | Total: 6.0% (6.1ms) | Samples: 0

**Called by:**
- `async evaluate` (4)

**Calls:**
- `runtimeIntegrityViolation` (4)

### `async keepWriteBeforePick`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2597` | Self: 0.0% (0us) | Total: 1.1% (1.1ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (2)

**Calls:**
- `async mutationIntent` (2)

### `(module)`
`<project>/.kiro/tools/aidlc-audit.ts:957` | Self: 0.0% (0us) | Total: 1.4% (1.4ms) | Samples: 0

**Calls:**
- `RegExp` (1)

### `async evaluate`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2731` | Self: 0.0% (0us) | Total: 6.0% (6.1ms) | Samples: 0

**Called by:**
- `async evaluate` (4)

**Calls:**
- `refuseRuntimeIntegrityViolation` (4)

### `loadStageGraph`
`<project>/.kiro/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `findStageBySlug` (2)

**Calls:**
- `loadStageGraphAll` (1)
- `loadStageGraphAll` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-plan-approval-guard.ts:2717` | Self: 0.0% (0us) | Total: 12.7% (12.9ms) | Samples: 0

**Called by:**
- `(module)` (14)

**Calls:**
- `async run` (13)
- `async run` (1)

### `shellDirectoryChanges`
`<project>/.kiro/hooks/review-freeze-command.ts:1779` | Self: 0.0% (0us) | Total: 0.8% (877us) | Samples: 0

**Called by:**
- `shellDirectoryRoots` (1)

**Calls:**
- `shellInvocation` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.kiro/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)
- `readIssuedDirectiveMarker` (1)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (2)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.5% (532us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 4.5% (4.6ms) | Samples: 0

**Calls:**
- `anonymous` (5)

### `workBeforeCodeGeneration`
`<project>/.kiro/tools/aidlc-before-pick.ts:198` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `async keepWriteBeforePick` (2)

**Calls:**
- `findStageBySlug` (2)

### `shellPatchTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2147` | Self: 0.0% (0us) | Total: 0.6% (670us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 0.5% (524us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 1.3% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `Symbol` (1)
- `anonymous` (1)

### `construct`
`internal:streams/destroy:122` | Self: 0.0% (0us) | Total: 0.5% (544us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `once` (1)

### `hooksHealthDir`
`<project>/.kiro/tools/aidlc-lib.ts:27491` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `async evaluate` (1)

**Calls:**
- `engineDir` (1)

### `readActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 5.2% (5.3ms) | Samples: 0

**Called by:**
- `async evaluate` (2)

**Calls:**
- `activeDirectiveMarkerPath` (1)
- `readActiveDirectiveMarkerRaw` (1)

### `shellDirectoryRoots`
`<project>/.kiro/hooks/review-freeze-command.ts:1763` | Self: 0.0% (0us) | Total: 0.8% (877us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `shellDirectoryChanges` (1)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 4.6% (4.7ms) | Samples: 0

**Called by:**
- `protectedShell` (1)
- `async mutationIntent` (1)

**Calls:**
- `test` (1)
- `shellInvocationNeedsApproval` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 2.0% (2.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 5.0% (5.1ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)
- `resolveRecordDir` (1)

**Calls:**
- `resolveChat` (2)

### `resolveRecordDir`
`<project>/.kiro/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `docsRoot` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.5% (513us) | Samples: 0

**Called by:**
- `listIntentDirs` (1)

**Calls:**
- `existsSync` (1)

### `resolveActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `readIssuedDirectiveMarker` (2)

**Calls:**
- `listIntents` (1)
- `listIntents` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2188` | Self: 0.0% (0us) | Total: 1.3% (1.4ms) | Samples: 0

**Called by:**
- `protectedShell` (2)

**Calls:**
- `shellDirectoryRoots` (1)
- `forEach` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.4% (507us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `docsRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.5% (521us) | Samples: 0

**Called by:**
- `engineDir` (1)

**Calls:**
- `resolveRecordDir` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1012` | Self: 0.0% (0us) | Total: 2.0% (2.0ms) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (3)

**Calls:**
- `shellWriteTargets` (2)
- `shellWriteTargets` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 2.6% (2.6ms) | Samples: 0

**Called by:**
- `(module)` (4)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.5% (532us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.5% (565us) | Samples: 0

**Calls:**
- `constructNT` (1)

### `readIssuedDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9842` | Self: 0.0% (0us) | Total: 1.0% (1.1ms) | Samples: 0

**Called by:**
- `workBeforeCodeGeneration` (2)

**Calls:**
- `resolveActiveDirectiveTarget` (2)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 29.9% | 30.4ms | `node:util` |
| 29.8% | 30.3ms | `[native code]` |
| 27.8% | 28.2ms | `node:url` |
| 2.5% | 2.6ms | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 2.5% | 2.5ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 1.9% | 2.0ms | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 1.1% | 1.1ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.1% | 1.1ms | `node:zlib` |
| 0.7% | 742us | `internal:shared` |
| 0.6% | 629us | `<project>/.kiro/tools/aidlc-testing-posture.ts` |
| 0.5% | 565us | `internal:streams/destroy` |
| 0.5% | 544us | `internal:streams/readable` |
| 0.4% | 485us | `<project>/.kiro/tools/aidlc-locks.ts` |
