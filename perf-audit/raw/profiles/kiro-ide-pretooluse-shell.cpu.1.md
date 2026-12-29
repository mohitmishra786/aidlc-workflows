# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 650.4ms | 801 | 500us | 146 |

**Top 10:** `spawnSync` 82.2%, `anonymous` 6.5%, `(module)` 5.2%, `isCompiledExecutable` 1.0%, `dropDotenvNames` 0.4%, `async main` 0.4%, `async run` 0.2%, `buildForward` 0.2%, `fileURLToPath` 0.2%, `@lazy` 0.1%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 82.2% | 535.0ms | 82.2% | 535.0ms | `spawnSync` | `[native code]` |
| 6.5% | 42.7ms | 14.4% | 94.1ms | `anonymous` | `[native code]` |
| 5.2% | 34.2ms | 5.2% | 34.2ms | `(module)` | `<project>/.kiro/tools/aidlc-settings.ts:830` |
| 1.0% | 6.8ms | 1.0% | 6.8ms | `isCompiledExecutable` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:433` |
| 0.4% | 3.0ms | 0.4% | 3.0ms | `dropDotenvNames` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:173` |
| 0.4% | 2.6ms | 0.4% | 2.6ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `buildForward` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:3642` |
| 0.2% | 1.5ms | 0.2% | 1.5ms | `fileURLToPath` | `[native code]` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `@lazy` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `buildForward` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.1% | 1.0ms | 0.3% | 2.0ms | `lstatSync` | `[native code]` |
| 0.1% | 825us | 0.1% | 825us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 679us | 0.1% | 679us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:39654` |
| 0.1% | 675us | 0.1% | 675us | `runtimeSessionSegment` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 668us | 0.1% | 668us | `WriteStream` | `internal:fs/streams` |
| 0.1% | 665us | 0.4% | 2.9ms | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3147` |
| 0.1% | 657us | 0.1% | 657us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:1398` |
| 0.0% | 645us | 0.0% | 645us | `posixCommandText` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.0% | 642us | 0.0% | 642us | `canonicalizeLegacyCopilotHookArgv` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 637us | 0.0% | 637us | `resolveProjectDir` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 633us | 0.0% | 633us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 626us | 0.0% | 626us | `(anonymous)` | `node:zlib` |
| 0.0% | 617us | 0.0% | 617us | `bound` | `node:os` |
| 0.0% | 615us | 0.0% | 615us | `run` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 606us | 0.0% | 606us | `streamConstruct` | `internal:fs/streams` |
| 0.0% | 598us | 0.0% | 598us | `filter` | `[native code]` |
| 0.0% | 586us | 0.0% | 586us | `normalizeSettingsModels` | `<project>/.kiro/tools/aidlc-settings.ts` |
| 0.0% | 584us | 0.0% | 584us | `removeListener` | `node:events` |
| 0.0% | 584us | 0.0% | 584us | `listSpaces` | `<project>/.kiro/tools/aidlc-record-core.ts:475` |
| 0.0% | 575us | 0.0% | 575us | `ReadStream` | `internal:fs/streams` |
| 0.0% | 566us | 0.0% | 566us | `Set` | `[native code]` |
| 0.0% | 563us | 0.0% | 563us | `resolveHookPath` | `<project>/.kiro/tools/aidlc.ts:1397` |
| 0.0% | 546us | 0.0% | 546us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 542us | 0.0% | 542us | `topLevelParts` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1251` |
| 0.0% | 522us | 0.0% | 522us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3829` |
| 0.0% | 520us | 0.0% | 520us | `async execute` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 502us | 0.0% | 502us | `claimPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.0% | 495us | 0.0% | 495us | `localeCompare` | `[native code]` |
| 0.0% | 487us | 0.0% | 487us | `cloneObject` | `[native code]` |
| 0.0% | 481us | 0.0% | 481us | `destroy` | `internal:streams/destroy` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 99.9% | 649.7ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4294` |
| 83.5% | 543.3ms | 0.0% | 0us | `async runHookGroup` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1725` |
| 82.3% | 535.5ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4232` |
| 82.2% | 535.0ms | 82.2% | 535.0ms | `spawnSync` | `[native code]` |
| 82.2% | 535.0ms | 0.0% | 0us | `runCore` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4102` |
| 16.1% | 104.7ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1884` |
| 16.1% | 104.7ms | 0.0% | 0us | `async runHookGroup` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1755` |
| 15.4% | 100.5ms | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2646` |
| 14.4% | 94.1ms | 6.5% | 42.7ms | `anonymous` | `[native code]` |
| 5.2% | 34.2ms | 5.2% | 34.2ms | `(module)` | `<project>/.kiro/tools/aidlc-settings.ts:830` |
| 3.6% | 23.9ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 3.6% | 23.9ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 1.4% | 9.2ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 1.1% | 7.5ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 1.1% | 7.4ms | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 1.0% | 6.8ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4581` |
| 1.0% | 6.8ms | 1.0% | 6.8ms | `isCompiledExecutable` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:433` |
| 0.8% | 5.8ms | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3157` |
| 0.8% | 5.4ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.8% | 5.4ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.8% | 5.4ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.8% | 5.4ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.7% | 5.0ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4731` |
| 0.7% | 4.8ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.7% | 4.8ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.6% | 4.1ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.4% | 3.0ms | 0.4% | 3.0ms | `dropDotenvNames` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:173` |
| 0.4% | 3.0ms | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:195` |
| 0.4% | 2.9ms | 0.1% | 665us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3147` |
| 0.4% | 2.7ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4127` |
| 0.4% | 2.6ms | 0.4% | 2.6ms | `async main` | `<project>/.kiro/tools/aidlc.ts` |
| 0.3% | 2.2ms | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2660` |
| 0.3% | 2.2ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2706` |
| 0.3% | 2.0ms | 0.1% | 1.0ms | `lstatSync` | `[native code]` |
| 0.2% | 1.8ms | 0.0% | 0us | `resolveActionFrom` | `<project>/.kiro/tools/aidlc.ts:2688` |
| 0.2% | 1.8ms | 0.0% | 0us | `ourFlagLimit` | `<project>/.kiro/tools/aidlc.ts:2581` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.2% | 1.6ms | 0.2% | 1.6ms | `buildForward` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:3642` |
| 0.2% | 1.5ms | 0.0% | 0us | `resolveProjectDirFromHook` | `<project>/.kiro/tools/aidlc-lib.ts:1523` |
| 0.2% | 1.5ms | 0.0% | 0us | `fileURLToPath` | `node:url:762` |
| 0.2% | 1.5ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1895` |
| 0.2% | 1.5ms | 0.2% | 1.5ms | `fileURLToPath` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 0us | `map` | `[native code]` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `@lazy` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 0us | `projectFlags` | `<project>/.kiro/tools/aidlc-lib.ts:1343` |
| 0.1% | 1.2ms | 0.0% | 0us | `hookDebug` | `<project>/.kiro/tools/aidlc-lib.ts:38408` |
| 0.1% | 1.2ms | 0.0% | 0us | `resolveProjectFlag` | `<project>/.kiro/tools/aidlc-lib.ts:1362` |
| 0.1% | 1.2ms | 0.0% | 0us | `hookDebugEnabled` | `<project>/.kiro/tools/aidlc-lib.ts:38391` |
| 0.1% | 1.2ms | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2002` |
| 0.1% | 1.2ms | 0.0% | 0us | `handleRouteOnly` | `<project>/.kiro/tools/aidlc.ts:2252` |
| 0.1% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4523` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `buildForward` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.1% | 1.1ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4698` |
| 0.1% | 1.1ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 0.1% | 1.0ms | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4729` |
| 0.1% | 1.0ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4399` |
| 0.1% | 1.0ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.kiro/tools/aidlc.ts:4403` |
| 0.1% | 1.0ms | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3635` |
| 0.1% | 1.0ms | 0.0% | 0us | `frontGateSkips` | `<project>/.kiro/tools/aidlc-hook-front-gate.ts:173` |
| 0.1% | 1.0ms | 0.0% | 0us | `recordRoots` | `<project>/.kiro/tools/aidlc-hook-front-gate.ts:78` |
| 0.1% | 1.0ms | 0.0% | 0us | `entry` | `<project>/.kiro/tools/aidlc-hook-front-gate.ts:46` |
| 0.1% | 1.0ms | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2637` |
| 0.1% | 1.0ms | 0.0% | 0us | `every` | `[native code]` |
| 0.1% | 825us | 0.1% | 825us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts` |
| 0.1% | 825us | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.kiro/tools/aidlc.ts:4312` |
| 0.1% | 825us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4566` |
| 0.1% | 693us | 0.0% | 0us | `internal:fs/binding` | `internal:fs/binding:3` |
| 0.1% | 679us | 0.1% | 679us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:39654` |
| 0.1% | 675us | 0.0% | 0us | `recordMessagesTypedWhileWorking` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2675` |
| 0.1% | 675us | 0.0% | 0us | `kiroCliSteersRecorded` | `<project>/.kiro/tools/aidlc-lib.ts:2967` |
| 0.1% | 675us | 0.0% | 0us | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2710` |
| 0.1% | 675us | 0.1% | 675us | `runtimeSessionSegment` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.1% | 675us | 0.0% | 0us | `kiroCliSteersRecordedPath` | `<project>/.kiro/tools/aidlc-lib.ts:2961` |
| 0.1% | 668us | 0.0% | 0us | `async runHookGroup` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1698` |
| 0.1% | 668us | 0.1% | 668us | `WriteStream` | `internal:fs/streams` |
| 0.1% | 657us | 0.0% | 0us | `projectPolicyError` | `<project>/.kiro/tools/aidlc.ts:4260` |
| 0.1% | 657us | 0.1% | 657us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:1398` |
| 0.1% | 657us | 0.0% | 0us | `resolveHookPath` | `<project>/.kiro/tools/aidlc.ts:1398` |
| 0.1% | 657us | 0.0% | 0us | `dispatcherProjectDirFrom` | `<project>/.kiro/tools/aidlc.ts:3868` |
| 0.1% | 657us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4704` |
| 0.0% | 645us | 0.0% | 645us | `posixCommandText` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.0% | 645us | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2630` |
| 0.0% | 645us | 0.0% | 0us | `posixReading` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1337` |
| 0.0% | 642us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4501` |
| 0.0% | 642us | 0.0% | 642us | `canonicalizeLegacyCopilotHookArgv` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 637us | 0.0% | 637us | `resolveProjectDir` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.0% | 633us | 0.0% | 633us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 626us | 0.0% | 626us | `(anonymous)` | `node:zlib` |
| 0.0% | 626us | 0.0% | 0us | `node:zlib` | `node:zlib:485` |
| 0.0% | 617us | 0.0% | 0us | `node:os` | `node:os:126` |
| 0.0% | 617us | 0.0% | 617us | `bound` | `node:os` |
| 0.0% | 615us | 0.0% | 615us | `run` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 615us | 0.0% | 0us | `startDispatcher` | `<project>/.kiro/tools/aidlc.ts:4765` |
| 0.0% | 615us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc.ts:4745` |
| 0.0% | 606us | 0.0% | 0us | `constructNT` | `internal:streams/destroy:147` |
| 0.0% | 606us | 0.0% | 606us | `streamConstruct` | `internal:fs/streams` |
| 0.0% | 598us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.0% | 598us | 0.0% | 598us | `filter` | `[native code]` |
| 0.0% | 598us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.0% | 598us | 0.0% | 0us | `resolveNoun` | `<project>/.kiro/tools/aidlc.ts:2324` |
| 0.0% | 598us | 0.0% | 0us | `construct` | `internal:streams/destroy:124` |
| 0.0% | 598us | 0.0% | 0us | `resolveEngine` | `<project>/.kiro/tools/aidlc.ts:2368` |
| 0.0% | 598us | 0.0% | 0us | `setup` | `[native code]` |
| 0.0% | 598us | 0.0% | 0us | `nextTick` | `[native code]` |
| 0.0% | 586us | 0.0% | 0us | `normalizeAidlcSettings` | `<project>/.kiro/tools/aidlc-settings.ts:451` |
| 0.0% | 586us | 0.0% | 0us | `resolveWithLayers` | `<project>/.kiro/tools/aidlc-settings.ts:620` |
| 0.0% | 586us | 0.0% | 586us | `normalizeSettingsModels` | `<project>/.kiro/tools/aidlc-settings.ts` |
| 0.0% | 584us | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2632` |
| 0.0% | 584us | 0.0% | 0us | `recordDirs` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1809` |
| 0.0% | 584us | 0.0% | 584us | `listSpaces` | `<project>/.kiro/tools/aidlc-record-core.ts:475` |
| 0.0% | 584us | 0.0% | 0us | `(anonymous)` | `internal:streams/readable:541` |
| 0.0% | 584us | 0.0% | 0us | `onConstruct` | `internal:streams/destroy:144` |
| 0.0% | 584us | 0.0% | 584us | `removeListener` | `node:events` |
| 0.0% | 584us | 0.0% | 0us | `emit` | `node:events:97` |
| 0.0% | 584us | 0.0% | 0us | `onceWrapper` | `node:events:247` |
| 0.0% | 575us | 0.0% | 575us | `ReadStream` | `internal:fs/streams` |
| 0.0% | 566us | 0.0% | 0us | `(module)` | `<project>/.kiro/tools/aidlc-command.ts:452` |
| 0.0% | 566us | 0.0% | 566us | `Set` | `[native code]` |
| 0.0% | 564us | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.0% | 563us | 0.0% | 563us | `resolveHookPath` | `<project>/.kiro/tools/aidlc.ts:1397` |
| 0.0% | 553us | 0.0% | 0us | `node:crypto` | `node:crypto:39` |
| 0.0% | 546us | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2952` |
| 0.0% | 546us | 0.0% | 546us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 546us | 0.0% | 0us | `async runAdapter` | `<project>/.kiro/tools/aidlc.ts:3165` |
| 0.0% | 546us | 0.0% | 0us | `async withProjectDir` | `<project>/.kiro/tools/aidlc.ts:2941` |
| 0.0% | 546us | 0.0% | 0us | `async execute` | `<project>/.kiro/tools/aidlc.ts:3625` |
| 0.0% | 542us | 0.0% | 542us | `topLevelParts` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1251` |
| 0.0% | 542us | 0.0% | 0us | `stepReplyLeftResult` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1450` |
| 0.0% | 542us | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2631` |
| 0.0% | 522us | 0.0% | 0us | `async main` | `<project>/.kiro/tools/aidlc.ts:4546` |
| 0.0% | 522us | 0.0% | 0us | `find` | `[native code]` |
| 0.0% | 522us | 0.0% | 0us | `routePolicyFor` | `<project>/.kiro/tools/aidlc.ts:3827` |
| 0.0% | 522us | 0.0% | 0us | `lifecycleVerb` | `<project>/.kiro/tools/aidlc.ts:4129` |
| 0.0% | 522us | 0.0% | 522us | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts:3829` |
| 0.0% | 520us | 0.0% | 520us | `async execute` | `<project>/.kiro/tools/aidlc.ts` |
| 0.0% | 508us | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 0.0% | 508us | 0.0% | 0us | `internal:streams/compose` | `internal:streams/compose:2` |
| 0.0% | 502us | 0.0% | 502us | `claimPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.0% | 502us | 0.0% | 0us | `async catchUpPendingCalls` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2607` |
| 0.0% | 495us | 0.0% | 495us | `localeCompare` | `[native code]` |
| 0.0% | 495us | 0.0% | 0us | `sort` | `[native code]` |
| 0.0% | 495us | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.kiro/tools/aidlc.ts:3976` |
| 0.0% | 495us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.kiro/tools/aidlc-runtime-paths.ts:417` |
| 0.0% | 487us | 0.0% | 0us | `runCore` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4097` |
| 0.0% | 487us | 0.0% | 487us | `cloneObject` | `[native code]` |
| 0.0% | 481us | 0.0% | 481us | `destroy` | `internal:streams/destroy` |

## Function Details

### `spawnSync`
`[native code]` | Self: 82.2% (535.0ms) | Total: 82.2% (535.0ms) | Samples: 749

**Called by:**
- `runCore` (749)

### `anonymous`
`[native code]` | Self: 6.5% (42.7ms) | Total: 14.4% (94.1ms) | Samples: 9

**Called by:**
- `node:crypto` (2)
- `internal:streams/lazy_transform` (2)
- `node:fs` (2)
- `get ReadStream` (2)
- `internal:streams/transform` (2)
- `internal:streams/duplex` (2)
- `node:stream` (2)
- `node:zlib` (2)
- `internal:fs/streams` (1)
- `internal:validators` (1)
- `internal:streams/readable` (1)
- `internal:stream` (1)
- `node:child_process` (1)
- `internal:streams/compose` (1)
- `setup` (1)

**Calls:**
- `internal:streams/duplex` (2)
- `internal:streams/transform` (2)
- `node:stream` (2)
- `internal:streams/lazy_transform` (2)
- `internal:fs/streams` (1)
- `internal:streams/compose` (1)
- `internal:validators` (1)
- `internal:streams/readable` (1)
- `internal:stream` (1)
- `internal:fs/binding` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-settings.ts:830` | Self: 5.2% (34.2ms) | Total: 5.2% (34.2ms) | Samples: 1

