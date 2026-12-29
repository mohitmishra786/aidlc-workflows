# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 69.0ms | 35 | 500us | 78 |

**Top 10:** `anonymous` 41.3%, `isCompiledModuleUrl` 36.6%, `node:util` 2.4%, `setName` 2.2%, `protectedShell` 1.2%, `internal:streams/destroy` 0.9%, `runtimeIntegrityViolation` 0.9%, `checkListener` 0.9%, `assign` 0.9%, `heredocReading` 0.9%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 41.3% | 28.5ms | 76.5% | 52.8ms | `anonymous` | `[native code]` |
| 36.6% | 25.3ms | 36.6% | 25.3ms | `isCompiledModuleUrl` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:2` |
| 2.2% | 1.5ms | 2.2% | 1.5ms | `setName` | `node:fs:673` |
| 1.2% | 868us | 1.2% | 868us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 645us | 0.9% | 645us | `internal:streams/destroy` | `internal:streams/destroy:16` |
| 0.9% | 636us | 0.9% | 636us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 634us | 0.9% | 634us | `checkListener` | `node:events` |
| 0.9% | 633us | 0.9% | 633us | `assign` | `[native code]` |
| 0.9% | 630us | 0.9% | 630us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 629us | 0.9% | 629us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 626us | 0.9% | 626us | `node:crypto` | `node:crypto:97` |
| 0.8% | 617us | 0.8% | 617us | `guardFenceConfigKey` | `<project>/.kiro/tools/aidlc-guard-fences.ts` |
| 0.8% | 604us | 0.8% | 604us | `node:zlib` | `node:zlib:161` |
| 0.8% | 604us | 0.8% | 604us | `filter` | `[native code]` |
| 0.8% | 596us | 0.8% | 596us | `(anonymous)` | `node:zlib:485` |
| 0.8% | 577us | 0.8% | 577us | `invocationTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.8% | 561us | 0.8% | 561us | `symbolToStringify` | `node:os` |
| 0.7% | 552us | 0.7% | 552us | `test` | `[native code]` |
| 0.7% | 534us | 7.9% | 5.4ms | `(module)` | `<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1323` |
| 0.7% | 522us | 0.7% | 522us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts:241` |
| 0.7% | 509us | 0.7% | 509us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.7% | 487us | 0.7% | 487us | `Uint32Array` | `[native code]` |
| 0.6% | 479us | 0.6% | 479us | `call` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 76.5% | 52.8ms | 41.3% | 28.5ms | `anonymous` | `[native code]` |
| 36.6% | 25.3ms | 0.0% | 0us | `dropDotenvNames` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:175` |
| 36.6% | 25.3ms | 0.0% | 0us | `dotenvLoaded` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:140` |
| 36.6% | 25.3ms | 36.6% | 25.3ms | `isCompiledModuleUrl` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 36.6% | 25.3ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:195` |
| 31.2% | 21.5ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 7.9% | 5.4ms | 0.7% | 534us | `(module)` | `<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1323` |
| 7.1% | 4.9ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1242` |
| 7.1% | 4.9ms | 0.0% | 0us | `refuseRuntimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1623` |
| 7.1% | 4.9ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 7.1% | 4.9ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 7.1% | 4.9ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 7.1% | 4.9ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 6.2% | 4.2ms | 0.0% | 0us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts:1578` |
| 3.7% | 2.5ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 3.7% | 2.5ms | 0.0% | 0us | `(module)` | `<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1322` |
| 3.3% | 2.3ms | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1012` |
| 2.8% | 1.9ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 2.6% | 1.8ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 2.5% | 1.7ms | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2188` |
| 2.5% | 1.7ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:2` |
| 2.2% | 1.5ms | 0.0% | 0us | `node:fs` | `node:fs:679` |
| 2.2% | 1.5ms | 2.2% | 1.5ms | `setName` | `node:fs:673` |
| 1.8% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 1.7% | 1.2ms | 0.0% | 0us | `map` | `[native code]` |
| 1.5% | 1.0ms | 0.0% | 0us | `forEach` | `[native code]` |
| 1.5% | 1.0ms | 0.0% | 0us | `(anonymous)` | `<project>/.kiro/hooks/review-freeze-command.ts:2189` |
| 1.2% | 868us | 1.2% | 868us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 650us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.9% | 650us | 0.0% | 0us | `internal:streams/compose` | `internal:streams/compose:2` |
| 0.9% | 650us | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 0.9% | 645us | 0.9% | 645us | `internal:streams/destroy` | `internal:streams/destroy:16` |
| 0.9% | 636us | 0.9% | 636us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 635us | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.9% | 635us | 0.0% | 0us | `node:events` | `node:events:10` |
| 0.9% | 634us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.9% | 634us | 0.0% | 0us | `construct` | `internal:streams/destroy:122` |
| 0.9% | 634us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.9% | 634us | 0.9% | 634us | `checkListener` | `node:events` |
| 0.9% | 634us | 0.0% | 0us | `once` | `node:events:255` |
| 0.9% | 633us | 0.0% | 0us | `node:events` | `node:events:655` |
| 0.9% | 633us | 0.9% | 633us | `assign` | `[native code]` |
| 0.9% | 630us | 0.0% | 0us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2191` |
| 0.9% | 630us | 0.0% | 0us | `shellPatchTargets` | `<project>/.kiro/hooks/review-freeze-command.ts:2146` |
| 0.9% | 630us | 0.9% | 630us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 629us | 0.0% | 0us | `shellDirectoryRoots` | `<project>/.kiro/hooks/review-freeze-command.ts:1763` |
| 0.9% | 629us | 0.9% | 629us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 629us | 0.0% | 0us | `shellDirectoryChanges` | `<project>/.kiro/hooks/review-freeze-command.ts:1779` |
| 0.9% | 626us | 0.9% | 626us | `node:crypto` | `node:crypto:97` |
| 0.8% | 617us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:3671` |
| 0.8% | 617us | 0.8% | 617us | `guardFenceConfigKey` | `<project>/.kiro/tools/aidlc-guard-fences.ts` |
| 0.8% | 604us | 0.8% | 604us | `node:zlib` | `node:zlib:161` |
| 0.8% | 604us | 0.8% | 604us | `filter` | `[native code]` |
| 0.8% | 604us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-command.ts:21` |
| 0.8% | 602us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.8% | 596us | 0.8% | 596us | `(anonymous)` | `node:zlib:485` |
| 0.8% | 596us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.8% | 577us | 0.0% | 0us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2518` |
| 0.8% | 577us | 0.8% | 577us | `invocationTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.8% | 561us | 0.8% | 561us | `symbolToStringify` | `node:os` |
| 0.8% | 561us | 0.0% | 0us | `node:os` | `node:os:142` |
| 0.7% | 552us | 0.0% | 0us | `some` | `[native code]` |
| 0.7% | 552us | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1011` |
| 0.7% | 552us | 0.7% | 552us | `test` | `[native code]` |
| 0.7% | 522us | 0.0% | 0us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts:1032` |
| 0.7% | 522us | 0.7% | 522us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts:241` |
| 0.7% | 522us | 0.0% | 0us | `shellCommandInvocationDetails` | `<project>/.kiro/hooks/review-freeze-command.ts:566` |
| 0.7% | 522us | 0.0% | 0us | `unresolvedAuditTrailWrite` | `<project>/.kiro/hooks/runtime-integrity.ts:1203` |
| 0.7% | 522us | 0.0% | 0us | `shellWriteTargetsFrom` | `<project>/.kiro/hooks/review-freeze-command.ts:2512` |
| 0.7% | 509us | 0.7% | 509us | `shellWriteTargets` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.7% | 487us | 0.0% | 0us | `node:zlib` | `node:zlib:492` |
| 0.7% | 487us | 0.7% | 487us | `Uint32Array` | `[native code]` |
| 0.6% | 479us | 0.0% | 0us | `internal:primordials` | `internal:primordials:54` |
| 0.6% | 479us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.6% | 479us | 0.6% | 479us | `call` | `[native code]` |
| 0.6% | 479us | 0.0% | 0us | `bound call` | `[native code]` |
| 0.6% | 479us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |

## Function Details

### `anonymous`
`[native code]` | Self: 41.3% (28.5ms) | Total: 76.5% (52.8ms) | Samples: 12

**Called by:**
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `node:crypto` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/readable` (3)
- `get ReadStream` (3)
- `node:child_process` (3)
- `node:zlib` (2)
- `internal:fs/streams` (2)
- `internal:errors` (1)
- `node:stream` (1)
- `internal:streams/compose` (1)
- `internal:stream` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:validators` (1)
- `node:events` (1)
- `internal:streams/destroy` (1)

**Calls:**
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `internal:streams/readable` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (1)
- `internal:streams/destroy` (1)
- `node:events` (1)
- `internal:validators` (1)
- `node:events` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:primordials` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/compose` (1)
- `node:stream` (1)

### `isCompiledModuleUrl`
`<project>/.kiro/tools/aidlc-runtime-paths.ts` | Self: 36.6% (25.3ms) | Total: 36.6% (25.3ms) | Samples: 1

**Called by:**
- `dotenvLoaded` (1)

### `node:util`
`node:util:2` | Self: 2.4% (1.6ms) | Total: 2.4% (1.6ms) | Samples: 1

### `setName`
`node:fs:673` | Self: 2.2% (1.5ms) | Total: 2.2% (1.5ms) | Samples: 1

**Called by:**
- `node:fs` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts` | Self: 1.2% (868us) | Total: 1.2% (868us) | Samples: 1

