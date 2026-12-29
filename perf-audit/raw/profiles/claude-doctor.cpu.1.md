# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 1.00s | 1501 | 500us | 46 |

**Top 10:** `spawnSync` 97.0%, `anonymous` 1.4%, `routePolicyFor` 0.7%, `isCompiledModuleUrl` 0.3%, `async main` 0.1%, `async execute` 0.0%, `basicPolicyError` 0.0%, `copyDataProperties` 0.0%, `(module)` 0.0%, `node:fs` 0.0%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 97.0% | 978.3ms | 97.0% | 978.3ms | `spawnSync` | `[native code]` |
| 1.4% | 14.6ms | 3.4% | 35.1ms | `anonymous` | `[native code]` |
| 0.7% | 7.7ms | 0.7% | 7.7ms | `routePolicyFor` | `<project>/.claude/tools/aidlc.ts:3782` |
| 0.3% | 3.2ms | 0.3% | 3.2ms | `isCompiledModuleUrl` | `<project>/.claude/tools/aidlc-runtime-paths.ts:429` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 669us | 0.0% | 669us | `async execute` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 661us | 0.0% | 661us | `basicPolicyError` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 653us | 0.0% | 653us | `copyDataProperties` | `[native code]` |
| 0.0% | 581us | 0.0% | 581us | `(module)` | `<project>/.claude/tools/aidlc.ts:541` |
| 0.0% | 520us | 0.0% | 520us | `node:fs` | `node:fs:12` |
| 0.0% | 434us | 0.0% | 434us | `resolveAlias` | `<project>/.claude/tools/aidlc.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 97.1% | 979.6ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4403` |
| 97.1% | 979.6ms | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3635` |
| 97.1% | 979.6ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4399` |
| 97.1% | 979.6ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4729` |
| 97.0% | 978.9ms | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3549` |
| 97.0% | 978.3ms | 0.0% | 0us | `runDelegateDev` | `<project>/.claude/tools/aidlc.ts:2800` |
| 97.0% | 978.3ms | 97.0% | 978.3ms | `spawnSync` | `[native code]` |
| 3.4% | 35.1ms | 1.4% | 14.6ms | `anonymous` | `[native code]` |
| 0.7% | 7.7ms | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3968` |
| 0.7% | 7.7ms | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3924` |
| 0.7% | 7.7ms | 0.7% | 7.7ms | `routePolicyFor` | `<project>/.claude/tools/aidlc.ts:3782` |
| 0.7% | 7.7ms | 0.0% | 0us | `routePinPolicy` | `<project>/.claude/tools/aidlc.ts:3851` |
| 0.7% | 7.7ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4693` |
| 0.5% | 5.7ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.5% | 5.7ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.4% | 4.1ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.4% | 4.1ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.4% | 4.1ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.3% | 3.4ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 0.3% | 3.2ms | 0.0% | 0us | `dotenvLoaded` | `<project>/.claude/tools/aidlc-runtime-paths.ts:140` |
| 0.3% | 3.2ms | 0.0% | 0us | `dropDotenvNames` | `<project>/.claude/tools/aidlc-runtime-paths.ts:175` |
| 0.3% | 3.2ms | 0.3% | 3.2ms | `isCompiledModuleUrl` | `<project>/.claude/tools/aidlc-runtime-paths.ts:429` |
| 0.3% | 3.2ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:195` |
| 0.2% | 2.9ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.1% | 1.8ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4731` |
| 0.0% | 678us | 0.0% | 0us | `setName` | `node:fs:673` |
| 0.0% | 678us | 0.0% | 0us | `node:fs` | `node:fs:741` |
| 0.0% | 669us | 0.0% | 669us | `async execute` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 661us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4554` |
| 0.0% | 661us | 0.0% | 661us | `basicPolicyError` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 653us | 0.0% | 653us | `copyDataProperties` | `[native code]` |
| 0.0% | 653us | 0.0% | 0us | `withLaunchedWithoutConfig` | `<project>/.claude/tools/aidlc.ts:2794` |
| 0.0% | 653us | 0.0% | 0us | `runDelegateDev` | `<project>/.claude/tools/aidlc.ts:2808` |
| 0.0% | 644us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.0% | 644us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.0% | 614us | 0.0% | 0us | `node:crypto` | `node:crypto:64` |
| 0.0% | 581us | 0.0% | 581us | `(module)` | `<project>/.claude/tools/aidlc.ts:541` |
| 0.0% | 533us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.0% | 520us | 0.0% | 520us | `node:fs` | `node:fs:12` |
| 0.0% | 434us | 0.0% | 0us | `ourFlagLimit` | `<project>/.claude/tools/aidlc.ts:2581` |
| 0.0% | 434us | 0.0% | 434us | `resolveAlias` | `<project>/.claude/tools/aidlc.ts` |
| 0.0% | 434us | 0.0% | 0us | `resolveActionFrom` | `<project>/.claude/tools/aidlc.ts:2688` |
| 0.0% | 434us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4523` |
| 0.0% | 434us | 0.0% | 0us | `resolveActionWithoutGlobalFlags` | `<project>/.claude/tools/aidlc.ts:2468` |

## Function Details

### `spawnSync`
`[native code]` | Self: 97.0% (978.3ms) | Total: 97.0% (978.3ms) | Samples: 1481

**Called by:**
- `runDelegateDev` (1481)

### `anonymous`
`[native code]` | Self: 1.4% (14.6ms) | Total: 3.4% (35.1ms) | Samples: 10

**Called by:**
- `node:crypto` (6)
- `internal:streams/lazy_transform` (6)
- `internal:streams/transform` (6)
- `internal:streams/duplex` (5)
- `internal:streams/readable` (3)
- `internal:streams/destroy` (1)
- `node:crypto` (1)
- `internal:validators` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:errors` (1)
- `node:child_process` (1)
- `setName` (1)
- `node:fs` (1)

