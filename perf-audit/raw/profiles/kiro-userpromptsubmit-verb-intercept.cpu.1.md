# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 732.5ms | 1068 | 500us | 114 |

**Top 10:** `spawnSync` 86.2%, `anonymous` 4.2%, `(module)` 4.2%, `reduce` 0.8%, `(module)` 0.8%, `@lazy` 0.5%, `internal:streams/destroy` 0.3%, `async run` 0.2%, `async main` 0.2%, `defineProperties` 0.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 86.2% | 631.2ms | 86.2% | 631.2ms | `spawnSync` | `[native code]` |
| 4.2% | 31.1ms | 15.1% | 110.6ms | `anonymous` | `[native code]` |
| 4.2% | 30.7ms | 4.2% | 30.7ms | `(module)` | `<project>/.kiro/tools/aidlc-markdown.ts:160` |
| 0.8% | 6.1ms | 0.8% | 6.1ms | `reduce` | `[native code]` |
| 0.8% | 6.0ms | 0.8% | 6.0ms | `(module)` | `<project>/.kiro/tools/aidlc-command.ts:126` |
| 0.5% | 4.0ms | 0.5% | 4.0ms | `@lazy` | `[native code]` |
| 0.3% | 2.3ms | 0.3% | 2.8ms | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.2% | 1.7ms | 0.2% | 1.7ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `defineProperties` | `[native code]` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `replace` | `[native code]` |
| 0.1% | 798us | 0.1% | 798us | `async main` | `<project>/.kiro/tools/aidlc.ts:4683` |
| 0.1% | 744us | 0.1% | 744us | `localeCompare` | `[native code]` |
| 0.0% | 688us | 0.4% | 3.5ms | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.0% | 667us | 0.0% | 667us | `lifecycleVerb` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 641us | 0.0% | 641us | `EventEmitter` | `node:events` |
| 0.0% | 636us | 0.0% | 636us | `node:fs/promises` | `node:fs/promises:2` |
| 0.0% | 631us | 0.0% | 631us | `async execute` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 626us | 0.0% | 626us | `safeSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 617us | 0.0% | 617us | `resolveActionFrom` | `<project>/.kiro/tools/aidlc.ts:2667` |
| 0.0% | 600us | 0.0% | 600us | `setName` | `node:fs` |
| 0.0% | 588us | 0.0% | 588us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.0% | 579us | 1.0% | 7.4ms | `map` | `[native code]` |
| 0.0% | 564us | 0.0% | 564us | `(anonymous)` | `<project>/.kiro/tools/aidlc-directive.ts` |
| 0.0% | 563us | 0.0% | 563us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 556us | 0.0% | 556us | `WritableState` | `internal:streams/writable:139` |
| 0.0% | 548us | 0.0% | 548us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:2381` |
| 0.0% | 547us | 0.0% | 547us | `readNextLine` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 535us | 0.0% | 535us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 527us | 0.0% | 527us | `parse` | `[native code]` |
| 0.0% | 501us | 0.2% | 2.0ms | `find` | `[native code]` |
| 0.0% | 495us | 0.0% | 495us | `makeSafe` | `internal:primordials:33` |
| 0.0% | 488us | 0.4% | 2.9ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:329` |
| 0.0% | 484us | 0.0% | 484us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:2372` |
| 0.0% | 479us | 0.0% | 479us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3828` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 87.3% | 639.4ms | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3157` |
| 87.2% | 638.9ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1423` |
| 86.2% | 631.2ms | 86.2% | 631.2ms | `spawnSync` | `[native code]` |
| 86.2% | 631.2ms | 0.0% | 0us | `runCore` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1346` |
| 86.2% | 631.2ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:572` |
| 15.1% | 110.6ms | 4.2% | 31.1ms | `anonymous` | `[native code]` |
| 4.2% | 30.7ms | 4.2% | 30.7ms | `(module)` | `<project>/.kiro/tools/aidlc-markdown.ts:160` |
| 3.2% | 23.5ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 3.2% | 23.5ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 1.5% | 11.4ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 1.5% | 11.4ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 1.5% | 11.4ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 1.5% | 11.4ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 1.0% | 7.4ms | 0.0% | 579us | `map` | `[native code]` |
| 0.8% | 6.1ms | 0.8% | 6.1ms | `reduce` | `[native code]` |
| 0.8% | 6.1ms | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts:4308` |
| 0.8% | 6.1ms | 0.0% | 0us | `projectPathOverlapsMachineRoots` | `<project>/.kiro/tools/aidlc-install-paths.ts:101` |
| 0.8% | 6.0ms | 0.8% | 6.0ms | `(module)` | `<project>/.kiro/tools/aidlc-command.ts:126` |
| 0.7% | 5.8ms | 0.0% | 0us | `internal:streams/legacy` | `internal:streams/legacy:2` |
| 0.5% | 4.0ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.5% | 4.0ms | 0.5% | 4.0ms | `@lazy` | `[native code]` |
| 0.5% | 4.0ms | 0.0% | 0us | `internal:fs/binding` | `internal:fs/binding:3` |
| 0.4% | 3.5ms | 0.0% | 688us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.4% | 3.0ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 0.4% | 2.9ms | 0.0% | 488us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:329` |
| 0.3% | 2.8ms | 0.3% | 2.3ms | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.3% | 2.4ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4731` |
| 0.2% | 2.0ms | 0.0% | 501us | `find` | `[native code]` |
| 0.2% | 1.8ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 0.2% | 1.7ms | 0.2% | 1.7ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `defineProperties` | `[native code]` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `replace` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 0us | `validSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts:571` |
| 0.1% | 1.2ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4698` |
| 0.1% | 1.2ms | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts:3976` |
| 0.1% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.1% | 1.1ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4399` |
| 0.1% | 1.1ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4403` |
| 0.1% | 1.1ms | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3635` |
| 0.1% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4729` |
| 0.1% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4523` |
| 0.1% | 1.1ms | 0.0% | 0us | `ourFlagLimit` | `<project>/.kiro/tools/aidlc.ts:2581` |
| 0.1% | 1.0ms | 0.0% | 0us | `resolveActionFrom` | `<project>/.kiro/tools/aidlc.ts:2688` |
| 0.1% | 914us | 0.0% | 0us | `internal:streams/writable` | `internal:streams/writable:493` |
| 0.1% | 798us | 0.1% | 798us | `async main` | `<project>/.kiro/tools/aidlc.ts:4683` |
| 0.1% | 744us | 0.0% | 0us | `sort` | `[native code]` |
| 0.1% | 744us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:417` |
| 0.1% | 744us | 0.1% | 744us | `localeCompare` | `[native code]` |
| 0.0% | 669us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:588` |
| 0.0% | 669us | 0.0% | 0us | `safeSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts:562` |
| 0.0% | 667us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4546` |
| 0.0% | 667us | 0.0% | 667us | `lifecycleVerb` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 650us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:3237` |
| 0.0% | 641us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.0% | 641us | 0.0% | 641us | `EventEmitter` | `node:events` |
| 0.0% | 641us | 0.0% | 0us | `Readable` | `internal:streams/readable:161` |
| 0.0% | 641us | 0.0% | 0us | `Stream` | `internal:streams/legacy:4` |
| 0.0% | 636us | 0.0% | 636us | `node:fs/promises` | `node:fs/promises:2` |
| 0.0% | 631us | 0.0% | 631us | `async execute` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 626us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:349` |
| 0.0% | 626us | 0.0% | 626us | `safeSessionId` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 617us | 0.0% | 617us | `resolveActionFrom` | `<project>/.kiro/tools/aidlc.ts:2667` |
| 0.0% | 600us | 0.0% | 600us | `setName` | `node:fs` |
| 0.0% | 600us | 0.0% | 0us | `node:fs` | `node:fs:679` |
| 0.0% | 588us | 0.0% | 0us | `workspaceEngineFile` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1647` |
| 0.0% | 588us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:541` |
| 0.0% | 588us | 0.0% | 588us | `ensureWorkspaceEngineFolder` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.0% | 588us | 0.0% | 0us | `workspaceEnginePath` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` |
| 0.0% | 579us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.0% | 573us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.0% | 573us | 0.0% | 0us | `internal:streams/compose` | `internal:streams/compose:2` |
| 0.0% | 564us | 0.0% | 564us | `(anonymous)` | `<project>/.kiro/tools/aidlc-directive.ts` |
| 0.0% | 564us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-directive.ts:1311` |
| 0.0% | 564us | 0.0% | 0us | `filter` | `[native code]` |
| 0.0% | 563us | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3165` |
| 0.0% | 563us | 0.0% | 563us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 563us | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2941` |
| 0.0% | 563us | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3625` |
| 0.0% | 563us | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2952` |
| 0.0% | 556us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:259` |
| 0.0% | 556us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:693` |
| 0.0% | 556us | 0.0% | 0us | `Writable` | `internal:streams/writable:181` |
| 0.0% | 556us | 0.0% | 556us | `WritableState` | `internal:streams/writable:139` |
| 0.0% | 555us | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:703` |
| 0.0% | 548us | 0.0% | 0us | `resolveEngine` | `<project>/.kiro/tools/aidlc.ts:2380` |
| 0.0% | 548us | 0.0% | 548us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:2381` |
| 0.0% | 547us | 0.0% | 0us | `classifyTerminalCommand` | `<project>/.kiro/tools/aidlc-lib.ts:2498` |
| 0.0% | 547us | 0.0% | 547us | `readNextLine` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 547us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:529` |
| 0.0% | 535us | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts:4312` |
| 0.0% | 535us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4566` |
| 0.0% | 535us | 0.0% | 535us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 527us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:422` |
| 0.0% | 527us | 0.0% | 0us | `markerRecord` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:337` |
| 0.0% | 527us | 0.0% | 527us | `parse` | `[native code]` |
| 0.0% | 527us | 0.0% | 0us | `harnessIdentity` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:366` |
| 0.0% | 501us | 0.0% | 0us | `hostTemplateOrigin` | `<project>/.kiro/tools/aidlc-lib.ts:2677` |
| 0.0% | 501us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:576` |
| 0.0% | 501us | 0.0% | 0us | `kiroTurnOrigin` | `<project>/.kiro/tools/aidlc-lib.ts:3005` |
| 0.0% | 495us | 0.0% | 495us | `makeSafe` | `internal:primordials:33` |
| 0.0% | 495us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.0% | 495us | 0.0% | 0us | `internal:primordials` | `internal:primordials:76` |
| 0.0% | 484us | 0.0% | 0us | `resolveAction` | `<project>/.kiro/tools/aidlc.ts:2555` |
| 0.0% | 484us | 0.0% | 484us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:2372` |
| 0.0% | 484us | 0.0% | 0us | `kasAdapterInvocation` | `<project>/.kiro/tools/aidlc.ts:3645` |
| 0.0% | 484us | 0.0% | 0us | `resolveEngine` | `<project>/.kiro/tools/aidlc.ts:2371` |
| 0.0% | 484us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4680` |
| 0.0% | 479us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.kiro/tools/aidlc.ts:3924` |
| 0.0% | 479us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4693` |
| 0.0% | 479us | 0.0% | 479us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3828` |
| 0.0% | 479us | 0.0% | 0us | `routePinPolicy` | `<project>/.kiro/tools/aidlc.ts:3851` |
| 0.0% | 479us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.kiro/tools/aidlc.ts:3968` |
| 0.0% | 479us | 0.0% | 0us | `routePolicyFor` | `<project>/.kiro/tools/aidlc.ts:3827` |

## Function Details

### `spawnSync`
`[native code]` | Self: 86.2% (631.2ms) | Total: 86.2% (631.2ms) | Samples: 1024

**Called by:**
- `runCore` (1024)

### `anonymous`
`[native code]` | Self: 4.2% (31.1ms) | Total: 15.1% (110.6ms) | Samples: 6

**Called by:**
- `node:crypto` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `get ReadStream` (3)
- `internal:fs/streams` (2)
- `internal:streams/readable` (2)
- `node:stream` (2)
- `node:zlib` (2)
- `internal:streams/destroy` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `node:fs` (1)
- `internal:streams/legacy` (1)
- `internal:streams/compose` (1)

**Calls:**
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (7)
- `internal:streams/transform` (7)
- `internal:streams/readable` (3)
- `internal:streams/destroy` (2)
- `internal:fs/streams` (2)
- `node:stream` (2)
- `internal:streams/writable` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `internal:streams/readable` (1)
- `internal:streams/legacy` (1)
- `internal:streams/compose` (1)
- `node:fs/promises` (1)
- `internal:primordials` (1)
- `internal:fs/binding` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-markdown.ts:160` | Self: 4.2% (30.7ms) | Total: 4.2% (30.7ms) | Samples: 1

