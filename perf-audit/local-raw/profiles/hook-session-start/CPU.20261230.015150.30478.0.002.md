# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 94.0ms | 38 | 1.0ms | 124 |

**Top 10:** `engineDirFor` 27.5%, `spawnSync` 20.1%, `(anonymous)` 14.7%, `anonymous` 8.0%, `async execute` 4.3%, `readFileSync` 3.8%, `async main` 2.6%, `join` 1.8%, `rmSync` 1.5%, `resolveWorkflowSelection` 1.4%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 27.5% | 25.8ms | 27.5% | 25.8ms | `engineDirFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` |
| 20.1% | 18.9ms | 20.1% | 18.9ms | `spawnSync` | `[native code]` |
| 14.7% | 13.8ms | 17.4% | 16.3ms | `(anonymous)` | `[native code]` |
| 8.0% | 7.5ms | 24.2% | 22.7ms | `anonymous` | `[native code]` |
| 4.3% | 4.0ms | 4.3% | 4.0ms | `async execute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` |
| 3.8% | 3.6ms | 7.7% | 7.3ms | `readFileSync` | `[native code]` |
| 2.6% | 2.4ms | 2.6% | 2.4ms | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` |
| 1.8% | 1.6ms | 1.8% | 1.6ms | `join` | `[native code]` |
| 1.5% | 1.4ms | 1.5% | 1.4ms | `rmSync` | `[native code]` |
| 1.4% | 1.3ms | 1.4% | 1.3ms | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.4% | 1.3ms | 1.4% | 1.3ms | `existsSync` | `[native code]` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:626` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `redactProjectDirPrefix` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `decode` | `[native code]` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `resolveSessionIdFromAncestryUncached` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `writeHookStatusFile` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `delegatedWorktreeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `parse` | `[native code]` |
| 1.1% | 1.0ms | 1.1% | 1.0ms | `trackedKiroIdeSteeringAsk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts` |
| 1.1% | 1.0ms | 2.4% | 2.3ms | `utf8Text` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:469` |
| 1.1% | 1.0ms | 1.1% | 1.0ms | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 43.9% | 41.3ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:3057` |
| 43.9% | 41.3ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:3024` |
| 43.9% | 41.3ms | 0.0% | 0us | `async runHook` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2997` |
| 27.5% | 25.8ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-review-records.ts:36` |
| 27.5% | 25.8ms | 27.5% | 25.8ms | `engineDirFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` |
| 24.2% | 22.7ms | 8.0% | 7.5ms | `anonymous` | `[native code]` |
| 20.1% | 18.9ms | 20.1% | 18.9ms | `spawnSync` | `[native code]` |
| 20.1% | 18.9ms | 0.0% | 0us | `cachedMacProcessTable` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1112` |
| 20.1% | 18.9ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 20.1% | 18.9ms | 0.0% | 0us | `macProcessTable` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1078` |
| 20.1% | 18.9ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1242` |
| 17.4% | 16.3ms | 14.7% | 13.8ms | `(anonymous)` | `[native code]` |
| 14.7% | 13.8ms | 0.0% | 0us | `node:zlib` | `node:zlib:94` |
| 12.0% | 11.3ms | 0.0% | 0us | `resolveRecordDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:145` |
| 10.7% | 10.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:485` |
| 10.7% | 10.1ms | 0.0% | 0us | `writeSessionPidAncestry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:7370` |
| 10.6% | 9.9ms | 0.0% | 0us | `engineDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:206` |
| 10.6% | 9.9ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:782` |
| 10.6% | 9.9ms | 0.0% | 0us | `resolveInvokingSessionId` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1806` |
| 10.6% | 9.9ms | 0.0% | 0us | `docsRoot` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:161` |
| 10.6% | 9.9ms | 0.0% | 0us | `resolveSessionIdFromAncestry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1425` |
| 10.6% | 9.9ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1853` |
| 10.6% | 9.9ms | 0.0% | 0us | `hooksHealthDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:27491` |
| 9.3% | 8.7ms | 0.0% | 0us | `resolveSessionIdFromAncestryUncached` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1466` |
| 7.7% | 7.3ms | 3.8% | 3.6ms | `readFileSync` | `[native code]` |
| 5.4% | 5.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:803` |
| 5.3% | 5.0ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 5.3% | 5.0ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 5.3% | 5.0ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 5.3% | 5.0ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 4.3% | 4.0ms | 4.3% | 4.0ms | `async execute` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` |
| 4.3% | 4.0ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4403` |
| 4.3% | 4.0ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4729` |
| 4.3% | 4.0ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4399` |
| 3.1% | 2.9ms | 0.0% | 0us | `map` | `[native code]` |
| 2.7% | 2.6ms | 0.0% | 0us | `appendAuditEntry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1098` |
| 2.6% | 2.5ms | 0.0% | 0us | `nextTick` | `[native code]` |
| 2.6% | 2.5ms | 0.0% | 0us | `construct` | `internal:streams/destroy:124` |
| 2.6% | 2.5ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:429` |
| 2.6% | 2.5ms | 0.0% | 0us | `setUp` | `internal:process/next_tick_queue:15` |
| 2.6% | 2.5ms | 0.0% | 0us | `ReadStream` | `internal:fs/streams:98` |
| 2.6% | 2.5ms | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 2.6% | 2.4ms | 2.6% | 2.4ms | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` |
| 2.4% | 2.3ms | 0.0% | 0us | `copiedText` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:480` |
| 2.4% | 2.3ms | 1.1% | 1.0ms | `utf8Text` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:469` |
| 1.8% | 1.6ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:640` |
| 1.8% | 1.6ms | 0.0% | 0us | `fileHashes` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:181` |
| 1.8% | 1.6ms | 0.0% | 0us | `agentRules` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:109` |
| 1.8% | 1.6ms | 0.0% | 0us | `extractMarkdownSection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-markdown.ts:53` |
| 1.8% | 1.6ms | 0.0% | 0us | `agentRulesSection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:94` |
| 1.8% | 1.6ms | 0.0% | 0us | `ruleHash` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:176` |
| 1.8% | 1.6ms | 0.0% | 0us | `installedAgentRules` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:116` |
| 1.8% | 1.6ms | 0.0% | 0us | `recordRulesLoad` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:318` |
| 1.8% | 1.6ms | 0.0% | 0us | `agentRulesUnder` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:126` |
| 1.8% | 1.6ms | 1.8% | 1.6ms | `join` | `[native code]` |
| 1.8% | 1.6ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:181` |
| 1.5% | 1.4ms | 0.0% | 0us | `releaseAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1865` |
| 1.5% | 1.4ms | 1.5% | 1.4ms | `rmSync` | `[native code]` |
| 1.5% | 1.4ms | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1606` |
| 1.5% | 1.4ms | 0.0% | 0us | `releaseAuditReceipt` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1787` |
| 1.5% | 1.4ms | 0.0% | 0us | `releaseReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1431` |
| 1.5% | 1.4ms | 0.0% | 0us | `releaseOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1573` |
| 1.5% | 1.4ms | 0.0% | 0us | `appendAuditEntry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1100` |
| 1.4% | 1.3ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:519` |
| 1.4% | 1.3ms | 1.4% | 1.3ms | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.4% | 1.3ms | 0.0% | 0us | `appendAuditEntryUnlocked` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1291` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1857` |
| 1.4% | 1.3ms | 0.0% | 0us | `auditFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:2253` |
| 1.4% | 1.3ms | 0.0% | 0us | `readSessionBinding` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:663` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveChat` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1528` |
| 1.4% | 1.3ms | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 1.4% | 1.3ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4523` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveEngine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2368` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveActionFrom` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2688` |
| 1.4% | 1.3ms | 0.0% | 0us | `discoverProjectHarnesses` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:422` |
| 1.4% | 1.3ms | 0.0% | 0us | `harnessIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:359` |
| 1.4% | 1.3ms | 0.0% | 0us | `ourFlagLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2581` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveNoun` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2330` |
| 1.4% | 1.3ms | 0.0% | 0us | `resolveHookPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:1390` |
| 1.4% | 1.3ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4731` |
| 1.4% | 1.3ms | 0.0% | 0us | `handleRouteOnly` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2234` |
| 1.4% | 1.3ms | 1.4% | 1.3ms | `existsSync` | `[native code]` |
| 1.3% | 1.2ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:626` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:626` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `redactProjectDirPrefix` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` |
| 1.3% | 1.2ms | 0.0% | 0us | `renderAuditBlock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1027` |
| 1.3% | 1.2ms | 0.0% | 0us | `appendAuditEntryUnlocked` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1295` |
| 1.3% | 1.2ms | 0.0% | 0us | `refreshActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:517` |
| 1.3% | 1.2ms | 0.0% | 0us | `writeActiveMemoryCopy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:560` |
| 1.3% | 1.2ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:583` |
| 1.3% | 1.2ms | 0.0% | 0us | `refreshActiveMemory` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:582` |
| 1.3% | 1.2ms | 1.3% | 1.2ms | `decode` | `[native code]` |
| 1.3% | 1.2ms | 0.0% | 0us | `readSafe` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:589` |
| 1.3% | 1.2ms | 0.0% | 0us | `aidlcRootParts` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:797` |
| 1.3% | 1.2ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:576` |
| 1.3% | 1.2ms | 0.0% | 0us | `addRootBlocks` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:611` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `resolveSessionIdFromAncestryUncached` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `writeHookStatusFile` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` |
| 1.2% | 1.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:787` |
| 1.2% | 1.1ms | 0.0% | 0us | `clearSessionPlanApprovalBypass` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:6591` |
| 1.2% | 1.1ms | 0.0% | 0us | `planApprovalRuntimeDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:5819` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `delegatedWorktreeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 1.2% | 1.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:481` |
| 1.2% | 1.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:967` |
| 1.2% | 1.1ms | 0.0% | 0us | `loadStageGraphAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:35932` |
| 1.2% | 1.1ms | 0.0% | 0us | `loadStageGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:35909` |
| 1.2% | 1.1ms | 0.0% | 0us | `findStageBySlug` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:37364` |
| 1.2% | 1.1ms | 1.2% | 1.1ms | `parse` | `[native code]` |
| 1.1% | 1.0ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:655` |
| 1.1% | 1.0ms | 1.1% | 1.0ms | `trackedKiroIdeSteeringAsk` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts` |
| 1.1% | 1.0ms | 0.0% | 0us | `(anonymous)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:497` |
| 1.1% | 1.0ms | 0.0% | 0us | `activeMemoryCopyDrift` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:497` |
| 1.1% | 1.0ms | 0.0% | 0us | `filter` | `[native code]` |
| 1.1% | 1.0ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:582` |
| 1.1% | 1.0ms | 0.0% | 0us | `readHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:911` |
| 1.1% | 1.0ms | 0.0% | 0us | `runtimeHarnessName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:1069` |
| 1.1% | 1.0ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:580` |
| 1.1% | 1.0ms | 0.0% | 0us | `acquireOwnerStampedLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1625` |
| 1.1% | 1.0ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1677` |
| 1.1% | 1.0ms | 0.0% | 0us | `acquireAuditLock` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1840` |
| 1.1% | 1.0ms | 1.1% | 1.0ms | `tryCreateOwnerStampedDir` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` |
| 1.1% | 1.0ms | 0.0% | 0us | `appendAuditEntry` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1093` |
| 1.1% | 1.0ms | 0.0% | 0us | `create` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1655` |
| 1.1% | 1.0ms | 0.0% | 0us | `acquireReapClaim` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1385` |

## Function Details

### `engineDirFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` | Self: 27.5% (25.8ms) | Total: 27.5% (25.8ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `spawnSync`
`[native code]` | Self: 20.1% (18.9ms) | Total: 20.1% (18.9ms) | Samples: 15

**Called by:**
- `spawnSync` (15)

### `(anonymous)`
`[native code]` | Self: 14.7% (13.8ms) | Total: 17.4% (16.3ms) | Samples: 1

**Called by:**
- `node:zlib` (1)
- `async run` (1)

**Calls:**
- `ReadStream` (1)

### `anonymous`
`[native code]` | Self: 8.0% (7.5ms) | Total: 24.2% (22.7ms) | Samples: 2

**Called by:**
- `setUp` (1)
- `node:crypto` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:streams/lazy_transform` (1)