**Calls:**
- `internal:streams/transform` (6)
- `internal:streams/lazy_transform` (6)
- `internal:streams/duplex` (5)
- `internal:streams/readable` (3)
- `internal:streams/destroy` (1)
- `internal:validators` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:errors` (1)

### `routePolicyFor`
`<project>/.claude/tools/aidlc.ts:3782` | Self: 0.7% (7.7ms) | Total: 0.7% (7.7ms) | Samples: 1

**Called by:**
- `routePinPolicy` (1)

### `isCompiledModuleUrl`
`<project>/.claude/tools/aidlc-runtime-paths.ts:429` | Self: 0.3% (3.2ms) | Total: 0.3% (3.2ms) | Samples: 1

**Called by:**
- `dotenvLoaded` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 2

**Called by:**
- `async main` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts` | Self: 0.0% (669us) | Total: 0.0% (669us) | Samples: 1

**Called by:**
- `async execute` (1)

### `basicPolicyError`
`<project>/.claude/tools/aidlc.ts` | Self: 0.0% (661us) | Total: 0.0% (661us) | Samples: 1

**Called by:**
- `async main` (1)

### `copyDataProperties`
`[native code]` | Self: 0.0% (653us) | Total: 0.0% (653us) | Samples: 1

**Called by:**
- `withLaunchedWithoutConfig` (1)

### `(module)`
`<project>/.claude/tools/aidlc.ts:541` | Self: 0.0% (581us) | Total: 0.0% (581us) | Samples: 1

### `node:fs`
`node:fs:12` | Self: 0.0% (520us) | Total: 0.0% (520us) | Samples: 1

### `resolveAlias`
`<project>/.claude/tools/aidlc.ts` | Self: 0.0% (434us) | Total: 0.0% (434us) | Samples: 1

