# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 37.5ms | 14 | 1.0ms | 66 |

**Top 10:** `internal:streams/operators` 26.7%, `(module)` 18.2%, `async withRoutePolicy` 12.0%, `defineProperty` 7.5%, `readFileSync` 4.1%, `localeCompare` 3.9%, `closeSync` 3.9%, `node:child_process` 3.8%, `renameSync` 3.6%, `ReadStream` 3.5%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 26.7% | 10.0ms | 26.7% | 10.0ms | `internal:streams/operators` | `internal:streams/operators:2` |
| 18.2% | 6.8ms | 18.2% | 6.8ms | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-workspace-manifest.ts:452` |
| 12.0% | 4.5ms | 12.0% | 4.5ms | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts` |
| 7.5% | 2.8ms | 7.5% | 2.8ms | `defineProperty` | `[native code]` |
| 4.1% | 1.5ms | 8.2% | 3.1ms | `readFileSync` | `[native code]` |
| 3.9% | 1.4ms | 3.9% | 1.4ms | `localeCompare` | `[native code]` |
| 3.9% | 1.4ms | 7.8% | 2.9ms | `closeSync` | `[native code]` |
| 3.8% | 1.4ms | 3.8% | 1.4ms | `node:child_process` | `node:child_process:10` |
| 3.6% | 1.3ms | 7.2% | 2.7ms | `renameSync` | `[native code]` |
| 3.5% | 1.3ms | 3.5% | 1.3ms | `ReadStream` | `internal:fs/streams` |
| 3.3% | 1.2ms | 3.3% | 1.2ms | `parse` | `[native code]` |
| 3.1% | 1.1ms | 100.0% | 37.7ms | `anonymous` | `[native code]` |
| 3.0% | 1.1ms | 3.0% | 1.1ms | `activeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts` |
| 2.8% | 1.0ms | 2.8% | 1.0ms | `replace` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 37.7ms | 3.1% | 1.1ms | `anonymous` | `[native code]` |
| 26.7% | 10.0ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 26.7% | 10.0ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 26.7% | 10.0ms | 26.7% | 10.0ms | `internal:streams/operators` | `internal:streams/operators:2` |
| 26.7% | 10.0ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 21.6% | 8.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:67` |
| 21.6% | 8.1ms | 0.0% | 0us | `async runHook` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2997` |
| 21.6% | 8.1ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:3057` |
| 21.6% | 8.1ms | 0.0% | 0us | `async runHookModule` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:3024` |
| 18.5% | 6.9ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:65` |
| 18.2% | 6.8ms | 18.2% | 6.8ms | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-workspace-manifest.ts:452` |
| 12.0% | 4.5ms | 12.0% | 4.5ms | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts` |
| 12.0% | 4.5ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4729` |
| 8.2% | 3.1ms | 4.1% | 1.5ms | `readFileSync` | `[native code]` |
| 7.8% | 2.9ms | 3.9% | 1.4ms | `closeSync` | `[native code]` |
| 7.5% | 2.8ms | 0.0% | 0us | `hideFromStack` | `internal:shared:19` |
| 7.5% | 2.8ms | 7.5% | 2.8ms | `defineProperty` | `[native code]` |
| 7.5% | 2.8ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 7.5% | 2.8ms | 0.0% | 0us | `internal:validators` | `internal:validators:76` |
| 7.2% | 2.7ms | 3.6% | 1.3ms | `renameSync` | `[native code]` |
| 4.1% | 1.5ms | 0.0% | 0us | `async fireSensors` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:144` |
| 4.1% | 1.5ms | 0.0% | 0us | `loadScopeMapping` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36268` |
| 4.1% | 1.5ms | 0.0% | 0us | `loadScopeMetadataAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36048` |
| 4.1% | 1.5ms | 0.0% | 0us | `resolveCeremony` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:39260` |
| 4.1% | 1.5ms | 0.0% | 0us | `loadScopeMetadata` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36209` |
| 3.9% | 1.4ms | 3.9% | 1.4ms | `localeCompare` | `[native code]` |
| 3.9% | 1.4ms | 0.0% | 0us | `sort` | `[native code]` |
| 3.9% | 1.4ms | 0.0% | 0us | `handleRouteOnly` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2234` |
| 3.9% | 1.4ms | 0.0% | 0us | `resolveNoun` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2330` |
| 3.9% | 1.4ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4731` |
| 3.9% | 1.4ms | 0.0% | 0us | `resolveHookPath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:1390` |
| 3.9% | 1.4ms | 0.0% | 0us | `ourFlagLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2581` |
| 3.9% | 1.4ms | 0.0% | 0us | `resolveActionFrom` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2688` |
| 3.9% | 1.4ms | 0.0% | 0us | `resolveEngine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2368` |
| 3.9% | 1.4ms | 0.0% | 0us | `discoverProjectHarnesses` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:417` |
| 3.9% | 1.4ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4523` |
| 3.9% | 1.4ms | 0.0% | 0us | `async fireSensors` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:171` |
| 3.9% | 1.4ms | 0.0% | 0us | `writeHookStatusFile` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:38213` |
| 3.8% | 1.4ms | 3.8% | 1.4ms | `node:child_process` | `node:child_process:10` |
| 3.6% | 1.3ms | 0.0% | 0us | `auditFilePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2254` |
| 3.6% | 1.3ms | 0.0% | 0us | `replaceAtomically` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-locks.ts:1926` |
| 3.6% | 1.3ms | 0.0% | 0us | `auditShardName` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2508` |
| 3.6% | 1.3ms | 0.0% | 0us | `async fireSensors` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:124` |
| 3.6% | 1.3ms | 0.0% | 0us | `writeFileAtomic` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-locks.ts:1953` |
| 3.6% | 1.3ms | 0.0% | 0us | `cloneIdentity` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2422` |
| 3.5% | 1.3ms | 0.0% | 0us | `(anonymous)` | `[native code]` |
| 3.5% | 1.3ms | 3.5% | 1.3ms | `ReadStream` | `internal:fs/streams` |
| 3.5% | 1.3ms | 0.0% | 0us | `async fireSensors` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:85` |
| 3.3% | 1.2ms | 0.0% | 0us | `loadGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-graph.ts:1444` |
| 3.3% | 1.2ms | 0.0% | 0us | `async fireSensors` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:191` |
| 3.3% | 1.2ms | 3.3% | 1.2ms | `parse` | `[native code]` |
| 3.3% | 1.2ms | 0.0% | 0us | `loadStageGraphAll` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:35932` |
| 3.3% | 1.2ms | 0.0% | 0us | `loadStageGraph` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:35909` |
| 3.1% | 1.1ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 3.1% | 1.1ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 3.1% | 1.1ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 3.1% | 1.1ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 3.0% | 1.1ms | 0.0% | 0us | `enterHookWorkflow` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:7518` |
| 3.0% | 1.1ms | 0.0% | 0us | `resolveWorkflowSelection` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:1871` |
| 3.0% | 1.1ms | 3.0% | 1.1ms | `activeIntent` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts` |
| 3.0% | 1.1ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:62` |
| 2.8% | 1.0ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:195` |
| 2.8% | 1.0ms | 0.0% | 0us | `dropDotenvNames` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:175` |
| 2.8% | 1.0ms | 2.8% | 1.0ms | `replace` | `[native code]` |
| 2.8% | 1.0ms | 0.0% | 0us | `isCompiledModuleUrl` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:429` |
| 2.8% | 1.0ms | 0.0% | 0us | `dotenvLoaded` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:140` |

## Function Details

### `internal:streams/operators`
`internal:streams/operators:2` | Self: 26.7% (10.0ms) | Total: 26.7% (10.0ms) | Samples: 1

**Called by:**
- `anonymous` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-workspace-manifest.ts:452` | Self: 18.2% (6.8ms) | Total: 18.2% (6.8ms) | Samples: 1

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts` | Self: 12.0% (4.5ms) | Total: 12.0% (4.5ms) | Samples: 1

**Called by:**
- `async main` (1)

### `defineProperty`
`[native code]` | Self: 7.5% (2.8ms) | Total: 7.5% (2.8ms) | Samples: 1

**Called by:**
- `hideFromStack` (1)

### `readFileSync`
`[native code]` | Self: 4.1% (1.5ms) | Total: 8.2% (3.1ms) | Samples: 1

**Called by:**
- `loadScopeMetadataAll` (1)
- `readFileSync` (1)

**Calls:**
- `readFileSync` (1)

### `localeCompare`
`[native code]` | Self: 3.9% (1.4ms) | Total: 3.9% (1.4ms) | Samples: 1

**Called by:**
- `sort` (1)

### `closeSync`
`[native code]` | Self: 3.9% (1.4ms) | Total: 7.8% (2.9ms) | Samples: 1

**Called by:**
- `writeHookStatusFile` (1)
- `closeSync` (1)

**Calls:**
- `closeSync` (1)

### `node:child_process`
`node:child_process:10` | Self: 3.8% (1.4ms) | Total: 3.8% (1.4ms) | Samples: 1

### `renameSync`
`[native code]` | Self: 3.6% (1.3ms) | Total: 7.2% (2.7ms) | Samples: 1

**Called by:**
- `renameSync` (1)
- `replaceAtomically` (1)

**Calls:**
- `renameSync` (1)

### `ReadStream`
`internal:fs/streams` | Self: 3.5% (1.3ms) | Total: 3.5% (1.3ms) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `parse`
`[native code]` | Self: 3.3% (1.2ms) | Total: 3.3% (1.2ms) | Samples: 1

**Called by:**
- `loadStageGraphAll` (1)

### `anonymous`
`[native code]` | Self: 3.1% (1.1ms) | Total: 100.0% (37.7ms) | Samples: 1

**Called by:**
- `node:fs` (1)
- `node:crypto` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `node:stream` (1)
- `node:zlib` (1)
- `internal:stream` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/operators` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:validators` (1)
- `node:stream` (1)
- `internal:stream` (1)
- `internal:streams/lazy_transform` (1)

### `activeIntent`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts` | Self: 3.0% (1.1ms) | Total: 3.0% (1.1ms) | Samples: 1