### `async execute`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` | Self: 4.3% (4.0ms) | Total: 4.3% (4.0ms) | Samples: 1

**Called by:**
- `async withRoutePolicy` (1)

### `readFileSync`
`[native code]` | Self: 3.8% (3.6ms) | Total: 7.7% (7.3ms) | Samples: 3

**Called by:**
- `readFileSync` (3)
- `readSessionBinding` (1)
- `readSafe` (1)
- `readHarnessName` (1)

**Calls:**
- `readFileSync` (3)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` | Self: 2.6% (2.4ms) | Total: 2.6% (2.4ms) | Samples: 1

### `join`
`[native code]` | Self: 1.8% (1.6ms) | Total: 1.8% (1.6ms) | Samples: 1

**Called by:**
- `extractMarkdownSection` (1)

### `rmSync`
`[native code]` | Self: 1.5% (1.4ms) | Total: 1.5% (1.4ms) | Samples: 1

**Called by:**
- `releaseOwnerStampedLock` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` | Self: 1.4% (1.3ms) | Total: 1.4% (1.3ms) | Samples: 1

**Called by:**
- `async run` (1)

### `existsSync`
`[native code]` | Self: 1.4% (1.3ms) | Total: 1.4% (1.3ms) | Samples: 1

**Called by:**
- `existsSync` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:626` | Self: 1.3% (1.2ms) | Total: 1.3% (1.2ms) | Samples: 1

**Called by:**
- `map` (1)

### `redactProjectDirPrefix`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` | Self: 1.3% (1.2ms) | Total: 1.3% (1.2ms) | Samples: 1

