# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 148.8ms | 29 | 500us | 79 |

**Top 10:** `(anonymous)` 65.1%, `anonymous` 24.6%, `node:fs` 1.8%, `(anonymous)` 0.8%, `readFileSync` 0.8%, `enterHookWorkflow` 0.7%, `Writable` 0.5%, `(anonymous)` 0.5%, `auditShards` 0.4%, `async syncStatus` 0.4%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 65.1% | 96.9ms | 65.1% | 96.9ms | `(anonymous)` | `<project>/.kiro/tools/aidlc-settings.ts` |
| 24.6% | 36.7ms | 82.3% | 122.5ms | `anonymous` | `[native code]` |
| 1.8% | 2.7ms | 1.8% | 2.7ms | `node:fs` | `node:fs:613` |
| 0.8% | 1.2ms | 0.8% | 1.2ms | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts` |
| 0.8% | 1.2ms | 1.6% | 2.5ms | `readFileSync` | `[native code]` |
| 0.7% | 1.0ms | 0.7% | 1.0ms | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 849us | 0.5% | 849us | `Writable` | `internal:streams/writable` |
| 0.5% | 748us | 0.5% | 748us | `(anonymous)` | `<project>/.kiro/tools/aidlc-plugin.ts` |
| 0.4% | 671us | 0.4% | 671us | `auditShards` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.4% | 667us | 0.8% | 1.2ms | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:76` |
| 0.4% | 633us | 0.4% | 633us | `internal:streams/transform` | `internal:streams/transform:67` |
| 0.4% | 624us | 0.4% | 624us | `hookStatusTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 607us | 0.4% | 607us | `nextTick` | `[native code]` |
| 0.4% | 599us | 0.4% | 599us | `setPrototypeDirectOrThrow` | `[native code]` |
| 0.3% | 595us | 0.3% | 595us | `createConvenienceMethod` | `node:zlib` |
| 0.3% | 593us | 0.7% | 1.1ms | `realpathSync` | `[native code]` |
| 0.3% | 569us | 0.3% | 569us | `setName` | `node:fs:673` |
| 0.3% | 567us | 0.3% | 567us | `copiedAuditBlocks` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.3% | 540us | 0.3% | 540us | `node:crypto` | `node:crypto:219` |
| 0.3% | 527us | 0.3% | 527us | `ownKeys` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 82.3% | 122.5ms | 24.6% | 36.7ms | `anonymous` | `[native code]` |
| 66.0% | 98.2ms | 0.0% | 0us | `map` | `[native code]` |
| 65.1% | 96.9ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-settings.ts:807` |
| 65.1% | 96.9ms | 65.1% | 96.9ms | `(anonymous)` | `<project>/.kiro/tools/aidlc-settings.ts` |
| 14.7% | 21.9ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 14.7% | 21.9ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 14.3% | 21.3ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 10.2% | 15.2ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 10.2% | 15.2ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 9.8% | 14.6ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 4.0% | 6.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:195` |
| 4.0% | 6.0ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:67` |
| 2.8% | 4.2ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 2.5% | 3.7ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:65` |
| 1.8% | 2.7ms | 1.8% | 2.7ms | `node:fs` | `node:fs:613` |
| 1.8% | 2.6ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 1.6% | 2.5ms | 0.8% | 1.2ms | `readFileSync` | `[native code]` |
| 1.6% | 2.5ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 1.3% | 2.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-workspace-sync.ts:75` |
| 1.0% | 1.5ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:62` |
| 0.8% | 1.2ms | 0.8% | 1.2ms | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts` |
| 0.8% | 1.2ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc.ts:243` |
| 0.8% | 1.2ms | 0.4% | 667us | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:76` |
| 0.8% | 1.2ms | 0.0% | 0us | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:106` |
| 0.8% | 1.2ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.8% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.7% | 1.1ms | 0.3% | 593us | `realpathSync` | `[native code]` |
| 0.7% | 1.0ms | 0.7% | 1.0ms | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 849us | 0.5% | 849us | `Writable` | `internal:streams/writable` |
| 0.5% | 849us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:259` |
| 0.5% | 748us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-plugin.ts:2087` |
| 0.5% | 748us | 0.0% | 0us | `filter` | `[native code]` |
| 0.5% | 748us | 0.5% | 748us | `(anonymous)` | `<project>/.kiro/tools/aidlc-plugin.ts` |
| 0.4% | 712us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:64` |
| 0.4% | 712us | 0.0% | 0us | `selectedRecordIsFinished` | `<project>/.kiro/tools/aidlc-lib.ts:7553` |
| 0.4% | 671us | 0.0% | 0us | `readAllAuditShards` | `<project>/.kiro/tools/aidlc-lib.ts:14965` |
| 0.4% | 671us | 0.4% | 671us | `auditShards` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.4% | 633us | 0.4% | 633us | `internal:streams/transform` | `internal:streams/transform:67` |
| 0.4% | 624us | 0.4% | 624us | `hookStatusTarget` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.4% | 624us | 0.0% | 0us | `noop` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:113` |
| 0.4% | 624us | 0.0% | 0us | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:124` |
| 0.4% | 624us | 0.0% | 0us | `writeHookStatusFile` | `<project>/.kiro/tools/aidlc-lib.ts:38203` |
| 0.4% | 612us | 0.0% | 0us | `internal:streams/legacy` | `internal:streams/legacy:2` |
| 0.4% | 611us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.4% | 607us | 0.0% | 0us | `construct` | `internal:streams/destroy:124` |
| 0.4% | 607us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.4% | 607us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.4% | 607us | 0.4% | 607us | `nextTick` | `[native code]` |
| 0.4% | 599us | 0.0% | 0us | `internal:stream` | `internal:stream:48` |
| 0.4% | 599us | 0.0% | 0us | `internal:streams/duplexpair` | `internal:streams/duplexpair:4` |
| 0.4% | 599us | 0.4% | 599us | `setPrototypeDirectOrThrow` | `[native code]` |
| 0.3% | 595us | 0.0% | 0us | `node:zlib` | `node:zlib:521` |
| 0.3% | 595us | 0.3% | 595us | `createConvenienceMethod` | `node:zlib` |
| 0.3% | 593us | 0.0% | 0us | `hookDebug` | `<project>/.kiro/tools/aidlc-lib.ts:38408` |
| 0.3% | 593us | 0.0% | 0us | `projectFlags` | `<project>/.kiro/tools/aidlc-lib.ts:1343` |
| 0.3% | 593us | 0.0% | 0us | `resolveAidlcSettings` | `<project>/.kiro/tools/aidlc-settings.ts:636` |
| 0.3% | 593us | 0.0% | 0us | `hookDebugEnabled` | `<project>/.kiro/tools/aidlc-lib.ts:38391` |
| 0.3% | 593us | 0.0% | 0us | `machineSettingsPath` | `<project>/.kiro/tools/aidlc-settings.ts:472` |
| 0.3% | 593us | 0.0% | 0us | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:72` |
| 0.3% | 593us | 0.0% | 0us | `canonicalPolicyPath` | `<project>/.kiro/tools/aidlc-install-paths.ts:74` |
| 0.3% | 593us | 0.0% | 0us | `resolveProjectFlag` | `<project>/.kiro/tools/aidlc-lib.ts:1362` |
| 0.3% | 569us | 0.0% | 0us | `node:fs` | `node:fs:716` |
| 0.3% | 569us | 0.3% | 569us | `setName` | `node:fs:673` |
| 0.3% | 567us | 0.3% | 567us | `copiedAuditBlocks` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.3% | 567us | 0.0% | 0us | `readAllAuditShards` | `<project>/.kiro/tools/aidlc-lib.ts:14972` |
| 0.3% | 550us | 0.0% | 0us | `helperSessionRoot` | `<project>/.kiro/tools/aidlc-record-core.ts:996` |
| 0.3% | 550us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7499` |
| 0.3% | 550us | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1527` |
| 0.3% | 550us | 0.0% | 0us | `helperSessionPath` | `<project>/.kiro/tools/aidlc-record-core.ts:991` |
| 0.3% | 550us | 0.0% | 0us | `pinnedElsewhere` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1570` |
| 0.3% | 550us | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1600` |
| 0.3% | 550us | 0.0% | 0us | `sessionRecordPath` | `<project>/.kiro/tools/aidlc-record-core.ts:594` |
| 0.3% | 550us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` |
| 0.3% | 540us | 0.3% | 540us | `node:crypto` | `node:crypto:219` |
| 0.3% | 527us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.3% | 527us | 0.0% | 0us | `internal:primordials` | `internal:primordials:76` |
| 0.3% | 527us | 0.0% | 0us | `makeSafe` | `internal:primordials:32` |
| 0.3% | 527us | 0.3% | 527us | `ownKeys` | `[native code]` |
| 0.3% | 527us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |

