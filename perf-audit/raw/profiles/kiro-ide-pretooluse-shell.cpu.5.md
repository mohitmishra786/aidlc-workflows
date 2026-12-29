# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 67.3ms | 24 | 500us | 60 |

**Top 10:** `anonymous` 49.3%, `toPosix` 33.6%, `node:util` 2.4%, `internal:stream` 2.1%, `node:fs` 1.2%, `workflowParticipation` 1.0%, `(anonymous)` 0.9%, `resolveChat` 0.9%, `heredocReading` 0.9%, `shellInvocation` 0.9%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 49.3% | 33.2ms | 100.0% | 194.8ms | `anonymous` | `[native code]` |
| 33.6% | 22.6ms | 33.6% | 22.6ms | `toPosix` | `<project>/.kiro/tools/aidlc-review-records.ts` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:19` |
| 2.1% | 1.4ms | 2.1% | 1.4ms | `internal:stream` | `internal:stream:2` |
| 1.2% | 858us | 1.2% | 858us | `node:fs` | `node:fs:12` |
| 1.0% | 692us | 1.0% | 692us | `workflowParticipation` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 664us | 0.9% | 664us | `(anonymous)` | `internal:streams/readable` |
| 0.9% | 662us | 0.9% | 662us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 660us | 0.9% | 660us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 653us | 0.9% | 653us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts:413` |
| 0.9% | 631us | 0.9% | 631us | `node:crypto` | `node:crypto:98` |
| 0.9% | 619us | 0.9% | 619us | `writeHookStatusFile` | `<project>/.kiro/tools/aidlc-lib.ts:38206` |
| 0.9% | 613us | 0.9% | 613us | `(anonymous)` | `node:zlib:485` |
| 0.8% | 600us | 0.8% | 600us | `writeTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.8% | 590us | 0.8% | 590us | `streamConstruct` | `internal:fs/streams` |
| 0.8% | 567us | 0.8% | 567us | `readSessionBinding` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 500us | 0.7% | 500us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 194.8ms | 49.3% | 33.2ms | `anonymous` | `[native code]` |
| 38.7% | 26.1ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 38.7% | 26.1ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 38.7% | 26.1ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 38.7% | 26.1ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 37.6% | 25.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 36.2% | 24.4ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 36.2% | 24.4ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 33.6% | 22.6ms | 33.6% | 22.6ms | `toPosix` | `<project>/.kiro/tools/aidlc-review-records.ts` |
| 33.6% | 22.6ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-review-records.ts:36` |
| 7.3% | 4.9ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:447` |
| 7.3% | 4.9ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:248` |
| 5.5% | 3.7ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 5.5% | 3.7ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 5.0% | 3.4ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:446` |
| 5.0% | 3.4ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 4.0% | 2.7ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 3.5% | 2.4ms | 0.0% | 0us | `async checkFreeze` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:265` |
| 3.5% | 2.4ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:246` |
| 3.1% | 2.1ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 3.1% | 2.1ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 2.8% | 1.9ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:232` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:19` |
| 2.1% | 1.4ms | 2.1% | 1.4ms | `internal:stream` | `internal:stream:2` |
| 1.8% | 1.2ms | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7499` |
| 1.7% | 1.1ms | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2188` |
| 1.6% | 1.0ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 1.2% | 858us | 1.2% | 858us | `node:fs` | `node:fs:12` |
| 1.0% | 692us | 0.0% | 0us | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts:7521` |
| 1.0% | 692us | 1.0% | 692us | `workflowParticipation` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 664us | 0.0% | 0us | `once` | `node:events:255` |
| 0.9% | 664us | 0.0% | 0us | `construct` | `internal:streams/destroy:122` |
| 0.9% | 664us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.9% | 664us | 0.9% | 664us | `(anonymous)` | `internal:streams/readable` |
| 0.9% | 664us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.9% | 662us | 0.9% | 662us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 661us | 0.0% | 0us | `internal:stream` | `internal:stream:47` |
| 0.9% | 660us | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2191` |
| 0.9% | 660us | 0.0% | 0us | `shellPatchTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2146` |
| 0.9% | 660us | 0.9% | 660us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 653us | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/review-freeze-command.ts:2189` |
| 0.9% | 653us | 0.0% | 0us | `forEach` | `[native code]` |
| 0.9% | 653us | 0.9% | 653us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts:413` |
| 0.9% | 653us | 0.0% | 0us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2512` |
| 0.9% | 653us | 0.0% | 0us | `shellCommandInvocationDetails` | `<project>/.kiro/hooks/review-freeze-command.ts:566` |
| 0.9% | 631us | 0.9% | 631us | `node:crypto` | `node:crypto:98` |
| 0.9% | 619us | 0.9% | 619us | `writeHookStatusFile` | `<project>/.kiro/tools/aidlc-lib.ts:38206` |
| 0.9% | 619us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-review-freeze.ts:240` |
| 0.9% | 613us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.9% | 613us | 0.0% | 0us | `map` | `[native code]` |
| 0.9% | 613us | 0.9% | 613us | `(anonymous)` | `node:zlib:485` |
| 0.8% | 600us | 0.8% | 600us | `writeTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.8% | 590us | 0.0% | 0us | `constructNT` | `internal:streams/destroy:147` |
| 0.8% | 590us | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.8% | 590us | 0.8% | 590us | `streamConstruct` | `internal:fs/streams` |
| 0.8% | 567us | 0.0% | 0us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts:1528` |
| 0.8% | 567us | 0.8% | 567us | `readSessionBinding` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.7% | 500us | 0.7% | 500us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.7% | 500us | 0.0% | 0us | `shellDirectoryChanges` | `<project>/.kiro/hooks/review-freeze-command.ts:1779` |
| 0.7% | 500us | 0.0% | 0us | `shellDirectoryRoots` | `<project>/.kiro/hooks/review-freeze-command.ts:1763` |

## Function Details

### `anonymous`
`[native code]` | Self: 49.3% (33.2ms) | Total: 100.0% (194.8ms) | Samples: 8

**Called by:**
- `node:crypto` (3)
- `internal:streams/lazy_transform` (3)
- `get ReadStream` (3)
- `internal:streams/duplex` (3)
- `internal:streams/transform` (3)
- `internal:streams/readable` (2)
- `internal:fs/streams` (2)
- `node:stream` (2)
- `node:zlib` (2)
- `internal:streams/destroy` (1)
- `internal:validators` (1)
- `internal:errors` (1)
- `node:fs` (1)
- `internal:stream` (1)

**Calls:**
- `internal:streams/duplex` (3)
- `internal:streams/transform` (3)
- `internal:streams/lazy_transform` (3)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `internal:streams/destroy` (1)
- `internal:stream` (1)
- `internal:validators` (1)
- `internal:stream` (1)
- `internal:errors` (1)

### `toPosix`
`<project>/.kiro/tools/aidlc-review-records.ts` | Self: 33.6% (22.6ms) | Total: 33.6% (22.6ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `node:util`
`node:util:19` | Self: 2.4% (1.6ms) | Total: 2.4% (1.6ms) | Samples: 1

### `internal:stream`
`internal:stream:2` | Self: 2.1% (1.4ms) | Total: 2.1% (1.4ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `node:fs`
`node:fs:12` | Self: 1.2% (858us) | Total: 1.2% (858us) | Samples: 1

### `workflowParticipation`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 1.0% (692us) | Total: 1.0% (692us) | Samples: 1

**Called by:**
- `enterHookWorkflow` (1)

### `(anonymous)`
`internal:streams/readable` | Self: 0.9% (664us) | Total: 0.9% (664us) | Samples: 1

**Called by:**
- `once` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.9% (662us) | Total: 0.9% (662us) | Samples: 1

**Called by:**
- `enterHookWorkflow` (1)

### `heredocReading`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.9% (660us) | Total: 0.9% (660us) | Samples: 1

**Called by:**
- `shellPatchTargets` (1)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts:413` | Self: 0.9% (653us) | Total: 0.9% (653us) | Samples: 1

