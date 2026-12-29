# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 167.8ms | 111 | 1.0ms | 99 |

**Top 10:** `spawnSync` 69.3%, `arrayIteratorNextHelper` 14.1%, `existsSync` 2.7%, `anonymous` 2.3%, `readFileSync` 1.6%, `renameSync` 1.6%, `getDeprecationWarningEmitter` 1.5%, `writeFileSync` 1.4%, `runEngineNextDirective` 0.8%, `(module)` 0.8%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 69.3% | 116.3ms | 69.3% | 116.3ms | `spawnSync` | `[native code]` |
| 14.1% | 23.7ms | 14.1% | 23.7ms | `arrayIteratorNextHelper` | `[native code]` |
| 2.7% | 4.6ms | 2.7% | 4.6ms | `existsSync` | `[native code]` |
| 2.3% | 4.0ms | 4.7% | 8.0ms | `anonymous` | `[native code]` |
| 1.6% | 2.7ms | 3.2% | 5.5ms | `readFileSync` | `[native code]` |
| 1.6% | 2.6ms | 3.2% | 5.3ms | `renameSync` | `[native code]` |
| 1.5% | 2.6ms | 1.5% | 2.6ms | `getDeprecationWarningEmitter` | `internal:util/deprecate` |
| 1.4% | 2.5ms | 2.9% | 5.0ms | `writeFileSync` | `[native code]` |
| 0.8% | 1.4ms | 0.8% | 1.4ms | `runEngineNextDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1617` |
| 0.8% | 1.3ms | 0.8% | 1.3ms | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:193` |
| 0.7% | 1.2ms | 0.7% | 1.2ms | `async withProjectDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts` |
| 0.7% | 1.2ms | 0.7% | 1.2ms | `harnessIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts` |
| 0.6% | 1.0ms | 0.6% | 1.0ms | `dlopen` | `[native code]` |
| 0.6% | 1.0ms | 0.6% | 1.0ms | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts` |
| 0.6% | 1.0ms | 1.2% | 2.0ms | `readdirSync` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 78.4% | 131.6ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3057` |
| 78.4% | 131.6ms | 0.0% | 0us | `async runHook` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2997` |
| 78.4% | 131.6ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3024` |
| 78.4% | 131.6ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1719` |
| 77.6% | 130.3ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2348` |
| 77.6% | 130.3ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1716` |
| 70.2% | 117.8ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2006` |
| 69.3% | 116.3ms | 0.0% | 0us | `runEngineNextDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1509` |
| 69.3% | 116.3ms | 69.3% | 116.3ms | `spawnSync` | `[native code]` |
| 14.1% | 23.7ms | 0.0% | 0us | `Set` | `[native code]` |
| 14.1% | 23.7ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:2281` |
| 14.1% | 23.7ms | 14.1% | 23.7ms | `arrayIteratorNextHelper` | `[native code]` |
| 4.7% | 8.0ms | 2.3% | 4.0ms | `anonymous` | `[native code]` |
| 3.2% | 5.5ms | 1.6% | 2.7ms | `readFileSync` | `[native code]` |
| 3.2% | 5.3ms | 1.6% | 2.6ms | `renameSync` | `[native code]` |
| 2.9% | 5.0ms | 1.4% | 2.5ms | `writeFileSync` | `[native code]` |
| 2.7% | 4.6ms | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 2.7% | 4.6ms | 2.7% | 4.6ms | `existsSync` | `[native code]` |
| 2.3% | 3.9ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1385` |
| 2.0% | 3.5ms | 0.0% | 0us | `foldTranscriptIntoLedger` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1717` |
| 2.0% | 3.5ms | 0.0% | 0us | `withUsageLedgerLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1107` |
| 2.0% | 3.5ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1846` |
| 1.9% | 3.2ms | 0.0% | 0us | `async projectMachineOverlapError` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4308` |
| 1.9% | 3.2ms | 0.0% | 0us | `canonicalPolicyPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-install-paths.ts:68` |
| 1.9% | 3.2ms | 0.0% | 0us | `map` | `[native code]` |
| 1.9% | 3.2ms | 0.0% | 0us | `projectPathOverlapsMachineRoots` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-install-paths.ts:101` |
| 1.7% | 3.0ms | 0.0% | 0us | `isPendingSubagentStop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1035` |
| 1.7% | 3.0ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2254` |
| 1.6% | 2.7ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 1.6% | 2.7ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 1.6% | 2.6ms | 0.0% | 0us | `releaseOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1572` |
| 1.5% | 2.6ms | 1.5% | 2.6ms | `getDeprecationWarningEmitter` | `internal:util/deprecate` |
| 1.5% | 2.6ms | 0.0% | 0us | `node:crypto` | `node:crypto:111` |
| 1.5% | 2.5ms | 0.0% | 0us | `releaseAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1865` |
| 1.5% | 2.5ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2532` |
| 1.5% | 2.5ms | 0.0% | 0us | `releaseAuditReceipt` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1787` |
| 1.5% | 2.5ms | 0.0% | 0us | `transactActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9146` |
| 1.5% | 2.5ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2502` |
| 1.5% | 2.5ms | 0.0% | 0us | `acquireOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1625` |
| 1.5% | 2.5ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1677` |
| 1.5% | 2.5ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1655` |
| 1.5% | 2.5ms | 0.0% | 0us | `acquireAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1840` |
| 1.4% | 2.5ms | 0.0% | 0us | `writeOwnerStamp` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:970` |
| 1.4% | 2.5ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1233` |
| 1.4% | 2.4ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1598` |
| 1.3% | 2.1ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1939` |
| 1.2% | 2.0ms | 0.6% | 1.0ms | `readdirSync` | `[native code]` |
| 0.9% | 1.5ms | 0.0% | 0us | `releaseReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1431` |
| 0.9% | 1.5ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1606` |
| 0.8% | 1.4ms | 0.8% | 1.4ms | `runEngineNextDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1617` |
| 0.8% | 1.4ms | 0.0% | 0us | `intentUsageKey` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:828` |
| 0.8% | 1.4ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:505` |
| 0.8% | 1.4ms | 0.0% | 0us | `readActiveIntentCursor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:57` |
| 0.8% | 1.4ms | 0.0% | 0us | `withAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2527` |
| 0.8% | 1.4ms | 0.0% | 0us | `activeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:116` |
| 0.8% | 1.4ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1728` |
| 0.8% | 1.4ms | 0.0% | 0us | `intentUuidForSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:2005` |
| 0.8% | 1.4ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1940` |
| 0.8% | 1.4ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1235` |
| 0.8% | 1.3ms | 0.8% | 1.3ms | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:193` |
| 0.7% | 1.3ms | 0.0% | 0us | `selectedRecordIsFinished` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:7553` |
| 0.7% | 1.3ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1715` |
| 0.7% | 1.2ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 0.7% | 1.2ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1766` |
| 0.7% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.7% | 1.2ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.7% | 1.2ms | 0.7% | 1.2ms | `async withProjectDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts` |
| 0.7% | 1.2ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4403` |
| 0.7% | 1.2ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4729` |
| 0.7% | 1.2ms | 0.0% | 0us | `async execute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3612` |
| 0.7% | 1.2ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4399` |
| 0.7% | 1.2ms | 0.0% | 0us | `async execute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3635` |
| 0.7% | 1.2ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4731` |
| 0.7% | 1.2ms | 0.0% | 0us | `handleRouteOnly` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2234` |
| 0.7% | 1.2ms | 0.0% | 0us | `discoverProjectHarnesses` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts:422` |
| 0.7% | 1.2ms | 0.0% | 0us | `resolveHookPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:1390` |
| 0.7% | 1.2ms | 0.7% | 1.2ms | `harnessIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts` |
| 0.7% | 1.2ms | 0.0% | 0us | `resolveNoun` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2330` |
| 0.7% | 1.2ms | 0.0% | 0us | `ourFlagLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2581` |
| 0.7% | 1.2ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4523` |
| 0.7% | 1.2ms | 0.0% | 0us | `resolveEngine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2368` |
| 0.7% | 1.2ms | 0.0% | 0us | `resolveActionFrom` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2688` |
| 0.6% | 1.1ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1602` |
| 0.6% | 1.0ms | 0.0% | 0us | `tryAcquireNativeGateMutex` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:860` |
| 0.6% | 1.0ms | 0.6% | 1.0ms | `dlopen` | `[native code]` |
| 0.6% | 1.0ms | 0.0% | 0us | `dlopen` | `bun:ffi:152` |
| 0.6% | 1.0ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1380` |
| 0.6% | 1.0ms | 0.0% | 0us | `acquireNativeGateMutex` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:882` |
| 0.6% | 1.0ms | 0.0% | 0us | `loadPosixGateApi` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:696` |
| 0.6% | 1.0ms | 0.6% | 1.0ms | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts` |
| 0.6% | 1.0ms | 0.0% | 0us | `readActiveDirectiveMarker` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9809` |
| 0.6% | 1.0ms | 0.0% | 0us | `activeDirectiveMarkerPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:8690` |
| 0.6% | 1.0ms | 0.0% | 0us | `async stop` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1842` |
| 0.6% | 1.0ms | 0.0% | 0us | `listIntents` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:500` |
| 0.6% | 1.0ms | 0.0% | 0us | `recordKeptEntries` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:400` |
| 0.6% | 1.0ms | 0.0% | 0us | `listIntentDirs` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:251` |
| 0.6% | 1.0ms | 0.0% | 0us | `readIntentRegistry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:354` |
| 0.6% | 1.0ms | 0.0% | 0us | `transactActiveDirective` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9040` |
| 0.6% | 1.0ms | 0.0% | 0us | `resolveActiveDirectiveTarget` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:8644` |

## Function Details

### `spawnSync`
`[native code]` | Self: 69.3% (116.3ms) | Total: 69.3% (116.3ms) | Samples: 92

**Called by:**
- `runEngineNextDirective` (92)

### `arrayIteratorNextHelper`
`[native code]` | Self: 14.1% (23.7ms) | Total: 14.1% (23.7ms) | Samples: 1

**Called by:**
- `Set` (1)

### `existsSync`
`[native code]` | Self: 2.7% (4.6ms) | Total: 2.7% (4.6ms) | Samples: 2

**Called by:**
- `existsSync` (2)

### `anonymous`
`[native code]` | Self: 2.3% (4.0ms) | Total: 4.7% (8.0ms) | Samples: 2

**Called by:**
- `node:fs` (1)
- `internal:fs/streams` (1)
- `internal:validators` (1)
- `get ReadStream` (1)

**Calls:**
- `internal:fs/streams` (1)
- `internal:validators` (1)

### `readFileSync`
`[native code]` | Self: 1.6% (2.7ms) | Total: 3.2% (5.5ms) | Samples: 2

**Called by:**
- `readFileSync` (2)
- `selectedRecordIsFinished` (1)
- `readActiveIntentCursor` (1)

**Calls:**
- `readFileSync` (2)

### `renameSync`
`[native code]` | Self: 1.6% (2.6ms) | Total: 3.2% (5.3ms) | Samples: 2

**Called by:**
- `releaseOwnerStampedLock` (2)
- `renameSync` (2)

**Calls:**
- `renameSync` (2)

### `getDeprecationWarningEmitter`
`internal:util/deprecate` | Self: 1.5% (2.6ms) | Total: 1.5% (2.6ms) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `writeFileSync`
`[native code]` | Self: 1.4% (2.5ms) | Total: 2.9% (5.0ms) | Samples: 2

**Called by:**
- `writeFileSync` (2)
- `writeOwnerStamp` (2)

**Calls:**
- `writeFileSync` (2)

### `runEngineNextDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1617` | Self: 0.8% (1.4ms) | Total: 0.8% (1.4ms) | Samples: 1

**Called by:**
- `async stop` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:193` | Self: 0.8% (1.3ms) | Total: 0.8% (1.3ms) | Samples: 1