**Called by:**
- `resolveActionWithoutGlobalFlags` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 0.3% (3.4ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 97.1% (979.6ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1483)

**Calls:**
- `async execute` (1483)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.5% (5.7ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `ourFlagLimit`
`<project>/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.0% (434us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `setName`
`node:fs:673` | Self: 0.0% (0us) | Total: 0.0% (678us) | Samples: 0

**Called by:**
- `node:fs` (1)

**Calls:**
- `anonymous` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4554` | Self: 0.0% (0us) | Total: 0.0% (661us) | Samples: 0

**Calls:**
- `basicPolicyError` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.0% (533us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `(module)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 0.3% (3.2ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `async main` (1)
- `async main` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.2% (2.9ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.0% (644us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3968` | Self: 0.0% (0us) | Total: 0.7% (7.7ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async dispatchPinnedVersion` (1)

### `node:fs`
`node:fs:741` | Self: 0.0% (0us) | Total: 0.0% (678us) | Samples: 0

**Calls:**
- `setName` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.0% (434us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `routePinPolicy`
`<project>/.claude/tools/aidlc.ts:3851` | Self: 0.0% (0us) | Total: 0.7% (7.7ms) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePolicyFor` (1)

### `runDelegateDev`
`<project>/.claude/tools/aidlc.ts:2808` | Self: 0.0% (0us) | Total: 0.0% (653us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `withLaunchedWithoutConfig` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `node:crypto`
`node:crypto:64` | Self: 0.0% (0us) | Total: 0.0% (614us) | Samples: 0

**Calls:**
- `anonymous` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `dropDotenvNames`
`<project>/.claude/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 0.3% (3.2ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `resolveActionWithoutGlobalFlags`
`<project>/.claude/tools/aidlc.ts:2468` | Self: 0.0% (0us) | Total: 0.0% (434us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveAlias` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.0% (644us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `async main`
`<project>/.claude/tools/aidlc.ts:4693` | Self: 0.0% (0us) | Total: 0.7% (7.7ms) | Samples: 0

**Calls:**
- `async dispatchPinnedVersion` (1)

### `withLaunchedWithoutConfig`
`<project>/.claude/tools/aidlc.ts:2794` | Self: 0.0% (0us) | Total: 0.0% (653us) | Samples: 0

**Called by:**
- `runDelegateDev` (1)

**Calls:**
- `copyDataProperties` (1)

### `dotenvLoaded`
`<project>/.claude/tools/aidlc-runtime-paths.ts:140` | Self: 0.0% (0us) | Total: 0.3% (3.2ms) | Samples: 0

**Called by:**
- `dropDotenvNames` (1)

**Calls:**
- `isCompiledModuleUrl` (1)

### `runDelegateDev`
`<project>/.claude/tools/aidlc.ts:2800` | Self: 0.0% (0us) | Total: 97.0% (978.3ms) | Samples: 0

**Called by:**
- `async execute` (1481)

**Calls:**
- `spawnSync` (1481)

### `resolveActionFrom`
`<project>/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.0% (434us) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveActionWithoutGlobalFlags` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3549` | Self: 0.0% (0us) | Total: 97.0% (978.9ms) | Samples: 0

**Called by:**
- `async execute` (1482)

**Calls:**
- `runDelegateDev` (1481)
- `runDelegateDev` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3924` | Self: 0.0% (0us) | Total: 0.7% (7.7ms) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePinPolicy` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 97.1% (979.6ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1483)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 97.1% (979.6ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1483)

**Calls:**
- `async execute` (1482)
- `async execute` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Calls:**
- `anonymous` (6)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.5% (5.7ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 97.1% (979.6ms) | Samples: 0

**Called by:**
- `async main` (1483)

**Calls:**
- `async withRoutePolicy` (1483)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 98.5% | 993.6ms | `[native code]` |
| 1.1% | 11.1ms | `<project>/.claude/tools/aidlc.ts` |
| 0.3% | 3.2ms | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 520us | `node:fs` |
