# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 471.2ms | 607 | 500us | 224 |

**Top 10:** `spawnSync` 73.4%, `(module)` 7.0%, `internal:streams/operators` 5.2%, `anonymous` 3.7%, `realpathSync` 1.3%, `rmSync` 1.3%, `filter` 0.6%, `recordHookTrace` 0.5%, `split` 0.2%, `async stop` 0.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 73.4% | 345.7ms | 73.4% | 345.7ms | `spawnSync` | `[native code]` |
| 7.0% | 33.2ms | 7.0% | 33.2ms | `(module)` | `<project>/.claude/tools/aidlc-markdown.ts:527` |
| 5.2% | 24.8ms | 5.2% | 24.8ms | `internal:streams/operators` | `internal:streams/operators:110` |
| 3.7% | 17.6ms | 25.8% | 121.5ms | `anonymous` | `[native code]` |
| 1.3% | 6.5ms | 2.7% | 13.0ms | `realpathSync` | `[native code]` |
| 1.3% | 6.1ms | 1.3% | 6.1ms | `rmSync` | `[native code]` |
| 0.6% | 2.9ms | 0.7% | 3.5ms | `filter` | `[native code]` |
| 0.5% | 2.6ms | 0.5% | 2.6ms | `recordHookTrace` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `split` | `[native code]` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.1% | 909us | 0.1% | 909us | `async showKeptLines` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1730` |
| 0.1% | 801us | 0.1% | 801us | `bound` | `node:os:123` |
| 0.1% | 688us | 0.1% | 688us | `resolveProjectDirFromHook` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 683us | 0.1% | 683us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 681us | 0.1% | 681us | `basename` | `[native code]` |
| 0.1% | 676us | 0.1% | 676us | `(anonymous)` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.1% | 670us | 0.1% | 670us | `projectStateForDigest` | `<project>/.claude/tools/aidlc-record-core.ts:2192` |
| 0.1% | 668us | 0.1% | 668us | `composeGateOpen` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 663us | 0.2% | 1.3ms | `openSync` | `[native code]` |
| 0.1% | 650us | 0.1% | 650us | `createSafeIterator` | `internal:primordials` |
| 0.1% | 650us | 0.1% | 650us | `internal:shared` | `internal:shared:66` |
| 0.1% | 650us | 0.1% | 650us | `isPendingQuestionStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.1% | 649us | 0.1% | 649us | `trim` | `[native code]` |
| 0.1% | 645us | 0.1% | 645us | `readAppendOnlyFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 643us | 0.1% | 643us | `readActiveIntentCursor` | `<project>/.claude/tools/aidlc-record-core.ts:71` |
| 0.1% | 642us | 0.1% | 642us | `posixGateLibraryCandidates` | `<project>/.claude/tools/aidlc-locks.ts:671` |
| 0.1% | 636us | 0.1% | 636us | `internal:streams/readable` | `internal:streams/readable:170` |
| 0.1% | 636us | 0.7% | 3.4ms | `(anonymous)` | `[native code]` |
| 0.1% | 633us | 0.1% | 633us | `localeCompare` | `[native code]` |
| 0.1% | 628us | 0.1% | 628us | `parseActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 617us | 0.1% | 617us | `resolveEngine` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 613us | 0.1% | 613us | `pluginCommandHead` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 606us | 0.1% | 606us | `existsSync` | `[native code]` |
| 0.1% | 595us | 0.1% | 595us | `(anonymous)` | `<project>/.claude/tools/aidlc.ts:2326` |
| 0.1% | 594us | 0.1% | 594us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 593us | 0.1% | 593us | `stringify` | `[native code]` |
| 0.1% | 593us | 0.1% | 593us | `node:fs/promises` | `node:fs/promises:132` |
| 0.1% | 591us | 0.1% | 591us | `(anonymous)` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.1% | 589us | 0.1% | 589us | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 589us | 0.1% | 589us | `isEmpty` | `internal:fixed_queue` |
| 0.1% | 588us | 0.2% | 1.1ms | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:594` |
| 0.1% | 585us | 0.1% | 585us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1422` |
| 0.1% | 583us | 0.1% | 583us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 581us | 0.1% | 581us | `join` | `[native code]` |
| 0.1% | 567us | 0.1% | 567us | `deprecate` | `internal:util/deprecate` |
| 0.1% | 562us | 0.1% | 562us | `settleClaudeTurnsFirst` | `<project>/.claude/tools/aidlc-claude-turn-pending.ts:49` |
| 0.1% | 559us | 0.1% | 559us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 554us | 0.1% | 554us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:664` |
| 0.1% | 553us | 0.1% | 553us | `projectStateForDigest` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 550us | 0.1% | 550us | `existsSync` | `node:fs` |
| 0.1% | 545us | 0.1% | 545us | `delegatedWorktreeIntent` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 540us | 0.1% | 540us | `async launcherGate` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 539us | 0.1% | 539us | `auditLockDir` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 534us | 0.1% | 534us | `EventEmitter` | `node:events` |
| 0.1% | 530us | 0.1% | 530us | `freeze` | `[native code]` |
| 0.1% | 523us | 0.1% | 523us | `defineProperty` | `[native code]` |
| 0.1% | 506us | 0.1% | 506us | `internal:streams/utils` | `internal:streams/utils:2` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 79.4% | 374.3ms | 0.0% | 0us | `async run` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1719` |
| 79.2% | 373.4ms | 0.0% | 0us | `async runHookModule` | `<project>/.claude/tools/aidlc.ts:3024` |
| 79.2% | 373.4ms | 0.0% | 0us | `async runHook` | `<project>/.claude/tools/aidlc.ts:2997` |
| 79.2% | 373.4ms | 0.0% | 0us | `async runHookModule` | `<project>/.claude/tools/aidlc.ts:3057` |
| 78.7% | 370.9ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2348` |
| 78.7% | 370.9ms | 0.0% | 0us | `async run` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1716` |
| 73.5% | 346.4ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2006` |
| 73.4% | 345.7ms | 0.0% | 0us | `runEngineNextDirective` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1509` |
| 73.4% | 345.7ms | 73.4% | 345.7ms | `spawnSync` | `[native code]` |
| 25.8% | 121.5ms | 3.7% | 17.6ms | `anonymous` | `[native code]` |
| 7.0% | 33.2ms | 7.0% | 33.2ms | `(module)` | `<project>/.claude/tools/aidlc-markdown.ts:527` |
| 5.2% | 24.8ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 5.2% | 24.8ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 5.2% | 24.8ms | 5.2% | 24.8ms | `internal:streams/operators` | `internal:streams/operators:110` |
| 5.2% | 24.8ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 2.7% | 13.0ms | 1.3% | 6.5ms | `realpathSync` | `[native code]` |
| 1.8% | 8.8ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 1.8% | 8.8ms | 0.0% | 0us | `node:events` | `node:events:10` |
| 1.3% | 6.5ms | 0.0% | 0us | `some` | `[native code]` |
| 1.3% | 6.5ms | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.claude/tools/aidlc.ts:4308` |
| 1.3% | 6.5ms | 0.0% | 0us | `policyPathWithin` | `<project>/.claude/tools/aidlc-install-paths.ts:79` |
| 1.3% | 6.5ms | 0.0% | 0us | `canonicalPolicyPath` | `<project>/.claude/tools/aidlc-install-paths.ts:74` |
| 1.3% | 6.1ms | 1.3% | 6.1ms | `rmSync` | `[native code]` |
| 1.3% | 6.1ms | 0.0% | 0us | `releaseOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1573` |
| 1.1% | 5.5ms | 0.0% | 0us | `isPendingSubagentStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1035` |
| 1.1% | 5.5ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2254` |
| 1.1% | 5.4ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 1.0% | 4.9ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1939` |
| 0.8% | 4.0ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.8% | 4.0ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.8% | 4.0ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.8% | 4.0ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.7% | 3.6ms | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2532` |
| 0.7% | 3.6ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1602` |
| 0.7% | 3.6ms | 0.0% | 0us | `releaseAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1865` |
| 0.7% | 3.6ms | 0.0% | 0us | `releaseAuditReceipt` | `<project>/.claude/tools/aidlc-locks.ts:1787` |
| 0.7% | 3.5ms | 0.6% | 2.9ms | `filter` | `[native code]` |
| 0.7% | 3.4ms | 0.1% | 636us | `(anonymous)` | `[native code]` |
| 0.6% | 3.2ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2288` |
| 0.6% | 3.2ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `<project>/.claude/tools/aidlc-locks.ts:1677` |
| 0.6% | 3.0ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4731` |
| 0.6% | 2.9ms | 0.0% | 0us | `resolveActionFrom` | `<project>/.claude/tools/aidlc.ts:2688` |
| 0.6% | 2.9ms | 0.0% | 0us | `ourFlagLimit` | `<project>/.claude/tools/aidlc.ts:2581` |
| 0.6% | 2.9ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-command.ts:21` |
| 0.5% | 2.8ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1766` |
| 0.5% | 2.6ms | 0.5% | 2.6ms | `recordHookTrace` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.5% | 2.5ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1431` |
| 0.5% | 2.3ms | 0.0% | 0us | `resolveEngine` | `<project>/.claude/tools/aidlc.ts:2368` |
| 0.4% | 2.2ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 0.4% | 1.9ms | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1661` |
| 0.3% | 1.8ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:9087` |
| 0.3% | 1.8ms | 0.0% | 0us | `withAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:2502` |
| 0.3% | 1.8ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4523` |
| 0.3% | 1.7ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1940` |
| 0.3% | 1.7ms | 0.0% | 0us | `resolveNoun` | `<project>/.claude/tools/aidlc.ts:2330` |
| 0.3% | 1.7ms | 0.0% | 0us | `handleRouteOnly` | `<project>/.claude/tools/aidlc.ts:2234` |
| 0.3% | 1.7ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.2% | 1.3ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2240` |
| 0.2% | 1.3ms | 0.0% | 0us | `isPendingComposeStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1003` |
| 0.2% | 1.3ms | 0.0% | 0us | `acquireOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1625` |
| 0.2% | 1.3ms | 0.0% | 0us | `acquireAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1840` |
| 0.2% | 1.3ms | 0.1% | 663us | `openSync` | `[native code]` |
| 0.2% | 1.3ms | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2192` |
| 0.2% | 1.2ms | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1655` |
| 0.2% | 1.2ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:8644` |
| 0.2% | 1.2ms | 0.0% | 0us | `transactActiveDirective` | `<project>/.claude/tools/aidlc-lib.ts:9040` |
| 0.2% | 1.2ms | 0.0% | 0us | `stateDigest` | `<project>/.claude/tools/aidlc-record-core.ts:2226` |
| 0.2% | 1.1ms | 0.0% | 0us | `resolveHookPath` | `<project>/.claude/tools/aidlc.ts:1390` |
| 0.2% | 1.1ms | 0.0% | 0us | `dispatcherProjectDirFrom` | `<project>/.claude/tools/aidlc.ts:3868` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `split` | `[native code]` |
| 0.2% | 1.1ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:9146` |
| 0.2% | 1.1ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1606` |
| 0.2% | 1.1ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.2% | 1.1ms | 0.1% | 588us | `sessionRecordPath` | `<project>/.claude/tools/aidlc-record-core.ts:594` |
| 0.2% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4729` |
| 0.2% | 1.1ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4403` |
| 0.2% | 1.1ms | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1528` |
| 0.2% | 1.1ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1857` |
| 0.2% | 1.1ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:9104` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.2% | 1.1ms | 0.0% | 0us | `async run` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1713` |
| 0.1% | 909us | 0.1% | 909us | `async showKeptLines` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1730` |
| 0.1% | 909us | 0.0% | 0us | `async showKeptLines` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1737` |
| 0.1% | 801us | 0.0% | 0us | `node:os` | `node:os:126` |
| 0.1% | 801us | 0.1% | 801us | `bound` | `node:os:123` |
| 0.1% | 688us | 0.1% | 688us | `resolveProjectDirFromHook` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 688us | 0.0% | 0us | `async run` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1705` |
| 0.1% | 683us | 0.1% | 683us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 681us | 0.0% | 0us | `harnessDir` | `<project>/.claude/tools/aidlc-lib.ts:918` |
| 0.1% | 681us | 0.0% | 0us | `runEngineNextDirective` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1491` |
| 0.1% | 681us | 0.0% | 0us | `deriveHarnessDir` | `<project>/.claude/tools/aidlc-lib.ts:900` |
| 0.1% | 681us | 0.1% | 681us | `basename` | `[native code]` |
| 0.1% | 681us | 0.0% | 0us | `bound basename` | `[native code]` |
| 0.1% | 676us | 0.0% | 0us | `isPendingDecisionStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:961` |
| 0.1% | 676us | 0.1% | 676us | `(anonymous)` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.1% | 676us | 0.0% | 0us | `find` | `[native code]` |
| 0.1% | 670us | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9810` |
| 0.1% | 670us | 0.0% | 0us | `composeGateOpen` | `<project>/.claude/tools/aidlc-lib.ts:29991` |
| 0.1% | 670us | 0.1% | 670us | `projectStateForDigest` | `<project>/.claude/tools/aidlc-record-core.ts:2192` |
| 0.1% | 668us | 0.1% | 668us | `composeGateOpen` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 663us | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1758` |
| 0.1% | 663us | 0.0% | 0us | `writeHookStatusFile` | `<project>/.claude/tools/aidlc-lib.ts:38209` |
| 0.1% | 650us | 0.1% | 650us | `isPendingQuestionStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.1% | 650us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.1% | 650us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.1% | 650us | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.1% | 650us | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2178` |
| 0.1% | 650us | 0.0% | 0us | `internal:primordials` | `internal:primordials:54` |
| 0.1% | 650us | 0.1% | 650us | `internal:shared` | `internal:shared:66` |
| 0.1% | 650us | 0.1% | 650us | `createSafeIterator` | `internal:primordials` |
| 0.1% | 649us | 0.1% | 649us | `trim` | `[native code]` |
| 0.1% | 649us | 0.0% | 0us | `async run` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1715` |
| 0.1% | 649us | 0.0% | 0us | `selectedRecordIsFinished` | `<project>/.claude/tools/aidlc-lib.ts:7557` |
| 0.1% | 645us | 0.0% | 0us | `openDecisionMenu` | `<project>/.claude/tools/aidlc-lib.ts:14785` |
| 0.1% | 645us | 0.0% | 0us | `readAuditShardTexts` | `<project>/.claude/tools/aidlc-record-core.ts:2700` |
| 0.1% | 645us | 0.1% | 645us | `readAppendOnlyFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 645us | 0.0% | 0us | `readAllAuditShards` | `<project>/.claude/tools/aidlc-lib.ts:14971` |
| 0.1% | 645us | 0.0% | 0us | `openDecisionBlock` | `<project>/.claude/tools/aidlc-lib.ts:14774` |
| 0.1% | 645us | 0.0% | 0us | `isPendingDecisionStop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:971` |
| 0.1% | 643us | 0.0% | 0us | `listIntents` | `<project>/.claude/tools/aidlc-record-core.ts:505` |
| 0.1% | 643us | 0.0% | 0us | `activeIntent` | `<project>/.claude/tools/aidlc-record-core.ts:116` |
| 0.1% | 643us | 0.1% | 643us | `readActiveIntentCursor` | `<project>/.claude/tools/aidlc-record-core.ts:71` |
| 0.1% | 642us | 0.0% | 0us | `loadPosixGateApi` | `<project>/.claude/tools/aidlc-locks.ts:694` |
| 0.1% | 642us | 0.0% | 0us | `tryAcquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:860` |
| 0.1% | 642us | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1380` |
| 0.1% | 642us | 0.0% | 0us | `acquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:882` |
| 0.1% | 642us | 0.1% | 642us | `posixGateLibraryCandidates` | `<project>/.claude/tools/aidlc-locks.ts:671` |
| 0.1% | 636us | 0.1% | 636us | `internal:streams/readable` | `internal:streams/readable:170` |
| 0.1% | 636us | 0.0% | 0us | `node:zlib` | `node:zlib:162` |
| 0.1% | 633us | 0.0% | 0us | `sort` | `[native code]` |
| 0.1% | 633us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:417` |
| 0.1% | 633us | 0.1% | 633us | `localeCompare` | `[native code]` |
| 0.1% | 628us | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.claude/tools/aidlc-lib.ts:8993` |
| 0.1% | 628us | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:9103` |
| 0.1% | 628us | 0.1% | 628us | `parseActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 628us | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9019` |
| 0.1% | 618us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4698` |
| 0.1% | 618us | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.claude/tools/aidlc.ts:3979` |
| 0.1% | 617us | 0.1% | 617us | `resolveEngine` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 613us | 0.1% | 613us | `pluginCommandHead` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 613us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4526` |
| 0.1% | 606us | 0.1% | 606us | `existsSync` | `[native code]` |
| 0.1% | 606us | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:1774` |
| 0.1% | 606us | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.1% | 595us | 0.0% | 0us | `resolveNoun` | `<project>/.claude/tools/aidlc.ts:2324` |
| 0.1% | 595us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3928` |
| 0.1% | 595us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4693` |
| 0.1% | 595us | 0.1% | 595us | `(anonymous)` | `<project>/.claude/tools/aidlc.ts:2326` |
| 0.1% | 595us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3968` |
| 0.1% | 594us | 0.1% | 594us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 594us | 0.0% | 0us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts:4185` |
| 0.1% | 594us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4560` |
| 0.1% | 593us | 0.0% | 0us | `writeOwnerStamp` | `<project>/.claude/tools/aidlc-locks.ts:970` |
| 0.1% | 593us | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1385` |
| 0.1% | 593us | 0.1% | 593us | `stringify` | `[native code]` |
| 0.1% | 593us | 0.1% | 593us | `node:fs/promises` | `node:fs/promises:132` |
| 0.1% | 593us | 0.0% | 0us | `tryCreateOwnerStampedDir` | `<project>/.claude/tools/aidlc-locks.ts:1233` |
| 0.1% | 591us | 0.0% | 0us | `map` | `[native code]` |
| 0.1% | 591us | 0.1% | 591us | `(anonymous)` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.1% | 591us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:207` |
| 0.1% | 589us | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.1% | 589us | 0.1% | 589us | `isEmpty` | `internal:fixed_queue` |
| 0.1% | 589us | 0.1% | 589us | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 588us | 0.0% | 0us | `recordHookTrace` | `<project>/.claude/tools/aidlc-lib.ts:38352` |
| 0.1% | 588us | 0.0% | 0us | `docsRoot` | `<project>/.claude/tools/aidlc-record-core.ts:161` |
| 0.1% | 588us | 0.0% | 0us | `engineDir` | `<project>/.claude/tools/aidlc-record-core.ts:206` |
| 0.1% | 588us | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:660` |
| 0.1% | 588us | 0.0% | 0us | `hooksHealthDir` | `<project>/.claude/tools/aidlc-lib.ts:27491` |
| 0.1% | 588us | 0.0% | 0us | `resolveRecordDir` | `<project>/.claude/tools/aidlc-record-core.ts:145` |
| 0.1% | 588us | 0.0% | 0us | `sessionBindingPath` | `<project>/.claude/tools/aidlc-record-core.ts:638` |
| 0.1% | 585us | 0.1% | 585us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1422` |
| 0.1% | 583us | 0.1% | 583us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 583us | 0.0% | 0us | `readIntentRegistry` | `<project>/.claude/tools/aidlc-record-core.ts:353` |
| 0.1% | 583us | 0.0% | 0us | `listIntents` | `<project>/.claude/tools/aidlc-record-core.ts:500` |
| 0.1% | 581us | 0.1% | 581us | `join` | `[native code]` |
| 0.1% | 581us | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4391` |
| 0.1% | 581us | 0.0% | 0us | `resolveHookPath` | `<project>/.claude/tools/aidlc.ts:1399` |
| 0.1% | 581us | 0.0% | 0us | `packagedHarnessRoot` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1204` |
| 0.1% | 581us | 0.0% | 0us | `packagedHookPath` | `<project>/.claude/tools/aidlc.ts:1363` |
| 0.1% | 581us | 0.0% | 0us | `bound join` | `[native code]` |
| 0.1% | 567us | 0.0% | 0us | `node:crypto` | `node:crypto:189` |
| 0.1% | 567us | 0.1% | 567us | `deprecate` | `internal:util/deprecate` |
| 0.1% | 562us | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4399` |
| 0.1% | 562us | 0.1% | 562us | `settleClaudeTurnsFirst` | `<project>/.claude/tools/aidlc-claude-turn-pending.ts:49` |
| 0.1% | 562us | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3635` |
| 0.1% | 562us | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3611` |
| 0.1% | 559us | 0.1% | 559us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 557us | 0.0% | 0us | `helperSessionPath` | `<project>/.claude/tools/aidlc-record-core.ts:991` |
| 0.1% | 557us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.claude/tools/aidlc-lib.ts:7499` |
| 0.1% | 557us | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1599` |
| 0.1% | 557us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.1% | 557us | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:996` |
| 0.1% | 557us | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1527` |
| 0.1% | 557us | 0.0% | 0us | `realFolderChain` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1448` |
| 0.1% | 554us | 0.0% | 0us | `activeDirectiveMarkerPath` | `<project>/.claude/tools/aidlc-lib.ts:8690` |
| 0.1% | 554us | 0.1% | 554us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:664` |
| 0.1% | 554us | 0.0% | 0us | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts:2012` |
| 0.1% | 554us | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9809` |
| 0.1% | 554us | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:8627` |
| 0.1% | 553us | 0.1% | 553us | `projectStateForDigest` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 553us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts:9874` |
| 0.1% | 550us | 0.1% | 550us | `existsSync` | `node:fs` |
| 0.1% | 550us | 0.0% | 0us | `harnessIdentity` | `<project>/.claude/tools/aidlc-runtime-paths.ts:359` |
| 0.1% | 550us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:422` |
| 0.1% | 545us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.claude/tools/aidlc-lib.ts:7518` |
| 0.1% | 545us | 0.1% | 545us | `delegatedWorktreeIntent` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.1% | 545us | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1838` |
| 0.1% | 540us | 0.0% | 0us | `async launcherGate` | `<project>/.claude/tools/aidlc.ts:4782` |
| 0.1% | 540us | 0.0% | 0us | `startDispatcher` | `<project>/.claude/tools/aidlc.ts:4765` |
| 0.1% | 540us | 0.1% | 540us | `async launcherGate` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 540us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc.ts:4745` |
| 0.1% | 540us | 0.0% | 0us | `run` | `<project>/.claude/tools/aidlc.ts:4789` |
| 0.1% | 539us | 0.1% | 539us | `auditLockDir` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 539us | 0.0% | 0us | `acquireAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1838` |
| 0.1% | 534us | 0.0% | 0us | `Stream` | `internal:streams/legacy:4` |
| 0.1% | 534us | 0.1% | 534us | `EventEmitter` | `node:events` |
| 0.1% | 534us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.1% | 534us | 0.0% | 0us | `Readable` | `internal:streams/readable:161` |
| 0.1% | 530us | 0.1% | 530us | `freeze` | `[native code]` |
| 0.1% | 530us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-lib.ts:2369` |
| 0.1% | 523us | 0.0% | 0us | `node:zlib` | `node:zlib:589` |
| 0.1% | 523us | 0.1% | 523us | `defineProperty` | `[native code]` |
| 0.1% | 506us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.1% | 506us | 0.1% | 506us | `internal:streams/utils` | `internal:streams/utils:2` |

## Function Details

### `spawnSync`
`[native code]` | Self: 73.4% (345.7ms) | Total: 73.4% (345.7ms) | Samples: 538

**Called by:**
- `runEngineNextDirective` (538)

### `(module)`
`<project>/.claude/tools/aidlc-markdown.ts:527` | Self: 7.0% (33.2ms) | Total: 7.0% (33.2ms) | Samples: 1

### `internal:streams/operators`
`internal:streams/operators:110` | Self: 5.2% (24.8ms) | Total: 5.2% (24.8ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `anonymous`
`[native code]` | Self: 3.7% (17.6ms) | Total: 25.8% (121.5ms) | Samples: 8

**Called by:**
- `internal:streams/duplex` (6)
- `internal:streams/transform` (6)
- `node:crypto` (6)
- `internal:streams/lazy_transform` (6)
- `get ReadStream` (4)
- `internal:fs/streams` (3)
- `internal:streams/readable` (2)
- `node:fs` (2)
- `internal:errors` (1)
- `node:zlib` (1)
- `node:stream` (1)
- `node:child_process` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:validators` (1)
- `node:events` (1)
- `internal:streams/destroy` (1)

