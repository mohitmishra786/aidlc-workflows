# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 523.8ms | 392 | 1.0ms | 98 |

**Top 10:** `sleepSync` 89.3%, `anonymous` 3.9%, `cwd` 2.0%, `renameSync` 0.7%, `readFileSync` 0.5%, `writeFileSync` 0.5%, `rmSync` 0.4%, `existsSync` 0.2%, `runtimeHarnessName` 0.2%, `replace` 0.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 89.3% | 468.0ms | 89.3% | 468.0ms | `sleepSync` | `[native code]` |
| 3.9% | 20.7ms | 11.4% | 60.0ms | `anonymous` | `[native code]` |
| 2.0% | 10.6ms | 2.0% | 10.6ms | `cwd` | `[native code]` |
| 0.7% | 4.1ms | 1.5% | 8.2ms | `renameSync` | `[native code]` |
| 0.5% | 2.8ms | 1.0% | 5.7ms | `readFileSync` | `[native code]` |
| 0.5% | 2.6ms | 1.0% | 5.2ms | `writeFileSync` | `[native code]` |
| 0.4% | 2.5ms | 0.4% | 2.5ms | `rmSync` | `[native code]` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `existsSync` | `[native code]` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `runtimeHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `replace` | `[native code]` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2214` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 1.2ms | 89.6% | 469.2ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2401` |
| 0.2% | 1.2ms | 0.5% | 2.7ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2386` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `readUnitScopeStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 1.0ms | 0.2% | 1.0ms | `assertNoSymlinkInChainOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2121` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 946.5ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2527` |
| 91.3% | 478.5ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1063` |
| 90.1% | 471.9ms | 0.0% | 0us | `readPlanApprovalRuntimeJson` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:5941` |
| 89.6% | 469.2ms | 0.2% | 1.2ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2401` |
| 89.3% | 468.0ms | 89.3% | 468.0ms | `sleepSync` | `[native code]` |
| 59.7% | 313.1ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1117` |
| 31.0% | 162.7ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:5000` |
| 31.0% | 162.7ms | 0.0% | 0us | `readPlanApprovalLegacyRecoveryChallenge` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:6884` |
| 30.3% | 158.8ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:5119` |
| 30.3% | 158.8ms | 0.0% | 0us | `readProtectedQuestion` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:6066` |
| 30.3% | 158.8ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1115` |
| 28.7% | 150.3ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:4968` |
| 28.7% | 150.3ms | 0.0% | 0us | `readPlanApprovalChallenge` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:5979` |
| 11.4% | 60.0ms | 3.9% | 20.7ms | `anonymous` | `[native code]` |
| 2.9% | 15.6ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 2.9% | 15.6ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 2.9% | 15.6ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 2.0% | 10.6ms | 2.0% | 10.6ms | `cwd` | `[native code]` |
| 2.0% | 10.6ms | 0.0% | 0us | `dropDotenvNames` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts:174` |
| 2.0% | 10.6ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts:195` |
| 1.5% | 8.2ms | 0.7% | 4.1ms | `renameSync` | `[native code]` |
| 1.0% | 5.7ms | 0.5% | 2.8ms | `readFileSync` | `[native code]` |
| 1.0% | 5.3ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1153` |
| 1.0% | 5.3ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1677` |
| 1.0% | 5.2ms | 0.5% | 2.6ms | `writeFileSync` | `[native code]` |
| 0.7% | 4.1ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1236` |
| 0.7% | 4.0ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2532` |
| 0.7% | 4.0ms | 0.0% | 0us | `releaseAuditReceipt` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1787` |
| 0.7% | 4.0ms | 0.0% | 0us | `releaseAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1865` |
| 0.7% | 3.8ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:613` |
| 0.7% | 3.7ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1385` |
| 0.5% | 2.9ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1606` |
| 0.5% | 2.8ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:953` |
| 0.5% | 2.8ms | 0.0% | 0us | `activeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:116` |
| 0.5% | 2.8ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1871` |
| 0.5% | 2.8ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2502` |
| 0.5% | 2.8ms | 0.0% | 0us | `acquireAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1840` |
| 0.5% | 2.8ms | 0.0% | 0us | `acquireOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1625` |
| 0.5% | 2.7ms | 0.2% | 1.2ms | `readAtomicReplacedFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2386` |
| 0.5% | 2.7ms | 0.0% | 0us | `releaseReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1431` |
| 0.5% | 2.7ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:600` |
| 0.5% | 2.7ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1183` |
| 0.5% | 2.7ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1193` |
| 0.5% | 2.6ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1655` |
| 0.4% | 2.5ms | 0.4% | 2.5ms | `rmSync` | `[native code]` |
| 0.4% | 2.5ms | 0.0% | 0us | `releaseOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1573` |
| 0.4% | 2.4ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9087` |
| 0.4% | 2.4ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.4% | 2.4ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.2% | 1.5ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9146` |
| 0.2% | 1.5ms | 0.0% | 0us | `releaseOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1539` |
| 0.2% | 1.5ms | 0.0% | 0us | `inspectOwnerStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:993` |
| 0.2% | 1.5ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1658` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `existsSync` | `[native code]` |
| 0.2% | 1.4ms | 0.0% | 0us | `appendAuditEntryUnlocked` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-audit.ts:1291` |
| 0.2% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1068` |
| 0.2% | 1.4ms | 0.0% | 0us | `auditFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2253` |
| 0.2% | 1.4ms | 0.0% | 0us | `resolveRecordDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:145` |
| 0.2% | 1.4ms | 0.0% | 0us | `readActiveIntentCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:71` |
| 0.2% | 1.4ms | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.2% | 1.4ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1003` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `runtimeHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `replace` | `[native code]` |
| 0.2% | 1.4ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:629` |
| 0.2% | 1.4ms | 0.0% | 0us | `maskSecretShapes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-audit.ts:973` |
| 0.2% | 1.4ms | 0.0% | 0us | `sayIfKeyShaped` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:798` |
| 0.2% | 1.4ms | 0.0% | 0us | `markReapGateReleasable` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1340` |
| 0.2% | 1.4ms | 0.0% | 0us | `releaseReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1429` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `readRegularFileNoFollowOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2214` |
| 0.2% | 1.4ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.2% | 1.4ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.2% | 1.4ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.2% | 1.4ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.2% | 1.3ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1602` |
| 0.2% | 1.3ms | 0.0% | 0us | `readActiveIntentCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:57` |
| 0.2% | 1.3ms | 0.0% | 0us | `transactActiveDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9040` |
| 0.2% | 1.3ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:8627` |
| 0.2% | 1.3ms | 0.0% | 0us | `copiedAuditBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2861` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 1.3ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1160` |
| 0.2% | 1.3ms | 0.0% | 0us | `readAuditShardEvents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2996` |
| 0.2% | 1.3ms | 0.0% | 0us | `stoppedReviewNote` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:360` |
| 0.2% | 1.3ms | 0.0% | 0us | `map` | `[native code]` |
| 0.2% | 1.2ms | 0.0% | 0us | `enterHookWorkflow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:7521` |
| 0.2% | 1.2ms | 0.0% | 0us | `workflowParticipation` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1934` |
| 0.2% | 1.2ms | 0.0% | 0us | `joinedByLocalEvidence` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1948` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `readUnitScopeStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 1.2ms | 0.0% | 0us | `async respond` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:781` |
| 0.2% | 1.2ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1661` |
| 0.2% | 1.1ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.2% | 1.1ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.2% | 1.1ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.2% | 1.1ms | 0.0% | 0us | `writeOwnerStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:970` |
| 0.2% | 1.1ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1233` |
| 0.2% | 1.1ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1598` |
| 0.2% | 1.0ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1096` |
| 0.2% | 1.0ms | 0.2% | 1.0ms | `assertNoSymlinkInChainOrThrow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2121` |
| 0.2% | 1.0ms | 0.0% | 0us | `recordGateWords` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:28405` |

## Function Details

### `sleepSync`
`[native code]` | Self: 89.3% (468.0ms) | Total: 89.3% (468.0ms) | Samples: 369

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (369)

### `anonymous`
`[native code]` | Self: 3.9% (20.7ms) | Total: 11.4% (60.0ms) | Samples: 4

**Called by:**
- `node:fs` (1)
- `node:crypto` (1)
- `internal:validators` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `node:stream` (1)
- `node:zlib` (1)
- `internal:fs/streams` (1)
- `internal:stream` (1)
- `get WriteStream` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:fs/streams` (1)
- `internal:validators` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `node:stream` (1)
- `internal:stream` (1)
- `internal:streams/lazy_transform` (1)