## Function Details

### `(anonymous)`
`<project>/.kiro/tools/aidlc-settings.ts` | Self: 65.1% (96.9ms) | Total: 65.1% (96.9ms) | Samples: 1

**Called by:**
- `map` (1)

### `anonymous`
`[native code]` | Self: 24.6% (36.7ms) | Total: 82.3% (122.5ms) | Samples: 9

**Called by:**
- `node:crypto` (9)
- `internal:streams/lazy_transform` (9)
- `internal:streams/transform` (8)
- `internal:streams/duplex` (7)
- `internal:streams/readable` (4)
- `node:stream` (2)
- `node:zlib` (2)
- `internal:streams/destroy` (1)
- `internal:fs/streams` (1)
- `internal:stream` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:errors` (1)
- `internal:streams/legacy` (1)
- `get WriteStream` (1)

**Calls:**
- `internal:streams/lazy_transform` (9)
- `internal:streams/transform` (8)
- `internal:streams/duplex` (7)
- `internal:streams/readable` (4)
- `node:stream` (2)
- `internal:streams/duplexpair` (1)
- `internal:fs/streams` (1)
- `internal:streams/destroy` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:streams/transform` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/legacy` (1)
- `internal:primordials` (1)

### `node:fs`
`node:fs:613` | Self: 1.8% (2.7ms) | Total: 1.8% (2.7ms) | Samples: 1

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.8% (1.2ms) | Total: 0.8% (1.2ms) | Samples: 1

**Called by:**
- `map` (1)

### `readFileSync`
`[native code]` | Self: 0.8% (1.2ms) | Total: 1.6% (2.5ms) | Samples: 2

**Called by:**
- `readFileSync` (2)
- `selectedRecordIsFinished` (1)
- `pinnedElsewhere` (1)

**Calls:**
- `readFileSync` (2)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.7% (1.0ms) | Total: 0.7% (1.0ms) | Samples: 1

**Called by:**
- `async run` (1)

### `Writable`
`internal:streams/writable` | Self: 0.5% (849us) | Total: 0.5% (849us) | Samples: 1

**Called by:**
- `WriteStream` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-plugin.ts` | Self: 0.5% (748us) | Total: 0.5% (748us) | Samples: 1