### `reduce`
`[native code]` | Self: 0.8% (6.1ms) | Total: 0.8% (6.1ms) | Samples: 1

**Called by:**
- `map` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-command.ts:126` | Self: 0.8% (6.0ms) | Total: 0.8% (6.0ms) | Samples: 1

### `@lazy`
`[native code]` | Self: 0.5% (4.0ms) | Total: 0.5% (4.0ms) | Samples: 1

**Called by:**
- `internal:fs/binding` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.3% (2.3ms) | Total: 0.3% (2.8ms) | Samples: 1

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.2% (1.7ms) | Total: 0.2% (1.7ms) | Samples: 3

**Called by:**
- `async run` (2)
- `async runAdapter` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.2% (1.6ms) | Total: 0.2% (1.6ms) | Samples: 2

**Called by:**
- `async main` (1)

### `defineProperties`
`[native code]` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 2

**Called by:**
- `internal:streams/writable` (1)
- `internal:streams/readable` (1)

### `replace`
`[native code]` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 2

**Called by:**
- `map` (1)
- `safeSessionId` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4683` | Self: 0.1% (798us) | Total: 0.1% (798us) | Samples: 1

### `localeCompare`
`[native code]` | Self: 0.1% (744us) | Total: 0.1% (744us) | Samples: 1

