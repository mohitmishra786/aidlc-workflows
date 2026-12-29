# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 555.6ms | 816 | 500us | 68 |

**Top 10:** `spawnSync` 94.0%, `anonymous` 1.7%, `existsSync` 1.3%, `join` 0.5%, `async main` 0.2%, `internal:url` 0.2%, `@lazy` 0.2%, `Set` 0.2%, `node:crypto` 0.1%, `node:child_process` 0.1%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 94.0% | 522.4ms | 94.0% | 522.4ms | `spawnSync` | `[native code]` |
| 1.7% | 9.4ms | 5.6% | 31.3ms | `anonymous` | `[native code]` |
| 1.3% | 7.5ms | 1.3% | 7.5ms | `existsSync` | `node:fs:217` |
| 0.5% | 3.1ms | 0.5% | 3.1ms | `join` | `[native code]` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `internal:url` | `internal:url:29` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `@lazy` | `[native code]` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `Set` | `[native code]` |
| 0.1% | 679us | 0.1% | 679us | `node:crypto` | `node:crypto:108` |
| 0.1% | 660us | 0.1% | 660us | `node:child_process` | `node:child_process:1109` |
| 0.1% | 626us | 0.1% | 626us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 612us | 0.1% | 612us | `lifecycleVerb` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 610us | 0.1% | 610us | `internal:primordials` | `internal:primordials:2` |
| 0.1% | 607us | 1.4% | 8.1ms | `map` | `[native code]` |
| 0.1% | 604us | 0.1% | 604us | `resolveAlias` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 582us | 0.1% | 582us | `launcherRouteUsesPin` | `<project>/.claude/tools/aidlc-command.ts` |
| 0.1% | 581us | 0.1% | 581us | `copyDataProperties` | `[native code]` |
| 0.0% | 552us | 0.0% | 552us | `parse` | `[native code]` |
| 0.0% | 535us | 0.0% | 535us | `localeCompare` | `[native code]` |
| 0.0% | 530us | 0.0% | 530us | `async execute` | `<project>/.claude/tools/aidlc.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 94.2% | 523.5ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4399` |
| 94.2% | 523.5ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4729` |
| 94.2% | 523.5ms | 0.0% | 0us | `async withRoutePolicy` | `<project>/.claude/tools/aidlc.ts:4403` |
| 94.1% | 523.0ms | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3635` |
| 94.1% | 523.0ms | 0.0% | 0us | `async execute` | `<project>/.claude/tools/aidlc.ts:3549` |
| 94.0% | 522.4ms | 94.0% | 522.4ms | `spawnSync` | `[native code]` |
| 94.0% | 522.4ms | 0.0% | 0us | `runDelegateDev` | `<project>/.claude/tools/aidlc.ts:2800` |
| 5.6% | 31.3ms | 1.7% | 9.4ms | `anonymous` | `[native code]` |
| 1.4% | 8.1ms | 0.1% | 607us | `map` | `[native code]` |
| 1.3% | 7.5ms | 1.3% | 7.5ms | `existsSync` | `node:fs:217` |
| 1.3% | 7.5ms | 0.0% | 0us | `async projectMachineOverlapError` | `<project>/.claude/tools/aidlc.ts:4308` |
| 1.3% | 7.5ms | 0.0% | 0us | `projectPathOverlapsMachineRoots` | `<project>/.claude/tools/aidlc-install-paths.ts:101` |
| 1.3% | 7.5ms | 0.0% | 0us | `canonicalPolicyPath` | `<project>/.claude/tools/aidlc-install-paths.ts:74` |
| 0.9% | 5.4ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 0.7% | 4.0ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 0.7% | 3.9ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 0.7% | 3.9ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 0.5% | 3.3ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.5% | 3.3ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 0.5% | 3.1ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-claude-turn-pending.ts:9` |
| 0.5% | 3.1ms | 0.5% | 3.1ms | `join` | `[native code]` |
| 0.5% | 3.1ms | 0.0% | 0us | `bound join` | `[native code]` |
| 0.4% | 2.7ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4731` |
| 0.3% | 2.1ms | 0.0% | 0us | `node:child_process` | `node:child_process:2` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `async main` | `<project>/.claude/tools/aidlc.ts` |
| 0.2% | 1.4ms | 0.0% | 0us | `node:url` | `node:url:2` |
| 0.2% | 1.4ms | 0.2% | 1.4ms | `internal:url` | `internal:url:29` |
| 0.2% | 1.3ms | 0.2% | 1.3ms | `@lazy` | `[native code]` |
| 0.2% | 1.3ms | 0.0% | 0us | `internal:fs/binding` | `internal:fs/binding:3` |
| 0.2% | 1.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `Set` | `[native code]` |
| 0.2% | 1.2ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc.ts:1676` |
| 0.1% | 1.0ms | 0.0% | 0us | `refuseUnpinnedMajorSkew` | `<project>/.claude/tools/aidlc.ts:3976` |
| 0.1% | 1.0ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4698` |
| 0.1% | 692us | 0.0% | 0us | `internal:streams/add-abort-signal` | `internal:streams/add-abort-signal:2` |
| 0.1% | 679us | 0.1% | 679us | `node:crypto` | `node:crypto:108` |
| 0.1% | 660us | 0.1% | 660us | `node:child_process` | `node:child_process:1109` |
| 0.1% | 626us | 0.1% | 626us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 626us | 0.0% | 0us | `async publicCommandGrammarError` | `<project>/.claude/tools/aidlc.ts:4185` |
| 0.1% | 626us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4560` |
| 0.1% | 612us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4546` |
| 0.1% | 612us | 0.1% | 612us | `lifecycleVerb` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 610us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.1% | 610us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.1% | 610us | 0.1% | 610us | `internal:primordials` | `internal:primordials:2` |
| 0.1% | 607us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1430` |
| 0.1% | 604us | 0.0% | 0us | `resolveActionFrom` | `<project>/.claude/tools/aidlc.ts:2688` |
| 0.1% | 604us | 0.0% | 0us | `ourFlagLimit` | `<project>/.claude/tools/aidlc.ts:2581` |
| 0.1% | 604us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4523` |
| 0.1% | 604us | 0.0% | 0us | `resolveEngine` | `<project>/.claude/tools/aidlc.ts:2365` |
| 0.1% | 604us | 0.1% | 604us | `resolveAlias` | `<project>/.claude/tools/aidlc.ts` |
| 0.1% | 596us | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:14` |
| 0.1% | 582us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3924` |
| 0.1% | 582us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc.ts:4693` |
| 0.1% | 582us | 0.0% | 0us | `async dispatchPinnedVersion` | `<project>/.claude/tools/aidlc.ts:3968` |
| 0.1% | 582us | 0.0% | 0us | `routePinPolicy` | `<project>/.claude/tools/aidlc.ts:3854` |
| 0.1% | 582us | 0.1% | 582us | `launcherRouteUsesPin` | `<project>/.claude/tools/aidlc-command.ts` |
| 0.1% | 581us | 0.1% | 581us | `copyDataProperties` | `[native code]` |
| 0.1% | 581us | 0.0% | 0us | `runDelegateDev` | `<project>/.claude/tools/aidlc.ts:2808` |
| 0.1% | 581us | 0.0% | 0us | `withLaunchedWithoutConfig` | `<project>/.claude/tools/aidlc.ts:2794` |
| 0.0% | 552us | 0.0% | 0us | `markerRecord` | `<project>/.claude/tools/aidlc-runtime-paths.ts:337` |
| 0.0% | 552us | 0.0% | 552us | `parse` | `[native code]` |
| 0.0% | 552us | 0.0% | 0us | `harnessIdentity` | `<project>/.claude/tools/aidlc-runtime-paths.ts:366` |
| 0.0% | 552us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:422` |
| 0.0% | 535us | 0.0% | 0us | `sort` | `[native code]` |
| 0.0% | 535us | 0.0% | 535us | `localeCompare` | `[native code]` |
| 0.0% | 535us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:417` |
| 0.0% | 530us | 0.0% | 530us | `async execute` | `<project>/.claude/tools/aidlc.ts` |

## Function Details

### `spawnSync`
`[native code]` | Self: 94.0% (522.4ms) | Total: 94.0% (522.4ms) | Samples: 790

**Called by:**
- `runDelegateDev` (790)

### `anonymous`
`[native code]` | Self: 1.7% (9.4ms) | Total: 5.6% (31.3ms) | Samples: 7

**Called by:**
- `node:crypto` (6)
- `internal:streams/lazy_transform` (6)
- `internal:streams/transform` (5)
- `internal:streams/duplex` (5)
- `internal:streams/readable` (2)
- `node:fs` (2)
- `node:url` (1)
- `internal:streams/destroy` (1)
- `internal:validators` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:errors` (1)
- `node:child_process` (1)
- `internal:streams/readable` (1)