### `async withProjectDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts` | Self: 0.7% (1.2ms) | Total: 0.7% (1.2ms) | Samples: 1

**Called by:**
- `async execute` (1)

### `harnessIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.7% (1.2ms) | Total: 0.7% (1.2ms) | Samples: 1

**Called by:**
- `discoverProjectHarnesses` (1)

### `dlopen`
`[native code]` | Self: 0.6% (1.0ms) | Total: 0.6% (1.0ms) | Samples: 1

**Called by:**
- `dlopen` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts` | Self: 0.6% (1.0ms) | Total: 0.6% (1.0ms) | Samples: 1

**Called by:**
- `activeDirectiveMarkerPath` (1)

### `readdirSync`
`[native code]` | Self: 0.6% (1.0ms) | Total: 1.2% (2.0ms) | Samples: 1

**Called by:**
- `readdirSync` (1)
- `listIntentDirs` (1)

**Calls:**
- `readdirSync` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1842` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `readActiveDirectiveMarker` (1)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.9% (1.5ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseReapClaim` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1940` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `transactActiveDirectiveTarget` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1235` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `existsSync` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 1.6% (2.7ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveActionFrom`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)

### `releaseOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1572` | Self: 0.0% (0us) | Total: 1.6% (2.6ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `renameSync` (2)