**Called by:**
- `sort` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (688us) | Total: 0.4% (3.5ms) | Samples: 1

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (2)

### `lifecycleVerb`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (667us) | Total: 0.0% (667us) | Samples: 1

**Called by:**
- `async main` (1)

### `EventEmitter`
`node:events` | Self: 0.0% (641us) | Total: 0.0% (641us) | Samples: 1

**Called by:**
- `Stream` (1)

### `node:fs/promises`
`node:fs/promises:2` | Self: 0.0% (636us) | Total: 0.0% (636us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (631us) | Total: 0.0% (631us) | Samples: 1

**Called by:**
- `async execute` (1)

### `safeSessionId`
`<project>/.kiro/tools/aidlc-record-core.ts` | Self: 0.0% (626us) | Total: 0.0% (626us) | Samples: 1

**Called by:**
- `validSessionId` (1)

### `resolveActionFrom`
`<project>/.kiro/tools/aidlc.ts:2667` | Self: 0.0% (617us) | Total: 0.0% (617us) | Samples: 1

**Called by:**
- `ourFlagLimit` (1)

### `setName`
`node:fs` | Self: 0.0% (600us) | Total: 0.0% (600us) | Samples: 1

**Called by:**
- `node:fs` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.kiro/tools/aidlc-runtime-paths.ts` | Self: 0.0% (588us) | Total: 0.0% (588us) | Samples: 1

**Called by:**
- `workspaceEnginePath` (1)

### `map`
`[native code]` | Self: 0.0% (579us) | Total: 1.0% (7.4ms) | Samples: 1

**Called by:**
- `projectPathOverlapsMachineRoots` (1)
- `(module)` (1)
- `node:zlib` (1)

**Calls:**
- `replace` (1)
- `reduce` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc-directive.ts` | Self: 0.0% (564us) | Total: 0.0% (564us) | Samples: 1

**Called by:**
- `filter` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (563us) | Total: 0.0% (563us) | Samples: 1

**Called by:**
- `async runAdapter` (1)

### `WritableState`
`internal:streams/writable:139` | Self: 0.0% (556us) | Total: 0.0% (556us) | Samples: 1

**Called by:**
- `Writable` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:2381` | Self: 0.0% (548us) | Total: 0.0% (548us) | Samples: 1

**Called by:**
- `find` (1)

### `readNextLine`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.0% (547us) | Total: 0.0% (547us) | Samples: 1

**Called by:**
- `classifyTerminalCommand` (1)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (535us) | Total: 0.0% (535us) | Samples: 1

**Called by:**
- `async projectMachineOverlapError` (1)

### `parse`
`[native code]` | Self: 0.0% (527us) | Total: 0.0% (527us) | Samples: 1

**Called by:**
- `markerRecord` (1)

### `find`
`[native code]` | Self: 0.0% (501us) | Total: 0.2% (2.0ms) | Samples: 1

**Called by:**
- `routePolicyFor` (1)
- `resolveEngine` (1)
- `resolveEngine` (1)
- `hostTemplateOrigin` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `makeSafe`
`internal:primordials:33` | Self: 0.0% (495us) | Total: 0.0% (495us) | Samples: 1

**Called by:**
- `internal:primordials` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:329` | Self: 0.0% (488us) | Total: 0.4% (2.9ms) | Samples: 1

**Called by:**
- `async run` (5)

**Calls:**
- `(anonymous)` (4)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:2372` | Self: 0.0% (484us) | Total: 0.0% (484us) | Samples: 1

**Called by:**
- `find` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:3828` | Self: 0.0% (479us) | Total: 0.0% (479us) | Samples: 1

**Called by:**
- `find` (1)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (0us) | Total: 0.0% (495us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeSafe` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (2)

### `Stream`
`internal:streams/legacy:4` | Self: 0.0% (0us) | Total: 0.0% (641us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `EventEmitter` (1)

### `safeSessionId`
`<project>/.kiro/tools/aidlc-record-core.ts:562` | Self: 0.0% (0us) | Total: 0.0% (669us) | Samples: 0

**Called by:**
- `validSessionId` (1)

**Calls:**
- `replace` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (2)

**Calls:**
- `async execute` (1)
- `async execute` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 1.5% (11.4ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:541` | Self: 0.0% (0us) | Total: 0.0% (588us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `workspaceEngineFile` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.3% (2.4ms) | Samples: 0

**Calls:**
- `async main` (2)
- `async main` (1)
- `async main` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.5% (4.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `ourFlagLimit`
`<project>/.kiro/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `resolveActionFrom` (1)
- `resolveActionFrom` (1)

### `harnessIdentity`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:366` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `markerRecord` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 3.2% (23.5ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `Writable`
`internal:streams/writable:181` | Self: 0.0% (0us) | Total: 0.0% (556us) | Samples: 0

**Called by:**
- `WriteStream` (1)

**Calls:**
- `WritableState` (1)

### `workspaceEngineFile`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1647` | Self: 0.0% (0us) | Total: 0.0% (588us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `refuseUnpinnedMajorSkew`
`<project>/.kiro/tools/aidlc.ts:3976` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `discoverProjectHarnesses` (1)
- `discoverProjectHarnesses` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2941` | Self: 0.0% (0us) | Total: 0.0% (563us) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4698` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Calls:**
- `refuseUnpinnedMajorSkew` (2)

### `resolveEngine`
`<project>/.kiro/tools/aidlc.ts:2380` | Self: 0.0% (0us) | Total: 0.0% (548us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `find` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1423` | Self: 0.0% (0us) | Total: 87.2% (638.9ms) | Samples: 0

**Called by:**
- `async runAdapter` (1037)

**Calls:**
- `async run` (1024)
- `async run` (5)
- `async run` (2)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)
- `async run` (1)

### `filter`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (564us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:streams/readable`
`internal:streams/readable:703` | Self: 0.0% (0us) | Total: 0.0% (555us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `defineProperties` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:693` | Self: 0.0% (0us) | Total: 0.0% (556us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `(anonymous)` (1)

### `resolveAction`
`<project>/.kiro/tools/aidlc.ts:2555` | Self: 0.0% (0us) | Total: 0.0% (484us) | Samples: 0

**Called by:**
- `kasAdapterInvocation` (1)

**Calls:**
- `resolveActionFrom` (1)

### `WriteStream`
`internal:fs/streams:259` | Self: 0.0% (0us) | Total: 0.0% (556us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Writable` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.0% (641us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 0.8% (6.1ms) | Samples: 0

**Calls:**
- `projectPathOverlapsMachineRoots` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 1.5% (11.4ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4566` | Self: 0.0% (0us) | Total: 0.0% (535us) | Samples: 0

**Calls:**
- `async projectMachineOverlapError` (1)

### `internal:streams/legacy`
`internal:streams/legacy:2` | Self: 0.0% (0us) | Total: 0.7% (5.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:576` | Self: 0.0% (0us) | Total: 0.0% (501us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `kiroTurnOrigin` (1)

### `resolveEngine`
`<project>/.kiro/tools/aidlc.ts:2371` | Self: 0.0% (0us) | Total: 0.0% (484us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `find` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3157` | Self: 0.0% (0us) | Total: 87.3% (639.4ms) | Samples: 0

**Calls:**
- `async run` (1037)
- `async run` (1)

### `routePinPolicy`
`<project>/.kiro/tools/aidlc.ts:3851` | Self: 0.0% (0us) | Total: 0.0% (479us) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePolicyFor` (1)

### `Readable`
`internal:streams/readable:161` | Self: 0.0% (0us) | Total: 0.0% (641us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `Stream` (1)

### `async dispatchPinnedVersion`
`<project>/.kiro/tools/aidlc.ts:3968` | Self: 0.0% (0us) | Total: 0.0% (479us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async dispatchPinnedVersion` (1)

### `projectPathOverlapsMachineRoots`
`<project>/.kiro/tools/aidlc-install-paths.ts:101` | Self: 0.0% (0us) | Total: 0.8% (6.1ms) | Samples: 0

**Called by:**
- `async projectMachineOverlapError` (1)

**Calls:**
- `map` (1)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts:4312` | Self: 0.0% (0us) | Total: 0.0% (535us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async projectMachineOverlapError` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2952` | Self: 0.0% (0us) | Total: 0.0% (563us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `internal:streams/writable`
`internal:streams/writable:493` | Self: 0.0% (0us) | Total: 0.1% (914us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `defineProperties` (1)

### `internal:fs/binding`
`internal:fs/binding:3` | Self: 0.0% (0us) | Total: 0.5% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `@lazy` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.0% (579us) | Samples: 0

**Calls:**
- `map` (1)

### `kasAdapterInvocation`
`<project>/.kiro/tools/aidlc.ts:3645` | Self: 0.0% (0us) | Total: 0.0% (484us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveAction` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:3237` | Self: 0.0% (0us) | Total: 0.0% (650us) | Samples: 0

**Calls:**
- `map` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-directive.ts:1311` | Self: 0.0% (0us) | Total: 0.0% (564us) | Samples: 0

**Calls:**
- `filter` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:529` | Self: 0.0% (0us) | Total: 0.0% (547us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `classifyTerminalCommand` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.0% (573us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:572` | Self: 0.0% (0us) | Total: 86.2% (631.2ms) | Samples: 0

**Called by:**
- `async run` (1024)

**Calls:**
- `runCore` (1024)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `async withRoutePolicy` (2)

### `runCore`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1346` | Self: 0.0% (0us) | Total: 86.2% (631.2ms) | Samples: 0

**Called by:**
- `async run` (1024)

**Calls:**
- `spawnSync` (1024)

### `hostTemplateOrigin`
`<project>/.kiro/tools/aidlc-lib.ts:2677` | Self: 0.0% (0us) | Total: 0.0% (501us) | Samples: 0

**Called by:**
- `kiroTurnOrigin` (1)

**Calls:**
- `find` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4546` | Self: 0.0% (0us) | Total: 0.0% (667us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `lifecycleVerb` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:588` | Self: 0.0% (0us) | Total: 0.0% (669us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `validSessionId` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:349` | Self: 0.0% (0us) | Total: 0.0% (626us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `validSessionId` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3165` | Self: 0.0% (0us) | Total: 0.0% (563us) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `node:fs`
`node:fs:679` | Self: 0.0% (0us) | Total: 0.0% (600us) | Samples: 0

**Calls:**
- `setName` (1)

### `discoverProjectHarnesses`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `harnessIdentity` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 1.5% (11.4ms) | Samples: 0

**Calls:**
- `anonymous` (7)

### `validSessionId`
`<project>/.kiro/tools/aidlc-record-core.ts:571` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)
- `async run` (1)

**Calls:**
- `safeSessionId` (1)
- `safeSessionId` (1)

### `internal:streams/compose`
`internal:streams/compose:2` | Self: 0.0% (0us) | Total: 0.0% (573us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 1.5% (11.4ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.0% (495us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async dispatchPinnedVersion`
`<project>/.kiro/tools/aidlc.ts:3924` | Self: 0.0% (0us) | Total: 0.0% (479us) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePinPolicy` (1)

### `classifyTerminalCommand`
`<project>/.kiro/tools/aidlc-lib.ts:2498` | Self: 0.0% (0us) | Total: 0.0% (547us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `readNextLine` (1)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (2)

**Calls:**
- `async execute` (2)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4693` | Self: 0.0% (0us) | Total: 0.0% (479us) | Samples: 0

**Calls:**
- `async dispatchPinnedVersion` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 3.2% (23.5ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `discoverProjectHarnesses`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.1% (744us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `sort` (1)

### `workspaceEnginePath`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.0% (588us) | Samples: 0

**Called by:**
- `workspaceEngineFile` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4680` | Self: 0.0% (0us) | Total: 0.0% (484us) | Samples: 0

**Calls:**
- `kasAdapterInvocation` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 0.2% (1.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `markerRecord`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:337` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `harnessIdentity` (1)

**Calls:**
- `parse` (1)

### `routePolicyFor`
`<project>/.kiro/tools/aidlc.ts:3827` | Self: 0.0% (0us) | Total: 0.0% (479us) | Samples: 0

**Called by:**
- `routePinPolicy` (1)

**Calls:**
- `find` (1)

### `kiroTurnOrigin`
`<project>/.kiro/tools/aidlc-lib.ts:3005` | Self: 0.0% (0us) | Total: 0.0% (501us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `hostTemplateOrigin` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 0.4% (3.0ms) | Samples: 0

**Called by:**
- `async run` (4)
- `async run` (1)

**Calls:**
- `get ReadStream` (3)
- `ReadStream` (1)
- `WriteStream` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (744us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `resolveActionFrom`
`<project>/.kiro/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `resolveAction` (1)
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)
- `resolveEngine` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3625` | Self: 0.0% (0us) | Total: 0.0% (563us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `ourFlagLimit` (2)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 92.5% | 677.7ms | `[native code]` |
| 4.2% | 30.7ms | `<project>/.kiro/tools/aidlc-markdown.ts` |
| 0.9% | 6.9ms | `<project>/.kiro/tools/aidlc.ts` |
| 0.8% | 6.0ms | `<project>/.kiro/tools/aidlc-command.ts` |
| 0.3% | 2.3ms | `internal:streams/destroy` |
| 0.3% | 2.2ms | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.0% | 688us | `internal:streams/readable` |
| 0.0% | 641us | `node:events` |
| 0.0% | 636us | `node:fs/promises` |
| 0.0% | 626us | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 600us | `node:fs` |
| 0.0% | 588us | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.0% | 564us | `<project>/.kiro/tools/aidlc-directive.ts` |
| 0.0% | 556us | `internal:streams/writable` |
| 0.0% | 547us | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 495us | `internal:primordials` |