**Called by:**
- `runtimeIntegrityViolation` (1)

### `internal:streams/destroy`
`internal:streams/destroy:16` | Self: 0.9% (645us) | Total: 0.9% (645us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `runtimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts` | Self: 0.9% (636us) | Total: 0.9% (636us) | Samples: 1

**Called by:**
- `refuseRuntimeIntegrityViolation` (1)

### `checkListener`
`node:events` | Self: 0.9% (634us) | Total: 0.9% (634us) | Samples: 1

**Called by:**
- `once` (1)

### `assign`
`[native code]` | Self: 0.9% (633us) | Total: 0.9% (633us) | Samples: 1

**Called by:**
- `node:events` (1)

### `heredocReading`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.9% (630us) | Total: 0.9% (630us) | Samples: 1

**Called by:**
- `shellPatchTargets` (1)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.9% (629us) | Total: 0.9% (629us) | Samples: 1

**Called by:**
- `shellDirectoryChanges` (1)

### `node:crypto`
`node:crypto:97` | Self: 0.9% (626us) | Total: 0.9% (626us) | Samples: 1

### `guardFenceConfigKey`
`<project>/.kiro/tools/aidlc-guard-fences.ts` | Self: 0.8% (617us) | Total: 0.8% (617us) | Samples: 1

**Called by:**
- `map` (1)

### `node:zlib`
`node:zlib:161` | Self: 0.8% (604us) | Total: 0.8% (604us) | Samples: 1

### `filter`
`[native code]` | Self: 0.8% (604us) | Total: 0.8% (604us) | Samples: 1

**Called by:**
- `(module)` (1)

### `(anonymous)`
`node:zlib:485` | Self: 0.8% (596us) | Total: 0.8% (596us) | Samples: 1

**Called by:**
- `map` (1)

### `invocationTargets`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.8% (577us) | Total: 0.8% (577us) | Samples: 1

**Called by:**
- `shellWriteTargetsFrom` (1)

### `symbolToStringify`
`node:os` | Self: 0.8% (561us) | Total: 0.8% (561us) | Samples: 1

**Called by:**
- `node:os` (1)

### `test`
`[native code]` | Self: 0.7% (552us) | Total: 0.7% (552us) | Samples: 1

**Called by:**
- `some` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1323` | Self: 0.7% (534us) | Total: 7.9% (5.4ms) | Samples: 1

**Calls:**
- `async run` (8)

### `shellInvocation`
`<project>/.kiro/hooks/review-freeze-command.ts:241` | Self: 0.7% (522us) | Total: 0.7% (522us) | Samples: 1

**Called by:**
- `shellCommandInvocationDetails` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts` | Self: 0.7% (509us) | Total: 0.7% (509us) | Samples: 1

**Called by:**
- `protectedShell` (1)

### `Uint32Array`
`[native code]` | Self: 0.7% (487us) | Total: 0.7% (487us) | Samples: 1

**Called by:**
- `node:zlib` (1)

### `call`
`[native code]` | Self: 0.6% (479us) | Total: 0.6% (479us) | Samples: 1

**Called by:**
- `bound call` (1)

### `(anonymous)`
`<project>/.kiro/hooks/review-freeze-command.ts:2189` | Self: 0.0% (0us) | Total: 1.5% (1.0ms) | Samples: 0

**Called by:**
- `forEach` (2)

**Calls:**
- `shellWriteTargetsFrom` (1)
- `shellWriteTargetsFrom` (1)

### `construct`
`internal:streams/destroy:122` | Self: 0.0% (0us) | Total: 0.9% (634us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `once` (1)

### `bound call`
`[native code]` | Self: 0.0% (0us) | Total: 0.6% (479us) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `call` (1)

### `(module)`
`<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1322` | Self: 0.0% (0us) | Total: 3.7% (2.5ms) | Samples: 0

**Calls:**
- `(anonymous)` (4)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Calls:**
- `anonymous` (7)

### `node:os`
`node:os:142` | Self: 0.0% (0us) | Total: 0.8% (561us) | Samples: 0

**Calls:**
- `symbolToStringify` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts:2512` | Self: 0.0% (0us) | Total: 0.7% (522us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `shellCommandInvocationDetails` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.9% (634us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `node:zlib`
`node:zlib:492` | Self: 0.0% (0us) | Total: 0.7% (487us) | Samples: 0

**Calls:**
- `Uint32Array` (1)

### `shellWriteTargetsFrom`
`<project>/.kiro/hooks/review-freeze-command.ts:2518` | Self: 0.0% (0us) | Total: 0.8% (577us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `invocationTargets` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.8% (602us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 2.6% (1.8ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `shellDirectoryRoots`
`<project>/.kiro/hooks/review-freeze-command.ts:1763` | Self: 0.0% (0us) | Total: 0.9% (629us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `shellDirectoryChanges` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 2.8% (1.9ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.6% (479us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `shellPatchTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2146` | Self: 0.0% (0us) | Total: 0.9% (630us) | Samples: 0

**Called by:**
- `shellWriteTargets` (1)

**Calls:**
- `heredocReading` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2188` | Self: 0.0% (0us) | Total: 2.5% (1.7ms) | Samples: 0

**Called by:**
- `protectedShell` (2)
- `unresolvedAuditTrailWrite` (1)

**Calls:**
- `forEach` (2)
- `shellDirectoryRoots` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 31.2% (21.5ms) | Samples: 0

**Calls:**
- `anonymous` (3)

### `(module)`
`<project>/.kiro/tools/aidlc-command.ts:21` | Self: 0.0% (0us) | Total: 0.8% (604us) | Samples: 0

**Calls:**
- `filter` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 3.7% (2.5ms) | Samples: 0

**Called by:**
- `(module)` (4)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (1)

### `internal:primordials`
`internal:primordials:54` | Self: 0.0% (0us) | Total: 0.6% (479us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `bound call` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1012` | Self: 0.0% (0us) | Total: 3.3% (2.3ms) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (4)

**Calls:**
- `shellWriteTargets` (2)
- `shellWriteTargets` (1)
- `shellWriteTargets` (1)

### `refuseRuntimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1623` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Called by:**
- `async run` (8)

**Calls:**
- `runtimeIntegrityViolation` (7)
- `runtimeIntegrityViolation` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:3671` | Self: 0.0% (0us) | Total: 0.8% (617us) | Samples: 0

**Calls:**
- `map` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 1.8% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `node:fs`
`node:fs:679` | Self: 0.0% (0us) | Total: 2.2% (1.5ms) | Samples: 0

**Calls:**
- `setName` (1)

### `dotenvLoaded`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:140` | Self: 0.0% (0us) | Total: 36.6% (25.3ms) | Samples: 0

**Called by:**
- `dropDotenvNames` (1)

**Calls:**
- `isCompiledModuleUrl` (1)

### `node:events`
`node:events:655` | Self: 0.0% (0us) | Total: 0.9% (633us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `assign` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-state-transition-guard.ts:1242` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Called by:**
- `(module)` (8)

**Calls:**
- `refuseRuntimeIntegrityViolation` (8)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 1.5% (1.0ms) | Samples: 0

**Called by:**
- `shellWriteTargets` (2)

**Calls:**
- `(anonymous)` (2)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.6% (479us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 36.6% (25.3ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `internal:streams/compose`
`internal:streams/compose:2` | Self: 0.0% (0us) | Total: 0.9% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `shellDirectoryChanges`
`<project>/.kiro/hooks/review-freeze-command.ts:1779` | Self: 0.0% (0us) | Total: 0.9% (629us) | Samples: 0

**Called by:**
- `shellDirectoryRoots` (1)

**Calls:**
- `shellInvocation` (1)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (552us) | Samples: 0

**Called by:**
- `protectedShell` (1)

**Calls:**
- `test` (1)

### `unresolvedAuditTrailWrite`
`<project>/.kiro/hooks/runtime-integrity.ts:1203` | Self: 0.0% (0us) | Total: 0.7% (522us) | Samples: 0

**Called by:**
- `protectedShell` (1)

**Calls:**
- `shellWriteTargets` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 0.9% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `shellCommandInvocationDetails`
`<project>/.kiro/hooks/review-freeze-command.ts:566` | Self: 0.0% (0us) | Total: 0.7% (522us) | Samples: 0

**Called by:**
- `shellWriteTargetsFrom` (1)

**Calls:**
- `shellInvocation` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.9% (635us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.9% (650us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1032` | Self: 0.0% (0us) | Total: 0.7% (522us) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (1)

**Calls:**
- `unresolvedAuditTrailWrite` (1)

### `once`
`node:events:255` | Self: 0.0% (0us) | Total: 0.9% (634us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `checkListener` (1)

### `shellWriteTargets`
`<project>/.kiro/hooks/review-freeze-command.ts:2191` | Self: 0.0% (0us) | Total: 0.9% (630us) | Samples: 0

**Called by:**
- `protectedShell` (1)

**Calls:**
- `shellPatchTargets` (1)

### `runtimeIntegrityViolation`
`<project>/.kiro/hooks/runtime-integrity.ts:1578` | Self: 0.0% (0us) | Total: 6.2% (4.2ms) | Samples: 0

**Called by:**
- `refuseRuntimeIntegrityViolation` (7)

**Calls:**
- `protectedShell` (4)
- `protectedShell` (1)
- `protectedShell` (1)
- `protectedShell` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 7.1% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.8% (596us) | Samples: 0

**Calls:**
- `map` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.9% (634us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `protectedShell`
`<project>/.kiro/hooks/runtime-integrity.ts:1011` | Self: 0.0% (0us) | Total: 0.7% (552us) | Samples: 0

**Called by:**
- `runtimeIntegrityViolation` (1)

**Calls:**
- `some` (1)

### `node:events`
`node:events:10` | Self: 0.0% (0us) | Total: 0.9% (635us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 2.5% (1.7ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `dropDotenvNames`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 36.6% (25.3ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 1.7% (1.2ms) | Samples: 0

**Called by:**
- `(module)` (1)
- `node:zlib` (1)

**Calls:**
- `(anonymous)` (1)
- `guardFenceConfigKey` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 45.3% | 31.2ms | `[native code]` |
| 36.6% | 25.3ms | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 4.1% | 2.8ms | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 2.4% | 1.6ms | `node:util` |
| 2.2% | 1.5ms | `node:fs` |
| 2.1% | 1.5ms | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 1.7% | 1.1ms | `node:zlib` |
| 0.9% | 645us | `internal:streams/destroy` |
| 0.9% | 634us | `node:events` |
| 0.9% | 626us | `node:crypto` |
| 0.8% | 617us | `<project>/.kiro/tools/aidlc-guard-fences.ts` |
| 0.8% | 561us | `node:os` |
| 0.7% | 534us | `<project>/.kiro/hooks/aidlc-state-transition-guard.ts` |
