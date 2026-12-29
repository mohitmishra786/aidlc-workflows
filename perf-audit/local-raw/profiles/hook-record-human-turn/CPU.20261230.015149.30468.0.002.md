# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 12.6ms | 5 | 1.0ms | 21 |

**Top 10:** `async withRoutePolicy` 30.5%, `anonymous` 21.3%, `resolveAlias` 20.9%, `getGetter` 18.2%, `lifecycleVerb` 8.9%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 30.5% | 3.8ms | 30.5% | 3.8ms | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 21.3% | 2.6ms | 100.0% | 18.8ms | `anonymous` | `[native code]` |
| 20.9% | 2.6ms | 20.9% | 2.6ms | `resolveAlias` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 18.2% | 2.3ms | 18.2% | 2.3ms | `getGetter` | `internal:primordials` |
| 8.9% | 1.1ms | 8.9% | 1.1ms | `lifecycleVerb` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 100.0% | 18.8ms | 21.3% | 2.6ms | `anonymous` | `[native code]` |
| 30.5% | 3.8ms | 30.5% | 3.8ms | `async withRoutePolicy` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 30.5% | 3.8ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4729` |
| 29.9% | 3.7ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4731` |
| 21.3% | 2.6ms | 0.0% | 0us | `node:fs` | `node:fs:8` |
| 20.9% | 2.6ms | 0.0% | 0us | `ourFlagLimit` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2581` |
| 20.9% | 2.6ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4523` |
| 20.9% | 2.6ms | 0.0% | 0us | `resolveEngine` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2365` |
| 20.9% | 2.6ms | 20.9% | 2.6ms | `resolveAlias` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 20.9% | 2.6ms | 0.0% | 0us | `resolveActionFrom` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2688` |
| 18.2% | 2.3ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 18.2% | 2.3ms | 18.2% | 2.3ms | `getGetter` | `internal:primordials` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:primordials` | `internal:primordials:74` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 18.2% | 2.3ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 8.9% | 1.1ms | 8.9% | 1.1ms | `lifecycleVerb` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 8.9% | 1.1ms | 0.0% | 0us | `async main` | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4546` |

## Function Details

### `async withRoutePolicy`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` | Self: 30.5% (3.8ms) | Total: 30.5% (3.8ms) | Samples: 1

**Called by:**
- `async main` (1)

### `anonymous`
`[native code]` | Self: 21.3% (2.6ms) | Total: 100.0% (18.8ms) | Samples: 1

**Called by:**
- `node:fs` (1)
- `node:crypto` (1)
- `internal:streams/destroy` (1)
- `internal:streams/readable` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:errors` (1)
- `internal:streams/lazy_transform` (1)

**Calls:**
- `internal:streams/destroy` (1)
- `internal:primordials` (1)
- `internal:streams/readable` (1)
- `internal:streams/duplex` (1)
- `internal:streams/transform` (1)
- `internal:errors` (1)
- `internal:streams/lazy_transform` (1)

### `resolveAlias`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` | Self: 20.9% (2.6ms) | Total: 20.9% (2.6ms) | Samples: 1

**Called by:**
- `resolveEngine` (1)

### `getGetter`
`internal:primordials` | Self: 18.2% (2.3ms) | Total: 18.2% (2.3ms) | Samples: 1

**Called by:**
- `internal:primordials` (1)

### `lifecycleVerb`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` | Self: 8.9% (1.1ms) | Total: 8.9% (1.1ms) | Samples: 1

**Called by:**
- `async main` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `ourFlagLimit`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2581` | Self: 0.0% (0us) | Total: 20.9% (2.6ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveActionFrom` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4523` | Self: 0.0% (0us) | Total: 20.9% (2.6ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `ourFlagLimit` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4729` | Self: 0.0% (0us) | Total: 30.5% (3.8ms) | Samples: 0

**Calls:**
- `async withRoutePolicy` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4731` | Self: 0.0% (0us) | Total: 29.9% (3.7ms) | Samples: 0

**Calls:**
- `async main` (1)
- `async main` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `node:fs`
`node:fs:8` | Self: 0.0% (0us) | Total: 21.3% (2.6ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `internal:primordials`
`internal:primordials:74` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `getGetter` (1)

### `resolveEngine`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2365` | Self: 0.0% (0us) | Total: 20.9% (2.6ms) | Samples: 0

**Called by:**
- `resolveActionFrom` (1)

**Calls:**
- `resolveAlias` (1)

### `async main`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:4546` | Self: 0.0% (0us) | Total: 8.9% (1.1ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `lifecycleVerb` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 18.2% (2.3ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `resolveActionFrom`
`/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts:2688` | Self: 0.0% (0us) | Total: 20.9% (2.6ms) | Samples: 0

**Called by:**
- `ourFlagLimit` (1)

**Calls:**
- `resolveEngine` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 60.4% | 7.6ms | `/Users/chessman/Projects/Github/aidlc-workflows/perf-audit/local-raw/fixtures/work/profile-hook-human-turn-1798575709310/.claude/tools/aidlc.ts` |
| 21.3% | 2.6ms | `[native code]` |
| 18.2% | 2.3ms | `internal:primordials` |