**Calls:**
- `internal:streams/lazy_transform` (6)
- `internal:streams/duplex` (5)
- `internal:streams/transform` (5)
- `internal:streams/readable` (2)
- `internal:streams/destroy` (1)
- `internal:validators` (1)
- `internal:streams/add-abort-signal` (1)
- `internal:streams/readable` (1)
- `internal:errors` (1)
- `internal:url` (1)
- `internal:primordials` (1)
- `internal:fs/binding` (1)

### `existsSync`
`node:fs:217` | Self: 1.3% (7.5ms) | Total: 1.3% (7.5ms) | Samples: 1

**Called by:**
- `canonicalPolicyPath` (1)

### `join`
`[native code]` | Self: 0.5% (3.1ms) | Total: 0.5% (3.1ms) | Samples: 1

**Called by:**
- `bound join` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 2

**Called by:**
- `async main` (2)

### `internal:url`
`internal:url:29` | Self: 0.2% (1.4ms) | Total: 0.2% (1.4ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `@lazy`
`[native code]` | Self: 0.2% (1.3ms) | Total: 0.2% (1.3ms) | Samples: 1

**Called by:**
- `internal:fs/binding` (1)

### `Set`
`[native code]` | Self: 0.2% (1.2ms) | Total: 0.2% (1.2ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `node:crypto`
`node:crypto:108` | Self: 0.1% (679us) | Total: 0.1% (679us) | Samples: 1

### `node:child_process`
`node:child_process:1109` | Self: 0.1% (660us) | Total: 0.1% (660us) | Samples: 1

### `async publicCommandGrammarError`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (626us) | Total: 0.1% (626us) | Samples: 1

**Called by:**
- `async publicCommandGrammarError` (1)

### `lifecycleVerb`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (612us) | Total: 0.1% (612us) | Samples: 1

**Called by:**
- `async main` (1)

### `internal:primordials`
`internal:primordials:2` | Self: 0.1% (610us) | Total: 0.1% (610us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `map`
`[native code]` | Self: 0.1% (607us) | Total: 1.4% (8.1ms) | Samples: 1

**Called by:**
- `projectPathOverlapsMachineRoots` (1)
- `(module)` (1)

**Calls:**
- `canonicalPolicyPath` (1)

### `resolveAlias`
`<project>/.claude/tools/aidlc.ts` | Self: 0.1% (604us) | Total: 0.1% (604us) | Samples: 1

**Called by:**
- `resolveEngine` (1)

### `launcherRouteUsesPin`
`<project>/.claude/tools/aidlc-command.ts` | Self: 0.1% (582us) | Total: 0.1% (582us) | Samples: 1

**Called by:**
- `routePinPolicy` (1)

### `copyDataProperties`
`[native code]` | Self: 0.1% (581us) | Total: 0.1% (581us) | Samples: 1

**Called by:**
- `withLaunchedWithoutConfig` (1)

### `parse`
`[native code]` | Self: 0.0% (552us) | Total: 0.0% (552us) | Samples: 1

**Called by:**
- `markerRecord` (1)

### `localeCompare`
`[native code]` | Self: 0.0% (535us) | Total: 0.0% (535us) | Samples: 1

**Called by:**
- `sort` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts` | Self: 0.0% (530us) | Total: 0.0% (530us) | Samples: 1

**Called by:**
- `async withRoutePolicy` (1)

### `node:child_process`
`node:child_process:2` | Self: 0.0% (0us) | Total: 0.3% (2.1ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `(module)`
`<project>/.claude/tools/aidlc.ts:1676` | Self: 0.0% (0us) | Total: 0.2% (1.2ms) | Samples: 0

**Calls:**
- `Set` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `runDelegateDev`
`<project>/.claude/tools/aidlc.ts:2808` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `async execute` (1)

**Calls:**
- `withLaunchedWithoutConfig` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3968` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async dispatchPinnedVersion` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4693` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Calls:**
- `async dispatchPinnedVersion` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4560` | Self: 0.0% (0us) | Total: 0.1% (626us) | Samples: 0

**Calls:**
- `async publicCommandGrammarError` (1)

### `withLaunchedWithoutConfig`
`<project>/.claude/tools/aidlc.ts:2794` | Self: 0.0% (0us) | Total: 0.1% (581us) | Samples: 0

**Called by:**
- `runDelegateDev` (1)

**Calls:**
- `copyDataProperties` (1)

### `projectPathOverlapsMachineRoots`
`<project>/.claude/tools/aidlc-install-paths.ts:101` | Self: 0.0% (0us) | Total: 1.3% (7.5ms) | Samples: 0

**Called by:**
- `async projectMachineOverlapError` (1)

**Calls:**
- `map` (1)

### `runDelegateDev`
`<project>/.claude/tools/aidlc.ts:2800` | Self: 0.0% (0us) | Total: 94.0% (522.4ms) | Samples: 0

**Called by:**
- `async execute` (790)

**Calls:**
- `spawnSync` (790)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 0.5% (3.3ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `resolveActionFrom`
`<project>/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.1% (604us) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (535us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `internal:streams/add-abort-signal`
`internal:streams/add-abort-signal:2` | Self: 0.0% (0us) | Total: 0.1% (692us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 94.2% (523.5ms) | Samples: 0

**Called by:**
- `async main` (792)

**Calls:**
- `async withRoutePolicy` (792)

### `async publicCommandGrammarError`
`<project>/.claude/tools/aidlc.ts:4185` | Self: 0.0% (0us) | Total: 0.1% (626us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async publicCommandGrammarError` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.1% (610us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `markerRecord`
`<project>/.claude/tools/aidlc-runtime-paths.ts:337` | Self: 0.0% (0us) | Total: 0.0% (552us) | Samples: 0

**Called by:**
- `harnessIdentity` (1)

**Calls:**
- `parse` (1)

### `resolveEngine`
`<project>/.claude/tools/aidlc.ts:2365` | Self: 0.0% (0us) | Total: 0.1% (604us) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveAlias` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 0.7% (3.9ms) | Samples: 0

**Calls:**
- `anonymous` (6)

### `async main`
`<project>/.claude/tools/aidlc.ts:4546` | Self: 0.0% (0us) | Total: 0.1% (612us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `lifecycleVerb` (1)

### `routePinPolicy`
`<project>/.claude/tools/aidlc.ts:3854` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `launcherRouteUsesPin` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.1% (610us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/readable`
`internal:streams/readable:14` | Self: 0.0% (0us) | Total: 0.1% (596us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 0.7% (3.9ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `(module)`
`<project>/.claude/tools/aidlc-claude-turn-pending.ts:9` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Calls:**
- `bound join` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3549` | Self: 0.0% (0us) | Total: 94.1% (523.0ms) | Samples: 0

**Called by:**
- `async execute` (791)

**Calls:**
- `runDelegateDev` (790)
- `runDelegateDev` (1)

### `async dispatchPinnedVersion`
`<project>/.claude/tools/aidlc.ts:3924` | Self: 0.0% (0us) | Total: 0.1% (582us) | Samples: 0

**Called by:**
- `async dispatchPinnedVersion` (1)

**Calls:**
- `routePinPolicy` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 94.2% (523.5ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (792)

### `canonicalPolicyPath`
`<project>/.claude/tools/aidlc-install-paths.ts:74` | Self: 0.0% (0us) | Total: 1.3% (7.5ms) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `existsSync` (1)

### `bound join`
`[native code]` | Self: 0.0% (0us) | Total: 0.5% (3.1ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `join` (1)

### `async execute`
`<project>/.claude/tools/aidlc.ts:3635` | Self: 0.0% (0us) | Total: 94.1% (523.0ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (791)

**Calls:**
- `async execute` (791)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 0.7% (4.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (0us) | Total: 0.0% (552us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `harnessIdentity` (1)

### `harnessIdentity`
`<project>/.claude/tools/aidlc-runtime-paths.ts:366` | Self: 0.0% (0us) | Total: 0.0% (552us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `markerRecord` (1)

### `(module)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1430` | Self: 0.0% (0us) | Total: 0.1% (607us) | Samples: 0

**Calls:**
- `map` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.4% (2.7ms) | Samples: 0

**Calls:**
- `async main` (2)
- `async main` (1)
- `async main` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 0.9% (5.4ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.0% (535us) | Samples: 0

**Called by:**
- `refuseUnpinnedMajorSkew` (1)

**Calls:**
- `sort` (1)

### `ourFlagLimit`
`<project>/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.1% (604us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.5% (3.3ms) | Samples: 0

**Called by:**
- `anonymous` (5)

**Calls:**
- `anonymous` (5)

### `refuseUnpinnedMajorSkew`
`<project>/.claude/tools/aidlc.ts:3976` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `discoverProjectHarnesses` (1)
- `discoverProjectHarnesses` (1)

### `async withRoutePolicy`
`<project>/.claude/tools/aidlc.ts:4399` | Self: 0.0% (0us) | Total: 94.2% (523.5ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (792)

**Calls:**
- `async execute` (791)
- `async execute` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.1% (604us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `internal:fs/binding`
`internal:fs/binding:3` | Self: 0.0% (0us) | Total: 0.2% (1.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `@lazy` (1)

### `node:url`
`node:url:2` | Self: 0.0% (0us) | Total: 0.2% (1.4ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async main`
`<project>/.claude/tools/aidlc.ts:4698` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `refuseUnpinnedMajorSkew` (2)

### `async projectMachineOverlapError`
`<project>/.claude/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 1.3% (7.5ms) | Samples: 0

**Calls:**
- `projectPathOverlapsMachineRoots` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 97.2% | 539.9ms | `[native code]` |
| 1.3% | 7.5ms | `node:fs` |
| 0.6% | 3.8ms | `<project>/.claude/tools/aidlc.ts` |
| 0.2% | 1.4ms | `internal:url` |
| 0.1% | 679us | `node:crypto` |
| 0.1% | 660us | `node:child_process` |
| 0.1% | 610us | `internal:primordials` |
| 0.1% | 582us | `<project>/.claude/tools/aidlc-command.ts` |