### `isCompiledExecutable`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:433` | Self: 1.0% (6.8ms) | Total: 1.0% (6.8ms) | Samples: 1

**Called by:**
- `async main` (1)

### `dropDotenvNames`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:173` | Self: 0.4% (3.0ms) | Total: 0.4% (3.0ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.4% (2.6ms) | Total: 0.4% (2.6ms) | Samples: 1

**Called by:**
- `async main` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.2% (1.6ms) | Total: 0.2% (1.6ms) | Samples: 3

**Called by:**
- `async run` (3)

### `buildForward`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:3642` | Self: 0.2% (1.6ms) | Total: 0.2% (1.6ms) | Samples: 1

**Called by:**
- `async run` (1)

### `fileURLToPath`
`[native code]` | Self: 0.2% (1.5ms) | Total: 0.2% (1.5ms) | Samples: 1

**Called by:**
- `fileURLToPath` (1)

### `@lazy`
`[native code]` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 2

**Called by:**
- `node:crypto` (1)
- `internal:fs/binding` (1)

### `buildForward`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 2

**Called by:**
- `async run` (2)

### `lstatSync`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.3% (2.0ms) | Samples: 1

**Called by:**
- `entry` (1)
- `lstatSync` (1)

**Calls:**
- `lstatSync` (1)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.1% (825us) | Total: 0.1% (825us) | Samples: 1