**Calls:**
- `internal:streams/transform` (6)
- `internal:streams/duplex` (6)
- `internal:streams/lazy_transform` (6)
- `internal:fs/streams` (3)
- `internal:streams/readable` (2)
- `internal:errors` (1)
- `internal:streams/readable` (1)
- `internal:shared` (1)
- `node:stream` (1)
- `internal:streams/utils` (1)
- `node:fs/promises` (1)
- `internal:stream` (1)
- `internal:primordials` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:streams/operators` (1)
- `internal:validators` (1)
- `node:events` (1)
- `internal:streams/destroy` (1)

### `realpathSync`
`[native code]` | Self: 1.3% (6.5ms) | Total: 2.7% (13.0ms) | Samples: 1

**Called by:**
- `realpathSync` (1)
- `canonicalPolicyPath` (1)

**Calls:**
- `realpathSync` (1)

### `rmSync`
`[native code]` | Self: 1.3% (6.1ms) | Total: 1.3% (6.1ms) | Samples: 5

**Called by:**
- `releaseOwnerStampedLock` (5)

### `filter`
`[native code]` | Self: 0.6% (2.9ms) | Total: 0.7% (3.5ms) | Samples: 1

**Called by:**
- `(module)` (1)
- `resolveNoun` (1)

**Calls:**
- `(anonymous)` (1)

### `recordHookTrace`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.5% (2.6ms) | Total: 0.5% (2.6ms) | Samples: 1

**Called by:**
- `async stop` (1)

### `split`
`[native code]` | Self: 0.2% (1.1ms) | Total: 0.2% (1.1ms) | Samples: 2

**Called by:**
- `realFolderChain` (1)
- `refuseUnpinnedMajorSkew` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts` | Self: 0.2% (1.1ms) | Total: 0.2% (1.1ms) | Samples: 2

