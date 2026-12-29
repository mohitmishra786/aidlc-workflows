# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 86.8ms | 37 | 500us | 96 |

**Top 10:** `test` 23.8%, `node:util` 23.4%, `RegExp` 21.6%, `anonymous` 12.2%, `internal:shared` 2.9%, `async run` 1.4%, `node:url` 1.2%, `stream` 0.8%, `(module)` 0.8%, `Set` 0.7%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 23.8% | 20.6ms | 23.8% | 20.6ms | `test` | `[native code]` |
| 23.4% | 20.3ms | 23.4% | 20.3ms | `node:util` | `node:util:19` |
| 21.6% | 18.8ms | 21.6% | 18.8ms | `RegExp` | `[native code]` |
| 12.2% | 10.6ms | 46.7% | 40.5ms | `anonymous` | `[native code]` |
| 2.9% | 2.5ms | 2.9% | 2.5ms | `internal:shared` | `internal:shared:172` |
| 1.4% | 1.2ms | 1.4% | 1.2ms | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 1.2% | 1.0ms | 1.2% | 1.0ms | `node:url` | `node:url:2` |
| 0.8% | 708us | 0.8% | 708us | `stream` | `[native code]` |
| 0.8% | 707us | 0.8% | 707us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:10217` |
| 0.7% | 674us | 0.7% | 674us | `Set` | `[native code]` |
| 0.7% | 656us | 0.7% | 656us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 653us | 0.7% | 653us | `readAllAuditShards` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.7% | 653us | 0.7% | 653us | `resolveAidlcSettings` | `<project>/.kiro/tools/aidlc-settings.ts:645` |
| 0.7% | 639us | 0.7% | 639us | `deprecate` | `internal:util/deprecate` |
| 0.7% | 633us | 0.7% | 633us | `replace` | `[native code]` |
| 0.7% | 620us | 0.7% | 620us | `ReadStream` | `internal:fs/streams` |
| 0.7% | 619us | 0.7% | 619us | `getField` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 613us | 0.7% | 613us | `cloneIdentity` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.6% | 581us | 0.6% | 581us | `makeSafe` | `internal:primordials` |
| 0.6% | 575us | 0.6% | 575us | `onceWrapper` | `node:events` |
| 0.6% | 558us | 0.6% | 558us | `internal:stream` | `internal:stream:20` |
| 0.6% | 523us | 1.2% | 1.0ms | `mkdirSync` | `[native code]` |
| 0.5% | 517us | 0.5% | 517us | `runtimeHarnessName` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.5% | 508us | 0.5% | 508us | `assertNoSymlinkInChainOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2121` |
| 0.5% | 501us | 0.5% | 501us | `bindCreatedIntentToInvokingSession` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 0.5% | 488us | 0.5% | 488us | `map` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 46.7% | 40.5ms | 12.2% | 10.6ms | `anonymous` | `[native code]` |
| 23.8% | 20.6ms | 23.8% | 20.6ms | `test` | `[native code]` |
| 23.4% | 20.3ms | 23.4% | 20.3ms | `node:util` | `node:util:19` |
| 23.1% | 20.0ms | 0.0% | 0us | `dropDotenvNames` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:175` |
| 23.1% | 20.0ms | 0.0% | 0us | `dotenvLoaded` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:140` |
| 23.1% | 20.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:195` |
| 21.6% | 18.8ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-audit.ts:957` |
| 21.6% | 18.8ms | 21.6% | 18.8ms | `RegExp` | `[native code]` |
| 6.9% | 6.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:440` |
| 6.9% | 6.0ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:436` |
| 6.2% | 5.3ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 6.2% | 5.3ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 6.2% | 5.3ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 6.2% | 5.3ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 3.5% | 3.0ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 3.5% | 3.0ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:225` |
| 2.9% | 2.5ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 2.9% | 2.5ms | 2.9% | 2.5ms | `internal:shared` | `internal:shared:172` |
| 2.9% | 2.5ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 2.4% | 2.0ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 2.1% | 1.8ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 2.1% | 1.8ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 1.6% | 1.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 1.5% | 1.3ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 1.4% | 1.2ms | 1.4% | 1.2ms | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 1.3% | 1.1ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:293` |
| 1.2% | 1.0ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 1.2% | 1.0ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 1.2% | 1.0ms | 1.2% | 1.0ms | `node:url` | `node:url:2` |
| 1.2% | 1.0ms | 0.6% | 523us | `mkdirSync` | `[native code]` |
| 0.8% | 708us | 0.8% | 708us | `stream` | `[native code]` |
| 0.8% | 707us | 0.8% | 707us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:10217` |
| 0.7% | 674us | 0.7% | 674us | `Set` | `[native code]` |
| 0.7% | 674us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-command.ts:187` |
| 0.7% | 667us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.7% | 667us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.7% | 667us | 0.0% | 0us | `nextTick` | `[native code]` |
| 0.7% | 667us | 0.0% | 0us | `setup` | `[native code]` |
| 0.7% | 667us | 0.0% | 0us | `construct` | `internal:streams/destroy:124` |
| 0.7% | 656us | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts:1838` |
| 0.7% | 656us | 0.7% | 656us | `delegatedWorktreeIntent` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 656us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:286` |
| 0.7% | 653us | 0.0% | 0us | `projectFlags` | `<project>/.kiro/tools/aidlc-lib.ts:1343` |
| 0.7% | 653us | 0.0% | 0us | `hookDebugEnabled` | `<project>/.kiro/tools/aidlc-lib.ts:38391` |
| 0.7% | 653us | 0.0% | 0us | `resolveProjectFlag` | `<project>/.kiro/tools/aidlc-lib.ts:1362` |
| 0.7% | 653us | 0.0% | 0us | `hookDebug` | `<project>/.kiro/tools/aidlc-lib.ts:38408` |
| 0.7% | 653us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:221` |
| 0.7% | 653us | 0.7% | 653us | `readAllAuditShards` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.7% | 653us | 0.7% | 653us | `resolveAidlcSettings` | `<project>/.kiro/tools/aidlc-settings.ts:645` |
| 0.7% | 648us | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:14` |
| 0.7% | 639us | 0.7% | 639us | `deprecate` | `internal:util/deprecate` |
| 0.7% | 639us | 0.0% | 0us | `node:crypto` | `node:crypto:189` |
| 0.7% | 633us | 0.7% | 633us | `replace` | `[native code]` |
| 0.7% | 633us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:304` |
| 0.7% | 621us | 0.0% | 0us | `node:fs` | `node:fs:761` |
| 0.7% | 621us | 0.0% | 0us | `setName` | `node:fs:673` |
| 0.7% | 620us | 0.7% | 620us | `ReadStream` | `internal:fs/streams` |
| 0.7% | 619us | 0.0% | 0us | `isTeamUnitOwnership` | `<project>/.kiro/tools/aidlc-record-core.ts:3489` |
| 0.7% | 619us | 0.7% | 619us | `getField` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 619us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:314` |
| 0.7% | 619us | 0.0% | 0us | `knownAuditShardName` | `<project>/.kiro/tools/aidlc-record-core.ts:2607` |
| 0.7% | 619us | 0.0% | 0us | `applicableTeamUnitScopeStamp` | `<project>/.kiro/tools/aidlc-record-core.ts:3256` |
| 0.7% | 619us | 0.0% | 0us | `scopedAuditShardName` | `<project>/.kiro/tools/aidlc-record-core.ts:2496` |
| 0.7% | 613us | 0.0% | 0us | `auditShardName` | `<project>/.kiro/tools/aidlc-record-core.ts:2508` |
| 0.7% | 613us | 0.0% | 0us | `auditFilePath` | `<project>/.kiro/tools/aidlc-record-core.ts:2254` |
| 0.7% | 613us | 0.0% | 0us | `some` | `[native code]` |
| 0.7% | 613us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:318` |
| 0.7% | 613us | 0.7% | 613us | `cloneIdentity` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 613us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:358` |
| 0.6% | 581us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.6% | 581us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.6% | 581us | 0.0% | 0us | `internal:primordials` | `internal:primordials:76` |
| 0.6% | 581us | 0.6% | 581us | `makeSafe` | `internal:primordials` |
| 0.6% | 575us | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.6% | 575us | 0.0% | 0us | `onConstruct` | `internal:streams/destroy:144` |
| 0.6% | 575us | 0.0% | 0us | `emit` | `node:events:97` |
| 0.6% | 575us | 0.6% | 575us | `onceWrapper` | `node:events` |
| 0.6% | 558us | 0.6% | 558us | `internal:stream` | `internal:stream:20` |
| 0.6% | 523us | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1592` |
| 0.6% | 523us | 0.0% | 0us | `async showMarkedLines` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:216` |
| 0.6% | 523us | 0.0% | 0us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:594` |
| 0.6% | 523us | 0.0% | 0us | `async showMarkedLines` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:210` |
| 0.6% | 523us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` |
| 0.6% | 523us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:246` |
| 0.6% | 523us | 0.0% | 0us | `pendingPersonLinesPath` | `<project>/.kiro/tools/aidlc-record-core.ts:3660` |
| 0.5% | 517us | 0.0% | 0us | `handSayOnceNote` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:198` |
| 0.5% | 517us | 0.0% | 0us | `sayOnceNoteLine` | `<project>/.kiro/tools/aidlc-lib.ts:40393` |
| 0.5% | 517us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:245` |
| 0.5% | 517us | 0.5% | 517us | `runtimeHarnessName` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.5% | 508us | 0.5% | 508us | `assertNoSymlinkInChainOrThrow` | `<project>/.kiro/tools/aidlc-locks.ts:2121` |
| 0.5% | 508us | 0.0% | 0us | `readAllAuditShards` | `<project>/.kiro/tools/aidlc-lib.ts:14965` |
| 0.5% | 508us | 0.0% | 0us | `auditShards` | `<project>/.kiro/tools/aidlc-record-core.ts:2664` |
| 0.5% | 501us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:252` |
| 0.5% | 501us | 0.5% | 501us | `bindCreatedIntentToInvokingSession` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 0.5% | 488us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.5% | 488us | 0.5% | 488us | `map` | `[native code]` |