**Called by:**
- `renderAuditBlock` (1)

### `decode`
`[native code]` | Self: 1.3% (1.2ms) | Total: 1.3% (1.2ms) | Samples: 1

**Called by:**
- `utf8Text` (1)

### `resolveSessionIdFromAncestryUncached`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` | Self: 1.2% (1.2ms) | Total: 1.2% (1.2ms) | Samples: 1

**Called by:**
- `resolveSessionIdFromAncestry` (1)

### `writeHookStatusFile`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` | Self: 1.2% (1.1ms) | Total: 1.2% (1.1ms) | Samples: 1

**Called by:**
- `async run` (1)

### `delegatedWorktreeIntent`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` | Self: 1.2% (1.1ms) | Total: 1.2% (1.1ms) | Samples: 1

**Called by:**
- `planApprovalRuntimeDir` (1)

### `parse`
`[native code]` | Self: 1.2% (1.1ms) | Total: 1.2% (1.1ms) | Samples: 1

**Called by:**
- `loadStageGraphAll` (1)

### `trackedKiroIdeSteeringAsk`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts` | Self: 1.1% (1.0ms) | Total: 1.1% (1.0ms) | Samples: 1

**Called by:**
- `async run` (1)

### `utf8Text`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:469` | Self: 1.1% (1.0ms) | Total: 2.4% (2.3ms) | Samples: 1