**Called by:**
- `async stop` (2)

### `async showKeptLines`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1730` | Self: 0.1% (909us) | Total: 0.1% (909us) | Samples: 1

**Called by:**
- `async showKeptLines` (1)

### `bound`
`node:os:123` | Self: 0.1% (801us) | Total: 0.1% (801us) | Samples: 1

**Called by:**
- `node:os` (1)

### `resolveProjectDirFromHook`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (688us) | Total: 0.1% (688us) | Samples: 1

**Called by:**
- `async run` (1)

### `transactActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (683us) | Total: 0.1% (683us) | Samples: 1

**Called by:**
- `async stop` (1)

### `basename`
`[native code]` | Self: 0.1% (681us) | Total: 0.1% (681us) | Samples: 1

**Called by:**
- `bound basename` (1)

### `(anonymous)`
`<project>/.claude/hooks/aidlc-continue-workflow.ts` | Self: 0.1% (676us) | Total: 0.1% (676us) | Samples: 1

**Called by:**
- `find` (1)

### `projectStateForDigest`
`<project>/.claude/tools/aidlc-record-core.ts:2192` | Self: 0.1% (670us) | Total: 0.1% (670us) | Samples: 1

**Called by:**
- `stateDigest` (1)

### `composeGateOpen`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (668us) | Total: 0.1% (668us) | Samples: 1