## Function Details

### `test`
`[native code]` | Self: 23.8% (20.6ms) | Total: 23.8% (20.6ms) | Samples: 2

**Called by:**
- `some` (1)
- `dotenvLoaded` (1)

### `node:util`
`node:util:19` | Self: 23.4% (20.3ms) | Total: 23.4% (20.3ms) | Samples: 1

### `RegExp`
`[native code]` | Self: 21.6% (18.8ms) | Total: 21.6% (18.8ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `anonymous`
`[native code]` | Self: 12.2% (10.6ms) | Total: 46.7% (40.5ms) | Samples: 11

**Called by:**
- `internal:streams/duplex` (6)
- `internal:streams/transform` (6)
- `node:crypto` (6)
- `internal:streams/lazy_transform` (6)
- `node:zlib` (2)
- `internal:streams/readable` (2)
- `internal:fs/streams` (2)
- `node:stream` (2)
- `get ReadStream` (2)
- `internal:errors` (1)
- `setup` (1)
- `node:fs` (1)
- `setName` (1)
- `node:child_process` (1)
- `internal:streams/readable` (1)
- `internal:stream` (1)
- `internal:validators` (1)
- `internal:streams/destroy` (1)

**Calls:**
- `internal:streams/lazy_transform` (6)
- `internal:streams/duplex` (6)
- `internal:streams/transform` (6)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `internal:streams/destroy` (1)
- `internal:validators` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/readable` (1)
- `internal:shared` (1)
- `internal:primordials` (1)
- `internal:stream` (1)

### `internal:shared`
`internal:shared:172` | Self: 2.9% (2.5ms) | Total: 2.9% (2.5ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` | Self: 1.4% (1.2ms) | Total: 1.4% (1.2ms) | Samples: 1

**Called by:**
- `async run` (1)

### `node:url`
`node:url:2` | Self: 1.2% (1.0ms) | Total: 1.2% (1.0ms) | Samples: 1

### `stream`
`[native code]` | Self: 0.8% (708us) | Total: 0.8% (708us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:10217` | Self: 0.8% (707us) | Total: 0.8% (707us) | Samples: 1

### `Set`
`[native code]` | Self: 0.7% (674us) | Total: 0.7% (674us) | Samples: 1

**Called by:**
- `(module)` (1)

### `delegatedWorktreeIntent`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.7% (656us) | Total: 0.7% (656us) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (1)

### `readAllAuditShards`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.7% (653us) | Total: 0.7% (653us) | Samples: 1

**Called by:**
- `async run` (1)

### `resolveAidlcSettings`
`<project>/.kiro/tools/aidlc-settings.ts:645` | Self: 0.7% (653us) | Total: 0.7% (653us) | Samples: 1

**Called by:**
- `projectFlags` (1)

### `deprecate`
`internal:util/deprecate` | Self: 0.7% (639us) | Total: 0.7% (639us) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `replace`
`[native code]` | Self: 0.7% (633us) | Total: 0.7% (633us) | Samples: 1

**Called by:**
- `async run` (1)

### `ReadStream`
`internal:fs/streams` | Self: 0.7% (620us) | Total: 0.7% (620us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `getField`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.7% (619us) | Total: 0.7% (619us) | Samples: 1

**Called by:**
- `isTeamUnitOwnership` (1)

### `cloneIdentity`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.7% (613us) | Total: 0.7% (613us) | Samples: 1

**Called by:**
- `auditShardName` (1)

### `makeSafe`
`internal:primordials` | Self: 0.6% (581us) | Total: 0.6% (581us) | Samples: 1

**Called by:**
- `internal:primordials` (1)

### `onceWrapper`
`node:events` | Self: 0.6% (575us) | Total: 0.6% (575us) | Samples: 1

**Called by:**
- `emit` (1)

### `internal:stream`
`internal:stream:20` | Self: 0.6% (558us) | Total: 0.6% (558us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `mkdirSync`
`[native code]` | Self: 0.6% (523us) | Total: 1.2% (1.0ms) | Samples: 1

**Called by:**
- `ensureWorkspaceEngineFolder` (1)
- `mkdirSync` (1)

**Calls:**
- `mkdirSync` (1)

### `runtimeHarnessName`
`<project>/.kiro/tools/aidlc-runtime-paths.ts` | Self: 0.5% (517us) | Total: 0.5% (517us) | Samples: 1

**Called by:**
- `sayOnceNoteLine` (1)

### `assertNoSymlinkInChainOrThrow`
`<project>/.kiro/tools/aidlc-locks.ts:2121` | Self: 0.5% (508us) | Total: 0.5% (508us) | Samples: 1

**Called by:**
- `auditShards` (1)

### `bindCreatedIntentToInvokingSession`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` | Self: 0.5% (501us) | Total: 0.5% (501us) | Samples: 1

**Called by:**
- `async run` (1)

### `map`
`[native code]` | Self: 0.5% (488us) | Total: 0.5% (488us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 2.9% (2.5ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `resolveWorkflowSelection`
`<project>/.kiro/tools/aidlc-record-core.ts:1838` | Self: 0.0% (0us) | Total: 0.7% (656us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (613us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `test` (1)

### `knownAuditShardName`
`<project>/.kiro/tools/aidlc-record-core.ts:2607` | Self: 0.0% (0us) | Total: 0.7% (619us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `scopedAuditShardName` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 2.1% (1.8ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (0us) | Total: 0.6% (581us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `sayOnceNoteLine`
`<project>/.kiro/tools/aidlc-lib.ts:40393` | Self: 0.0% (0us) | Total: 0.5% (517us) | Samples: 0

**Called by:**
- `handSayOnceNote` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `nextTick`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (667us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `setup` (1)

### `auditFilePath`
`<project>/.kiro/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 0.7% (613us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `auditShardName` (1)

### `pendingPersonLinesPath`
`<project>/.kiro/tools/aidlc-record-core.ts:3660` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `async showMarkedLines` (1)

**Calls:**
- `sessionRecordPath` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:436` | Self: 0.0% (0us) | Total: 6.9% (6.0ms) | Samples: 0

**Called by:**
- `(module)` (9)

**Calls:**
- `async run` (5)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)

### `workspaceEnginePath`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `sessionRecordPath` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.7% (667us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `scopedAuditShardName`
`<project>/.kiro/tools/aidlc-record-core.ts:2496` | Self: 0.0% (0us) | Total: 0.7% (619us) | Samples: 0

**Called by:**
- `knownAuditShardName` (1)

**Calls:**
- `applicableTeamUnitScopeStamp` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:358` | Self: 0.0% (0us) | Total: 0.7% (613us) | Samples: 0

**Calls:**
- `some` (1)

### `onConstruct`
`internal:streams/destroy:144` | Self: 0.0% (0us) | Total: 0.6% (575us) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `emit` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 2.4% (2.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:221` | Self: 0.0% (0us) | Total: 0.7% (653us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `hookDebug` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:245` | Self: 0.0% (0us) | Total: 0.5% (517us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `handSayOnceNote` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1592` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `mkdirSync` (1)

### `isTeamUnitOwnership`
`<project>/.kiro/tools/aidlc-record-core.ts:3489` | Self: 0.0% (0us) | Total: 0.7% (619us) | Samples: 0

**Called by:**
- `applicableTeamUnitScopeStamp` (1)

**Calls:**
- `getField` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 6.2% (5.3ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 6.2% (5.3ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `handSayOnceNote`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:198` | Self: 0.0% (0us) | Total: 0.5% (517us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `sayOnceNoteLine` (1)

### `hookDebug`
`<project>/.kiro/tools/aidlc-lib.ts:38408` | Self: 0.0% (0us) | Total: 0.7% (653us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `hookDebugEnabled` (1)

### `emit`
`node:events:97` | Self: 0.0% (0us) | Total: 0.6% (575us) | Samples: 0

**Called by:**
- `onConstruct` (1)

**Calls:**
- `onceWrapper` (1)

### `resolveProjectFlag`
`<project>/.kiro/tools/aidlc-lib.ts:1362` | Self: 0.0% (0us) | Total: 0.7% (653us) | Samples: 0

**Called by:**
- `hookDebugEnabled` (1)

**Calls:**
- `projectFlags` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:246` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `async showMarkedLines` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 1.2% (1.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.7% (667us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `setup`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (667us) | Samples: 0

**Called by:**
- `nextTick` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:286` | Self: 0.0% (0us) | Total: 0.7% (656us) | Samples: 0

**Calls:**
- `resolveWorkflowSelection` (1)

### `readAllAuditShards`
`<project>/.kiro/tools/aidlc-lib.ts:14965` | Self: 0.0% (0us) | Total: 0.5% (508us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `auditShards` (1)

### `auditShards`
`<project>/.kiro/tools/aidlc-record-core.ts:2664` | Self: 0.0% (0us) | Total: 0.5% (508us) | Samples: 0

**Called by:**
- `readAllAuditShards` (1)

**Calls:**
- `assertNoSymlinkInChainOrThrow` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.5% (488us) | Samples: 0

**Calls:**
- `map` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:252` | Self: 0.0% (0us) | Total: 0.5% (501us) | Samples: 0

**Calls:**
- `bindCreatedIntentToInvokingSession` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 1.5% (1.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 2.9% (2.5ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async showMarkedLines`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:216` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `async showMarkedLines` (1)

### `node:fs`
`node:fs:761` | Self: 0.0% (0us) | Total: 0.7% (621us) | Samples: 0

**Calls:**
- `setName` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:440` | Self: 0.0% (0us) | Total: 6.9% (6.0ms) | Samples: 0

**Calls:**
- `async run` (9)

### `hookDebugEnabled`
`<project>/.kiro/tools/aidlc-lib.ts:38391` | Self: 0.0% (0us) | Total: 0.7% (653us) | Samples: 0

**Called by:**
- `hookDebug` (1)

**Calls:**
- `resolveProjectFlag` (1)

### `auditShardName`
`<project>/.kiro/tools/aidlc-record-core.ts:2508` | Self: 0.0% (0us) | Total: 0.7% (613us) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `cloneIdentity` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:293` | Self: 0.0% (0us) | Total: 1.3% (1.1ms) | Samples: 0

**Calls:**
- `readAllAuditShards` (1)
- `readAllAuditShards` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 23.1% (20.0ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:314` | Self: 0.0% (0us) | Total: 0.7% (619us) | Samples: 0

**Calls:**
- `knownAuditShardName` (1)

### `async showMarkedLines`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:210` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `async showMarkedLines` (1)

**Calls:**
- `pendingPersonLinesPath` (1)

### `node:crypto`
`node:crypto:189` | Self: 0.0% (0us) | Total: 0.7% (639us) | Samples: 0

**Calls:**
- `deprecate` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-audit.ts:957` | Self: 0.0% (0us) | Total: 21.6% (18.8ms) | Samples: 0

**Calls:**
- `RegExp` (1)

### `projectFlags`
`<project>/.kiro/tools/aidlc-lib.ts:1343` | Self: 0.0% (0us) | Total: 0.7% (653us) | Samples: 0

**Called by:**
- `resolveProjectFlag` (1)

**Calls:**
- `resolveAidlcSettings` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 1.2% (1.0ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `anonymous` (2)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:318` | Self: 0.0% (0us) | Total: 0.7% (613us) | Samples: 0

**Calls:**
- `auditFilePath` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:225` | Self: 0.0% (0us) | Total: 3.5% (3.0ms) | Samples: 0

**Called by:**
- `async run` (5)

**Calls:**
- `(anonymous)` (5)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 6.2% (5.3ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `internal:streams/readable`
`internal:streams/readable:14` | Self: 0.0% (0us) | Total: 0.7% (648us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.6% (581us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `dotenvLoaded`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:140` | Self: 0.0% (0us) | Total: 23.1% (20.0ms) | Samples: 0

**Called by:**
- `dropDotenvNames` (1)

**Calls:**
- `test` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 6.2% (5.3ms) | Samples: 0

**Calls:**
- `anonymous` (6)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 2.1% (1.8ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `(module)`
`<project>/.kiro/tools/aidlc-command.ts:187` | Self: 0.0% (0us) | Total: 0.7% (674us) | Samples: 0

**Calls:**
- `Set` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts:304` | Self: 0.0% (0us) | Total: 0.7% (633us) | Samples: 0

**Calls:**
- `replace` (1)

### `setName`
`node:fs:673` | Self: 0.0% (0us) | Total: 0.7% (621us) | Samples: 0

**Called by:**
- `node:fs` (1)

**Calls:**
- `anonymous` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 3.5% (3.0ms) | Samples: 0

**Called by:**
- `async run` (5)

**Calls:**
- `get ReadStream` (2)
- `ReadStream` (1)
- `ReadStream` (1)
- `stream` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.6% (581us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.6% (575us) | Samples: 0

**Calls:**
- `onConstruct` (1)

### `construct`
`internal:streams/destroy:124` | Self: 0.0% (0us) | Total: 0.7% (667us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `nextTick` (1)

### `applicableTeamUnitScopeStamp`
`<project>/.kiro/tools/aidlc-record-core.ts:3256` | Self: 0.0% (0us) | Total: 0.7% (619us) | Samples: 0

**Called by:**
- `scopedAuditShardName` (1)

**Calls:**
- `isTeamUnitOwnership` (1)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:594` | Self: 0.0% (0us) | Total: 0.6% (523us) | Samples: 0

**Called by:**
- `pendingPersonLinesPath` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `dropDotenvNames`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 23.1% (20.0ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 1.6% (1.3ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 61.2% | 53.1ms | `[native code]` |
| 23.4% | 20.3ms | `node:util` |
| 2.9% | 2.5ms | `internal:shared` |
| 2.1% | 1.8ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 2.0% | 1.7ms | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 1.5% | 1.3ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.2% | 1.0ms | `node:url` |
| 0.7% | 653us | `<project>/.kiro/tools/aidlc-settings.ts` |
| 0.7% | 639us | `internal:util/deprecate` |
| 0.7% | 620us | `internal:fs/streams` |
| 0.6% | 581us | `internal:primordials` |
| 0.6% | 575us | `node:events` |
| 0.6% | 558us | `internal:stream` |
| 0.5% | 517us | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.5% | 508us | `<project>/.kiro/tools/aidlc-locks.ts` |
