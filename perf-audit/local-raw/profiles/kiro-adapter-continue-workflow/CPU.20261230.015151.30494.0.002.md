# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 201.1ms | 138 | 1.0ms | 34 |

**Top 10:** `spawnSync` 81.5%, `anonymous` 12.6%, `getGetter` 2.0%, `some` 1.4%, `dotenvLoaded` 1.0%, `fromEntries` 0.7%, `test` 0.5%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 81.5% | 164.1ms | 81.5% | 164.1ms | `spawnSync` | `[native code]` |
| 12.6% | 25.3ms | 39.5% | 79.6ms | `anonymous` | `[native code]` |
| 2.0% | 4.1ms | 2.0% | 4.1ms | `getGetter` | `internal:primordials` |
| 1.4% | 2.8ms | 1.4% | 2.8ms | `some` | `[native code]` |
| 1.0% | 2.0ms | 1.0% | 2.0ms | `dotenvLoaded` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts` |
| 0.7% | 1.4ms | 0.7% | 1.4ms | `fromEntries` | `[native code]` |
| 0.5% | 1.1ms | 0.5% | 1.1ms | `test` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 94.2% | 189.4ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1423` |
| 94.2% | 189.4ms | 0.0% | 0us | `async runAdapter` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:3157` |
| 81.5% | 164.1ms | 0.0% | 0us | `runCore` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1346` |
| 81.5% | 164.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1401` |
| 81.5% | 164.1ms | 81.5% | 164.1ms | `spawnSync` | `[native code]` |
| 39.5% | 79.6ms | 12.6% | 25.3ms | `anonymous` | `[native code]` |
| 12.6% | 25.3ms | 0.0% | 0us | `get ReadStream` | `node:fs:638` |
| 12.6% | 25.3ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 12.6% | 25.3ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:329` |
| 12.6% | 25.3ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 2.0% | 4.1ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:primordials` | `internal:primordials:74` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 2.0% | 4.1ms | 2.0% | 4.1ms | `getGetter` | `internal:primordials` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 2.0% | 4.1ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 1.4% | 2.8ms | 1.4% | 2.8ms | `some` | `[native code]` |
| 1.4% | 2.8ms | 0.0% | 0us | `async projectMachineOverlapError` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4308` |
| 1.0% | 2.0ms | 1.0% | 2.0ms | `dotenvLoaded` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts` |
| 1.0% | 2.0ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts:195` |
| 1.0% | 2.0ms | 0.0% | 0us | `dropDotenvNames` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts:175` |
| 0.7% | 1.4ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4729` |
| 0.7% | 1.4ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4403` |
| 0.7% | 1.4ms | 0.0% | 0us | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4394` |
| 0.7% | 1.4ms | 0.7% | 1.4ms | `fromEntries` | `[native code]` |
| 0.5% | 1.1ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4523` |
| 0.5% | 1.1ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4731` |
| 0.5% | 1.1ms | 0.0% | 0us | `resolveActionFrom` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2688` |
| 0.5% | 1.1ms | 0.0% | 0us | `ourFlagLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2581` |
| 0.5% | 1.1ms | 0.5% | 1.1ms | `test` | `[native code]` |
| 0.5% | 1.1ms | 0.0% | 0us | `handleRouteOnly` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2245` |

## Function Details

### `spawnSync`
`[native code]` | Self: 81.5% (164.1ms) | Total: 81.5% (164.1ms) | Samples: 132

**Called by:**
- `runCore` (132)

### `anonymous`
`[native code]` | Self: 12.6% (25.3ms) | Total: 39.5% (79.6ms) | Samples: 1

**Called by:**
- `node:crypto` (1)
- `internal:streams/destroy` (1)
- `internal:fs/streams` (1)
- `internal:streams/readable` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `get ReadStream` (1)
- `internal:errors` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:fs/streams` (1)
- `internal:streams/destroy` (1)
- `internal:primordials` (1)
- `internal:streams/readable` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:errors` (1)
- `internal:streams/lazy_transform` (1)

### `getGetter`
`internal:primordials` | Self: 2.0% (4.1ms) | Total: 2.0% (4.1ms) | Samples: 1

**Called by:**
- `internal:primordials` (1)

### `some`
`[native code]` | Self: 1.4% (2.8ms) | Total: 1.4% (2.8ms) | Samples: 1

**Called by:**
- `async projectMachineOverlapError` (1)

### `dotenvLoaded`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts` | Self: 1.0% (2.0ms) | Total: 1.0% (2.0ms) | Samples: 1

**Called by:**
- `dropDotenvNames` (1)

### `fromEntries`
`[native code]` | Self: 0.7% (1.4ms) | Total: 0.7% (1.4ms) | Samples: 1

**Called by:**
- `async withRoutePolicy` (1)

### `test`
`[native code]` | Self: 0.5% (1.1ms) | Total: 0.5% (1.1ms) | Samples: 1

**Called by:**
- `handleRouteOnly` (1)

### `dropDotenvNames`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 1.0% (2.0ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `internal:primordials`
`internal:primordials:74` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `getGetter` (1)

### `runCore`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1346` | Self: 0.0% (0us) | Total: 81.5% (164.1ms) | Samples: 0

**Called by:**
- `async run` (132)

**Calls:**
- `spawnSync` (132)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 0.7% (1.4ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 0.5% (1.1ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 0.5% (1.1ms) | Samples: 0

**Calls:**
- `async main` (1)

### `async runAdapter`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:3157` | Self: 0.0% (0us) | Total: 94.2% (189.4ms) | Samples: 0

**Calls:**
- `async run` (133)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1401` | Self: 0.0% (0us) | Total: 81.5% (164.1ms) | Samples: 0

**Called by:**
- `async run` (132)

**Calls:**
- `runCore` (132)

### `resolveActionFrom`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 0.5% (1.1ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `handleRouteOnly` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 12.6% (25.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `get ReadStream` (1)

### `ourFlagLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 0.5% (1.1ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4403` | Self: 0.0% (0us) | Total: 0.7% (1.4ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async withRoutePolicy` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:329` | Self: 0.0% (0us) | Total: 12.6% (25.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `(anonymous)` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async projectMachineOverlapError`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4308` | Self: 0.0% (0us) | Total: 1.4% (2.8ms) | Samples: 0

**Calls:**
- `some` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/hooks/aidlc-kiro-adapter.ts:1423` | Self: 0.0% (0us) | Total: 94.2% (189.4ms) | Samples: 0

**Called by:**
- `async runAdapter` (133)

**Calls:**
- `async run` (132)
- `async run` (1)

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:4394` | Self: 0.0% (0us) | Total: 0.7% (1.4ms) | Samples: 0

**Called by:**
- `async withRoutePolicy` (1)

**Calls:**
- `fromEntries` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 12.6% (25.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 2.0% (4.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `get ReadStream`
`node:fs:638` | Self: 0.0% (0us) | Total: 12.6% (25.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `anonymous` (1)

### `handleRouteOnly`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc.ts:2245` | Self: 0.0% (0us) | Total: 0.5% (1.1ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `test` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 1.0% (2.0ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 96.9% | 194.9ms | `[native code]` |
| 2.0% | 4.1ms | `internal:primordials` |
| 1.0% | 2.0ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-kiro-continue-1798575711093/.kiro/tools/aidlc-runtime-paths.ts` |