**Called by:**
- `copiedText` (2)

**Calls:**
- `decode` (1)

### `tryCreateOwnerStampedDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` | Self: 1.1% (1.0ms) | Total: 1.1% (1.0ms) | Samples: 1

**Called by:**
- `acquireReapClaim` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 5.3% (5.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:640` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `recordRulesLoad` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:580` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `clearSessionPlanApprovalBypass`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:6591` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `planApprovalRuntimeDir` (1)

### `acquireReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `acquireAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `appendAuditEntry` (1)

**Calls:**
- `acquireOwnerStampedLock` (1)

### `hooksHealthDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:27491` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `async run` (8)

**Calls:**
- `engineDir` (8)

### `findStageBySlug`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:37364` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `loadStageGraph` (1)

### `releaseOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)

**Calls:**
- `rmSync` (1)

### `copiedText`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:480` | Self: 0.0% (0us) | Total: 2.4% (2.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)
- `writeActiveMemoryCopy` (1)

**Calls:**
- `utf8Text` (2)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 3.1% (2.9ms) | Samples: 0

**Called by:**
- `fileHashes` (1)
- `async run` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `appendAuditEntry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1098` | Self: 0.0% (0us) | Total: 2.7% (2.6ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `appendAuditEntryUnlocked` (1)
- `appendAuditEntryUnlocked` (1)

### `construct`
`internal:streams/destroy:124` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `nextTick` (1)

### `appendAuditEntry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1093` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `acquireAuditLock` (1)

### `resolveHookPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:1390` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `handleRouteOnly` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `resolveRecordDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 12.0% (11.3ms) | Samples: 0

**Called by:**
- `docsRoot` (8)
- `auditFilePath` (1)

**Calls:**
- `resolveWorkflowSelection` (8)
- `resolveWorkflowSelection` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:576` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `addRootBlocks` (1)

### `docsRoot`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `engineDir` (8)

**Calls:**
- `resolveRecordDir` (8)

### `discoverProjectHarnesses`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `harnessIdentity` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:3057` | Self: 0.0% (0us) | Total: 43.9% (41.3ms) | Samples: 0

**Called by:**
- `async runHook` (32)

**Calls:**
- `async runHookModule` (32)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:429` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `(anonymous)` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:803` | Self: 0.0% (0us) | Total: 5.4% (5.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (4)

**Calls:**
- `appendAuditEntry` (2)
- `appendAuditEntry` (1)
- `appendAuditEntry` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Calls:**
- `async main` (1)

### `setUp`
`internal:process/next_tick_queue:15` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `nextTick` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:787` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `writeHookStatusFile` (1)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `harnessIdentity` (1)

**Calls:**
- `existsSync` (1)

### `handleRouteOnly`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2234` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveNoun` (1)

**Calls:**
- `resolveHookPath` (1)

### `agentRules`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:109` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `installedAgentRules` (1)

**Calls:**
- `agentRulesSection` (1)

### `refreshActiveMemory`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:582` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `refreshActiveMemoryCopy` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-review-records.ts:36` | Self: 0.0% (0us) | Total: 27.5% (25.8ms) | Samples: 0

**Calls:**
- `engineDirFor` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:485` | Self: 0.0% (0us) | Total: 10.7% (10.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (8)

**Calls:**
- `writeSessionPidAncestry` (8)

### `releaseCanonicalOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseReapClaim` (1)

### `macProcessTable`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1078` | Self: 0.0% (0us) | Total: 20.1% (18.9ms) | Samples: 0

**Called by:**
- `cachedMacProcessTable` (15)

**Calls:**
- `spawnSync` (15)

### `installedAgentRules`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:116` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `agentRulesUnder` (1)

**Calls:**
- `agentRules` (1)

### `acquireOwnerStampedLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (1)

**Calls:**
- `acquireOwnerStampedLockFor` (1)

### `acquireOwnerStampedLockFor`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (1)

**Calls:**
- `create` (1)

### `auditFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:2253` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `resolveRecordDir` (1)

### `node:zlib`
`node:zlib:94` | Self: 0.0% (0us) | Total: 14.7% (13.8ms) | Samples: 0

**Calls:**
- `(anonymous)` (1)

### `appendAuditEntryUnlocked`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1291` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `appendAuditEntry` (1)

**Calls:**
- `auditFilePath` (1)

### `resolveInvokingSessionId`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1806` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (8)

**Calls:**
- `resolveSessionIdFromAncestry` (8)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1242` | Self: 0.0% (0us) | Total: 20.1% (18.9ms) | Samples: 0

**Called by:**
- `writeSessionPidAncestry` (8)
- `resolveSessionIdFromAncestryUncached` (7)

**Calls:**
- `cachedMacProcessTable` (15)

### `readHarnessName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:911` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `readFileSync` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:626` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `map` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:3024` | Self: 0.0% (0us) | Total: 43.9% (41.3ms) | Samples: 0

**Called by:**
- `async runHookModule` (32)

**Calls:**
- `async run` (8)
- `async run` (8)
- `async run` (4)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)

### `readSafe`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:589` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `aidlcRootParts` (1)

**Calls:**
- `readFileSync` (1)

### `runtimeHarnessName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:1069` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `readHarnessName` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:582` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `activeMemoryCopyDrift` (1)

### `create`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (1)

**Calls:**
- `acquireReapClaim` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 5.3% (5.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `appendAuditEntry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1100` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `releaseAuditLock` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:519` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `recordRulesLoad`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:318` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `fileHashes` (1)

### `resolveActionFrom`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)

### `aidlcRootParts`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:797` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `addRootBlocks` (1)

**Calls:**
- `readSafe` (1)

### `nextTick`
`[native code]` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `setUp` (1)

### `ruleHash`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:176` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `agentRulesUnder` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 4.3% (4.0ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1853` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (8)

**Calls:**
- `resolveInvokingSessionId` (8)

### `ourFlagLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `resolveSessionIdFromAncestry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1425` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `resolveInvokingSessionId` (8)

**Calls:**
- `resolveSessionIdFromAncestryUncached` (7)
- `resolveSessionIdFromAncestryUncached` (1)

### `refreshActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:517` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemory` (1)

**Calls:**
- `writeActiveMemoryCopy` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 4.3% (4.0ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async withRoutePolicy` (1)

### `resolveSessionIdFromAncestryUncached`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1466` | Self: 0.0% (0us) | Total: 9.3% (8.7ms) | Samples: 0

**Called by:**
- `resolveSessionIdFromAncestry` (7)

**Calls:**
- `(anonymous)` (7)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 4.3% (4.0ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (1)

**Calls:**
- `resolveChat` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:782` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `async runHookModule` (8)

**Calls:**
- `hooksHealthDir` (8)

### `releaseAuditLock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `appendAuditEntry` (1)

**Calls:**
- `releaseAuditReceipt` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:181` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `ruleHash` (1)

### `agentRulesUnder`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:126` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `ruleHash` (1)

**Calls:**
- `installedAgentRules` (1)

### `appendAuditEntryUnlocked`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1295` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `appendAuditEntry` (1)

**Calls:**
- `renderAuditBlock` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 5.3% (5.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 20.1% (18.9ms) | Samples: 0

**Called by:**
- `macProcessTable` (15)

**Calls:**
- `spawnSync` (15)

### `resolveNoun`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2330` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveEngine` (1)

**Calls:**
- `handleRouteOnly` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:481` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `clearSessionPlanApprovalBypass` (1)

### `resolveChat`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `readSessionBinding` (1)

### `loadStageGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `findStageBySlug` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `releaseAuditReceipt`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (1)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)

### `releaseReapClaim`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 1.5% (1.4ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `(anonymous)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `copiedText` (1)

### `cachedMacProcessTable`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:1112` | Self: 0.0% (0us) | Total: 20.1% (18.9ms) | Samples: 0

**Called by:**
- `(anonymous)` (15)

**Calls:**
- `macProcessTable` (15)

### `addRootBlocks`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:611` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `aidlcRootParts` (1)

### `writeActiveMemoryCopy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:560` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `copiedText` (1)

### `loadStageGraphAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `parse` (1)

### `readSessionBinding`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:663` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `readFileSync` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 5.3% (5.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `harnessIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-runtime-paths.ts:359` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `existsSync` (1)

### `engineDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts:206` | Self: 0.0% (0us) | Total: 10.6% (9.9ms) | Samples: 0

**Called by:**
- `hooksHealthDir` (8)

**Calls:**
- `docsRoot` (8)

### `async runHook`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2997` | Self: 0.0% (0us) | Total: 43.9% (41.3ms) | Samples: 0

**Calls:**
- `async runHookModule` (32)

### `planApprovalRuntimeDir`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:5819` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `clearSessionPlanApprovalBypass` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `agentRulesSection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:94` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `agentRules` (1)

**Calls:**
- `extractMarkdownSection` (1)

### `resolveEngine`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts:2368` | Self: 0.0% (0us) | Total: 1.4% (1.3ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveNoun` (1)

### `ReadStream`
`internal:fs/streams:98` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `activeMemoryCopyDrift`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `filter` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:583` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `refreshActiveMemory` (1)

### `extractMarkdownSection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-markdown.ts:53` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `join` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:967` | Self: 0.0% (0us) | Total: 1.2% (1.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `findStageBySlug` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `activeMemoryCopyDrift` (1)

**Calls:**
- `(anonymous)` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts:655` | Self: 0.0% (0us) | Total: 1.1% (1.0ms) | Samples: 0

**Called by:**
- `async runHookModule` (1)

**Calls:**
- `trackedKiroIdeSteeringAsk` (1)

### `fileHashes`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-rules-held.ts:181` | Self: 0.0% (0us) | Total: 1.8% (1.6ms) | Samples: 0

**Called by:**
- `recordRulesLoad` (1)

**Calls:**
- `map` (1)

### `writeSessionPidAncestry`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts:7370` | Self: 0.0% (0us) | Total: 10.7% (10.1ms) | Samples: 0

**Called by:**
- `async run` (8)

**Calls:**
- `(anonymous)` (8)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 2.6% (2.5ms) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `renderAuditBlock`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-audit.ts:1027` | Self: 0.0% (0us) | Total: 1.3% (1.2ms) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `redactProjectDirPrefix` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 54.1% | 50.8ms | `[native code]` |
| 28.6% | 26.9ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-locks.ts` |
| 6.9% | 6.5ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc.ts` |
| 3.9% | 3.7ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-record-core.ts` |
| 2.6% | 2.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-lib.ts` |
| 2.3% | 2.1ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/tools/aidlc-includes.ts` |
| 1.3% | 1.2ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-session-start-1798575710036/.claude/hooks/aidlc-session-start.ts` |