**Called by:**
- `shellCommandInvocationDetails` (1)

### `node:crypto`
`node:crypto:98` | Self: 0.9% (631us) | Total: 0.9% (631us) | Samples: 1

### `writeHookStatusFile`
`<project>/.kiro/tools/aidlc-lib.ts:38206` | Self: 0.9% (619us) | Total: 0.9% (619us) | Samples: 1

**Called by:**
- `async run` (1)

### `(anonymous)`
`node:zlib:485` | Self: 0.9% (613us) | Total: 0.9% (613us) | Samples: 1

**Called by:**
- `map` (1)

### `writeTargets`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.8% (600us) | Total: 0.8% (600us) | Samples: 1

**Called by:**
- `async checkFreeze` (1)

### `streamConstruct`
`internal:fs/streams` | Self: 0.8% (590us) | Total: 0.8% (590us) | Samples: 1

**Called by:**
- `constructNT` (1)

### `readSessionBinding`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.8% (567us) | Total: 0.8% (567us) | Samples: 1

**Called by:**
- `resolveChat` (1)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.7% (500us) | Total: 0.7% (500us) | Samples: 1

**Called by:**
- `shellDirectoryChanges` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 38.7% (26.1ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `shellPatchTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2146` | Self: 0.0% (0us) | Total: 0.9% (660us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `heredocReading` (1)

### `internal:stream`
`internal:stream:47` | Self: 0.0% (0us) | Total: 0.9% (661us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts:2512` | Self: 0.0% (0us) | Total: 0.9% (653us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `shellCommandInvocationDetails` (1)

### `async checkFreeze`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:265` | Self: 0.0% (0us) | Total: 3.5% (2.4ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `shellWriteTargets` (2)
- `shellWriteTargets` (1)
- `writeTargets` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 0.9% (613us) | Samples: 0

**Called by:**
- `node:zlib` (1)

**Calls:**
- `(anonymous)` (1)

### `shellCommandInvocationDetails`
`<project>/.kiro/hooks/review-freeze-command.ts:566` | Self: 0.0% (0us) | Total: 0.9% (653us) | Samples: 0

**Called by:**
- `shellWriteTargetsFrom` (1)

**Calls:**
- `shellInvocation` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7499` | Self: 0.0% (0us) | Total: 1.8% (1.2ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `resolveChat` (1)
- `resolveChat` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.8% (590us) | Samples: 0

**Calls:**
- `constructNT` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 36.2% (24.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `enterHookWorkflow`
`<project>/.kiro/tools/aidlc-lib.ts:7521` | Self: 0.0% (0us) | Total: 1.0% (692us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `workflowParticipation` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 5.0% (3.4ms) | Samples: 0

**Called by:**
- `(module)` (4)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2188` | Self: 0.0% (0us) | Total: 1.7% (1.1ms) | Samples: 0

**Called by:**
- `async checkFreeze` (2)

**Calls:**
- `shellDirectoryRoots` (1)
- `forEach` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:232` | Self: 0.0% (0us) | Total: 2.8% (1.9ms) | Samples: 0

**Called by:**
- `async run` (3)

**Calls:**
- `enterHookWorkflow` (2)
- `enterHookWorkflow` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 4.0% (2.7ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `shellDirectoryRoots`
`<project>/.kiro/hooks/review-freeze-command.ts:1763` | Self: 0.0% (0us) | Total: 0.7% (500us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `shellDirectoryChanges` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 3.1% (2.1ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.9% (664us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `construct`
`internal:streams/destroy:122` | Self: 0.0% (0us) | Total: 0.9% (664us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `once` (1)

### `once`
`node:events:255` | Self: 0.0% (0us) | Total: 0.9% (664us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `(anonymous)` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 38.7% (26.1ms) | Samples: 0

**Calls:**
- `anonymous` (3)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 1.6% (1.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 0.9% (653us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 36.2% (24.4ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 38.7% (26.1ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `async run`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:240` | Self: 0.0% (0us) | Total: 0.9% (619us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `writeHookStatusFile` (1)

### `shellDirectoryChanges`
`<project>/.kiro/hooks/review-freeze-command.ts:1779` | Self: 0.0% (0us) | Total: 0.7% (500us) | Samples: 0

**Called by:**
- `shellDirectoryRoots` (1)

**Calls:**
- `shellInvocation` (1)

### `constructNT`
`internal:streams/destroy:147` | Self: 0.0% (0us) | Total: 0.8% (590us) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `streamConstruct` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:246` | Self: 0.0% (0us) | Total: 3.5% (2.4ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `async checkFreeze` (4)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 3.1% (2.1ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 5.5% (3.7ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 37.6% (25.3ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 5.5% (3.7ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `resolveChat`
`<project>/.kiro/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.8% (567us) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `readSessionBinding` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2191` | Self: 0.0% (0us) | Total: 0.9% (660us) | Samples: 0

**Called by:**
- `async checkFreeze` (1)

**Calls:**
- `shellPatchTargets` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 38.7% (26.1ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `(module)`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:446` | Self: 0.0% (0us) | Total: 5.0% (3.4ms) | Samples: 0

**Calls:**
- `(anonymous)` (4)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.9% (664us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.9% (613us) | Samples: 0

**Calls:**
- `map` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-review-records.ts:36` | Self: 0.0% (0us) | Total: 33.6% (22.6ms) | Samples: 0

**Calls:**
- `toPosix` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:447` | Self: 0.0% (0us) | Total: 7.3% (4.9ms) | Samples: 0

**Calls:**
- `async run` (8)

### `async run`
`<project>/.kiro/hooks/aidlc-review-freeze.ts:248` | Self: 0.0% (0us) | Total: 7.3% (4.9ms) | Samples: 0

**Called by:**
- `(module)` (8)

**Calls:**
- `async run` (4)
- `async run` (3)
- `async run` (1)

### `(anonymous)`
`<project>/.kiro/hooks/review-freeze-command.ts:2189` | Self: 0.0% (0us) | Total: 0.9% (653us) | Samples: 0

**Called by:**
- `forEach` (1)

**Calls:**
- `shellWriteTargetsFrom` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 49.3% | 33.2ms | `[native code]` |
| 33.6% | 22.6ms | `<project>/.kiro/tools/aidlc-review-records.ts` |
| 3.5% | 2.4ms | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 2.8% | 1.9ms | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 2.4% | 1.6ms | `node:util` |
| 2.1% | 1.4ms | `internal:stream` |
| 1.2% | 858us | `node:fs` |
| 0.9% | 664us | `internal:streams/readable` |
| 0.9% | 631us | `node:crypto` |
| 0.9% | 619us | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.9% | 613us | `node:zlib` |
| 0.8% | 590us | `internal:fs/streams` |
