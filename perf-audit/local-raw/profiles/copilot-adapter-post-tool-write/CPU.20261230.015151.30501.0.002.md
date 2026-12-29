# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 99.0ms | 65 | 1.0ms | 25 |

**Top 10:** `spawnSync` 74.5%, `anonymous` 12.1%, `async run` 10.5%, `makeGetter` 1.5%, `lstatSync` 1.2%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 74.5% | 73.8ms | 74.5% | 73.8ms | `spawnSync` | `[native code]` |
| 12.1% | 12.0ms | 49.3% | 48.8ms | `anonymous` | `[native code]` |
| 10.5% | 10.4ms | 10.5% | 10.4ms | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts` |
| 1.5% | 1.5ms | 1.5% | 1.5ms | `makeGetter` | `internal:streams/lazy_transform` |
| 1.2% | 1.2ms | 2.4% | 2.4ms | `lstatSync` | `[native code]` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 86.3% | 85.4ms | 0.0% | 0us | `(module)` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2943` |
| 75.8% | 75.0ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2936` |
| 74.5% | 73.8ms | 74.5% | 73.8ms | `spawnSync` | `[native code]` |
| 74.5% | 73.8ms | 0.0% | 0us | `runCoreWithStderr` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:498` |
| 74.5% | 73.8ms | 0.0% | 0us | `runCore` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:471` |
| 49.3% | 48.8ms | 12.1% | 12.0ms | `anonymous` | `[native code]` |
| 38.6% | 38.2ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2723` |
| 35.9% | 35.5ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2725` |
| 10.5% | 10.4ms | 10.5% | 10.4ms | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts` |
| 9.2% | 9.1ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 9.2% | 9.1ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 9.2% | 9.1ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 4.3% | 4.3ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 2.8% | 2.8ms | 0.0% | 0us | `internal:validators` | `internal:validators:2` |
| 2.8% | 2.8ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 2.8% | 2.8ms | 0.0% | 0us | `internal:streams/legacy` | `internal:streams/legacy:2` |
| 2.8% | 2.8ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 2.8% | 2.8ms | 0.0% | 0us | `node:events` | `node:events:10` |
| 2.8% | 2.8ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 2.4% | 2.4ms | 1.2% | 1.2ms | `lstatSync` | `[native code]` |
| 1.5% | 1.5ms | 1.5% | 1.5ms | `makeGetter` | `internal:streams/lazy_transform` |
| 1.5% | 1.5ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:26` |
| 1.2% | 1.2ms | 0.0% | 0us | `async run` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:466` |
| 1.2% | 1.2ms | 0.0% | 0us | `workspaceEnginePath` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/tools/aidlc-runtime-paths.ts:1636` |
| 1.2% | 1.2ms | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/tools/aidlc-runtime-paths.ts:1590` |

## Function Details

### `spawnSync`
`[native code]` | Self: 74.5% (73.8ms) | Total: 74.5% (73.8ms) | Samples: 60

**Called by:**
- `runCoreWithStderr` (60)

### `anonymous`
`[native code]` | Self: 12.1% (12.0ms) | Total: 49.3% (48.8ms) | Samples: 2

**Called by:**
- `node:crypto` (2)
- `internal:streams/legacy` (1)
- `node:events` (1)
- `internal:validators` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `node:stream` (1)
- `node:zlib` (1)
- `internal:stream` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/lazy_transform` (1)
- `internal:streams/legacy` (1)
- `node:events` (1)
- `internal:validators` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `node:stream` (1)
- `internal:stream` (1)
- `internal:streams/lazy_transform` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts` | Self: 10.5% (10.4ms) | Total: 10.5% (10.4ms) | Samples: 1

**Called by:**
- `(module)` (1)

### `makeGetter`
`internal:streams/lazy_transform` | Self: 1.5% (1.5ms) | Total: 1.5% (1.5ms) | Samples: 1

**Called by:**
- `internal:streams/lazy_transform` (1)

### `lstatSync`
`[native code]` | Self: 1.2% (1.2ms) | Total: 2.4% (2.4ms) | Samples: 1

**Called by:**
- `ensureWorkspaceEngineFolder` (1)
- `lstatSync` (1)

**Calls:**
- `lstatSync` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:26` | Self: 0.0% (0us) | Total: 1.5% (1.5ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `makeGetter` (1)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 9.2% (9.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `(module)`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2943` | Self: 0.0% (0us) | Total: 86.3% (85.4ms) | Samples: 0

**Calls:**
- `async run` (61)
- `async run` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:466` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2936` | Self: 0.0% (0us) | Total: 75.8% (75.0ms) | Samples: 0

**Called by:**
- `(module)` (61)

**Calls:**
- `async run` (31)
- `async run` (29)
- `async run` (1)

### `internal:validators`
`internal:validators:2` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `runCore`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:471` | Self: 0.0% (0us) | Total: 74.5% (73.8ms) | Samples: 0

**Called by:**
- `async run` (31)
- `async run` (29)

**Calls:**
- `runCoreWithStderr` (60)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 9.2% (9.1ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/legacy`
`internal:streams/legacy:2` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `runCoreWithStderr`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:498` | Self: 0.0% (0us) | Total: 74.5% (73.8ms) | Samples: 0

**Called by:**
- `runCore` (60)

**Calls:**
- `spawnSync` (60)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:events`
`node:events:10` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 4.3% (4.3ms) | Samples: 0

**Calls:**
- `anonymous` (2)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 2.8% (2.8ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `workspaceEnginePath`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `async run` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)

### `ensureWorkspaceEngineFolder`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/tools/aidlc-runtime-paths.ts:1590` | Self: 0.0% (0us) | Total: 1.2% (1.2ms) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `lstatSync` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 9.2% (9.1ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2725` | Self: 0.0% (0us) | Total: 35.9% (35.5ms) | Samples: 0

**Called by:**
- `async run` (29)

**Calls:**
- `runCore` (29)

### `async run`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts:2723` | Self: 0.0% (0us) | Total: 38.6% (38.2ms) | Samples: 0

**Called by:**
- `async run` (31)

**Calls:**
- `runCore` (31)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 87.9% | 87.0ms | `[native code]` |
| 10.5% | 10.4ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-copilot-post-tool-1798575711513/.aidlc/hooks/aidlc-copilot-adapter.ts` |
| 1.5% | 1.5ms | `internal:streams/lazy_transform` |