**Called by:**
- `async projectMachineOverlapError` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-lib.ts:39654` | Self: 0.1% (679us) | Total: 0.1% (679us) | Samples: 1

### `runtimeSessionSegment`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.1% (675us) | Total: 0.1% (675us) | Samples: 1

**Called by:**
- `kiroCliSteersRecordedPath` (1)

### `WriteStream`
`internal:fs/streams` | Self: 0.1% (668us) | Total: 0.1% (668us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3147` | Self: 0.1% (665us) | Total: 0.4% (2.9ms) | Samples: 1

**Calls:**
- `(anonymous)` (4)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:1398` | Self: 0.1% (657us) | Total: 0.1% (657us) | Samples: 1

**Called by:**
- `map` (1)

### `posixCommandText`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.0% (645us) | Total: 0.0% (645us) | Samples: 1

**Called by:**
- `posixReading` (1)

### `canonicalizeLegacyCopilotHookArgv`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (642us) | Total: 0.0% (642us) | Samples: 1

**Called by:**
- `async main` (1)

### `resolveProjectDir`
`<project>/.kiro/tools/aidlc-lib.ts` | Self: 0.0% (637us) | Total: 0.0% (637us) | Samples: 1

**Called by:**
- `projectFlags` (1)

### `refuseUnpinnedMajorSkew`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (633us) | Total: 0.0% (633us) | Samples: 1

**Called by:**
- `async main` (1)

### `(anonymous)`
`node:zlib` | Self: 0.0% (626us) | Total: 0.0% (626us) | Samples: 1

**Called by:**
- `map` (1)

### `bound`
`node:os` | Self: 0.0% (617us) | Total: 0.0% (617us) | Samples: 1

**Called by:**
- `node:os` (1)

### `run`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (615us) | Total: 0.0% (615us) | Samples: 1

**Called by:**
- `startDispatcher` (1)

### `streamConstruct`
`internal:fs/streams` | Self: 0.0% (606us) | Total: 0.0% (606us) | Samples: 1

**Called by:**
- `constructNT` (1)

### `filter`
`[native code]` | Self: 0.0% (598us) | Total: 0.0% (598us) | Samples: 1

**Called by:**
- `resolveNoun` (1)

### `normalizeSettingsModels`
`<project>/.kiro/tools/aidlc-settings.ts` | Self: 0.0% (586us) | Total: 0.0% (586us) | Samples: 1

**Called by:**
- `normalizeAidlcSettings` (1)

### `removeListener`
`node:events` | Self: 0.0% (584us) | Total: 0.0% (584us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `listSpaces`
`<project>/.kiro/tools/aidlc-record-core.ts:475` | Self: 0.0% (584us) | Total: 0.0% (584us) | Samples: 1

**Called by:**
- `recordDirs` (1)

### `ReadStream`
`internal:fs/streams` | Self: 0.0% (575us) | Total: 0.0% (575us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `Set`
`[native code]` | Self: 0.0% (566us) | Total: 0.0% (566us) | Samples: 1

**Called by:**
- `(module)` (1)

### `resolveHookPath`
`<project>/.kiro/tools/aidlc.ts:1397` | Self: 0.0% (563us) | Total: 0.0% (563us) | Samples: 1

**Called by:**
- `handleRouteOnly` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (546us) | Total: 0.0% (546us) | Samples: 1

**Called by:**
- `async runAdapter` (1)

### `topLevelParts`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1251` | Self: 0.0% (542us) | Total: 0.0% (542us) | Samples: 1