**Called by:**
- `resolveWorkflowSelection` (1)

### `replace`
`[native code]` | Self: 2.8% (1.0ms) | Total: 2.8% (1.0ms) | Samples: 1

**Called by:**
- `isCompiledModuleUrl` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 3.1% (1.1ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:62` | Self: 0.0% (0us) | Total: 3.0% (1.1ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `enterHookWorkflow` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:67` | Self: 0.0% (0us) | Total: 21.6% (8.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (6)

**Calls:**
- `async run` (5)
- `async run` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:3024` | Self: 0.0% (0us) | Total: 21.6% (8.1ms) | Samples: 0

**Called by:**
- `async runHookModule` (6)

**Calls:**
- `async run` (6)

### `resolveWorkflowSelection`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:1871` | Self: 0.0% (0us) | Total: 3.0% (1.1ms) | Samples: 0

**Called by:**
- `enterHookWorkflow` (1)

**Calls:**
- `activeIntent` (1)

### `writeFileAtomic`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-locks.ts:1953` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `cloneIdentity` (1)

**Calls:**
- `replaceAtomically` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 26.7% (10.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 26.7% (10.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `dropDotenvNames`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:175` | Self: 0.0% (0us) | Total: 2.8% (1.0ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `dotenvLoaded` (1)

### `async runHook`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2997` | Self: 0.0% (0us) | Total: 21.6% (8.1ms) | Samples: 0

**Calls:**
- `async runHookModule` (6)

### `handleRouteOnly`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2234` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `resolveNoun` (1)

**Calls:**
- `resolveHookPath` (1)

### `async fireSensors`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:124` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `auditFilePath` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:65` | Self: 0.0% (0us) | Total: 18.5% (6.9ms) | Samples: 0

**Called by:**
- `async run` (5)

**Calls:**
- `async fireSensors` (1)
- `async fireSensors` (1)
- `async fireSensors` (1)
- `async fireSensors` (1)
- `async fireSensors` (1)

### `auditShardName`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2508` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `cloneIdentity` (1)

### `resolveHookPath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:1390` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `handleRouteOnly` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 7.5% (2.8ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `ourFlagLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `resolveActionFrom`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 3.1% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `discoverProjectHarnesses`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `resolveHookPath` (1)

**Calls:**
- `sort` (1)

### `loadScopeMapping`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 4.1% (1.5ms) | Samples: 0

**Called by:**
- `resolveCeremony` (1)

**Calls:**
- `loadScopeMetadata` (1)

### `enterHookWorkflow`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:7518` | Self: 0.0% (0us) | Total: 3.0% (1.1ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `loadScopeMetadata`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36209` | Self: 0.0% (0us) | Total: 4.1% (1.5ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `loadScopeMetadataAll` (1)

### `loadGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-graph.ts:1444` | Self: 0.0% (0us) | Total: 3.3% (1.2ms) | Samples: 0

**Called by:**
- `async fireSensors` (1)

**Calls:**
- `loadStageGraph` (1)

### `hideFromStack`
`internal:shared:19` | Self: 0.0% (0us) | Total: 7.5% (2.8ms) | Samples: 0

**Called by:**
- `internal:validators` (1)

**Calls:**
- `defineProperty` (1)

### `loadScopeMetadataAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:36048` | Self: 0.0% (0us) | Total: 4.1% (1.5ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `readFileSync` (1)

### `replaceAtomically`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-locks.ts:1926` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `writeFileAtomic` (1)

**Calls:**
- `renameSync` (1)

### `writeHookStatusFile`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:38213` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `async fireSensors` (1)

**Calls:**
- `closeSync` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Calls:**
- `async main` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 3.1% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `localeCompare` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:195` | Self: 0.0% (0us) | Total: 2.8% (1.0ms) | Samples: 0

**Calls:**
- `dropDotenvNames` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `async runHookModule`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:3057` | Self: 0.0% (0us) | Total: 21.6% (8.1ms) | Samples: 0

**Called by:**
- `async runHook` (6)

**Calls:**
- `async runHookModule` (6)

### `async fireSensors`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:171` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `writeHookStatusFile` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 12.0% (4.5ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `resolveEngine`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2368` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveNoun` (1)

### `loadStageGraphAll`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 3.3% (1.2ms) | Samples: 0

**Called by:**
- `loadStageGraph` (1)

**Calls:**
- `parse` (1)

### `auditFilePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `async fireSensors` (1)

**Calls:**
- `auditShardName` (1)

### `async fireSensors`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:85` | Self: 0.0% (0us) | Total: 3.5% (1.3ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `(anonymous)` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (0us) | Total: 3.5% (1.3ms) | Samples: 0

**Called by:**
- `async fireSensors` (1)

**Calls:**
- `ReadStream` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 3.1% (1.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:validators`
`internal:validators:76` | Self: 0.0% (0us) | Total: 7.5% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `hideFromStack` (1)

### `resolveNoun`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts:2330` | Self: 0.0% (0us) | Total: 3.9% (1.4ms) | Samples: 0

**Called by:**
- `resolveEngine` (1)

**Calls:**
- `handleRouteOnly` (1)

### `async fireSensors`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:191` | Self: 0.0% (0us) | Total: 3.3% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `loadGraph` (1)

### `isCompiledModuleUrl`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:429` | Self: 0.0% (0us) | Total: 2.8% (1.0ms) | Samples: 0

**Called by:**
- `dotenvLoaded` (1)

**Calls:**
- `replace` (1)

### `cloneIdentity`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts:2422` | Self: 0.0% (0us) | Total: 3.6% (1.3ms) | Samples: 0

**Called by:**
- `auditShardName` (1)

**Calls:**
- `writeFileAtomic` (1)

### `resolveCeremony`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:39260` | Self: 0.0% (0us) | Total: 4.1% (1.5ms) | Samples: 0

**Called by:**
- `async fireSensors` (1)

**Calls:**
- `loadScopeMapping` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 26.7% (10.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `loadStageGraph`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-lib.ts:35909` | Self: 0.0% (0us) | Total: 3.3% (1.2ms) | Samples: 0

**Called by:**
- `loadGraph` (1)

**Calls:**
- `loadStageGraphAll` (1)

### `dotenvLoaded`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-runtime-paths.ts:140` | Self: 0.0% (0us) | Total: 2.8% (1.0ms) | Samples: 0

**Called by:**
- `dropDotenvNames` (1)

**Calls:**
- `isCompiledModuleUrl` (1)

### `async fireSensors`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/hooks/aidlc-run-sensors.ts:144` | Self: 0.0% (0us) | Total: 4.1% (1.5ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `resolveCeremony` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 32.4% | 12.1ms | `[native code]` |
| 26.7% | 10.0ms | `internal:streams/operators` |
| 18.2% | 6.8ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-workspace-manifest.ts` |
| 12.0% | 4.5ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc.ts` |
| 3.8% | 1.4ms | `node:child_process` |
| 3.5% | 1.3ms | `internal:fs/streams` |
| 3.0% | 1.1ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-run-sensors-1798575710769/.claude/tools/aidlc-record-core.ts` |