**Called by:**
- `isPendingComposeStop` (1)

### `openSync`
`[native code]` | Self: 0.1% (663us) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `writeHookStatusFile` (1)
- `openSync` (1)

**Calls:**
- `openSync` (1)

### `createSafeIterator`
`internal:primordials` | Self: 0.1% (650us) | Total: 0.1% (650us) | Samples: 1

**Called by:**
- `internal:primordials` (1)

### `internal:shared`
`internal:shared:66` | Self: 0.1% (650us) | Total: 0.1% (650us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `isPendingQuestionStop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts` | Self: 0.1% (650us) | Total: 0.1% (650us) | Samples: 1

**Called by:**
- `async stop` (1)

### `trim`
`[native code]` | Self: 0.1% (649us) | Total: 0.1% (649us) | Samples: 1

**Called by:**
- `selectedRecordIsFinished` (1)

### `readAppendOnlyFileNoFollowOrThrow`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (645us) | Total: 0.1% (645us) | Samples: 1

**Called by:**
- `readAuditShardTexts` (1)

### `readActiveIntentCursor`
`<project>/.claude/tools/aidlc-record-core.ts:71` | Self: 0.1% (643us) | Total: 0.1% (643us) | Samples: 1

**Called by:**
- `activeIntent` (1)

### `posixGateLibraryCandidates`
`<project>/.claude/tools/aidlc-locks.ts:671` | Self: 0.1% (642us) | Total: 0.1% (642us) | Samples: 1

**Called by:**
- `loadPosixGateApi` (1)

### `internal:streams/readable`
`internal:streams/readable:170` | Self: 0.1% (636us) | Total: 0.1% (636us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `(anonymous)`
`[native code]` | Self: 0.1% (636us) | Total: 0.7% (3.4ms) | Samples: 1

**Called by:**
- `async stop` (5)
- `node:zlib` (1)

**Calls:**
- `get ReadStream` (4)
- `ReadStream` (1)

### `localeCompare`
`[native code]` | Self: 0.1% (633us) | Total: 0.1% (633us) | Samples: 1

**Called by:**
- `sort` (1)

### `parseActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (628us) | Total: 0.1% (628us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `resolveEngine`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (617us) | Total: 0.1% (617us) | Samples: 1

**Called by:**
- `resolveActionFrom` (1)

### `pluginCommandHead`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (613us) | Total: 0.1% (613us) | Samples: 1

**Called by:**
- `async main` (1)

### `existsSync`
`[native code]` | Self: 0.1% (606us) | Total: 0.1% (606us) | Samples: 1

**Called by:**
- `existsSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc.ts:2326` | Self: 0.1% (595us) | Total: 0.1% (595us) | Samples: 1

**Called by:**
- `filter` (1)

### `async publicCommandGrammarError`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (594us) | Total: 0.1% (594us) | Samples: 1

**Called by:**
- `async publicCommandGrammarError` (1)

### `stringify`
`[native code]` | Self: 0.1% (593us) | Total: 0.1% (593us) | Samples: 1

**Called by:**
- `writeOwnerStamp` (1)

### `node:fs/promises`
`node:fs/promises:132` | Self: 0.1% (593us) | Total: 0.1% (593us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-doctor-bundle.ts` | Self: 0.1% (591us) | Total: 0.1% (591us) | Samples: 1

**Called by:**
- `map` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (589us) | Total: 0.1% (589us) | Samples: 1

**Called by:**
- `async main` (1)

### `isEmpty`
`internal:fixed_queue` | Self: 0.1% (589us) | Total: 0.1% (589us) | Samples: 1

**Called by:**
- `processTicksAndRejections` (1)

### `sessionRecordPath`
`<project>/.claude/tools/aidlc-record-core.ts:594` | Self: 0.1% (588us) | Total: 0.2% (1.1ms) | Samples: 1

**Called by:**
- `helperSessionPath` (1)
- `sessionBindingPath` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `releaseReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1422` | Self: 0.1% (585us) | Total: 0.1% (585us) | Samples: 1

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)

### `readListedIntents`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (583us) | Total: 0.1% (583us) | Samples: 1

**Called by:**
- `readIntentRegistry` (1)

### `join`
`[native code]` | Self: 0.1% (581us) | Total: 0.1% (581us) | Samples: 1

**Called by:**
- `bound join` (1)

### `deprecate`
`internal:util/deprecate` | Self: 0.1% (567us) | Total: 0.1% (567us) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `settleClaudeTurnsFirst`
`<project>/.claude/tools/aidlc-claude-turn-pending.ts:49` | Self: 0.1% (562us) | Total: 0.1% (562us) | Samples: 1

**Called by:**
- `async execute` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (559us) | Total: 0.1% (559us) | Samples: 1

**Called by:**
- `transactActiveDirectiveTarget` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:664` | Self: 0.1% (554us) | Total: 0.1% (554us) | Samples: 1

**Called by:**
- `resolveChat` (1)

### `projectStateForDigest`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (553us) | Total: 0.1% (553us) | Samples: 1

**Called by:**
- `stateDigest` (1)

### `existsSync`
`node:fs` | Self: 0.1% (550us) | Total: 0.1% (550us) | Samples: 1

**Called by:**
- `harnessIdentity` (1)

### `delegatedWorktreeIntent`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.1% (545us) | Total: 0.1% (545us) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (1)

### `async launcherGate`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (540us) | Total: 0.1% (540us) | Samples: 1

**Called by:**
- `async launcherGate` (1)

### `auditLockDir`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (539us) | Total: 0.1% (539us) | Samples: 1

**Called by:**
- `acquireAuditLock` (1)

### `EventEmitter`
`node:events` | Self: 0.1% (534us) | Total: 0.1% (534us) | Samples: 1

**Called by:**
- `Stream` (1)

### `freeze`
`[native code]` | Self: 0.1% (530us) | Total: 0.1% (530us) | Samples: 1

**Called by:**
- `(module)` (1)

### `defineProperty`
`[native code]` | Self: 0.1% (523us) | Total: 0.1% (523us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `internal:streams/utils`
`internal:streams/utils:2` | Self: 0.1% (506us) | Total: 0.1% (506us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 0.7% (3.6ms) | Samples: 0

**Called by:**
- `isPendingSubagentStop` (1)

**Calls:**
- `releaseAuditLock` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2240` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `isPendingComposeStop` (2)

### `internal:primordials`
`internal:primordials:54` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `createSafeIterator` (1)

### `workspaceEnginePath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `sessionRecordPath` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `dispatcherProjectDirFrom`
`<project>/.claude/tools/aidlc.ts:3868` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)
- `async dispatchPinnedVersion` (1)

**Calls:**
- `ourFlagLimit` (2)

### `resolveRecordDir`
`<project>/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `docsRoot` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (2)

**Calls:**
- `releaseReapClaim` (1)
- `releaseReapClaim` (1)

### `node:zlib`
`node:zlib:162` | Self: 0.0% (0us) | Total: 0.1% (636us) | Samples: 0

**Calls:**
- `(anonymous)` (1)

### `hooksHealthDir`
`<project>/.claude/tools/aidlc-lib.ts:27491` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `recordHookTrace` (1)

**Calls:**
- `engineDir` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:660` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `sessionBindingPath` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `existsSync` (1)

### `run`
`<project>/.claude/tools/aidlc.ts:4789` | Self: 0.0% (0us) | Total: 0.1% (540us) | Samples: 0

**Called by:**
- `startDispatcher` (1)

**Calls:**
- `async launcherGate` (1)

### `listIntents`
`<project>/.claude/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.1% (583us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2288` | Self: 0.0% (0us) | Total: 0.6% (3.2ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `recordHookTrace` (1)
- `recordHookTrace` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.1% (506us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1661` | Self: 0.0% (0us) | Total: 0.4% (1.9ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (3)

**Calls:**
- `releaseReapClaim` (3)

### `async run`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1705` | Self: 0.0% (0us) | Total: 0.1% (688us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveProjectDirFromHook` (1)

### `openDecisionMenu`
`<project>/.claude/tools/aidlc-lib.ts:14785` | Self: 0.0% (0us) | Total: 0.1% (645us) | Samples: 0

**Called by:**
- `openDecisionBlock` (1)

**Calls:**
- `readAllAuditShards` (1)

### `transactActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:9087` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `async stop` (3)

**Calls:**
- `acquireOwnerStampedLockFor` (3)

### `activeIntent`
`<project>/.claude/tools/aidlc-record-core.ts:116` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readActiveIntentCursor` (1)

### `async runHook`
`<project>/.claude/tools/aidlc.ts:2997` | Self: 0.0% (0us) | Total: 79.2% (373.4ms) | Samples: 0

**Calls:**
- `async runHookModule` (575)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `resolveActionFrom`
`<project>/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.6% (2.9ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (5)

**Calls:**
- `resolveEngine` (4)
- `resolveEngine` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (633us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (589us) | Samples: 0

**Calls:**
- `isEmpty` (1)

### `acquireOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLockFor` (2)

### `refuseUnpinnedMajorSkew`
`<project>/.claude/tools/aidlc.ts:3979` | Self: 0.0% (0us) | Total: 0.1% (618us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `split` (1)

### `transactActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:9146` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async stop` (1)
- `async stop` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (2)

### `packagedHookPath`
`<project>/.claude/tools/aidlc.ts:1363` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `packagedHarnessRoot` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `helperSessionRoot` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2254` | Self: 0.0% (0us) | Total: 1.1% (5.5ms) | Samples: 0

**Called by:**
- `async stop` (4)

**Calls:**
- `isPendingSubagentStop` (4)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1380` | Self: 0.0% (0us) | Total: 0.1% (642us) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `acquireNativeGateMutex` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2012` | Self: 0.0% (0us) | Total: 0.1% (554us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `readActiveDirectiveMarker` (1)

### `Readable`
`internal:streams/readable:161` | Self: 0.0% (0us) | Total: 0.1% (534us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `Stream` (1)

### `readAllAuditShards`
`<project>/.claude/tools/aidlc-lib.ts:14971` | Self: 0.0% (0us) | Total: 0.1% (645us) | Samples: 0

**Called by:**
- `openDecisionMenu` (1)

**Calls:**
- `readAuditShardTexts` (1)

### `tryAcquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:860` | Self: 0.0% (0us) | Total: 0.1% (642us) | Samples: 0

**Called by:**
- `acquireNativeGateMutex` (1)

**Calls:**
- `loadPosixGateApi` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4693` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Calls:**
- `async dispatchPinnedVersion` (1)

### `acquireOwnerStampedLockFor`
`<project>/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 0.6% (3.2ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (3)
- `acquireOwnerStampedLock` (2)

**Calls:**
- `create` (3)
- `create` (2)

### `async main`
`<project>/.claude/tools/aidlc.ts:4526` | Self: 0.0% (0us) | Total: 0.1% (613us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `pluginCommandHead` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `selectedRecordIsFinished`
`<project>/.claude/tools/aidlc-lib.ts:7557` | Self: 0.0% (0us) | Total: 0.1% (649us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `trim` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `async withRoutePolicy` (1)
- `async withRoutePolicy` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts:9874` | Self: 0.0% (0us) | Total: 0.1% (553us) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `stateDigest` (1)

### `async run`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1713` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `enterHookWorkflow` (1)
- `enterHookWorkflow` (1)

### `(module)`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:207` | Self: 0.0% (0us) | Total: 0.1% (591us) | Samples: 0

**Calls:**
- `map` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 1.8% (8.8ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `tryCreateOwnerStampedDir`
`<project>/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 0.1% (593us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `writeOwnerStamp` (1)

### `releaseOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 1.3% (6.1ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (4)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `rmSync` (5)

### `async main`
`<project>/.claude/tools/aidlc.ts:4560` | Self: 0.0% (0us) | Total: 0.1% (594us) | Samples: 0

**Calls:**
- `async publicCommandGrammarError` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2006` | Self: 0.0% (0us) | Total: 73.5% (346.4ms) | Samples: 0

**Called by:**
- `async stop` (539)

**Calls:**
- `runEngineNextDirective` (538)
- `runEngineNextDirective` (1)

### `resolveNoun`
`<project>/.claude/tools/aidlc.ts:2330` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `resolveEngine` (3)

**Calls:**
- `handleRouteOnly` (3)

### `readIntentRegistry`
`<project>/.claude/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.1% (583us) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readListedIntents` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 5.2% (24.8ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.1% (554us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `activeDirectiveMarkerPath` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2348` | Self: 0.0% (0us) | Total: 78.7% (370.9ms) | Samples: 0

**Called by:**
- `async run` (571)

**Calls:**
- `async stop` (539)
- `async stop` (8)
- `async stop` (5)
- `async stop` (4)
- `async stop` (3)
- `async stop` (2)
- `async stop` (2)
- `async stop` (2)
- `async stop` (2)
- `async stop` (1)
- `async stop` (1)
- `async stop` (1)
- `async stop` (1)

### `Stream`
`internal:streams/legacy:4` | Self: 0.0% (0us) | Total: 0.1% (534us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `EventEmitter` (1)

### `writeOwnerStamp`
`<project>/.claude/tools/aidlc-locks.ts:970` | Self: 0.0% (0us) | Total: 0.1% (593us) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `stringify` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveHookPath`
`<project>/.claude/tools/aidlc.ts:1399` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `handleRouteOnly` (1)

**Calls:**
- `packagedHookPath` (1)

### `isPendingComposeStop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1003` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `composeGateOpen` (1)
- `composeGateOpen` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1758` | Self: 0.0% (0us) | Total: 0.1% (663us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `writeHookStatusFile` (1)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 1.3% (6.5ms) | Samples: 0

**Called by:**
- `async projectMachineOverlapError` (1)

**Calls:**
- `policyPathWithin` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `readSessionBinding` (1)
- `readSessionBinding` (1)

### `stateDigest`
`<project>/.claude/tools/aidlc-record-core.ts:2226` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)
- `(anonymous)` (1)

**Calls:**
- `projectStateForDigest` (1)
- `projectStateForDigest` (1)

### `deriveHarnessDir`
`<project>/.claude/tools/aidlc-lib.ts:900` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `harnessDir` (1)

**Calls:**
- `bound basename` (1)

### `async run`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1716` | Self: 0.0% (0us) | Total: 78.7% (370.9ms) | Samples: 0

**Called by:**
- `async run` (571)

**Calls:**
- `async stop` (571)

### `helperSessionPath`
`<project>/.claude/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `enterHookWorkflow`
`<project>/.claude/tools/aidlc-lib.ts:7499` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveChat` (1)

### `async showKeptLines`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1737` | Self: 0.0% (0us) | Total: 0.1% (909us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `async showKeptLines` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 1.1% (5.4ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1838` | Self: 0.0% (0us) | Total: 0.1% (545us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2192` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `isPendingDecisionStop` (1)
- `isPendingDecisionStop` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3968` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async dispatchPinnedVersion` (1)

### `async runHookModule`
`<project>/.claude/tools/aidlc.ts:3024` | Self: 0.0% (0us) | Total: 79.2% (373.4ms) | Samples: 0

**Called by:**
- `async runHookModule` (575)

**Calls:**
- `async run` (575)

### `withAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `isPendingSubagentStop` (3)

**Calls:**
- `acquireAuditLock` (2)
- `acquireAuditLock` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1599` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `realFolderChain` (1)

### `node:zlib`
`node:zlib:589` | Self: 0.0% (0us) | Total: 0.1% (523us) | Samples: 0

**Calls:**
- `defineProperty` (1)

### `async publicCommandGrammarError`
`<project>/.claude/tools/aidlc.ts:4185` | Self: 0.0% (0us) | Total: 0.1% (594us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async publicCommandGrammarError` (1)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9810` | Self: 0.0% (0us) | Total: 0.1% (670us) | Samples: 0

**Called by:**
- `composeGateOpen` (1)

**Calls:**
- `stateDigest` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `releaseAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.7% (3.6ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `releaseAuditReceipt` (1)

### `isPendingDecisionStop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:961` | Self: 0.0% (0us) | Total: 0.1% (676us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `find` (1)

### `packagedHarnessRoot`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1204` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `packagedHookPath` (1)

**Calls:**
- `bound join` (1)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.1% (593us) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1774` | Self: 0.0% (0us) | Total: 0.1% (606us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `existsSync` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 0.4% (2.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (4)

**Calls:**
- `anonymous` (4)

### `isPendingSubagentStop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1035` | Self: 0.0% (0us) | Total: 1.1% (5.5ms) | Samples: 0

**Called by:**
- `async stop` (4)

**Calls:**
- `withAuditLock` (3)
- `withAuditLock` (1)

### `composeGateOpen`
`<project>/.claude/tools/aidlc-lib.ts:29991` | Self: 0.0% (0us) | Total: 0.1% (670us) | Samples: 0

**Called by:**
- `isPendingComposeStop` (1)

**Calls:**
- `readActiveDirectiveMarker` (1)

### `realFolderChain`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1448` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `ensureWorkspaceEngineFolder` (1)

**Calls:**
- `split` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `writeHookStatusFile`
`<project>/.claude/tools/aidlc-lib.ts:38209` | Self: 0.0% (0us) | Total: 0.1% (663us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `openSync` (1)

### `docsRoot`
`<project>/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `engineDir` (1)

**Calls:**
- `resolveRecordDir` (1)

### `resolveActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `transactActiveDirective` (2)

**Calls:**
- `listIntents` (1)
- `listIntents` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `sessionBindingPath`
`<project>/.claude/tools/aidlc-record-core.ts:638` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `readSessionBinding` (1)

**Calls:**
- `sessionRecordPath` (1)

### `(module)`
`<project>/.claude/tools/aidlc-command.ts:21` | Self: 0.0% (0us) | Total: 0.6% (2.9ms) | Samples: 0

**Calls:**
- `filter` (1)

### `bound basename`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `deriveHarnessDir` (1)

**Calls:**
- `basename` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.8% (4.0ms) | Samples: 0

**Calls:**
- `anonymous` (6)

### `recordHookTrace`
`<project>/.claude/tools/aidlc-lib.ts:38352` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `hooksHealthDir` (1)

### `node:crypto`
`node:crypto:189` | Self: 0.0% (0us) | Total: 0.1% (567us) | Samples: 0

**Calls:**
- `deprecate` (1)

### `loadPosixGateApi`
`<project>/.claude/tools/aidlc-locks.ts:694` | Self: 0.0% (0us) | Total: 0.1% (642us) | Samples: 0

**Called by:**
- `tryAcquireNativeGateMutex` (1)

**Calls:**
- `posixGateLibraryCandidates` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.1% (557us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `canonicalPolicyPath`
`<project>/.claude/tools/aidlc-install-paths.ts:74` | Self: 0.0% (0us) | Total: 1.3% (6.5ms) | Samples: 0

**Called by:**
- `policyPathWithin` (1)

**Calls:**
- `realpathSync` (1)

### `activeDirectiveMarkerPath`
`<project>/.claude/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.1% (554us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `harnessDir`
`<project>/.claude/tools/aidlc-lib.ts:918` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `runEngineNextDirective` (1)

**Calls:**
- `deriveHarnessDir` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveEngine`
`<project>/.claude/tools/aidlc.ts:2368` | Self: 0.0% (0us) | Total: 0.5% (2.3ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (4)

**Calls:**
- `resolveNoun` (3)
- `resolveNoun` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)
- `resolveRecordDir` (1)

**Calls:**
- `resolveChat` (2)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 5.2% (24.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:os`
`node:os:126` | Self: 0.0% (0us) | Total: 0.1% (801us) | Samples: 0

**Calls:**
- `bound` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.claude/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.1% (628us) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.1% (633us) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `sort` (1)

### `releaseAuditReceipt`
`<project>/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.7% (3.6ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)

### `async launcherGate`
`<project>/.claude/tools/aidlc.ts:4782` | Self: 0.0% (0us) | Total: 0.1% (540us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `async launcherGate` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `async main` (3)

**Calls:**
- `ourFlagLimit` (3)

### `acquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:882` | Self: 0.0% (0us) | Total: 0.1% (642us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `tryAcquireNativeGateMutex` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (0us) | Total: 0.1% (550us) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `harnessIdentity` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (591us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `(anonymous)` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1940` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `async stop` (3)

**Calls:**
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirective` (1)

### `isPendingDecisionStop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:971` | Self: 0.0% (0us) | Total: 0.1% (645us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `openDecisionBlock` (1)

### `(module)`
`<project>/.claude/tools/aidlc-lib.ts:2369` | Self: 0.0% (0us) | Total: 0.1% (530us) | Samples: 0

**Calls:**
- `freeze` (1)

### `runEngineNextDirective`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1509` | Self: 0.0% (0us) | Total: 73.4% (345.7ms) | Samples: 0

**Called by:**
- `async stop` (538)

**Calls:**
- `spawnSync` (538)

### `resolveHookPath`
`<project>/.claude/tools/aidlc.ts:1390` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `handleRouteOnly` (2)

**Calls:**
- `discoverProjectHarnesses` (1)
- `discoverProjectHarnesses` (1)

### `acquireAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1838` | Self: 0.0% (0us) | Total: 0.1% (539us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `auditLockDir` (1)

### `(module)`
`<project>/.claude/tools/aidlc.ts:4745` | Self: 0.0% (0us) | Total: 0.1% (540us) | Samples: 0

**Calls:**
- `startDispatcher` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.7% (3.6ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `async run`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1719` | Self: 0.0% (0us) | Total: 79.4% (374.3ms) | Samples: 0

**Called by:**
- `async runHookModule` (575)

**Calls:**
- `async run` (571)
- `async run` (2)
- `async run` (1)
- `async showKeptLines` (1)
- `async run` (1)

### `harnessIdentity`
`<project>/.claude/tools/aidlc-runtime-paths.ts:359` | Self: 0.0% (0us) | Total: 0.1% (550us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `existsSync` (1)

### `runEngineNextDirective`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1491` | Self: 0.0% (0us) | Total: 0.1% (681us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `harnessDir` (1)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4391` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `dispatcherProjectDirFrom` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.claude/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 0.1% (628us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `parseActiveDirectiveMarker` (1)

### `find`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (676us) | Samples: 0

**Called by:**
- `isPendingDecisionStop` (1)

**Calls:**
- `(anonymous)` (1)

### `async run`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1715` | Self: 0.0% (0us) | Total: 0.1% (649us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `selectedRecordIsFinished` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3611` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `settleClaudeTurnsFirst` (1)

### `releaseReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.5% (2.5ms) | Samples: 0

**Called by:**
- `create` (3)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `releaseOwnerStampedLock` (4)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1939` | Self: 0.0% (0us) | Total: 1.0% (4.9ms) | Samples: 0

**Called by:**
- `async stop` (8)

**Calls:**
- `transactActiveDirectiveTarget` (3)
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirective` (1)
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirectiveTarget` (1)

### `resolveActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:8627` | Self: 0.0% (0us) | Total: 0.1% (554us) | Samples: 0

**Called by:**
- `activeDirectiveMarkerPath` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `packagedHarnessRoot` (1)

**Calls:**
- `join` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 0.1% (562us) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `enterHookWorkflow`
`<project>/.claude/tools/aidlc-lib.ts:7518` | Self: 0.0% (0us) | Total: 0.1% (545us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:2178` | Self: 0.0% (0us) | Total: 0.1% (650us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `isPendingQuestionStop` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4698` | Self: 0.0% (0us) | Total: 0.1% (618us) | Samples: 0

**Calls:**
- `refuseUnpinnedMajorSkew` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (2)

### `readAuditShardTexts`
`<project>/.claude/tools/aidlc-record-core.ts:2700` | Self: 0.0% (0us) | Total: 0.1% (645us) | Samples: 0

**Called by:**
- `readAllAuditShards` (1)

**Calls:**
- `readAppendOnlyFileNoFollowOrThrow` (1)

### `acquireAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `withAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLock` (2)

### `transactActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:9103` | Self: 0.0% (0us) | Total: 0.1% (628us) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `readActiveDirectiveMarkerRaw` (1)

### `transactActiveDirective`
`<project>/.claude/tools/aidlc-lib.ts:9040` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `async stop` (1)
- `async stop` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (2)

### `async runHookModule`
`<project>/.claude/tools/aidlc.ts:3057` | Self: 0.0% (0us) | Total: 79.2% (373.4ms) | Samples: 0

**Called by:**
- `async runHook` (575)

**Calls:**
- `async runHookModule` (575)

### `openDecisionBlock`
`<project>/.claude/tools/aidlc-lib.ts:14774` | Self: 0.0% (0us) | Total: 0.1% (645us) | Samples: 0

**Called by:**
- `isPendingDecisionStop` (1)

**Calls:**
- `openDecisionMenu` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.6% (3.0ms) | Samples: 0

**Calls:**
- `async main` (3)
- `async main` (1)
- `async main` (1)

### `ourFlagLimit`
`<project>/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.6% (2.9ms) | Samples: 0

**Called by:**
- `async main` (3)
- `dispatcherProjectDirFrom` (2)

**Calls:**
- `resolveActionFrom` (5)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.1% (534us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `transactActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:9104` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async stop` (1)
- `async stop` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 5.2% (24.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async stop`
`<project>/.claude/hooks/aidlc-continue-workflow.ts:1766` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `async stop` (5)

**Calls:**
- `(anonymous)` (5)

### `resolveNoun`
`<project>/.claude/tools/aidlc.ts:2324` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Called by:**
- `resolveEngine` (1)

**Calls:**
- `filter` (1)

### `async projectMachineOverlapError`
`<project>/.claude/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 1.3% (6.5ms) | Samples: 0

**Calls:**
- `some` (1)

### `node:events`
`node:events:10` | Self: 0.0% (0us) | Total: 1.8% (8.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3928` | Self: 0.0% (0us) | Total: 0.1% (595us) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `dispatcherProjectDirFrom` (1)

### `policyPathWithin`
`<project>/.claude/tools/aidlc-install-paths.ts:79` | Self: 0.0% (0us) | Total: 1.3% (6.5ms) | Samples: 0

**Called by:**
- `some` (1)

**Calls:**
- `canonicalPolicyPath` (1)

### `listIntents`
`<project>/.claude/tools/aidlc-record-core.ts:505` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `activeIntent` (1)

### `engineDir`
`<project>/.claude/tools/aidlc-record-core.ts:206` | Self: 0.0% (0us) | Total: 0.1% (588us) | Samples: 0

**Called by:**
- `hooksHealthDir` (1)

**Calls:**
- `docsRoot` (1)

### `startDispatcher`
`<project>/.claude/tools/aidlc.ts:4765` | Self: 0.0% (0us) | Total: 0.1% (540us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `run` (1)

### `handleRouteOnly`
`<project>/.claude/tools/aidlc.ts:2234` | Self: 0.0% (0us) | Total: 0.3% (1.7ms) | Samples: 0

**Called by:**
- `resolveNoun` (3)

**Calls:**
- `resolveHookPath` (2)
- `resolveHookPath` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 82.0% | 386.2ms | `[native code]` |
| 7.0% | 33.2ms | `<project>/.claude/tools/aidlc-markdown.ts` |
| 5.2% | 24.8ms | `internal:streams/operators` |
| 1.2% | 5.9ms | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.8% | 4.1ms | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.7% | 3.5ms | `<project>/.claude/tools/aidlc.ts` |
| 0.7% | 3.3ms | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.5% | 2.4ms | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 801us | `node:os` |
| 0.1% | 650us | `internal:shared` |
| 0.1% | 650us | `internal:primordials` |
| 0.1% | 636us | `internal:streams/readable` |
| 0.1% | 593us | `node:fs/promises` |
| 0.1% | 591us | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.1% | 589us | `internal:fixed_queue` |
| 0.1% | 567us | `internal:util/deprecate` |
| 0.1% | 562us | `<project>/.claude/tools/aidlc-claude-turn-pending.ts` |
| 0.1% | 550us | `node:fs` |
| 0.1% | 534us | `node:events` |
| 0.1% | 506us | `internal:streams/utils` |
