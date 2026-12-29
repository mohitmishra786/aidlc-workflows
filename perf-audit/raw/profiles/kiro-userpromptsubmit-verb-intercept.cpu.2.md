# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 591.5ms | 825 | 500us | 206 |

**Top 10:** `sleepSync` 79.6%, `node:util` 6.9%, `Set` 2.9%, `anonymous` 2.7%, `rmSync` 0.7%, `normalizeLegacyGuardRecovery` 0.5%, `map` 0.5%, `symbolToStringify` 0.4%, `auditBlockField` 0.3%, `copyProps` 0.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 79.6% | 471.0ms | 79.6% | 471.0ms | `sleepSync` | `[native code]` |
| 6.9% | 40.9ms | 6.9% | 40.9ms | `node:util` | `node:util:126` |
| 2.9% | 17.6ms | 2.9% | 17.6ms | `Set` | `[native code]` |
| 2.7% | 16.4ms | 11.5% | 68.1ms | `anonymous` | `[native code]` |
| 0.7% | 4.1ms | 0.7% | 4.1ms | `rmSync` | `[native code]` |
| 0.5% | 3.1ms | 0.5% | 3.1ms | `normalizeLegacyGuardRecovery` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 3.0ms | 0.5% | 3.0ms | `map` | `[native code]` |
| 0.4% | 2.8ms | 0.4% | 2.8ms | `symbolToStringify` | `node:os:157` |
| 0.3% | 1.9ms | 0.3% | 1.9ms | `auditBlockField` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `copyProps` | `internal:primordials` |
| 0.2% | 1.2ms | 0.3% | 2.0ms | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:594` |
| 0.1% | 1.1ms | 0.3% | 2.3ms | `openSync` | `[native code]` |
| 0.1% | 1.1ms | 0.3% | 2.3ms | `renameSync` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `readAuditShardTexts` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 1.0ms | 0.3% | 2.1ms | `lstatSync` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `questionsFilePath` | `<project>/.kiro/tools/aidlc-questions.ts` |
| 0.1% | 982us | 0.1% | 982us | `validSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 939us | 0.3% | 1.8ms | `mkdirSync` | `[native code]` |
| 0.1% | 858us | 0.1% | 858us | `existsSync` | `[native code]` |
| 0.1% | 805us | 0.1% | 805us | `transactActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 723us | 0.1% | 723us | `redactProjectDirPrefix` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 722us | 0.1% | 722us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2229` |
| 0.1% | 713us | 0.1% | 713us | `node:fs` | `node:fs:564` |
| 0.1% | 703us | 0.1% | 703us | `pruneExpiredMessages` | `<project>/.kiro/tools/aidlc-message-store.ts` |
| 0.1% | 687us | 0.1% | 687us | `acquireReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts` |
| 0.1% | 679us | 0.1% | 679us | `tryAcquireNativeGateMutex` | `<project>/.kiro/tools/aidlc-locks.ts:854` |
| 0.1% | 673us | 0.1% | 673us | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 673us | 0.1% | 673us | `internal:streams/from` | `internal:streams/from:2` |
| 0.1% | 643us | 0.1% | 643us | `async launcherGate` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 633us | 0.1% | 633us | `split` | `[native code]` |
| 0.1% | 620us | 0.1% | 620us | `getHighWaterMark` | `internal:streams/state:16` |
| 0.1% | 618us | 0.1% | 618us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 605us | 0.1% | 605us | `lockGenerationTokenDir` | `<project>/.kiro/tools/aidlc-locks.ts` |
| 0.1% | 592us | 0.1% | 592us | `defineProperty` | `[native code]` |
| 0.0% | 588us | 0.3% | 2.2ms | `node:zlib` | `node:zlib:2` |
| 0.0% | 587us | 1.1% | 6.5ms | `async run` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:613` |
| 0.0% | 572us | 0.0% | 572us | `require` | `[native code]` |
| 0.0% | 567us | 0.0% | 567us | `next` | `[native code]` |
| 0.0% | 559us | 0.0% | 559us | `verifyExpectedPrefix` | `<project>/.kiro/tools/aidlc-audit.ts` |
| 0.0% | 554us | 0.0% | 554us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 541us | 0.0% | 541us | `join` | `[native code]` |
| 0.0% | 539us | 0.0% | 539us | `Date` | `[native code]` |
| 0.0% | 532us | 0.0% | 532us | `async run` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 524us | 0.0% | 524us | `node:crypto` | `node:crypto:83` |
| 0.0% | 523us | 0.0% | 523us | `stripHarnessLeaf` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 522us | 0.0% | 522us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 502us | 0.0% | 502us | `randomUUID` | `[native code]` |
| 0.0% | 493us | 0.0% | 493us | `RegExp` | `[native code]` |
| 0.0% | 492us | 0.0% | 492us | `parse` | `[native code]` |
| 0.0% | 490us | 0.0% | 490us | `async messageParse` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 483us | 0.0% | 483us | `createFileURL` | `node:url` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 952.6ms | 0.0% | 0us | `withAuditLock` | `<project>/.kiro/tools/aidlc-locks.ts:2527` |
| 81.5% | 482.2ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1063` |
| 79.8% | 472.3ms | 0.0% | 0us | `readPlanApprovalRuntimeJson` | `<project>/.kiro/tools/aidlc-lib.ts:5941` |
| 79.6% | 471.0ms | 0.0% | 0us | `readAtomicReplacedFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2401` |
| 79.6% | 471.0ms | 79.6% | 471.0ms | `sleepSync` | `[native code]` |
| 53.2% | 314.5ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1117` |
| 26.6% | 157.8ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/tools/aidlc-testing-posture.ts:4968` |
| 26.6% | 157.8ms | 0.0% | 0us | `readPlanApprovalChallenge` | `<project>/.kiro/tools/aidlc-lib.ts:5979` |
| 26.6% | 157.7ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1115` |
| 26.5% | 157.1ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/tools/aidlc-testing-posture.ts:5119` |
| 26.5% | 157.1ms | 0.0% | 0us | `readProtectedQuestion` | `<project>/.kiro/tools/aidlc-lib.ts:6066` |
| 26.5% | 156.7ms | 0.0% | 0us | `readPlanApprovalLegacyRecoveryChallenge` | `<project>/.kiro/tools/aidlc-lib.ts:6884` |
| 26.5% | 156.7ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/tools/aidlc-testing-posture.ts:5000` |
| 11.5% | 68.1ms | 2.7% | 16.4ms | `anonymous` | `[native code]` |
| 6.9% | 40.9ms | 6.9% | 40.9ms | `node:util` | `node:util:126` |
| 2.9% | 17.6ms | 2.9% | 17.6ms | `Set` | `[native code]` |
| 2.9% | 17.6ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:2281` |
| 1.6% | 9.5ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 1.6% | 9.5ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 1.6% | 9.5ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 1.6% | 9.5ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 1.1% | 6.5ms | 0.0% | 587us | `async run` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:613` |
| 1.0% | 6.2ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 1.0% | 6.2ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.8% | 5.0ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:953` |
| 0.8% | 5.0ms | 0.0% | 0us | `internal:streams/legacy` | `internal:streams/legacy:2` |
| 0.7% | 4.5ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `<project>/.kiro/tools/aidlc-locks.ts:1677` |
| 0.7% | 4.1ms | 0.0% | 0us | `releaseOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1573` |
| 0.7% | 4.1ms | 0.7% | 4.1ms | `rmSync` | `[native code]` |
| 0.6% | 3.9ms | 0.0% | 0us | `acquireAuditLock` | `<project>/.kiro/tools/aidlc-locks.ts:1840` |
| 0.6% | 3.9ms | 0.0% | 0us | `withAuditLock` | `<project>/.kiro/tools/aidlc-locks.ts:2502` |
| 0.6% | 3.9ms | 0.0% | 0us | `acquireOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1625` |
| 0.6% | 3.8ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1193` |
| 0.6% | 3.6ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts:1431` |
| 0.5% | 3.5ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts:1857` |
| 0.5% | 3.5ms | 0.0% | 0us | `resolveRecordDir` | `<project>/.kiro/tools/aidlc-record-core.ts:145` |
| 0.5% | 3.5ms | 0.0% | 0us | `stateFilePath` | `<project>/.kiro/tools/aidlc-record-core.ts:2092` |
| 0.5% | 3.3ms | 0.0% | 0us | `releaseAuditLock` | `<project>/.kiro/tools/aidlc-locks.ts:1865` |
| 0.5% | 3.3ms | 0.0% | 0us | `releaseAuditReceipt` | `<project>/.kiro/tools/aidlc-locks.ts:1787` |
| 0.5% | 3.3ms | 0.0% | 0us | `withAuditLock` | `<project>/.kiro/tools/aidlc-locks.ts:2532` |
| 0.5% | 3.2ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1153` |
| 0.5% | 3.2ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:600` |
| 0.5% | 3.2ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1183` |
| 0.5% | 3.1ms | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:9809` |
| 0.5% | 3.1ms | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.kiro/tools/aidlc-lib.ts:9019` |
| 0.5% | 3.1ms | 0.5% | 3.1ms | `normalizeLegacyGuardRecovery` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 3.1ms | 0.0% | 0us | `openEngineQuestion` | `<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2798` |
| 0.5% | 3.1ms | 0.0% | 0us | `parseActiveDirectiveMarker` | `<project>/.kiro/tools/aidlc-lib.ts:8837` |
| 0.5% | 3.1ms | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.kiro/tools/aidlc-lib.ts:8993` |
| 0.5% | 3.1ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1061` |
| 0.5% | 3.0ms | 0.0% | 0us | `stoppedReviewNote` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:360` |
| 0.5% | 3.0ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1160` |
| 0.5% | 3.0ms | 0.5% | 3.0ms | `map` | `[native code]` |
| 0.5% | 3.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1430` |
| 0.5% | 2.9ms | 0.0% | 0us | `create` | `<project>/.kiro/tools/aidlc-locks.ts:1661` |
| 0.4% | 2.8ms | 0.4% | 2.8ms | `symbolToStringify` | `node:os:157` |
| 0.4% | 2.8ms | 0.0% | 0us | `node:os` | `node:os:145` |
| 0.4% | 2.8ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1079` |
| 0.4% | 2.6ms | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1528` |
| 0.4% | 2.5ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.3% | 2.3ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1606` |
| 0.3% | 2.3ms | 0.1% | 1.1ms | `openSync` | `[native code]` |
| 0.3% | 2.3ms | 0.1% | 1.1ms | `renameSync` | `[native code]` |
| 0.3% | 2.2ms | 0.0% | 588us | `node:zlib` | `node:zlib:2` |
| 0.3% | 2.1ms | 0.0% | 0us | `auditFilePath` | `<project>/.kiro/tools/aidlc-record-core.ts:2254` |
| 0.3% | 2.1ms | 0.0% | 0us | `sessionBindingPath` | `<project>/.kiro/tools/aidlc-record-core.ts:638` |
| 0.3% | 2.1ms | 0.0% | 0us | `readSessionBinding` | `<project>/.kiro/tools/aidlc-record-core.ts:660` |
| 0.3% | 2.1ms | 0.0% | 0us | `applicableTeamUnitScopeStamp` | `<project>/.kiro/tools/aidlc-record-core.ts:3252` |
| 0.3% | 2.1ms | 0.0% | 0us | `readStateFile` | `<project>/.kiro/tools/aidlc-record-core.ts:3318` |
| 0.3% | 2.1ms | 0.0% | 0us | `auditShardName` | `<project>/.kiro/tools/aidlc-record-core.ts:2504` |
| 0.3% | 2.1ms | 0.0% | 0us | `scopedAuditShardName` | `<project>/.kiro/tools/aidlc-record-core.ts:2496` |
| 0.3% | 2.1ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.3% | 2.1ms | 0.1% | 1.0ms | `lstatSync` | `[native code]` |
| 0.3% | 2.0ms | 0.0% | 0us | `acquireReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts:1385` |
| 0.3% | 2.0ms | 0.2% | 1.2ms | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:594` |
| 0.3% | 2.0ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.3% | 1.9ms | 0.0% | 0us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.3% | 1.9ms | 0.3% | 1.9ms | `auditBlockField` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.3% | 1.9ms | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.kiro/tools/aidlc-record-core.ts:2972` |
| 0.3% | 1.8ms | 0.1% | 939us | `mkdirSync` | `[native code]` |
| 0.3% | 1.8ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1068` |
| 0.3% | 1.8ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts:9146` |
| 0.3% | 1.8ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1598` |
| 0.2% | 1.6ms | 0.0% | 0us | `markReapGateReleasable` | `<project>/.kiro/tools/aidlc-locks.ts:1336` |
| 0.2% | 1.6ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts:1429` |
| 0.2% | 1.6ms | 0.0% | 0us | `reapGateReleasablePath` | `<project>/.kiro/tools/aidlc-locks.ts:1312` |
| 0.2% | 1.6ms | 0.0% | 0us | `create` | `<project>/.kiro/tools/aidlc-locks.ts:1655` |
| 0.2% | 1.6ms | 0.0% | 0us | `turnQuestionFields` | `<project>/.kiro/tools/aidlc-questions.ts:683` |
| 0.2% | 1.5ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.2% | 1.3ms | 0.0% | 0us | `readAtomicReplacedFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2386` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `copyProps` | `internal:primordials` |
| 0.2% | 1.2ms | 0.0% | 0us | `internal:primordials` | `internal:primordials:76` |
| 0.2% | 1.2ms | 0.0% | 0us | `makeSafe` | `internal:primordials:53` |
| 0.2% | 1.2ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1001` |
| 0.2% | 1.2ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.2% | 1.2ms | 0.0% | 0us | `turnQuestionFields` | `<project>/.kiro/tools/aidlc-questions.ts:681` |
| 0.2% | 1.2ms | 0.0% | 0us | `openIn` | `<project>/.kiro/tools/aidlc-questions.ts:664` |
| 0.1% | 1.1ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `<project>/.kiro/tools/aidlc-locks.ts:1236` |
| 0.1% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4731` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `readAuditShardTexts` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 1.1ms | 0.0% | 0us | `readAuditShardEvents` | `<project>/.kiro/tools/aidlc-record-core.ts:2995` |
| 0.1% | 1.1ms | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:781` |
| 0.1% | 1.0ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.1% | 1.0ms | 0.0% | 0us | `lockGenerationTokenDir` | `<project>/.kiro/tools/aidlc-locks.ts:577` |
| 0.1% | 1.0ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1602` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `questionsFilePath` | `<project>/.kiro/tools/aidlc-questions.ts` |
| 0.1% | 982us | 0.1% | 982us | `validSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 982us | 0.0% | 0us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:592` |
| 0.1% | 982us | 0.0% | 0us | `recordGateWords` | `<project>/.kiro/tools/aidlc-lib.ts:28392` |
| 0.1% | 982us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1096` |
| 0.1% | 939us | 0.0% | 0us | `tryCreateOwnerStampedDir` | `<project>/.kiro/tools/aidlc-locks.ts:1220` |
| 0.1% | 858us | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.1% | 858us | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1527` |
| 0.1% | 858us | 0.0% | 0us | `runStateContent` | `<project>/.kiro/tools/aidlc-lib.ts:33464` |
| 0.1% | 858us | 0.0% | 0us | `helperSessionRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:996` |
| 0.1% | 858us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` |
| 0.1% | 858us | 0.1% | 858us | `existsSync` | `[native code]` |
| 0.1% | 858us | 0.0% | 0us | `currentPlanApprovalAsk` | `<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2132` |
| 0.1% | 858us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1111` |
| 0.1% | 858us | 0.0% | 0us | `helperSessionPath` | `<project>/.kiro/tools/aidlc-record-core.ts:991` |
| 0.1% | 858us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2537` |
| 0.1% | 805us | 0.1% | 805us | `transactActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 723us | 0.0% | 0us | `renderAuditBlock` | `<project>/.kiro/tools/aidlc-audit.ts:1027` |
| 0.1% | 723us | 0.1% | 723us | `redactProjectDirPrefix` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 723us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.kiro/tools/aidlc-audit.ts:1295` |
| 0.1% | 722us | 0.1% | 722us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2229` |
| 0.1% | 713us | 0.1% | 713us | `node:fs` | `node:fs:564` |
| 0.1% | 710us | 0.0% | 0us | `node:events` | `node:events:10` |
| 0.1% | 703us | 0.1% | 703us | `pruneExpiredMessages` | `<project>/.kiro/tools/aidlc-message-store.ts` |
| 0.1% | 703us | 0.0% | 0us | `keepMessage` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:853` |
| 0.1% | 703us | 0.0% | 0us | `saveMessage` | `<project>/.kiro/tools/aidlc-message-store.ts:291` |
| 0.1% | 687us | 0.1% | 687us | `acquireReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts` |
| 0.1% | 679us | 0.0% | 0us | `acquireNativeGateMutex` | `<project>/.kiro/tools/aidlc-locks.ts:882` |
| 0.1% | 679us | 0.0% | 0us | `acquireReapClaim` | `<project>/.kiro/tools/aidlc-locks.ts:1380` |
| 0.1% | 679us | 0.1% | 679us | `tryAcquireNativeGateMutex` | `<project>/.kiro/tools/aidlc-locks.ts:854` |
| 0.1% | 673us | 0.1% | 673us | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 673us | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:14` |
| 0.1% | 673us | 0.1% | 673us | `internal:streams/from` | `internal:streams/from:2` |
| 0.1% | 643us | 0.0% | 0us | `async launcherGate` | `<project>/.kiro/tools/aidlc.ts:4782` |
| 0.1% | 643us | 0.1% | 643us | `async launcherGate` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 643us | 0.0% | 0us | `startDispatcher` | `<project>/.kiro/tools/aidlc.ts:4765` |
| 0.1% | 643us | 0.0% | 0us | `run` | `<project>/.kiro/tools/aidlc.ts:4789` |
| 0.1% | 643us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc.ts:4745` |
| 0.1% | 633us | 0.0% | 0us | `planApprovalChallengeRelativePath` | `<project>/.kiro/tools/aidlc-lib.ts:6547` |
| 0.1% | 633us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1114` |
| 0.1% | 633us | 0.1% | 633us | `split` | `[native code]` |
| 0.1% | 629us | 0.0% | 0us | `transactActiveDirectiveTarget` | `<project>/.kiro/tools/aidlc-lib.ts:9087` |
| 0.1% | 620us | 0.1% | 620us | `getHighWaterMark` | `internal:streams/state:16` |
| 0.1% | 620us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:259` |
| 0.1% | 620us | 0.0% | 0us | `WritableState` | `internal:streams/writable:139` |
| 0.1% | 620us | 0.0% | 0us | `Writable` | `internal:streams/writable:181` |
| 0.1% | 618us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7499` |
| 0.1% | 618us | 0.1% | 618us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.1% | 605us | 0.1% | 605us | `lockGenerationTokenDir` | `<project>/.kiro/tools/aidlc-locks.ts` |
| 0.1% | 592us | 0.0% | 0us | `asyncWrap` | `node:fs/promises:249` |
| 0.1% | 592us | 0.1% | 592us | `defineProperty` | `[native code]` |
| 0.1% | 592us | 0.0% | 0us | `node:fs/promises` | `node:fs/promises:137` |
| 0.0% | 587us | 0.0% | 0us | `readRegularFileNoFollowOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2226` |
| 0.0% | 574us | 0.0% | 0us | `touchTurnMarker` | `<project>/.kiro/tools/aidlc-lib.ts:27993` |
| 0.0% | 574us | 0.0% | 0us | `markHumanTurn` | `<project>/.kiro/tools/aidlc-lib.ts:28044` |
| 0.0% | 574us | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:1163` |
| 0.0% | 572us | 0.0% | 0us | `bound require` | `[native code]` |
| 0.0% | 572us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.kiro/tools/aidlc-audit.ts:1299` |
| 0.0% | 572us | 0.0% | 572us | `require` | `[native code]` |
| 0.0% | 572us | 0.0% | 0us | `tapQuestionLedger` | `<project>/.kiro/tools/aidlc-audit.ts:1071` |
| 0.0% | 567us | 0.0% | 0us | `hostEnvelopeTurnText` | `<project>/.kiro/tools/aidlc-lib.ts:2595` |
| 0.0% | 567us | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:699` |
| 0.0% | 567us | 0.0% | 567us | `next` | `[native code]` |
| 0.0% | 559us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.kiro/tools/aidlc-audit.ts:1292` |
| 0.0% | 559us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.0% | 559us | 0.0% | 0us | `writeAuditBlockAtPath` | `<project>/.kiro/tools/aidlc-audit.ts:1722` |
| 0.0% | 559us | 0.0% | 0us | `appendAuditBlockAtPath` | `<project>/.kiro/tools/aidlc-audit.ts:1630` |
| 0.0% | 559us | 0.0% | 559us | `verifyExpectedPrefix` | `<project>/.kiro/tools/aidlc-audit.ts` |
| 0.0% | 559us | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 0.0% | 554us | 0.0% | 554us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 541us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/tools/aidlc-testing-posture.ts:5120` |
| 0.0% | 541us | 0.0% | 0us | `protectedQuestionsElsewhere` | `<project>/.kiro/tools/aidlc-lib.ts:6265` |
| 0.0% | 541us | 0.0% | 0us | `protectedQuestionFromAnotherChat` | `<project>/.kiro/tools/aidlc-testing-posture.ts:5075` |
| 0.0% | 541us | 0.0% | 0us | `protectedQuestionPath` | `<project>/.kiro/tools/aidlc-lib.ts:5847` |
| 0.0% | 541us | 0.0% | 541us | `join` | `[native code]` |
| 0.0% | 541us | 0.0% | 0us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts:2035` |
| 0.0% | 541us | 0.0% | 0us | `bound join` | `[native code]` |
| 0.0% | 541us | 0.0% | 0us | `planApprovalRuntimeDir` | `<project>/.kiro/tools/aidlc-lib.ts:5819` |
| 0.0% | 539us | 0.0% | 539us | `Date` | `[native code]` |
| 0.0% | 539us | 0.0% | 0us | `keepMessage` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:855` |
| 0.0% | 539us | 0.0% | 0us | `isoTimestamp` | `<project>/.kiro/tools/aidlc-record-core.ts:3582` |
| 0.0% | 532us | 0.0% | 532us | `async run` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 524us | 0.0% | 524us | `node:crypto` | `node:crypto:83` |
| 0.0% | 523us | 0.0% | 0us | `resolveProjectDirFromHook` | `<project>/.kiro/tools/aidlc-lib.ts:1524` |
| 0.0% | 523us | 0.0% | 523us | `stripHarnessLeaf` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 523us | 0.0% | 0us | `scriptProjectDir` | `<project>/.kiro/tools/aidlc-lib.ts:1489` |
| 0.0% | 523us | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:625` |
| 0.0% | 522us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7518` |
| 0.0% | 522us | 0.0% | 522us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 522us | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts:1838` |
| 0.0% | 502us | 0.0% | 502us | `randomUUID` | `[native code]` |
| 0.0% | 502us | 0.0% | 0us | `releaseOwnerStampedLock` | `<project>/.kiro/tools/aidlc-locks.ts:1550` |
| 0.0% | 493us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-audit.ts:957` |
| 0.0% | 493us | 0.0% | 493us | `RegExp` | `[native code]` |
| 0.0% | 492us | 0.0% | 492us | `parse` | `[native code]` |
| 0.0% | 492us | 0.0% | 0us | `readSessionBinding` | `<project>/.kiro/tools/aidlc-record-core.ts:663` |
| 0.0% | 492us | 0.0% | 0us | `normalizeRetiredGuardPolicyField` | `<project>/.kiro/tools/aidlc-guard-switch.ts:129` |
| 0.0% | 490us | 0.0% | 0us | `async respond` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts:823` |
| 0.0% | 490us | 0.0% | 490us | `async messageParse` | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.0% | 483us | 0.0% | 483us | `createFileURL` | `node:url` |
| 0.0% | 483us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4496` |

## Function Details

### `sleepSync`
`[native code]` | Self: 79.6% (471.0ms) | Total: 79.6% (471.0ms) | Samples: 759

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (759)

### `node:util`
`node:util:126` | Self: 6.9% (40.9ms) | Total: 6.9% (40.9ms) | Samples: 1

### `Set`
`[native code]` | Self: 2.9% (17.6ms) | Total: 2.9% (17.6ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `anonymous`
`[native code]` | Self: 2.7% (16.4ms) | Total: 11.5% (68.1ms) | Samples: 11

**Called by:**
- `node:crypto` (8)
- `internal:streams/transform` (8)
- `internal:streams/duplex` (8)
- `internal:streams/lazy_transform` (8)
- `get WriteStream` (3)
- `internal:streams/readable` (3)
- `internal:streams/destroy` (2)
- `node:zlib` (2)
- `internal:streams/legacy` (2)
- `internal:fs/streams` (2)
- `internal:streams/readable` (1)
- `node:fs` (1)
- `internal:errors` (1)
- `internal:stream` (1)
- `node:stream` (1)
- `internal:validators` (1)
- `node:events` (1)

**Calls:**
- `internal:streams/lazy_transform` (8)
- `internal:streams/duplex` (8)
- `internal:streams/transform` (8)
- `internal:streams/readable` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (2)
- `internal:streams/legacy` (2)
- `node:events` (1)
- `internal:validators` (1)
- `internal:streams/from` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/readable` (1)
- `node:fs/promises` (1)
- `node:stream` (1)
- `internal:primordials` (1)