### `cwd`
`[native code]` | Self: 2.0% (10.6ms) | Total: 2.0% (10.6ms) | Samples: 1

**Called by:**
- `dropDotenvNames` (1)

### `renameSync`
`[native code]` | Self: 0.7% (4.1ms) | Total: 1.5% (8.2ms) | Samples: 3

**Called by:**
- `tryCreateOwnerStampedDir` (3)
- `renameSync` (3)

**Calls:**
- `renameSync` (3)

### `readFileSync`
`[native code]` | Self: 0.5% (2.8ms) | Total: 1.0% (5.7ms) | Samples: 2

**Called by:**
- `readFileSync` (2)
- `inspectOwnerStamp` (1)
- `readActiveIntentCursor` (1)

**Calls:**
- `readFileSync` (2)

### `writeFileSync`
`[native code]` | Self: 0.5% (2.6ms) | Total: 1.0% (5.2ms) | Samples: 2

**Called by:**
- `writeFileSync` (2)
- `writeOwnerStamp` (1)
- `markReapGateReleasable` (1)

**Calls:**
- `writeFileSync` (2)

### `rmSync`
`[native code]` | Self: 0.4% (2.5ms) | Total: 0.4% (2.5ms) | Samples: 2

**Called by:**
- `releaseOwnerStampedLock` (2)

