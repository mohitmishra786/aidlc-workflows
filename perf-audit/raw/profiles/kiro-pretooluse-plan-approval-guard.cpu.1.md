# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 247.6ms | 234 | 500us | 106 |

**Top 10:** `spawnSync` 51.3%, `arrayIteratorNextHelper` 13.9%, `node:util` 10.8%, `anonymous` 9.2%, `join` 3.7%, `Set` 1.3%, `async run` 0.9%, `internal:streams/writable` 0.9%, `pathToFileURL` 0.7%, `node:url` 0.5%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 51.3% | 127.2ms | 51.3% | 127.2ms | `spawnSync` | `[native code]` |
| 13.9% | 34.4ms | 13.9% | 34.4ms | `arrayIteratorNextHelper` | `[native code]` |
| 10.8% | 26.9ms | 10.8% | 26.9ms | `node:util` | `node:util:252` |
| 9.2% | 22.9ms | 31.3% | 77.4ms | `anonymous` | `[native code]` |
| 3.7% | 9.2ms | 3.7% | 9.2ms | `join` | `[native code]` |
| 1.3% | 3.4ms | 15.2% | 37.8ms | `Set` | `[native code]` |
| 0.9% | 2.3ms | 0.9% | 2.3ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.9% | 2.2ms | 0.9% | 2.2ms | `internal:streams/writable` | `internal:streams/writable:120` |
| 0.7% | 1.7ms | 0.7% | 1.7ms | `pathToFileURL` | `node:url` |
| 0.5% | 1.2ms | 0.5% | 1.2ms | `node:url` | `node:url:2` |
| 0.5% | 1.2ms | 0.5% | 1.2ms | `find` | `[native code]` |
| 0.4% | 1.2ms | 0.4% | 1.2ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.4% | 1.1ms | 0.4% | 1.1ms | `removeListener` | `node:events` |
| 0.4% | 1.0ms | 0.4% | 1.0ms | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3811` |
| 0.3% | 786us | 0.3% | 786us | `localeCompare` | `[native code]` |
| 0.2% | 723us | 0.5% | 1.3ms | `map` | `[native code]` |
| 0.2% | 709us | 0.2% | 709us | `deprecate` | `internal:util/deprecate` |
| 0.2% | 668us | 0.2% | 668us | `node:fs` | `node:fs:12` |
| 0.2% | 665us | 0.2% | 665us | `commandHelpRequest` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 665us | 0.2% | 665us | `projectPolicyError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 652us | 0.2% | 652us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:906` |
| 0.2% | 646us | 0.2% | 646us | `withoutProjectDirFlag` | `<project>/.kiro/tools/aidlc.ts:3664` |
| 0.2% | 639us | 0.2% | 639us | `once` | `node:events` |
| 0.2% | 638us | 0.2% | 638us | `node:child_process` | `node:child_process:191` |
| 0.2% | 630us | 0.2% | 630us | `(anonymous)` | `<project>/.kiro/tools/aidlc-doctor-bundle.ts` |
| 0.2% | 598us | 0.2% | 598us | `(module)` | `<project>/.kiro/tools/aidlc.ts:795` |
| 0.2% | 578us | 0.2% | 578us | `symbolToStringify` | `node:os` |
| 0.2% | 578us | 0.2% | 578us | `copyProps` | `internal:primordials:26` |
| 0.2% | 562us | 0.2% | 562us | `node:fs/promises` | `node:fs/promises:275` |
| 0.2% | 559us | 0.2% | 559us | `basicPolicyError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 534us | 0.2% | 534us | `normalizeTopLevelConfigVerbs` | `<project>/.kiro/tools/aidlc.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 53.5% | 132.6ms | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3157` |
| 53.3% | 132.1ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1423` |
| 51.3% | 127.2ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:945` |
| 51.3% | 127.2ms | 51.3% | 127.2ms | `spawnSync` | `[native code]` |
| 31.3% | 77.4ms | 9.2% | 22.9ms | `anonymous` | `[native code]` |
| 15.2% | 37.8ms | 1.3% | 3.4ms | `Set` | `[native code]` |
| 13.9% | 34.4ms | 13.9% | 34.4ms | `arrayIteratorNextHelper` | `[native code]` |
| 13.9% | 34.4ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:2281` |
| 10.8% | 26.9ms | 10.8% | 26.9ms | `node:util` | `node:util:252` |
| 4.0% | 9.9ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 4.0% | 9.9ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 4.0% | 9.9ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 3.7% | 9.2ms | 0.0% | 0us | `bound join` | `[native code]` |
| 3.7% | 9.2ms | 3.7% | 9.2ms | `join` | `[native code]` |
| 3.7% | 9.2ms | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts:4308` |
| 3.7% | 9.2ms | 0.0% | 0us | `projectPathOverlapsMachineRoots` | `<project>/.kiro/tools/aidlc-install-paths.ts:102` |
| 2.6% | 6.5ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 2.2% | 5.5ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 2.0% | 4.9ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 2.0% | 4.9ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 1.6% | 4.0ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 1.6% | 4.0ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 1.6% | 4.0ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 1.4% | 3.5ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 1.3% | 3.4ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1336` |
| 1.1% | 2.8ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 1.1% | 2.8ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 1.0% | 2.5ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:329` |
| 1.0% | 2.5ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.9% | 2.4ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4731` |
| 0.9% | 2.3ms | 0.9% | 2.3ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.9% | 2.2ms | 0.9% | 2.2ms | `internal:streams/writable` | `internal:streams/writable:120` |
| 0.7% | 1.8ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 0.7% | 1.7ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4399` |
| 0.7% | 1.7ms | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2952` |
| 0.7% | 1.7ms | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3110` |
| 0.7% | 1.7ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4729` |
| 0.7% | 1.7ms | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3625` |
| 0.7% | 1.7ms | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3635` |
| 0.7% | 1.7ms | 0.7% | 1.7ms | `pathToFileURL` | `node:url` |
| 0.7% | 1.7ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4403` |
| 0.7% | 1.7ms | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3165` |
| 0.7% | 1.7ms | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2941` |
| 0.6% | 1.7ms | 0.0% | 0us | `routePinPolicy` | `<project>/.kiro/tools/aidlc.ts:3851` |
| 0.5% | 1.4ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4698` |
| 0.5% | 1.3ms | 0.2% | 723us | `map` | `[native code]` |
| 0.5% | 1.2ms | 0.5% | 1.2ms | `node:url` | `node:url:2` |
| 0.5% | 1.2ms | 0.5% | 1.2ms | `find` | `[native code]` |
| 0.5% | 1.2ms | 0.0% | 0us | `resolveActionFrom` | `<project>/.kiro/tools/aidlc.ts:2688` |
| 0.4% | 1.2ms | 0.4% | 1.2ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.4% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.4% | 1.1ms | 0.0% | 0us | `onceWrapper` | `node:events:247` |
| 0.4% | 1.1ms | 0.4% | 1.1ms | `removeListener` | `node:events` |
| 0.4% | 1.1ms | 0.0% | 0us | `emit` | `node:events:97` |
| 0.4% | 1.1ms | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.4% | 1.1ms | 0.0% | 0us | `(anonymous)` | `internal:streams/readable:541` |
| 0.4% | 1.1ms | 0.0% | 0us | `onConstruct` | `internal:streams/destroy:144` |
| 0.4% | 1.0ms | 0.0% | 0us | `filter` | `[native code]` |
| 0.4% | 1.0ms | 0.4% | 1.0ms | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3811` |
| 0.4% | 1.0ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4693` |
| 0.4% | 1.0ms | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.kiro/tools/aidlc.ts:3924` |
| 0.4% | 1.0ms | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.kiro/tools/aidlc.ts:3968` |
| 0.4% | 1.0ms | 0.0% | 0us | `routePolicyFor` | `<project>/.kiro/tools/aidlc.ts:3809` |
| 0.3% | 786us | 0.0% | 0us | `sort` | `[native code]` |
| 0.3% | 786us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:417` |
| 0.3% | 786us | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts:3976` |
| 0.3% | 786us | 0.3% | 786us | `localeCompare` | `[native code]` |
| 0.2% | 723us | 0.0% | 0us | `node:zlib` | `node:zlib:492` |
| 0.2% | 709us | 0.2% | 709us | `deprecate` | `internal:util/deprecate` |
| 0.2% | 709us | 0.0% | 0us | `node:crypto` | `node:crypto:189` |
| 0.2% | 668us | 0.2% | 668us | `node:fs` | `node:fs:12` |
| 0.2% | 665us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4704` |
| 0.2% | 665us | 0.2% | 665us | `commandHelpRequest` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 665us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4538` |
| 0.2% | 665us | 0.2% | 665us | `projectPolicyError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 652us | 0.2% | 652us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:906` |
| 0.2% | 650us | 0.0% | 0us | `kasAdapterInvocation` | `<project>/.kiro/tools/aidlc.ts:3645` |
| 0.2% | 650us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4680` |
| 0.2% | 650us | 0.0% | 0us | `resolveEngine` | `<project>/.kiro/tools/aidlc.ts:2380` |
| 0.2% | 650us | 0.0% | 0us | `resolveAction` | `<project>/.kiro/tools/aidlc.ts:2555` |
| 0.2% | 646us | 0.0% | 0us | `routePolicyFor` | `<project>/.kiro/tools/aidlc.ts:3780` |
| 0.2% | 646us | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts:3973` |
| 0.2% | 646us | 0.2% | 646us | `withoutProjectDirFlag` | `<project>/.kiro/tools/aidlc.ts:3664` |
| 0.2% | 644us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.2% | 639us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.2% | 639us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.2% | 639us | 0.0% | 0us | `construct` | `internal:streams/destroy:122` |
| 0.2% | 639us | 0.2% | 639us | `once` | `node:events` |
| 0.2% | 638us | 0.2% | 638us | `node:child_process` | `node:child_process:191` |
| 0.2% | 632us | 0.0% | 0us | `ourFlagLimit` | `<project>/.kiro/tools/aidlc.ts:2581` |
| 0.2% | 632us | 0.0% | 0us | `resolveEngine` | `<project>/.kiro/tools/aidlc.ts:2371` |
| 0.2% | 632us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4523` |
| 0.2% | 630us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-doctor-bundle.ts:207` |
| 0.2% | 630us | 0.2% | 630us | `(anonymous)` | `<project>/.kiro/tools/aidlc-doctor-bundle.ts` |
| 0.2% | 598us | 0.2% | 598us | `(module)` | `<project>/.kiro/tools/aidlc.ts:795` |
| 0.2% | 578us | 0.2% | 578us | `symbolToStringify` | `node:os` |
| 0.2% | 578us | 0.2% | 578us | `copyProps` | `internal:primordials:26` |
| 0.2% | 578us | 0.0% | 0us | `node:os` | `node:os:142` |
| 0.2% | 578us | 0.0% | 0us | `internal:primordials` | `internal:primordials:76` |
| 0.2% | 578us | 0.0% | 0us | `makeSafe` | `internal:primordials:53` |
| 0.2% | 562us | 0.2% | 562us | `node:fs/promises` | `node:fs/promises:275` |
| 0.2% | 559us | 0.2% | 559us | `basicPolicyError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 559us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4554` |
| 0.2% | 556us | 0.0% | 0us | `internal:streams/compose` | `internal:streams/compose:2` |
| 0.2% | 534us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4501` |
| 0.2% | 534us | 0.2% | 534us | `normalizeTopLevelConfigVerbs` | `<project>/.kiro/tools/aidlc.ts` |