### `rmSync`
`[native code]` | Self: 0.7% (4.1ms) | Total: 0.7% (4.1ms) | Samples: 6

**Called by:**
- `releaseOwnerStampedLock` (6)

### `normalizeLegacyGuardRecovery`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.5% (3.1ms) | Total: 0.5% (3.1ms) | Samples: 1

**Called by:**
- `parseActiveDirectiveMarker` (1)

### `map`
`[native code]` | Self: 0.5% (3.0ms) | Total: 0.5% (3.0ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `symbolToStringify`
`node:os:157` | Self: 0.4% (2.8ms) | Total: 0.4% (2.8ms) | Samples: 1

**Called by:**
- `node:os` (1)

### `auditBlockField`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.3% (1.9ms) | Total: 0.3% (1.9ms) | Samples: 1

**Called by:**
- `parseAuditShardEvents` (1)

### `copyProps`
`internal:primordials` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 1

**Called by:**
- `makeSafe` (1)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:594` | Self: 0.2% (1.2ms) | Total: 0.3% (2.0ms) | Samples: 1

**Called by:**
- `sessionBindingPath` (1)
- `helperSessionPath` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `openSync`
`[native code]` | Self: 0.1% (1.1ms) | Total: 0.3% (2.3ms) | Samples: 2

**Called by:**
- `openSync` (2)
- `touchTurnMarker` (1)
- `readRegularFileNoFollowOrThrow` (1)

**Calls:**
- `openSync` (2)

### `renameSync`
`[native code]` | Self: 0.1% (1.1ms) | Total: 0.3% (2.3ms) | Samples: 1

**Called by:**
- `renameSync` (1)
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `renameSync` (1)

### `readAuditShardTexts`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 1

**Called by:**
- `readAuditShardEvents` (1)

### `lstatSync`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.3% (2.1ms) | Samples: 1

**Called by:**
- `lockGenerationTokenDir` (1)
- `lstatSync` (1)

**Calls:**
- `lstatSync` (1)

### `questionsFilePath`
`<project>/.kiro/tools/aidlc-questions.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `turnQuestionFields` (1)

### `validSessionId`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.1% (982us) | Total: 0.1% (982us) | Samples: 1

**Called by:**
- `sessionRecordPath` (1)

### `mkdirSync`
`[native code]` | Self: 0.1% (939us) | Total: 0.3% (1.8ms) | Samples: 1

**Called by:**
- `tryCreateOwnerStampedDir` (1)
- `mkdirSync` (1)

**Calls:**
- `mkdirSync` (1)

### `existsSync`
`[native code]` | Self: 0.1% (858us) | Total: 0.1% (858us) | Samples: 1

**Called by:**
- `existsSync` (1)

### `transactActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.1% (805us) | Total: 0.1% (805us) | Samples: 1

**Called by:**
- `async respond` (1)

### `redactProjectDirPrefix`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.1% (723us) | Total: 0.1% (723us) | Samples: 1

**Called by:**
- `renderAuditBlock` (1)

### `readRegularFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2229` | Self: 0.1% (722us) | Total: 0.1% (722us) | Samples: 1

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (1)

### `node:fs`
`node:fs:564` | Self: 0.1% (713us) | Total: 0.1% (713us) | Samples: 1

### `pruneExpiredMessages`
`<project>/.kiro/tools/aidlc-message-store.ts` | Self: 0.1% (703us) | Total: 0.1% (703us) | Samples: 1

**Called by:**
- `saveMessage` (1)

### `acquireReapClaim`
`<project>/.kiro/tools/aidlc-locks.ts` | Self: 0.1% (687us) | Total: 0.1% (687us) | Samples: 1

**Called by:**
- `create` (1)

### `tryAcquireNativeGateMutex`
`<project>/.kiro/tools/aidlc-locks.ts:854` | Self: 0.1% (679us) | Total: 0.1% (679us) | Samples: 1

**Called by:**
- `acquireNativeGateMutex` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.1% (673us) | Total: 0.1% (673us) | Samples: 1

**Called by:**
- `async main` (1)

### `internal:streams/from`
`internal:streams/from:2` | Self: 0.1% (673us) | Total: 0.1% (673us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `async launcherGate`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.1% (643us) | Total: 0.1% (643us) | Samples: 1

**Called by:**
- `async launcherGate` (1)

### `split`
`[native code]` | Self: 0.1% (633us) | Total: 0.1% (633us) | Samples: 1

**Called by:**
- `planApprovalChallengeRelativePath` (1)

### `getHighWaterMark`
`internal:streams/state:16` | Self: 0.1% (620us) | Total: 0.1% (620us) | Samples: 1

**Called by:**
- `WritableState` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.1% (618us) | Total: 0.1% (618us) | Samples: 1

**Called by:**
- `enterHookWorkflow` (1)

### `lockGenerationTokenDir`
`<project>/.kiro/tools/aidlc-locks.ts` | Self: 0.1% (605us) | Total: 0.1% (605us) | Samples: 1

**Called by:**
- `reapGateReleasablePath` (1)

### `defineProperty`
`[native code]` | Self: 0.1% (592us) | Total: 0.1% (592us) | Samples: 1

**Called by:**
- `asyncWrap` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (588us) | Total: 0.3% (2.2ms) | Samples: 1

**Calls:**
- `anonymous` (2)

### `async run`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:613` | Self: 0.0% (587us) | Total: 1.1% (6.5ms) | Samples: 1

**Called by:**
- `(module)` (7)

**Calls:**
- `async run` (6)
- `(anonymous)` (4)
- `async run` (1)

### `require`
`[native code]` | Self: 0.0% (572us) | Total: 0.0% (572us) | Samples: 1

**Called by:**
- `bound require` (1)

### `next`
`[native code]` | Self: 0.0% (567us) | Total: 0.0% (567us) | Samples: 1

**Called by:**
- `hostEnvelopeTurnText` (1)

### `verifyExpectedPrefix`
`<project>/.kiro/tools/aidlc-audit.ts` | Self: 0.0% (559us) | Total: 0.0% (559us) | Samples: 1

**Called by:**
- `writeAuditBlockAtPath` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts` | Self: 0.0% (554us) | Total: 0.0% (554us) | Samples: 1

**Called by:**
- `async respond` (1)

### `join`
`[native code]` | Self: 0.0% (541us) | Total: 0.0% (541us) | Samples: 1

**Called by:**
- `bound join` (1)

### `Date`
`[native code]` | Self: 0.0% (539us) | Total: 0.0% (539us) | Samples: 1

**Called by:**
- `isoTimestamp` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts` | Self: 0.0% (532us) | Total: 0.0% (532us) | Samples: 1

**Called by:**
- `async run` (1)

### `node:crypto`
`node:crypto:83` | Self: 0.0% (524us) | Total: 0.0% (524us) | Samples: 1

### `stripHarnessLeaf`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.0% (523us) | Total: 0.0% (523us) | Samples: 1

**Called by:**
- `scriptProjectDir` (1)

### `delegatedWorktreeIntent`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.0% (522us) | Total: 0.0% (522us) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (1)

### `randomUUID`
`[native code]` | Self: 0.0% (502us) | Total: 0.0% (502us) | Samples: 1

**Called by:**
- `releaseOwnerStampedLock` (1)

### `RegExp`
`[native code]` | Self: 0.0% (493us) | Total: 0.0% (493us) | Samples: 1

**Called by:**
- `(module)` (1)

### `parse`
`[native code]` | Self: 0.0% (492us) | Total: 0.0% (492us) | Samples: 1

**Called by:**
- `readSessionBinding` (1)

### `async messageParse`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts` | Self: 0.0% (490us) | Total: 0.0% (490us) | Samples: 1

**Called by:**
- `async respond` (1)

### `createFileURL`
`node:url` | Self: 0.0% (483us) | Total: 0.0% (483us) | Samples: 1

**Called by:**
- `async main` (1)

### `turnQuestionFields`
`<project>/.kiro/tools/aidlc-questions.ts:683` | Self: 0.0% (0us) | Total: 0.2% (1.6ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `readPlanApprovalRuntimeJson` (1)
- `questionsFilePath` (1)

### `writeAuditBlockAtPath`
`<project>/.kiro/tools/aidlc-audit.ts:1722` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `appendAuditBlockAtPath` (1)

**Calls:**
- `verifyExpectedPrefix` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1183` | Self: 0.0% (0us) | Total: 0.5% (3.2ms) | Samples: 0

**Called by:**
- `async run` (6)

**Calls:**
- `async respond` (2)
- `async respond` (1)
- `async respond` (1)
- `async respond` (1)
- `async respond` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 1.0% (6.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `transactActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts:9087` | Self: 0.0% (0us) | Total: 0.1% (629us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `acquireOwnerStampedLockFor` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1163` | Self: 0.0% (0us) | Total: 0.0% (574us) | Samples: 0

**Calls:**
- `markHumanTurn` (1)

### `workspaceEnginePath`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `sessionRecordPath` (1)

**Calls:**
- `existsSync` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1063` | Self: 0.0% (0us) | Total: 81.5% (482.2ms) | Samples: 0

**Calls:**
- `withAuditLock` (770)
- `withAuditLock` (2)
- `withAuditLock` (1)

### `helperSessionPath`
`<project>/.kiro/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `protectedQuestionPath`
`<project>/.kiro/tools/aidlc-lib.ts:5847` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `protectedQuestionsElsewhere` (1)

**Calls:**
- `planApprovalRuntimeDir` (1)

### `reapGateReleasablePath`
`<project>/.kiro/tools/aidlc-locks.ts:1312` | Self: 0.0% (0us) | Total: 0.2% (1.6ms) | Samples: 0

**Called by:**
- `markReapGateReleasable` (2)

**Calls:**
- `lockGenerationTokenDir` (1)
- `lockGenerationTokenDir` (1)

### `readPlanApprovalRuntimeJson`
`<project>/.kiro/tools/aidlc-lib.ts:5941` | Self: 0.0% (0us) | Total: 79.8% (472.3ms) | Samples: 0

**Called by:**
- `readPlanApprovalChallenge` (257)
- `readPlanApprovalLegacyRecoveryChallenge` (254)
- `readProtectedQuestion` (249)
- `turnQuestionFields` (1)

**Calls:**
- `readAtomicReplacedFileNoFollowOrThrow` (759)
- `readAtomicReplacedFileNoFollowOrThrow` (2)

### `readAtomicReplacedFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2386` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `readPlanApprovalRuntimeJson` (2)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)
- `readRegularFileNoFollowOrThrow` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.4% (2.6ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (3)

**Calls:**
- `readSessionBinding` (2)
- `readSessionBinding` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1111` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `withAuditLock` (1)

### `saveMessage`
`<project>/.kiro/tools/aidlc-message-store.ts:291` | Self: 0.0% (0us) | Total: 0.1% (703us) | Samples: 0

**Called by:**
- `keepMessage` (1)

**Calls:**
- `pruneExpiredMessages` (1)

### `scopedAuditShardName`
`<project>/.kiro/tools/aidlc-record-core.ts:2496` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `auditShardName` (2)

**Calls:**
- `applicableTeamUnitScopeStamp` (2)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:592` | Self: 0.0% (0us) | Total: 0.1% (982us) | Samples: 0

**Called by:**
- `sessionBindingPath` (1)

**Calls:**
- `validSessionId` (1)

### `WritableState`
`internal:streams/writable:139` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `Writable` (1)

**Calls:**
- `getHighWaterMark` (1)

### `acquireAuditLock`
`<project>/.kiro/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.6% (3.9ms) | Samples: 0

**Called by:**
- `withAuditLock` (5)

**Calls:**
- `acquireOwnerStampedLock` (5)

### `tryCreateOwnerStampedDir`
`<project>/.kiro/tools/aidlc-locks.ts:1220` | Self: 0.0% (0us) | Total: 0.1% (939us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `mkdirSync` (1)

### `planApprovalRuntimeDir`
`<project>/.kiro/tools/aidlc-lib.ts:5819` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `protectedQuestionPath` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:625` | Self: 0.0% (0us) | Total: 0.0% (523us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `resolveProjectDirFromHook` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `existsSync` (1)

### `readRegularFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2226` | Self: 0.0% (0us) | Total: 0.0% (587us) | Samples: 0

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (1)

**Calls:**
- `openSync` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `helperSessionRoot` (1)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 0.5% (3.5ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (4)

**Calls:**
- `resolveChat` (3)
- `resolveChat` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1096` | Self: 0.0% (0us) | Total: 0.1% (982us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `recordGateWords` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 1.0% (6.2ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `get WriteStream` (3)
- `WriteStream` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1001` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Calls:**
- `keepMessage` (1)
- `keepMessage` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7499` | Self: 0.0% (0us) | Total: 0.1% (618us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `resolveChat` (1)

### `readStateFile`
`<project>/.kiro/tools/aidlc-record-core.ts:3318` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `applicableTeamUnitScopeStamp` (2)

**Calls:**
- `stateFilePath` (2)

### `delegatedWorktreeIntent`
`<project>/.kiro/tools/aidlc-record-core.ts:2035` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `planApprovalRuntimeDir` (1)

**Calls:**
- `bound join` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1115` | Self: 0.0% (0us) | Total: 26.6% (157.7ms) | Samples: 0

**Called by:**
- `withAuditLock` (250)

**Calls:**
- `withAuditLock` (250)

### `auditShardName`
`<project>/.kiro/tools/aidlc-record-core.ts:2504` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `auditFilePath` (2)

**Calls:**
- `scopedAuditShardName` (2)

### `(module)`
`<project>/.kiro/tools/aidlc.ts:4745` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Calls:**
- `startDispatcher` (1)

### `readSessionBinding`
`<project>/.kiro/tools/aidlc-record-core.ts:660` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `resolveChat` (2)

**Calls:**
- `sessionBindingPath` (2)

### `tryCreateOwnerStampedDir`
`<project>/.kiro/tools/aidlc-locks.ts:1236` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `renameSync` (1)

### `lockGenerationTokenDir`
`<project>/.kiro/tools/aidlc-locks.ts:577` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `reapGateReleasablePath` (1)

**Calls:**
- `lstatSync` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.kiro/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1061` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Calls:**
- `openEngineQuestion` (1)

### `releaseReapClaim`
`<project>/.kiro/tools/aidlc-locks.ts:1429` | Self: 0.0% (0us) | Total: 0.2% (1.6ms) | Samples: 0

**Called by:**
- `create` (2)

**Calls:**
- `markReapGateReleasable` (2)

### `scriptProjectDir`
`<project>/.kiro/tools/aidlc-lib.ts:1489` | Self: 0.0% (0us) | Total: 0.0% (523us) | Samples: 0

**Called by:**
- `resolveProjectDirFromHook` (1)

**Calls:**
- `stripHarnessLeaf` (1)

### `asyncWrap`
`node:fs/promises:249` | Self: 0.0% (0us) | Total: 0.1% (592us) | Samples: 0

**Called by:**
- `node:fs/promises` (1)

**Calls:**
- `defineProperty` (1)

### `appendAuditBlockAtPath`
`<project>/.kiro/tools/aidlc-audit.ts:1630` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `writeAuditBlockAtPath` (1)

### `planApprovalChallengeRelativePath`
`<project>/.kiro/tools/aidlc-lib.ts:6547` | Self: 0.0% (0us) | Total: 0.1% (633us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `split` (1)

### `WriteStream`
`internal:fs/streams:259` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Writable` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1153` | Self: 0.0% (0us) | Total: 0.5% (3.2ms) | Samples: 0

**Calls:**
- `transactActiveDirectiveTarget` (3)
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirectiveTarget` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1430` | Self: 0.0% (0us) | Total: 0.5% (3.0ms) | Samples: 0

**Calls:**
- `map` (1)

### `releaseOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 0.7% (4.1ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (5)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `rmSync` (6)

### `runStateContent`
`<project>/.kiro/tools/aidlc-lib.ts:33464` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `currentPlanApprovalAsk` (1)

**Calls:**
- `stateFilePath` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 1.6% (9.5ms) | Samples: 0

**Calls:**
- `anonymous` (8)

### `releaseAuditReceipt`
`<project>/.kiro/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.5% (3.3ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (4)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (2)
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `acquireOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.6% (3.9ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (5)

**Calls:**
- `acquireOwnerStampedLockFor` (5)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `hostEnvelopeTurnText`
`<project>/.kiro/tools/aidlc-lib.ts:2595` | Self: 0.0% (0us) | Total: 0.0% (567us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `next` (1)

### `appendAuditEntryUnlocked`
`<project>/.kiro/tools/aidlc-audit.ts:1299` | Self: 0.0% (0us) | Total: 0.0% (572us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `tapQuestionLedger` (1)

### `transactActiveDirectiveTarget`
`<project>/.kiro/tools/aidlc-lib.ts:9146` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `async respond` (3)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (2)
- `releaseCanonicalOwnerStampedLock` (1)

### `isoTimestamp`
`<project>/.kiro/tools/aidlc-record-core.ts:3582` | Self: 0.0% (0us) | Total: 0.0% (539us) | Samples: 0

**Called by:**
- `keepMessage` (1)

**Calls:**
- `Date` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 1.6% (9.5ms) | Samples: 0

**Called by:**
- `anonymous` (8)

**Calls:**
- `anonymous` (8)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:781` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async respond` (2)

**Calls:**
- `enterHookWorkflow` (1)
- `enterHookWorkflow` (1)

### `startDispatcher`
`<project>/.kiro/tools/aidlc.ts:4765` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `run` (1)

### `withAuditLock`
`<project>/.kiro/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 0.5% (3.3ms) | Samples: 0

**Called by:**
- `async respond` (2)
- `async respond` (2)

**Calls:**
- `releaseAuditLock` (4)

### `stateFilePath`
`<project>/.kiro/tools/aidlc-record-core.ts:2092` | Self: 0.0% (0us) | Total: 0.5% (3.5ms) | Samples: 0

**Called by:**
- `readStateFile` (2)
- `normalizeRetiredGuardPolicyField` (1)
- `runStateContent` (1)

**Calls:**
- `resolveRecordDir` (4)

### `(module)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1193` | Self: 0.0% (0us) | Total: 0.6% (3.8ms) | Samples: 0

**Calls:**
- `async run` (7)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2537` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `currentPlanApprovalAsk` (1)

### `turnQuestionFields`
`<project>/.kiro/tools/aidlc-questions.ts:681` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `openIn` (1)

### `readAtomicReplacedFileNoFollowOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2401` | Self: 0.0% (0us) | Total: 79.6% (471.0ms) | Samples: 0

**Called by:**
- `readPlanApprovalRuntimeJson` (759)

**Calls:**
- `sleepSync` (759)

### `protectedQuestionFromAnotherChat`
`<project>/.kiro/tools/aidlc-testing-posture.ts:5075` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `protectedQuestionsElsewhere` (1)

### `resolveRecordDir`
`<project>/.kiro/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.5% (3.5ms) | Samples: 0

**Called by:**
- `stateFilePath` (4)

**Calls:**
- `resolveWorkflowSelection` (4)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:2281` | Self: 0.0% (0us) | Total: 2.9% (17.6ms) | Samples: 0

**Calls:**
- `Set` (1)

### `touchTurnMarker`
`<project>/.kiro/tools/aidlc-lib.ts:27993` | Self: 0.0% (0us) | Total: 0.0% (574us) | Samples: 0

**Called by:**
- `markHumanTurn` (1)

**Calls:**
- `openSync` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 1.6% (9.5ms) | Samples: 0

**Called by:**
- `anonymous` (8)

**Calls:**
- `anonymous` (8)

### `stoppedReviewNote`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:360` | Self: 0.0% (0us) | Total: 0.5% (3.0ms) | Samples: 0

**Called by:**
- `async respond` (2)

**Calls:**
- `readAuditShardEvents` (1)
- `flatIntoArrayWithCallback` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7518` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Calls:**
- `async main` (1)
- `async main` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-testing-posture.ts:5119` | Self: 0.0% (0us) | Total: 26.5% (157.1ms) | Samples: 0

**Called by:**
- `withAuditLock` (249)

**Calls:**
- `readProtectedQuestion` (249)

### `releaseReapClaim`
`<project>/.kiro/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.6% (3.6ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (4)
- `create` (2)

**Calls:**
- `releaseOwnerStampedLock` (5)
- `releaseOwnerStampedLock` (1)

### `markReapGateReleasable`
`<project>/.kiro/tools/aidlc-locks.ts:1336` | Self: 0.0% (0us) | Total: 0.2% (1.6ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (2)

**Calls:**
- `reapGateReleasablePath` (2)

### `auditFilePath`
`<project>/.kiro/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `openIn` (1)
- `recordGateWords` (1)

**Calls:**
- `auditShardName` (2)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1068` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (3)

**Calls:**
- `appendAuditEntryUnlocked` (1)
- `appendAuditEntryUnlocked` (1)
- `appendAuditEntryUnlocked` (1)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `stoppedReviewNote` (1)

**Calls:**
- `parseAuditShardEvents` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1117` | Self: 0.0% (0us) | Total: 53.2% (314.5ms) | Samples: 0

**Called by:**
- `withAuditLock` (511)

**Calls:**
- `withAuditLock` (511)

### `create`
`<project>/.kiro/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.2% (1.6ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `Writable`
`internal:streams/writable:181` | Self: 0.0% (0us) | Total: 0.1% (620us) | Samples: 0

**Called by:**
- `WriteStream` (1)

**Calls:**
- `WritableState` (1)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1114` | Self: 0.0% (0us) | Total: 0.1% (633us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `planApprovalChallengeRelativePath` (1)

### `readPlanApprovalLegacyRecoveryChallenge`
`<project>/.kiro/tools/aidlc-lib.ts:6884` | Self: 0.0% (0us) | Total: 26.5% (156.7ms) | Samples: 0

**Called by:**
- `(anonymous)` (254)

**Calls:**
- `readPlanApprovalRuntimeJson` (254)

### `currentPlanApprovalAsk`
`<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2132` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `runStateContent` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1598` | Self: 0.0% (0us) | Total: 0.3% (1.8ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `withAuditLock`
`<project>/.kiro/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 0.6% (3.9ms) | Samples: 0

**Called by:**
- `async respond` (4)
- `async respond` (1)

**Calls:**
- `acquireAuditLock` (5)

### `(anonymous)`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1079` | Self: 0.0% (0us) | Total: 0.4% (2.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (3)

**Calls:**
- `turnQuestionFields` (2)
- `turnQuestionFields` (1)

### `readAuditShardEvents`
`<project>/.kiro/tools/aidlc-record-core.ts:2995` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `stoppedReviewNote` (1)

**Calls:**
- `readAuditShardTexts` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:823` | Self: 0.0% (0us) | Total: 0.0% (490us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `async messageParse` (1)

### `node:events`
`node:events:10` | Self: 0.0% (0us) | Total: 0.1% (710us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `appendAuditEntryUnlocked`
`<project>/.kiro/tools/aidlc-audit.ts:1295` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `renderAuditBlock` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 1.6% (9.5ms) | Samples: 0

**Called by:**
- `anonymous` (8)

**Calls:**
- `anonymous` (8)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-testing-posture.ts:4968` | Self: 0.0% (0us) | Total: 26.6% (157.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (257)

**Calls:**
- `readPlanApprovalChallenge` (257)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:1160` | Self: 0.0% (0us) | Total: 0.5% (3.0ms) | Samples: 0

**Calls:**
- `stoppedReviewNote` (2)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `tapQuestionLedger`
`<project>/.kiro/tools/aidlc-audit.ts:1071` | Self: 0.0% (0us) | Total: 0.0% (572us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `bound require` (1)

### `sessionBindingPath`
`<project>/.kiro/tools/aidlc-record-core.ts:638` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `readSessionBinding` (2)

**Calls:**
- `sessionRecordPath` (1)
- `sessionRecordPath` (1)

### `bound require`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (572us) | Samples: 0

**Called by:**
- `tapQuestionLedger` (1)

**Calls:**
- `require` (1)

### `releaseAuditLock`
`<project>/.kiro/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.5% (3.3ms) | Samples: 0

**Called by:**
- `withAuditLock` (4)

**Calls:**
- `releaseAuditReceipt` (4)

### `internal:streams/readable`
`internal:streams/readable:14` | Self: 0.0% (0us) | Total: 0.1% (673us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveProjectDirFromHook`
`<project>/.kiro/tools/aidlc-lib.ts:1524` | Self: 0.0% (0us) | Total: 0.0% (523us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `scriptProjectDir` (1)

### `async launcherGate`
`<project>/.kiro/tools/aidlc.ts:4782` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `run` (1)

**Calls:**
- `async launcherGate` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.kiro/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (1)

**Calls:**
- `parseActiveDirectiveMarker` (1)

### `openIn`
`<project>/.kiro/tools/aidlc-questions.ts:664` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `turnQuestionFields` (1)

**Calls:**
- `auditFilePath` (1)

### `appendAuditEntryUnlocked`
`<project>/.kiro/tools/aidlc-audit.ts:1292` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `appendAuditBlockAtPath` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.3% (2.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `makeSafe`
`internal:primordials:53` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `copyProps` (1)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts:1838` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `recordGateWords`
`<project>/.kiro/tools/aidlc-lib.ts:28392` | Self: 0.0% (0us) | Total: 0.1% (982us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `auditFilePath` (1)

### `run`
`<project>/.kiro/tools/aidlc.ts:4789` | Self: 0.0% (0us) | Total: 0.1% (643us) | Samples: 0

**Called by:**
- `startDispatcher` (1)

**Calls:**
- `async launcherGate` (1)

### `acquireNativeGateMutex`
`<project>/.kiro/tools/aidlc-locks.ts:882` | Self: 0.0% (0us) | Total: 0.1% (679us) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `tryAcquireNativeGateMutex` (1)

### `keepMessage`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:853` | Self: 0.0% (0us) | Total: 0.1% (703us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `saveMessage` (1)

### `normalizeRetiredGuardPolicyField`
`<project>/.kiro/tools/aidlc-guard-switch.ts:129` | Self: 0.0% (0us) | Total: 0.0% (492us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `stateFilePath` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.3% (2.3ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (2)
- `transactActiveDirectiveTarget` (2)

**Calls:**
- `releaseReapClaim` (4)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `delegatedWorktreeIntent` (1)

**Calls:**
- `join` (1)

### `keepMessage`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:855` | Self: 0.0% (0us) | Total: 0.0% (539us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `isoTimestamp` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:953` | Self: 0.0% (0us) | Total: 0.8% (5.0ms) | Samples: 0

**Calls:**
- `withAuditLock` (4)
- `withAuditLock` (2)
- `normalizeRetiredGuardPolicyField` (1)

### `acquireReapClaim`
`<project>/.kiro/tools/aidlc-locks.ts:1380` | Self: 0.0% (0us) | Total: 0.1% (679us) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `acquireNativeGateMutex` (1)

### `readPlanApprovalChallenge`
`<project>/.kiro/tools/aidlc-lib.ts:5979` | Self: 0.0% (0us) | Total: 26.6% (157.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (257)

**Calls:**
- `readPlanApprovalRuntimeJson` (257)

### `withAuditLock`
`<project>/.kiro/tools/aidlc-locks.ts:2527` | Self: 0.0% (0us) | Total: 100.0% (952.6ms) | Samples: 0

**Called by:**
- `async respond` (770)
- `(anonymous)` (511)
- `(anonymous)` (250)
- `(anonymous)` (1)

**Calls:**
- `(anonymous)` (511)
- `(anonymous)` (257)
- `(anonymous)` (254)
- `(anonymous)` (250)
- `(anonymous)` (249)
- `(anonymous)` (3)
- `(anonymous)` (3)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `helperSessionRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.1% (858us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `async respond`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:699` | Self: 0.0% (0us) | Total: 0.0% (567us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `hostEnvelopeTurnText` (1)

### `readProtectedQuestion`
`<project>/.kiro/tools/aidlc-lib.ts:6066` | Self: 0.0% (0us) | Total: 26.5% (157.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (249)

**Calls:**
- `readPlanApprovalRuntimeJson` (249)

### `node:fs/promises`
`node:fs/promises:137` | Self: 0.0% (0us) | Total: 0.1% (592us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `asyncWrap` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-audit.ts:957` | Self: 0.0% (0us) | Total: 0.0% (493us) | Samples: 0

**Calls:**
- `RegExp` (1)

### `acquireReapClaim`
`<project>/.kiro/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.3% (2.0ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)
- `tryCreateOwnerStampedDir` (1)

### `parseActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:8837` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

**Calls:**
- `normalizeLegacyGuardRecovery` (1)

### `parseAuditShardEvents`
`<project>/.kiro/tools/aidlc-record-core.ts:2972` | Self: 0.0% (0us) | Total: 0.3% (1.9ms) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `auditBlockField` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-record-human-turn.ts:600` | Self: 0.0% (0us) | Total: 0.5% (3.2ms) | Samples: 0

**Called by:**
- `async run` (6)

**Calls:**
- `async respond` (6)

### `protectedQuestionsElsewhere`
`<project>/.kiro/tools/aidlc-lib.ts:6265` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `protectedQuestionFromAnotherChat` (1)

**Calls:**
- `protectedQuestionPath` (1)

### `internal:streams/legacy`
`internal:streams/legacy:2` | Self: 0.0% (0us) | Total: 0.8% (5.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.4% (2.5ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `openEngineQuestion`
`<project>/.kiro/tools/aidlc-plan-approval-ask.ts:2798` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `readActiveDirectiveMarker` (1)

### `acquireOwnerStampedLockFor`
`<project>/.kiro/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 0.7% (4.5ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (5)
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `create` (4)
- `create` (2)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-testing-posture.ts:5120` | Self: 0.0% (0us) | Total: 0.0% (541us) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `protectedQuestionFromAnotherChat` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-testing-posture.ts:5000` | Self: 0.0% (0us) | Total: 26.5% (156.7ms) | Samples: 0

**Called by:**
- `withAuditLock` (254)

**Calls:**
- `readPlanApprovalLegacyRecoveryChallenge` (254)

### `renderAuditBlock`
`<project>/.kiro/tools/aidlc-audit.ts:1027` | Self: 0.0% (0us) | Total: 0.1% (723us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `redactProjectDirPrefix` (1)

### `node:os`
`node:os:145` | Self: 0.0% (0us) | Total: 0.4% (2.8ms) | Samples: 0

**Calls:**
- `symbolToStringify` (1)

### `readActiveDirectiveMarker`
`<project>/.kiro/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `openEngineQuestion` (1)

**Calls:**
- `readActiveDirectiveMarkerRaw` (1)

### `releaseOwnerStampedLock`
`<project>/.kiro/tools/aidlc-locks.ts:1550` | Self: 0.0% (0us) | Total: 0.0% (502us) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)

**Calls:**
- `randomUUID` (1)

### `markHumanTurn`
`<project>/.kiro/tools/aidlc-lib.ts:28044` | Self: 0.0% (0us) | Total: 0.0% (574us) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `touchTurnMarker` (1)

### `create`
`<project>/.kiro/tools/aidlc-locks.ts:1661` | Self: 0.0% (0us) | Total: 0.5% (2.9ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (4)

**Calls:**
- `releaseReapClaim` (2)
- `releaseReapClaim` (2)

### `readSessionBinding`
`<project>/.kiro/tools/aidlc-record-core.ts:663` | Self: 0.0% (0us) | Total: 0.0% (492us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `parse` (1)

### `applicableTeamUnitScopeStamp`
`<project>/.kiro/tools/aidlc-record-core.ts:3252` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Called by:**
- `scopedAuditShardName` (2)

**Calls:**
- `readStateFile` (2)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4496` | Self: 0.0% (0us) | Total: 0.0% (483us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `createFileURL` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 88.3% | 522.4ms | `[native code]` |
| 6.9% | 40.9ms | `node:util` |
| 1.0% | 6.4ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.8% | 5.1ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 2.8ms | `node:os` |
| 0.4% | 2.6ms | `<project>/.kiro/tools/aidlc-locks.ts` |
| 0.3% | 2.1ms | `<project>/.kiro/hooks/aidlc-record-human-turn.ts` |
| 0.2% | 1.3ms | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 1.2ms | `internal:primordials` |
| 0.1% | 1.0ms | `<project>/.kiro/tools/aidlc-questions.ts` |
| 0.1% | 713us | `node:fs` |
| 0.1% | 703us | `<project>/.kiro/tools/aidlc-message-store.ts` |
| 0.1% | 673us | `internal:streams/from` |
| 0.1% | 620us | `internal:streams/state` |
| 0.0% | 588us | `node:zlib` |
| 0.0% | 559us | `<project>/.kiro/tools/aidlc-audit.ts` |
| 0.0% | 524us | `node:crypto` |
| 0.0% | 483us | `node:url` |