**Called by:**
- `stepReplyLeftResult` (1)

### `(anonymous)`
`<project>/.kiro/tools/aidlc.ts:3829` | Self: 0.0% (522us) | Total: 0.0% (522us) | Samples: 1

**Called by:**
- `find` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts` | Self: 0.0% (520us) | Total: 0.0% (520us) | Samples: 1

**Called by:**
- `async execute` (1)

### `claimPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts` | Self: 0.0% (502us) | Total: 0.0% (502us) | Samples: 1

**Called by:**
- `async catchUpPendingCalls` (1)

### `localeCompare`
`[native code]` | Self: 0.0% (495us) | Total: 0.0% (495us) | Samples: 1

**Called by:**
- `sort` (1)

### `cloneObject`
`[native code]` | Self: 0.0% (487us) | Total: 0.0% (487us) | Samples: 1

**Called by:**
- `runCore` (1)

### `destroy`
`internal:streams/destroy` | Self: 0.0% (481us) | Total: 0.0% (481us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `emit`
`node:events:97` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `onConstruct` (1)

**Calls:**
- `onceWrapper` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.8% (5.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4566` | Self: 0.0% (0us) | Total: 0.1% (825us) | Samples: 0

**Calls:**
- `async projectMachineOverlapError` (1)

### `(module)`
`<project>/.kiro/tools/aidlc.ts:4745` | Self: 0.0% (0us) | Total: 0.0% (615us) | Samples: 0