### `existsSync`
`[native code]` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `existsSync` (1)

### `runtimeHarnessName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `async respond` (1)

### `replace`
`[native code]` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `maskSecretShapes` (1)

### `readRegularFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2214` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `readAtomicReplacedFileNoFollowOrThrow` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` | Self: 0.2% (1.3ms) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `map` (1)

### `readAtomicReplacedFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2401` | Self: 0.2% (1.2ms) | Total: 89.6% (469.2ms) | Samples: 1

**Called by:**
- `readPlanApprovalRuntimeJson` (370)

**Calls:**
- `sleepSync` (369)

### `readAtomicReplacedFileNoFollowOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2386` | Self: 0.2% (1.2ms) | Total: 0.5% (2.7ms) | Samples: 1

**Called by:**
- `readPlanApprovalRuntimeJson` (2)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `readUnitScopeStamp`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 1

**Called by:**
- `joinedByLocalEvidence` (1)

### `assertNoSymlinkInChainOrThrow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2121` | Self: 0.2% (1.0ms) | Total: 0.2% (1.0ms) | Samples: 1

**Called by:**
- `recordGateWords` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1598` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `acquireReapClaim` (1)

### `activeIntent`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:116` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (2)

**Calls:**
- `readActiveIntentCursor` (1)
- `readActiveIntentCursor` (1)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.5% (2.9ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `releaseReapClaim` (1)
- `releaseReapClaim` (1)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9087` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `async respond` (2)

**Calls:**
- `acquireOwnerStampedLockFor` (2)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1658` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 2.9% (15.6ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `inspectOwnerStamp`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:993` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `releaseOwnerStampedLock` (1)

**Calls:**
- `readFileSync` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1068` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `appendAuditEntryUnlocked` (1)

### `appendAuditEntryUnlocked`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-audit.ts:1291` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `auditFilePath` (1)

### `releaseReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.5% (2.7ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)
- `create` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)
- `releaseOwnerStampedLock` (1)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.7% (3.7ms) | Samples: 0

**Called by:**
- `create` (2)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (2)
- `tryCreateOwnerStampedDir` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:613` | Self: 0.0% (0us) | Total: 0.7% (3.8ms) | Samples: 0

**Called by:**
- `(module)` (2)

**Calls:**
- `async run` (2)
- `(anonymous)` (1)

### `releaseOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 0.4% (2.5ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseReapClaim` (1)

**Calls:**
- `rmSync` (2)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1003` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Calls:**
- `sayIfKeyShaped` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `copiedAuditBlocks` (1)

**Calls:**
- `(anonymous)` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `async respond` (1)
- `async respond` (1)

**Calls:**
- `acquireAuditLock` (2)

### `workflowParticipation`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1934` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `joinedByLocalEvidence` (1)

### `enterHookWorkflow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:7521` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `workflowParticipation` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:629` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1236` | Self: 0.0% (0us) | Total: 0.7% (4.1ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (2)
- `create` (1)

**Calls:**
- `renameSync` (3)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `get WriteStream` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `readActiveIntentCursor` (1)

**Calls:**
- `existsSync` (1)

### `readActiveIntentCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:71` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `activeIntent` (1)

**Calls:**
- `existsSync` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1183` | Self: 0.0% (0us) | Total: 0.5% (2.7ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `async respond` (1)
- `async respond` (1)

### `acquireOwnerStampedLockFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 1.0% (5.3ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (2)
- `transactActiveDirectiveTarget` (2)

**Calls:**
- `create` (2)
- `create` (1)
- `create` (1)

### `readPlanApprovalChallenge`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:5979` | Self: 0.0% (0us) | Total: 28.7% (150.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (118)

**Calls:**
- `readPlanApprovalRuntimeJson` (118)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:5000` | Self: 0.0% (0us) | Total: 31.0% (162.7ms) | Samples: 0

**Called by:**
- `withAuditLock` (128)

**Calls:**
- `readPlanApprovalLegacyRecoveryChallenge` (128)

### `releaseReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1429` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `markReapGateReleasable` (1)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `readPlanApprovalLegacyRecoveryChallenge`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:6884` | Self: 0.0% (0us) | Total: 31.0% (162.7ms) | Samples: 0

**Called by:**
- `(anonymous)` (128)

**Calls:**
- `readPlanApprovalRuntimeJson` (128)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:8627` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `transactActiveDirective` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:953` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Calls:**
- `withAuditLock` (1)
- `withAuditLock` (1)

### `releaseAuditReceipt`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.7% (4.0ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (3)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 2.9% (15.6ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1153` | Self: 0.0% (0us) | Total: 1.0% (5.3ms) | Samples: 0

**Calls:**
- `transactActiveDirectiveTarget` (2)
- `transactActiveDirective` (1)
- `transactActiveDirectiveTarget` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `readAuditShardEvents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2996` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `stoppedReviewNote` (1)

**Calls:**
- `copiedAuditBlocks` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:600` | Self: 0.0% (0us) | Total: 0.5% (2.7ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `async respond` (2)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 2.9% (15.6ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:781` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `enterHookWorkflow` (1)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1063` | Self: 0.0% (0us) | Total: 91.3% (478.5ms) | Samples: 0

**Calls:**
- `withAuditLock` (374)
- `withAuditLock` (2)
- `withAuditLock` (1)

### `auditFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2253` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `resolveRecordDir` (1)

### `resolveRecordDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1115` | Self: 0.0% (0us) | Total: 30.3% (158.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (126)

**Calls:**
- `withAuditLock` (126)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1871` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (1)
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `activeIntent` (2)

### `async respond`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1160` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Calls:**
- `stoppedReviewNote` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `maskSecretShapes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-audit.ts:973` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `sayIfKeyShaped` (1)

**Calls:**
- `replace` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:4968` | Self: 0.0% (0us) | Total: 28.7% (150.3ms) | Samples: 0

**Called by:**
- `withAuditLock` (118)

**Calls:**
- `readPlanApprovalChallenge` (118)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.4% (2.4ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `releaseAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.7% (4.0ms) | Samples: 0

**Called by:**
- `withAuditLock` (3)

**Calls:**
- `releaseAuditReceipt` (3)

### `dropDotenvNames`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts:174` | Self: 0.0% (0us) | Total: 2.0% (10.6ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `cwd` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `copiedAuditBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:2861` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `map` (1)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.5% (2.6ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (2)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 0.7% (4.0ms) | Samples: 0

**Called by:**
- `async respond` (2)
- `async respond` (1)

**Calls:**
- `releaseAuditLock` (3)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1117` | Self: 0.0% (0us) | Total: 59.7% (313.1ms) | Samples: 0

**Called by:**
- `withAuditLock` (246)

**Calls:**
- `withAuditLock` (246)

### `readProtectedQuestion`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:6066` | Self: 0.0% (0us) | Total: 30.3% (158.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (126)

**Calls:**
- `readPlanApprovalRuntimeJson` (126)

### `transactActiveDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9040` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `acquireAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLock` (2)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1661` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `releaseReapClaim` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `writeOwnerStamp` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-testing-posture.ts:5119` | Self: 0.0% (0us) | Total: 30.3% (158.8ms) | Samples: 0

**Called by:**
- `withAuditLock` (126)

**Calls:**
- `readProtectedQuestion` (126)

### `sayIfKeyShaped`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:798` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `maskSecretShapes` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1193` | Self: 0.0% (0us) | Total: 0.5% (2.7ms) | Samples: 0

**Calls:**
- `async run` (2)

### `stoppedReviewNote`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:360` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `readAuditShardEvents` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/hooks/aidlc-record-human-turn.ts:1096` | Self: 0.0% (0us) | Total: 0.2% (1.0ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `recordGateWords` (1)

### `markReapGateReleasable`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1340` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)

**Calls:**
- `writeFileSync` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 2.0% (10.6ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `joinedByLocalEvidence`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:1948` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Called by:**
- `workflowParticipation` (1)

**Calls:**
- `readUnitScopeStamp` (1)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:9146` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `async respond` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)

### `writeOwnerStamp`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:970` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `writeFileSync` (1)

### `readActiveIntentCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts:57` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `activeIntent` (1)

**Calls:**
- `readFileSync` (1)

### `readPlanApprovalRuntimeJson`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:5941` | Self: 0.0% (0us) | Total: 90.1% (471.9ms) | Samples: 0

**Called by:**
- `readPlanApprovalLegacyRecoveryChallenge` (128)
- `readProtectedQuestion` (126)
- `readPlanApprovalChallenge` (118)

**Calls:**
- `readAtomicReplacedFileNoFollowOrThrow` (370)
- `readAtomicReplacedFileNoFollowOrThrow` (2)

### `releaseOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1539` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)

**Calls:**
- `inspectOwnerStamp` (1)

### `acquireOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.5% (2.8ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLockFor` (2)

### `recordGateWords`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-lib.ts:28405` | Self: 0.0% (0us) | Total: 0.2% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `assertNoSymlinkInChainOrThrow` (1)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.2% (1.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `anonymous` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts:2527` | Self: 0.0% (0us) | Total: 100.0% (946.5ms) | Samples: 0

**Called by:**
- `async respond` (374)
- `(anonymous)` (246)
- `(anonymous)` (126)

**Calls:**
- `(anonymous)` (246)
- `(anonymous)` (128)
- `(anonymous)` (126)
- `(anonymous)` (126)
- `(anonymous)` (118)
- `(anonymous)` (1)
- `(anonymous)` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 98.2% | 514.6ms | `[native code]` |
| 0.9% | 5.0ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-locks.ts` |
| 0.4% | 2.5ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-record-core.ts` |
| 0.2% | 1.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/probe5-1798575714418/.claude/tools/aidlc-runtime-paths.ts` |
