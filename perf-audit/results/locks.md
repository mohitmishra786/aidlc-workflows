# Locks, atomic writes, git metadata, and filesystem microbenchmarks

Generated: 2026-12-29T20:19:06.391Z — Bun 1.5.0, darwin/arm64, APFS local volume.

## In-process (dist/claude tools)

| Operation | Iterations | Failures | Total ms | ops/s | Mean ms | p50 ms | p95 ms | Max ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| acquireAuditLock + releaseAuditLock | 200 | 0 | 319.91 | 625.2 | 1.5984 | 1.5652 | 1.8175 | 5.0948 |
| writeFileAtomic 1 KiB | 200 | 0 | 20.46 | 9776.1 | 0.1022 | 0.0993 | 0.117 | 0.1263 |
| writeFileAtomic 64 KiB | 100 | 0 | 10.93 | 9149 | 0.1092 | 0.1028 | 0.1274 | 0.1391 |
| writeFileAtomic 1 MiB | 30 | 0 | 15.73 | 1907.4 | 0.5241 | 0.4362 | 1.036 | 1.0733 |
| writeBufferAtomic 64 KiB | 100 | 0 | 17.58 | 5689.3 | 0.1757 | 0.1108 | 0.289 | 2.0506 |
| fs.writeFileSync 1 KiB (baseline) | 200 | 0 | 3.02 | 66310.2 | 0.015 | 0.0145 | 0.0183 | 0.0243 |
| fs.readFileSync 1 KiB (baseline) | 200 | 0 | 1.73 | 115398.5 | 0.0086 | 0.0084 | 0.0097 | 0.0159 |
| activeSpace | 1000 | 0 | 10.59 | 94431.3 | 0.0105 | 0.0101 | 0.011 | 0.2325 |
| intentsDir | 1000 | 0 | 10.56 | 94717.5 | 0.0103 | 0.0102 | 0.0107 | 0.0211 |
| spaceRecordRoot | 1000 | 0 | 10.22 | 97818.2 | 0.0102 | 0.01 | 0.0106 | 0.022 |
| listIntentDirs | 200 | 0 | 5.43 | 36854.5 | 0.0271 | 0.0247 | 0.0406 | 0.0455 |
| gitMetadataDirectory (no .git) | 500 | 0 | 1.04 | 479214.1 | 0.0021 | 0.0012 | 0.005 | 0.0172 |
| mainCheckoutOfWorktree (no .git) | 500 | 0 | 0.69 | 719683.3 | 0.0014 | 0.0011 | 0.0021 | 0.023 |
| gitMetadataDirectory (git repo) | 500 | 0 | 0.98 | 509640.9 | 0.0019 | 0.0019 | 0.0021 | 0.0045 |
| gitCommonDirectory + mainCheckoutOfWorktree (git repo) | 500 | 0 | 3.28 | 152652.4 | 0.0065 | 0.0062 | 0.0075 | 0.0189 |

## External git subprocess (spawnSync via /usr/bin/time)

| Command | n | p50 ms | p95 ms | max ms | Max RSS KiB | Status |
|---|---:|---:|---:|---:|---:|---|
| git rev-parse --git-dir (git repo) | 30 | 3.6 | 4.1 | 10.4 | 7264 | 0 |
| git rev-parse --git-dir (no repo) | 30 | 3.6 | 3.9 | 3.9 | 7296 | 0 |
| git --version | 20 | 3.4 | 3.7 | 3.8 | 6848 |  |

## `next` directive with and without `.git`

| Fixture | n | p50 ms | p95 ms | max ms | Output bytes | Status |
|---|---:|---:|---:|---:|---:|---|
| no .git | 12 | 130 | 140.9 | 140.9 | 18565 | 0 |
| git repo | 12 | 129 | 147.6 | 147.6 | 18565 | 0 |