**Calls:**
- `startDispatcher` (1)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `internal:streams/compose`
`internal:streams/compose:2` | Self: 0.0% (0us) | Total: 0.0% (508us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1895` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveProjectDirFromHook` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 3.6% (23.9ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `nextTick`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `setup` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.8% (5.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2630` | Self: 0.0% (0us) | Total: 0.0% (645us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `posixReading` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2941` | Self: 0.0% (0us) | Total: 0.0% (546us) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `recordRoots`
`<project>/.kiro/tools/aidlc-hook-front-gate.ts:78` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `frontGateSkips` (1)

**Calls:**
- `entry` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2710` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Calls:**
- `recordMessagesTypedWhileWorking` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4704` | Self: 0.0% (0us) | Total: 0.1% (657us) | Samples: 0

**Calls:**
- `projectPolicyError` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4546` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `lifecycleVerb` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.7% (4.8ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `(anonymous)`
`internal:streams/readable:541` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `onceWrapper` (1)

**Calls:**
- `removeListener` (1)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2607` | Self: 0.0% (0us) | Total: 0.0% (502us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `claimPendingCalls` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (2)

**Calls:**
- `async execute` (1)
- `async execute` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4698` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Calls:**
- `refuseUnpinnedMajorSkew` (1)
- `refuseUnpinnedMajorSkew` (1)

### `projectPolicyError`
`<project>/.kiro/tools/aidlc.ts:4260` | Self: 0.0% (0us) | Total: 0.1% (657us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `dispatcherProjectDirFrom` (1)

### `runCore`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4097` | Self: 0.0% (0us) | Total: 0.0% (487us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `cloneObject` (1)

### `onConstruct`
`internal:streams/destroy:144` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `emit` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 1.1% (7.5ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `startDispatcher`
`<project>/.kiro/tools/aidlc.ts:4765` | Self: 0.0% (0us) | Total: 0.0% (615us) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `run` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4232` | Self: 0.0% (0us) | Total: 82.3% (535.5ms) | Samples: 0

**Called by:**
- `async run` (750)

**Calls:**
- `runCore` (749)
- `runCore` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2002` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `hookDebug` (2)

### `onceWrapper`
`node:events:247` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `emit` (1)

**Calls:**
- `(anonymous)` (1)

### `normalizeAidlcSettings`
`<project>/.kiro/tools/aidlc-settings.ts:451` | Self: 0.0% (0us) | Total: 0.0% (586us) | Samples: 0

**Called by:**
- `resolveWithLayers` (1)

**Calls:**
- `normalizeSettingsModels` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.7% (5.0ms) | Samples: 0

**Calls:**
- `async main` (2)
- `async main` (1)
- `async main` (1)
- `async main` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1884` | Self: 0.0% (0us) | Total: 16.1% (104.7ms) | Samples: 0

**Called by:**
- `async run` (126)

**Calls:**
- `async runHookGroup` (126)

### `async runHookGroup`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1725` | Self: 0.0% (0us) | Total: 83.5% (543.3ms) | Samples: 0

**Called by:**
- `async runHookGroup` (125)

**Calls:**
- `async run` (760)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.8% (5.4ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `resolveNoun`
`<project>/.kiro/tools/aidlc.ts:2324` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `resolveEngine` (1)

**Calls:**
- `filter` (1)

### `hookDebug`
`<project>/.kiro/tools/aidlc-lib.ts:38408` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async run` (2)

**Calls:**
- `hookDebugEnabled` (2)

### `resolveProjectFlag`
`<project>/.kiro/tools/aidlc-lib.ts:1362` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `hookDebugEnabled` (2)

**Calls:**
- `projectFlags` (2)

### `recordMessagesTypedWhileWorking`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2675` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `kiroCliSteersRecorded` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (2)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2660` | Self: 0.0% (0us) | Total: 0.3% (2.2ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `async catchUpPendingCalls` (1)
- `async catchUpPendingCalls` (1)
- `async catchUpPendingCalls` (1)
- `async catchUpPendingCalls` (1)

### `async execute`
`<project>/.kiro/tools/aidlc.ts:3625` | Self: 0.0% (0us) | Total: 0.0% (546us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-command.ts:452` | Self: 0.0% (0us) | Total: 0.0% (566us) | Samples: 0

**Calls:**
- `Set` (1)

### `hookDebugEnabled`
`<project>/.kiro/tools/aidlc-lib.ts:38391` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `hookDebug` (2)

**Calls:**
- `resolveProjectFlag` (2)

### `internal:fs/binding`
`internal:fs/binding:3` | Self: 0.0% (0us) | Total: 0.1% (693us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `@lazy` (1)

### `frontGateSkips`
`<project>/.kiro/tools/aidlc-hook-front-gate.ts:173` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `every` (1)

**Calls:**
- `recordRoots` (1)

### `discoverProjectHarnesses`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.0% (495us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `sort` (1)

### `node:zlib`
`node:zlib:485` | Self: 0.0% (0us) | Total: 0.0% (626us) | Samples: 0

**Calls:**
- `map` (1)

### `node:crypto`
`node:crypto:39` | Self: 0.0% (0us) | Total: 0.0% (553us) | Samples: 0

**Calls:**
- `@lazy` (1)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2637` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `every` (1)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2646` | Self: 0.0% (0us) | Total: 15.4% (100.5ms) | Samples: 0

**Calls:**
- `async run` (119)

### `node:os`
`node:os:126` | Self: 0.0% (0us) | Total: 0.0% (617us) | Samples: 0

**Calls:**
- `bound` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 0.0% (508us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveHookPath`
`<project>/.kiro/tools/aidlc.ts:1398` | Self: 0.0% (0us) | Total: 0.1% (657us) | Samples: 0

**Called by:**
- `handleRouteOnly` (1)

**Calls:**
- `map` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.6% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2631` | Self: 0.0% (0us) | Total: 0.0% (542us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `stepReplyLeftResult` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4581` | Self: 0.0% (0us) | Total: 1.0% (6.8ms) | Samples: 0

**Calls:**
- `isCompiledExecutable` (1)

### `ourFlagLimit`
`<project>/.kiro/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.2% (1.8ms) | Samples: 0

**Called by:**
- `async main` (2)
- `dispatcherProjectDirFrom` (1)

**Calls:**
- `resolveActionFrom` (3)

### `setup`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `nextTick` (1)

**Calls:**
- `anonymous` (1)

### `async withProjectDir`
`<project>/.kiro/tools/aidlc.ts:2952` | Self: 0.0% (0us) | Total: 0.0% (546us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `async withProjectDir` (1)

### `async runHookGroup`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1755` | Self: 0.0% (0us) | Total: 16.1% (104.7ms) | Samples: 0

**Called by:**
- `async run` (126)

**Calls:**
- `async runHookGroup` (125)
- `async runHookGroup` (1)

### `recordDirs`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1809` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `listSpaces` (1)

### `constructNT`
`internal:streams/destroy:147` | Self: 0.0% (0us) | Total: 0.0% (606us) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `streamConstruct` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4127` | Self: 0.0% (0us) | Total: 0.4% (2.7ms) | Samples: 0

**Called by:**
- `async run` (3)

**Calls:**
- `buildForward` (2)
- `buildForward` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3157` | Self: 0.0% (0us) | Total: 0.8% (5.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (10)

**Calls:**
- `async run` (10)

### `fileURLToPath`
`node:url:762` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `resolveProjectDirFromHook` (1)

**Calls:**
- `fileURLToPath` (1)

### `(module)`
`<project>/.kiro/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 0.4% (3.0ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `async catchUpPendingCalls`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2632` | Self: 0.0% (0us) | Total: 0.0% (584us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `recordDirs` (1)

### `refuseUnpinnedMajorSkew`
`<project>/.kiro/tools/aidlc.ts:3976` | Self: 0.0% (0us) | Total: 0.0% (495us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `find`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `routePolicyFor` (1)

**Calls:**
- `(anonymous)` (1)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `async withRoutePolicy` (2)

### `posixReading`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1337` | Self: 0.0% (0us) | Total: 0.0% (645us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `posixCommandText` (1)

### `projectFlags`
`<project>/.kiro/tools/aidlc-lib.ts:1343` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `resolveProjectFlag` (2)

**Calls:**
- `resolveProjectDir` (1)
- `resolveWithLayers` (1)

### `async runAdapter`
`<project>/.kiro/tools/aidlc.ts:3165` | Self: 0.0% (0us) | Total: 0.0% (546us) | Samples: 0

**Called by:**
- `async withProjectDir` (1)

**Calls:**
- `async runAdapter` (1)

### `every`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `frontGateSkips` (1)

### `routePolicyFor`
`<project>/.kiro/tools/aidlc.ts:3827` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `lifecycleVerb` (1)

**Calls:**
- `find` (1)

### `runCore`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4102` | Self: 0.0% (0us) | Total: 82.2% (535.0ms) | Samples: 0

**Called by:**
- `async run` (749)

**Calls:**
- `spawnSync` (749)

### `entry`
`<project>/.kiro/tools/aidlc-hook-front-gate.ts:46` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `recordRoots` (1)

**Calls:**
- `lstatSync` (1)

### `stepReplyLeftResult`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1450` | Self: 0.0% (0us) | Total: 0.0% (542us) | Samples: 0

**Called by:**
- `async catchUpPendingCalls` (1)

**Calls:**
- `topLevelParts` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.0% (564us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:4294` | Self: 0.0% (0us) | Total: 99.9% (649.7ms) | Samples: 0

**Called by:**
- `async runHookGroup` (760)
- `async catchUpPendingCalls` (119)
- `async runAdapter` (10)

**Calls:**
- `async run` (750)
- `async run` (126)
- `async run` (4)
- `async run` (3)
- `async run` (3)
- `async run` (2)
- `async run` (1)

### `dispatcherProjectDirFrom`
`<project>/.kiro/tools/aidlc.ts:3868` | Self: 0.0% (0us) | Total: 0.1% (657us) | Samples: 0

**Called by:**
- `projectPolicyError` (1)

**Calls:**
- `ourFlagLimit` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 3.6% (23.9ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.8% (5.4ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `lifecycleVerb`
`<project>/.kiro/tools/aidlc.ts:4129` | Self: 0.0% (0us) | Total: 0.0% (522us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `routePolicyFor` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `(anonymous)` (2)

**Calls:**
- `anonymous` (2)

### `resolveWithLayers`
`<project>/.kiro/tools/aidlc-settings.ts:620` | Self: 0.0% (0us) | Total: 0.0% (586us) | Samples: 0

**Called by:**
- `projectFlags` (1)

**Calls:**
- `normalizeAidlcSettings` (1)

### `async projectMachineOverlapError`
`<project>/.kiro/tools/aidlc.ts:4312` | Self: 0.0% (0us) | Total: 0.1% (825us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async projectMachineOverlapError` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `ourFlagLimit` (2)

### `resolveEngine`
`<project>/.kiro/tools/aidlc.ts:2368` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveNoun` (1)

### `async runHookGroup`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:1698` | Self: 0.0% (0us) | Total: 0.1% (668us) | Samples: 0

**Called by:**
- `async runHookGroup` (1)

**Calls:**
- `(anonymous)` (1)

### `resolveProjectDirFromHook`
`<project>/.kiro/tools/aidlc-lib.ts:1523` | Self: 0.0% (0us) | Total: 0.2% (1.5ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `fileURLToPath` (1)

### `async withRoutePolicy`
`<project>/.kiro/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (2)

**Calls:**
- `async execute` (2)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 1.4% (9.2ms) | Samples: 0

**Called by:**
- `processTicksAndRejections` (11)
- `async runAdapter` (4)
- `async runHookGroup` (1)

**Calls:**
- `async runAdapter` (10)
- `get ReadStream` (2)
- `destroy` (1)
- `ReadStream` (1)
- `WriteStream` (1)
- `ReadStream` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 1.1% (7.4ms) | Samples: 0

**Calls:**
- `(anonymous)` (11)
- `onConstruct` (1)
- `constructNT` (1)

### `async run`
`<project>/.kiro/hooks/aidlc-kiro-adapter.ts:2706` | Self: 0.0% (0us) | Total: 0.3% (2.2ms) | Samples: 0

**Called by:**
- `async run` (4)

**Calls:**
- `async catchUpPendingCalls` (4)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (495us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `construct`
`internal:streams/destroy:124` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `nextTick` (1)

### `resolveActionFrom`
`<project>/.kiro/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.2% (1.8ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (3)

**Calls:**
- `handleRouteOnly` (2)
- `resolveEngine` (1)

### `async main`
`<project>/.kiro/tools/aidlc.ts:4501` | Self: 0.0% (0us) | Total: 0.0% (642us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `canonicalizeLegacyCopilotHookArgv` (1)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `resolveHookPath` (1)
- `node:zlib` (1)

**Calls:**
- `(anonymous)` (1)
- `(anonymous)` (1)

### `kiroCliSteersRecorded`
`<project>/.kiro/tools/aidlc-lib.ts:2967` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `recordMessagesTypedWhileWorking` (1)

**Calls:**
- `kiroCliSteersRecordedPath` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.7% (4.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `kiroCliSteersRecordedPath`
`<project>/.kiro/tools/aidlc-lib.ts:2961` | Self: 0.0% (0us) | Total: 0.1% (675us) | Samples: 0

**Called by:**
- `kiroCliSteersRecorded` (1)

**Calls:**
- `runtimeSessionSegment` (1)

### `handleRouteOnly`
`<project>/.kiro/tools/aidlc.ts:2252` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (2)

**Calls:**
- `resolveHookPath` (1)
- `resolveHookPath` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 89.7% | 583.7ms | `[native code]` |
| 5.3% | 34.7ms | `<project>/.kiro/tools/aidlc-settings.ts` |
| 1.5% | 9.9ms | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 1.3% | 8.8ms | `<project>/.kiro/tools/aidlc.ts` |
| 0.9% | 6.1ms | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.3% | 1.9ms | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.2% | 1.8ms | `internal:fs/streams` |
| 0.0% | 626us | `node:zlib` |
| 0.0% | 617us | `node:os` |
| 0.0% | 584us | `node:events` |
| 0.0% | 584us | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.0% | 481us | `internal:streams/destroy` |