## Function Details

### `spawnSync`
`[native code]` | Self: 51.3% (127.2ms) | Total: 51.3% (127.2ms) | Samples: 190

**Called by:**
- `async run` (190)

### `arrayIteratorNextHelper`
`[native code]` | Self: 13.9% (34.4ms) | Total: 13.9% (34.4ms) | Samples: 1

**Called by:**
- `Set` (1)

### `node:util`
`node:util:252` | Self: 10.8% (26.9ms) | Total: 10.8% (26.9ms) | Samples: 1

### `anonymous`
`[native code]` | Self: 9.2% (22.9ms) | Total: 31.3% (77.4ms) | Samples: 10

**Called by:**
- `node:crypto` (6)
- `internal:streams/transform` (6)
- `internal:streams/lazy_transform` (6)
- `internal:streams/duplex` (5)
- `internal:streams/readable` (3)
- `get ReadStream` (3)
- `internal:streams/destroy` (2)
- `node:zlib` (2)
- `node:stream` (2)
- `internal:errors` (2)
- `internal:stream` (2)
- `internal:fs/streams` (2)
- `node:child_process` (1)
- `node:fs` (1)
- `internal:streams/compose` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:validators` (1)

**Calls:**
- `internal:streams/lazy_transform` (6)
- `internal:streams/transform` (6)
- `internal:streams/duplex` (5)
- `internal:streams/readable` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (2)
- `internal:stream` (2)
- `internal:errors` (2)
- `node:stream` (2)
- `internal:validators` (1)
- `node:fs/promises` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:streams/compose` (1)
- `internal:primordials` (1)
- `internal:streams/writable` (1)