**Called by:**
- `filter` (1)

### `auditShards`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.4% (671us) | Total: 0.4% (671us) | Samples: 1

**Called by:**
- `readAllAuditShards` (1)

### `async syncStatus`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:76` | Self: 0.4% (667us) | Total: 0.8% (1.2ms) | Samples: 1

**Called by:**
- `async run` (2)

**Calls:**
- `(anonymous)` (1)

### `internal:streams/transform`
`internal:streams/transform:67` | Self: 0.4% (633us) | Total: 0.4% (633us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `hookStatusTarget`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.4% (624us) | Total: 0.4% (624us) | Samples: 1

**Called by:**
- `writeHookStatusFile` (1)

### `nextTick`
`[native code]` | Self: 0.4% (607us) | Total: 0.4% (607us) | Samples: 1

**Called by:**
- `construct` (1)

### `setPrototypeDirectOrThrow`
`[native code]` | Self: 0.4% (599us) | Total: 0.4% (599us) | Samples: 1

**Called by:**
- `internal:streams/duplexpair` (1)

### `createConvenienceMethod`
`node:zlib` | Self: 0.3% (595us) | Total: 0.3% (595us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `realpathSync`
`[native code]` | Self: 0.3% (593us) | Total: 0.7% (1.1ms) | Samples: 1

**Called by:**
- `realpathSync` (1)
- `canonicalPolicyPath` (1)

**Calls:**
- `realpathSync` (1)

### `setName`
`node:fs:673` | Self: 0.3% (569us) | Total: 0.3% (569us) | Samples: 1

**Called by:**
- `node:fs` (1)

### `copiedAuditBlocks`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.3% (567us) | Total: 0.3% (567us) | Samples: 1

**Called by:**
- `readAllAuditShards` (1)

### `node:crypto`
`node:crypto:219` | Self: 0.3% (540us) | Total: 0.3% (540us) | Samples: 1

### `ownKeys`
`[native code]` | Self: 0.3% (527us) | Total: 0.3% (527us) | Samples: 1

**Called by:**
- `makeSafe` (1)

### `WriteStream`
`internal:fs/streams:259` | Self: 0.0% (0us) | Total: 0.5% (849us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Writable` (1)

### `construct`
`internal:streams/destroy:124` | Self: 0.0% (0us) | Total: 0.4% (607us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `nextTick` (1)

### `machineSettingsPath`
`<project>/.kiro/tools/aidlc-settings.ts:472` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `resolveAidlcSettings` (1)

**Calls:**
- `canonicalPolicyPath` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7499` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveChat` (1)

### `async syncStatus`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:124` | Self: 0.0% (0us) | Total: 0.4% (624us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `noop` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:65` | Self: 0.0% (0us) | Total: 2.5% (3.7ms) | Samples: 0

**Called by:**
- `async run` (6)

**Calls:**
- `async syncStatus` (2)
- `async syncStatus` (2)
- `async syncStatus` (1)
- `async syncStatus` (1)

### `workspaceEnginePath`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `sessionRecordPath` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 9.8% (14.6ms) | Samples: 0

**Called by:**
- `anonymous` (8)

**Calls:**
- `anonymous` (8)

### `makeSafe`
`internal:primordials:32` | Self: 0.0% (0us) | Total: 0.3% (527us) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `ownKeys` (1)

### `hookDebug`
`<project>/.kiro/tools/aidlc-lib.ts:38408` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `async syncStatus` (1)

**Calls:**
- `hookDebugEnabled` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 66.0% (98.2ms) | Samples: 0

**Called by:**
- `(module)` (1)
- `(module)` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `internal:streams/duplexpair`
`internal:streams/duplexpair:4` | Self: 0.0% (0us) | Total: 0.4% (599us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `setPrototypeDirectOrThrow` (1)

### `writeHookStatusFile`
`<project>/.kiro/tools/aidlc-lib.ts:38203` | Self: 0.0% (0us) | Total: 0.4% (624us) | Samples: 0

**Called by:**
- `noop` (1)

**Calls:**
- `hookStatusTarget` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.3% (527us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:stream`
`internal:stream:48` | Self: 0.0% (0us) | Total: 0.4% (599us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 1.8% (2.6ms) | Samples: 0

**Called by:**
- `(module)` (2)
- `async syncStatus` (1)

**Calls:**
- `ReadStream` (1)
- `get WriteStream` (1)
- `WriteStream` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.4% (611us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 0.5% (748us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `(anonymous)` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:64` | Self: 0.0% (0us) | Total: 0.4% (712us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `selectedRecordIsFinished` (1)

### `node:zlib`
`node:zlib:521` | Self: 0.0% (0us) | Total: 0.3% (595us) | Samples: 0

**Calls:**
- `createConvenienceMethod` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:62` | Self: 0.0% (0us) | Total: 1.0% (1.5ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `enterHookWorkflow` (1)
- `enterHookWorkflow` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 14.7% (21.9ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `async syncStatus`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:106` | Self: 0.0% (0us) | Total: 0.8% (1.2ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `readAllAuditShards` (1)
- `readAllAuditShards` (1)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.8% (1.2ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `anonymous` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.4% (607us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `readAllAuditShards`
`<project>/.kiro/tools/aidlc-lib.ts:14972` | Self: 0.0% (0us) | Total: 0.3% (567us) | Samples: 0

**Called by:**
- `async syncStatus` (1)

**Calls:**
- `copiedAuditBlocks` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 14.3% (21.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:195` | Self: 0.0% (0us) | Total: 4.0% (6.0ms) | Samples: 0

**Calls:**
- `async run` (9)

### `pinnedElsewhere`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1570` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `ensureWorkspaceEngineFolder` (1)

**Calls:**
- `readFileSync` (1)

### `hookDebugEnabled`
`<project>/.kiro/tools/aidlc-lib.ts:38391` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `hookDebug` (1)

**Calls:**
- `resolveProjectFlag` (1)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (0us) | Total: 0.3% (527us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 14.7% (21.9ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `node:fs`
`node:fs:716` | Self: 0.0% (0us) | Total: 0.3% (569us) | Samples: 0

**Calls:**
- `setName` (1)

### `resolveAidlcSettings`
`<project>/.kiro/tools/aidlc-settings.ts:636` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `projectFlags` (1)

**Calls:**
- `machineSettingsPath` (1)

### `helperSessionRoot`
`<project>/.kiro/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 10.2% (15.2ms) | Samples: 0

**Called by:**
- `anonymous` (9)

**Calls:**
- `anonymous` (9)

### `(module)`
`<project>/.kiro/tools/aidlc-workspace-sync.ts:75` | Self: 0.0% (0us) | Total: 1.3% (2.0ms) | Samples: 0

**Calls:**
- `(anonymous)` (2)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.3% (527us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-plugin.ts:2087` | Self: 0.0% (0us) | Total: 0.5% (748us) | Samples: 0

**Calls:**
- `filter` (1)

### `(module)`
`<project>/.kiro/tools/aidlc.ts:243` | Self: 0.0% (0us) | Total: 0.8% (1.2ms) | Samples: 0

**Calls:**
- `map` (1)

### `projectFlags`
`<project>/.kiro/tools/aidlc-lib.ts:1343` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `resolveProjectFlag` (1)

**Calls:**
- `resolveAidlcSettings` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.8% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `readAllAuditShards`
`<project>/.kiro/tools/aidlc-lib.ts:14965` | Self: 0.0% (0us) | Total: 0.4% (671us) | Samples: 0

**Called by:**
- `async syncStatus` (1)

**Calls:**
- `auditShards` (1)

### `noop`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:113` | Self: 0.0% (0us) | Total: 0.4% (624us) | Samples: 0

**Called by:**
- `async syncStatus` (1)

**Calls:**
- `writeHookStatusFile` (1)

### `canonicalPolicyPath`
`<project>/.kiro/tools/aidlc-install-paths.ts:74` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `machineSettingsPath` (1)

**Calls:**
- `realpathSync` (1)

### `selectedRecordIsFinished`
`<project>/.kiro/tools/aidlc-lib.ts:7553` | Self: 0.0% (0us) | Total: 0.4% (712us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `readFileSync` (1)

### `resolveProjectFlag`
`<project>/.kiro/tools/aidlc-lib.ts:1362` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `hookDebugEnabled` (1)

**Calls:**
- `projectFlags` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 10.2% (15.2ms) | Samples: 0

**Calls:**
- `anonymous` (9)

### `async syncStatus`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:72` | Self: 0.0% (0us) | Total: 0.3% (593us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `hookDebug` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 1.6% (2.5ms) | Samples: 0

**Called by:**
- `anonymous` (4)

**Calls:**
- `anonymous` (4)

### `sessionRecordPath`
`<project>/.kiro/tools/aidlc-record-core.ts:594` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `helperSessionPath` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `internal:streams/legacy`
`internal:streams/legacy:2` | Self: 0.0% (0us) | Total: 0.4% (612us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1600` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `pinnedElsewhere` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:67` | Self: 0.0% (0us) | Total: 4.0% (6.0ms) | Samples: 0

**Called by:**
- `(module)` (9)

**Calls:**
- `async run` (6)
- `async run` (2)
- `async run` (1)

### `helperSessionPath`
`<project>/.kiro/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `sessionRecordPath` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.3% (550us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `helperSessionRoot` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.4% (607us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-settings.ts:807` | Self: 0.0% (0us) | Total: 65.1% (96.9ms) | Samples: 0

**Calls:**
- `map` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 2.8% (4.2ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 65.1% | 96.9ms | `<project>/.kiro/tools/aidlc-settings.ts` |
| 27.0% | 40.2ms | `[native code]` |
| 2.2% | 3.3ms | `node:fs` |
| 1.1% | 1.6ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.8% | 1.2ms | `<project>/.kiro/tools/aidlc.ts` |
| 0.8% | 1.2ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.5% | 849us | `internal:streams/writable` |
| 0.5% | 748us | `<project>/.kiro/tools/aidlc-plugin.ts` |
| 0.4% | 667us | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts` |
| 0.4% | 633us | `internal:streams/transform` |
| 0.3% | 595us | `node:zlib` |
| 0.3% | 540us | `node:crypto` |