### `handleRouteOnly`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2234` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `resolveNoun` (1)

**Calls:**
- `resolveHookPath` (1)

### `readActiveIntentCursor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:57` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `activeIntent` (1)

**Calls:**
- `readFileSync` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 1.4% (2.5ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (2)

**Calls:**
- `writeOwnerStamp` (2)

### `canonicalPolicyPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-install-paths.ts:68` | Self: 0.0% (0us) | Total: 1.9% (3.2ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `existsSync` (1)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (1)

### `isPendingSubagentStop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1035` | Self: 0.0% (0us) | Total: 1.7% (3.0ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `withAuditLock` (1)
- `withAuditLock` (1)

### `writeOwnerStamp`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:970` | Self: 0.0% (0us) | Total: 1.4% (2.5ms) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (2)

**Calls:**
- `writeFileSync` (2)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 1.9% (3.2ms) | Samples: 0

**Called by:**
- `projectPathOverlapsMachineRoots` (1)

**Calls:**
- `canonicalPolicyPath` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1766` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `(anonymous)` (1)

### `async runHook`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2997` | Self: 0.0% (0us) | Total: 78.4% (131.6ms) | Samples: 0

**Calls:**
- `async runHookModule` (104)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.6% (1.1ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `readIntentRegistry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:354` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `recordKeptEntries` (1)

### `resolveHookPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:1390` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `handleRouteOnly` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `releaseAuditReceipt`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (2)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2348` | Self: 0.0% (0us) | Total: 77.6% (130.3ms) | Samples: 0

**Called by:**
- `async run` (103)

**Calls:**
- `async stop` (93)
- `async stop` (3)
- `async stop` (2)
- `async stop` (2)
- `async stop` (1)
- `async stop` (1)
- `async stop` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2254` | Self: 0.0% (0us) | Total: 1.7% (3.0ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `isPendingSubagentStop` (2)

### `dlopen`
`bun:ffi:152` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `loadPosixGateApi` (1)

**Calls:**
- `dlopen` (1)

### `listIntentDirs`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:251` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `recordKeptEntries` (1)

**Calls:**
- `readdirSync` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 2.7% (4.6ms) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (1)
- `canonicalPolicyPath` (1)

**Calls:**
- `existsSync` (2)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1728` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `withAuditLock` (1)

**Calls:**
- `intentUsageKey` (1)

### `activeIntent`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:116` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `readActiveIntentCursor` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `get ReadStream` (1)

### `loadPosixGateApi`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:696` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `tryAcquireNativeGateMutex` (1)

**Calls:**
- `dlopen` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1716` | Self: 0.0% (0us) | Total: 77.6% (130.3ms) | Samples: 0

**Called by:**
- `async run` (103)

**Calls:**
- `async stop` (103)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 2.3% (3.9ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (2)
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (2)
- `tryCreateOwnerStampedDir` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `anonymous` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2502` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `isPendingSubagentStop` (1)
- `withUsageLedgerLock` (1)

**Calls:**
- `acquireAuditLock` (2)

### `selectedRecordIsFinished`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:7553` | Self: 0.0% (0us) | Total: 0.7% (1.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `readFileSync` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:2281` | Self: 0.0% (0us) | Total: 14.1% (23.7ms) | Samples: 0

**Calls:**
- `Set` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async execute`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3612` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `ourFlagLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Calls:**
- `async main` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:2006` | Self: 0.0% (0us) | Total: 70.2% (117.8ms) | Samples: 0

**Called by:**
- `async stop` (93)

**Calls:**
- `runEngineNextDirective` (92)
- `runEngineNextDirective` (1)

### `acquireOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLockFor` (2)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1598` | Self: 0.0% (0us) | Total: 1.4% (2.4ms) | Samples: 0

**Called by:**
- `transactActiveDirectiveTarget` (1)
- `releaseAuditReceipt` (1)

**Calls:**
- `acquireReapClaim` (2)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1939` | Self: 0.0% (0us) | Total: 1.3% (2.1ms) | Samples: 0

**Called by:**
- `async stop` (2)

**Calls:**
- `transactActiveDirectiveTarget` (1)
- `transactActiveDirective` (1)

### `node:crypto`
`node:crypto:111` | Self: 0.0% (0us) | Total: 1.5% (2.6ms) | Samples: 0

**Calls:**
- `getDeprecationWarningEmitter` (1)

### `transactActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9146` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `async stop` (1)
- `async stop` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `projectPathOverlapsMachineRoots`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-install-paths.ts:101` | Self: 0.0% (0us) | Total: 1.9% (3.2ms) | Samples: 0

**Called by:**
- `async projectMachineOverlapError` (1)

**Calls:**
- `map` (1)

### `transactActiveDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9040` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `recordKeptEntries`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:400` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `readIntentRegistry` (1)

**Calls:**
- `listIntentDirs` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 1.6% (2.7ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `releaseReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.9% (1.5ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `runEngineNextDirective`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1509` | Self: 0.0% (0us) | Total: 69.3% (116.3ms) | Samples: 0

**Called by:**
- `async stop` (92)

**Calls:**
- `spawnSync` (92)

### `acquireAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `withAuditLock` (2)

**Calls:**
- `acquireOwnerStampedLock` (2)

### `tryAcquireNativeGateMutex`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:860` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `acquireNativeGateMutex` (1)

**Calls:**
- `loadPosixGateApi` (1)

### `resolveActiveDirectiveTarget`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `transactActiveDirective` (1)

**Calls:**
- `listIntents` (1)

### `withUsageLedgerLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1107` | Self: 0.0% (0us) | Total: 2.0% (3.5ms) | Samples: 0

**Called by:**
- `foldTranscriptIntoLedger` (3)

**Calls:**
- `withAuditLock` (1)
- `withAuditLock` (1)
- `withAuditLock` (1)

### `async projectMachineOverlapError`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 1.9% (3.2ms) | Samples: 0

**Calls:**
- `projectPathOverlapsMachineRoots` (1)

### `foldTranscriptIntoLedger`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:1717` | Self: 0.0% (0us) | Total: 2.0% (3.5ms) | Samples: 0

**Called by:**
- `async stop` (3)

**Calls:**
- `withUsageLedgerLock` (3)

### `async execute`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3024` | Self: 0.0% (0us) | Total: 78.4% (131.6ms) | Samples: 0

**Called by:**
- `async runHookModule` (104)

**Calls:**
- `async run` (104)

### `Set`
`[native code]` | Self: 0.0% (0us) | Total: 14.1% (23.7ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `arrayIteratorNextHelper` (1)

### `intentUsageKey`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-usage.ts:828` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `intentUuidForSelection` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:3057` | Self: 0.0% (0us) | Total: 78.4% (131.6ms) | Samples: 0

**Called by:**
- `async runHook` (104)

**Calls:**
- `async runHookModule` (104)

### `activeDirectiveMarkerPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `resolveNoun`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2330` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `resolveEngine` (1)

**Calls:**
- `handleRouteOnly` (1)

### `intentUuidForSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:2005` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `intentUsageKey` (1)

**Calls:**
- `listIntents` (1)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1380` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `acquireNativeGateMutex` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1715` | Self: 0.0% (0us) | Total: 0.7% (1.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `selectedRecordIsFinished` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1719` | Self: 0.0% (0us) | Total: 78.4% (131.6ms) | Samples: 0

**Called by:**
- `async runHookModule` (104)

**Calls:**
- `async run` (103)
- `async run` (1)

### `resolveEngine`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:2368` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveNoun` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async withRoutePolicy` (1)

### `readActiveDirectiveMarker`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `async stop` (1)

**Calls:**
- `activeDirectiveMarkerPath` (1)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `releaseAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `withAuditLock` (2)

**Calls:**
- `releaseAuditReceipt` (2)

### `acquireOwnerStampedLockFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (2)

**Calls:**
- `create` (2)

### `listIntents`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-record-core.ts:505` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `intentUuidForSelection` (1)

**Calls:**
- `activeIntent` (1)

### `async stop`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts:1846` | Self: 0.0% (0us) | Total: 2.0% (3.5ms) | Samples: 0

**Called by:**
- `async stop` (3)

**Calls:**
- `foldTranscriptIntoLedger` (3)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2527` | Self: 0.0% (0us) | Total: 0.8% (1.4ms) | Samples: 0

**Called by:**
- `withUsageLedgerLock` (1)

**Calls:**
- `(anonymous)` (1)

### `withAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:2532` | Self: 0.0% (0us) | Total: 1.5% (2.5ms) | Samples: 0

**Called by:**
- `isPendingSubagentStop` (1)
- `withUsageLedgerLock` (1)

**Calls:**
- `releaseAuditLock` (2)

### `discoverProjectHarnesses`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (0us) | Total: 0.7% (1.2ms) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `harnessIdentity` (1)

### `acquireNativeGateMutex`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-locks.ts:882` | Self: 0.0% (0us) | Total: 0.6% (1.0ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `tryAcquireNativeGateMutex` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 94.6% | 158.8ms | `[native code]` |
| 1.5% | 2.6ms | `internal:util/deprecate` |
| 1.5% | 2.6ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc.ts` |
| 0.8% | 1.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/hooks/aidlc-continue-workflow.ts` |
| 0.7% | 1.2ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-runtime-paths.ts` |
| 0.6% | 1.0ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-continue-1798575710380/.claude/tools/aidlc-lib.ts` |