### `join`
`[native code]` | Self: 3.7% (9.2ms) | Total: 3.7% (9.2ms) | Samples: 1

**Called by:**
- `bound join` (1)

### `Set`
`[native code]` | Self: 1.3% (3.4ms) | Total: 15.2% (37.8ms) | Samples: 1

**Called by:**
- `(module)` (1)
- `(module)` (1)

**Calls:**
- `arrayIteratorNextHelper` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.9% (2.3ms) | Total: 0.9% (2.3ms) | Samples: 4

**Called by:**
- `async run` (3)
- `async runAdapter` (1)

### `internal:streams/writable`
`internal:streams/writable:120` | Self: 0.9% (2.2ms) | Total: 0.9% (2.2ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `pathToFileURL`
`node:url` | Self: 0.7% (1.7ms) | Total: 0.7% (1.7ms) | Samples: 1

**Called by:**
- `async runAdapter` (1)

### `node:url`
`node:url:2` | Self: 0.5% (1.2ms) | Total: 0.5% (1.2ms) | Samples: 1

### `find`
`[native code]` | Self: 0.5% (1.2ms) | Total: 0.5% (1.2ms) | Samples: 2

**Called by:**
- `resolveEngine` (1)
- `resolveEngine` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.4% (1.2ms) | Total: 0.4% (1.2ms) | Samples: 2

**Called by:**
- `async main` (1)

### `removeListener`
`node:events` | Self: 0.4% (1.1ms) | Total: 0.4% (1.1ms) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:3811` | Self: 0.4% (1.0ms) | Total: 0.4% (1.0ms) | Samples: 1

**Called by:**
- `filter` (1)

### `localeCompare`
`[native code]` | Self: 0.3% (786us) | Total: 0.3% (786us) | Samples: 1

**Called by:**
- `sort` (1)

### `map`
`[native code]` | Self: 0.2% (723us) | Total: 0.5% (1.3ms) | Samples: 1

**Called by:**
- `node:zlib` (1)
- `(module)` (1)

**Calls:**
- `(anonymous)` (1)

### `deprecate`
`internal:util/deprecate` | Self: 0.2% (709us) | Total: 0.2% (709us) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `node:fs`
`node:fs:12` | Self: 0.2% (668us) | Total: 0.2% (668us) | Samples: 1

### `commandHelpRequest`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.2% (665us) | Total: 0.2% (665us) | Samples: 1

**Called by:**
- `async main` (1)

### `projectPolicyError`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.2% (665us) | Total: 0.2% (665us) | Samples: 1

**Called by:**
- `async main` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:906` | Self: 0.2% (652us) | Total: 0.2% (652us) | Samples: 1

**Called by:**
- `async run` (1)

### `withoutProjectDirFlag`
`<project>/.kiro/tools/aidlc.ts:3664` | Self: 0.2% (646us) | Total: 0.2% (646us) | Samples: 1

**Called by:**
- `routePolicyFor` (1)

### `once`
`node:events` | Self: 0.2% (639us) | Total: 0.2% (639us) | Samples: 1

**Called by:**
- `construct` (1)

### `node:child_process`
`node:child_process:191` | Self: 0.2% (638us) | Total: 0.2% (638us) | Samples: 1

### `(anonymous)`
`<project>/.kiro/tools/aidlc-doctor-bundle.ts` | Self: 0.2% (630us) | Total: 0.2% (630us) | Samples: 1

**Called by:**
- `map` (1)

### `(module)`
`<project>/.kiro/tools/aidlc.ts:795` | Self: 0.2% (598us) | Total: 0.2% (598us) | Samples: 1

### `symbolToStringify`
`node:os` | Self: 0.2% (578us) | Total: 0.2% (578us) | Samples: 1

**Called by:**
- `node:os` (1)

### `copyProps`
`internal:primordials:26` | Self: 0.2% (578us) | Total: 0.2% (578us) | Samples: 1

**Called by:**
- `makeSafe` (1)

### `node:fs/promises`
`node:fs/promises:275` | Self: 0.2% (562us) | Total: 0.2% (562us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `basicPolicyError`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.2% (559us) | Total: 0.2% (559us) | Samples: 1

**Called by:**
- `async main` (1)

### `normalizeTopLevelConfigVerbs`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.2% (534us) | Total: 0.2% (534us) | Samples: 1

**Called by:**
- `async main` (1)

### `routePinPolicy`
`<project>/.kiro/tools/aidlc.ts:3851` | Self: 0.0% (0us) | Total: 0.6% (1.7ms) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `routePolicyFor` (1)
- `routePolicyFor` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3157` | Self: 0.0% (0us) | Total: 53.5% (132.6ms) | Samples: 0

**Calls:**
- `async run` (198)
- `async run` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.2% (639us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4501` | Self: 0.0% (0us) | Total: 0.2% (534us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `normalizeTopLevelConfigVerbs` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4704` | Self: 0.0% (0us) | Total: 0.2% (665us) | Samples: 0

**Calls:**
- `projectPolicyError` (1)

### `async dispatchPinnedVersion`
`<project>/.kiro/tools/aidlc.ts:3968` | Self: 0.0% (0us) | Total: 0.4% (1.0ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async dispatchPinnedVersion` (1)

### `(anonymous)`
`internal:streams/readable:541` | Self: 0.0% (0us) | Total: 0.4% (1.1ms) | Samples: 0

**Called by:**
- `onceWrapper` (1)

**Calls:**
- `removeListener` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 2.6% (6.5ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.9% (2.4ms) | Samples: 0

**Calls:**
- `async main` (1)
- `async main` (1)
- `async main` (1)
- `async main` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 2.0% (4.9ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:945` | Self: 0.0% (0us) | Total: 51.3% (127.2ms) | Samples: 0

**Called by:**
- `async run` (190)

**Calls:**
- `spawnSync` (190)

### `(module)`
`<project>/.kiro/tools/aidlc-doctor-bundle.ts:207` | Self: 0.0% (0us) | Total: 0.2% (630us) | Samples: 0

**Calls:**
- `map` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 1.6% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `resolveAction`
`<project>/.kiro/tools/aidlc.ts:2555` | Self: 0.0% (0us) | Total: 0.2% (650us) | Samples: 0

**Called by:**
- `kasAdapterInvocation` (1)

**Calls:**
- `resolveActionFrom` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2941` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `refuseUnpinnedMajorSkew`
`<project>/.kiro/tools/aidlc.ts:3976` | Self: 0.0% (0us) | Total: 0.3% (786us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.2% (639us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4698` | Self: 0.0% (0us) | Total: 0.5% (1.4ms) | Samples: 0

**Calls:**
- `refuseUnpinnedMajorSkew` (1)
- `refuseUnpinnedMajorSkew` (1)

### `resolveEngine`
`<project>/.kiro/tools/aidlc.ts:2380` | Self: 0.0% (0us) | Total: 0.2% (650us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `find` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1423` | Self: 0.0% (0us) | Total: 53.3% (132.1ms) | Samples: 0

**Called by:**
- `async runAdapter` (198)

**Calls:**
- `async run` (190)
- `async run` (4)
- `async run` (3)
- `async run` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (1.0ms) | Samples: 0

**Called by:**
- `routePolicyFor` (1)

**Calls:**
- `(anonymous)` (1)

### `onConstruct`
`internal:streams/destroy:144` | Self: 0.0% (0us) | Total: 0.4% (1.1ms) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `emit` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 2.2% (5.5ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `emit`
`node:events:97` | Self: 0.0% (0us) | Total: 0.4% (1.1ms) | Samples: 0

**Called by:**
- `onConstruct` (1)

**Calls:**
- `onceWrapper` (1)

### `projectPathOverlapsMachineRoots`
`<project>/.kiro/tools/aidlc-install-paths.ts:102` | Self: 0.0% (0us) | Total: 3.7% (9.2ms) | Samples: 0

**Called by:**
- `async projectMachineOverlapError` (1)

**Calls:**
- `bound join` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4538` | Self: 0.0% (0us) | Total: 0.2% (665us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `commandHelpRequest` (1)

### `onceWrapper`
`node:events:247` | Self: 0.0% (0us) | Total: 0.4% (1.1ms) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 1.1% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 3.7% (9.2ms) | Samples: 0

**Calls:**
- `projectPathOverlapsMachineRoots` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 4.0% (9.9ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:2281` | Self: 0.0% (0us) | Total: 13.9% (34.4ms) | Samples: 0

**Calls:**
- `Set` (1)

### `resolveEngine`
`<project>/.kiro/tools/aidlc.ts:2371` | Self: 0.0% (0us) | Total: 0.2% (632us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `find` (1)

### `kasAdapterInvocation`
`<project>/.kiro/tools/aidlc.ts:3645` | Self: 0.0% (0us) | Total: 0.2% (650us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveAction` (1)

### `routePolicyFor`
`<project>/.kiro/tools/aidlc.ts:3809` | Self: 0.0% (0us) | Total: 0.4% (1.0ms) | Samples: 0

**Called by:**
- `routePinPolicy` (1)

**Calls:**
- `filter` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 1.1% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (1.1ms) | Samples: 0

**Calls:**
- `onConstruct` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (786us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `resolveActionFrom`
`<project>/.kiro/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.5% (1.2ms) | Samples: 0

**Called by:**
- `resolveAction` (1)
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)
- `resolveEngine` (1)

### `node:zlib`
`node:zlib:492` | Self: 0.0% (0us) | Total: 0.2% (723us) | Samples: 0

**Calls:**
- `map` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.2% (632us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2952` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3625` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 1.4% (3.5ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 1.0% (2.5ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 1.6% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 2.0% (4.9ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 3.7% (9.2ms) | Samples: 0

**Called by:**
- `projectPathOverlapsMachineRoots` (1)

**Calls:**
- `join` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:329` | Self: 0.0% (0us) | Total: 1.0% (2.5ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `(anonymous)` (4)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async withRoutePolicy` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3165` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `node:crypto`
`node:crypto:189` | Self: 0.0% (0us) | Total: 0.2% (709us) | Samples: 0

**Calls:**
- `deprecate` (1)

### `node:os`
`node:os:142` | Self: 0.0% (0us) | Total: 0.2% (578us) | Samples: 0

**Calls:**
- `symbolToStringify` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 4.0% (9.9ms) | Samples: 0

**Calls:**
- `anonymous` (6)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.4% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `ourFlagLimit`
`<project>/.kiro/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.2% (632us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `makeSafe`
`internal:primordials:53` | Self: 0.0% (0us) | Total: 0.2% (578us) | Samples: 0

**Called by:**
- `internal:primordials` (1)

**Calls:**
- `copyProps` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (0us) | Total: 0.2% (578us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4554` | Self: 0.0% (0us) | Total: 0.2% (559us) | Samples: 0

**Calls:**
- `basicPolicyError` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3110` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async runAdapter` (1)

**Calls:**
- `pathToFileURL` (1)

### `internal:streams/compose`
`internal:streams/compose:2` | Self: 0.0% (0us) | Total: 0.2% (556us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 4.0% (9.9ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 0.7% (1.7ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `async execute` (1)

### `async dispatchPinnedVersion`
`<project>/.kiro/tools/aidlc.ts:3924` | Self: 0.0% (0us) | Total: 0.4% (1.0ms) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePinPolicy` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1336` | Self: 0.0% (0us) | Total: 1.3% (3.4ms) | Samples: 0

**Calls:**
- `Set` (1)

### `routePolicyFor`
`<project>/.kiro/tools/aidlc.ts:3780` | Self: 0.0% (0us) | Total: 0.2% (646us) | Samples: 0

**Called by:**
- `routePinPolicy` (1)

**Calls:**
- `withoutProjectDirFlag` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4693` | Self: 0.0% (0us) | Total: 0.4% (1.0ms) | Samples: 0

**Calls:**
- `async dispatchPinnedVersion` (1)

### `construct`
`internal:streams/destroy:122` | Self: 0.0% (0us) | Total: 0.2% (639us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `once` (1)

### `refuseUnpinnedMajorSkew`
`<project>/.kiro/tools/aidlc.ts:3973` | Self: 0.0% (0us) | Total: 0.2% (646us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `routePinPolicy` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 1.6% (4.0ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `discoverProjectHarnesses`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.3% (786us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `sort` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 0.7% (1.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4680` | Self: 0.0% (0us) | Total: 0.2% (650us) | Samples: 0

**Calls:**
- `kasAdapterInvocation` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.2% (644us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 80.8% | 200.0ms | `[native code]` |
| 10.8% | 26.9ms | `node:util` |
| 2.4% | 5.9ms | `<project>/.kiro/tools/aidlc.ts` |
| 1.2% | 3.0ms | `node:url` |
| 1.1% | 2.9ms | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.9% | 2.2ms | `internal:streams/writable` |
| 0.7% | 1.8ms | `node:events` |
| 0.2% | 709us | `internal:util/deprecate` |
| 0.2% | 668us | `node:fs` |
| 0.2% | 638us | `node:child_process` |
| 0.2% | 630us | `<project>/.kiro/tools/aidlc-doctor-bundle.ts` |
| 0.2% | 578us | `internal:primordials` |
| 0.2% | 578us | `node:os` |
| 0.2% | 562us | `node:fs/promises` |
