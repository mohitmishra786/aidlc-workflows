# CPU Profile

| Duration | Samples | Interval | Functions |
|----------|---------|----------|----------|
| 956.8ms | 1009 | 500us | 539 |

**Top 10:** `spawnSync` 65.1%, `fileURLToPath` 8.6%, `anonymous` 4.9%, `(module)` 2.5%, `async collectDoctorReport` 1.8%, `parse` 0.8%, `set` 0.8%, `readFileSync` 0.6%, `node:path` 0.5%, `validateScope` 0.4%

## Hot Functions (Self Time)

| Self% | Self | Total% | Total | Function | Location |
|------:|-----:|-------:|------:|----------|----------|
| 65.1% | 623.2ms | 65.1% | 623.2ms | `spawnSync` | `[native code]` |
| 8.6% | 82.5ms | 8.6% | 82.5ms | `fileURLToPath` | `[native code]` |
| 4.9% | 47.6ms | 15.2% | 146.3ms | `anonymous` | `[native code]` |
| 2.5% | 24.0ms | 2.5% | 24.0ms | `(module)` | `<project>/.claude/tools/aidlc-pdf.ts:24` |
| 1.8% | 18.1ms | 1.8% | 18.1ms | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.8% | 8.4ms | 0.8% | 8.4ms | `parse` | `[native code]` |
| 0.8% | 7.8ms | 0.8% | 7.8ms | `set` | `[native code]` |
| 0.6% | 6.0ms | 1.2% | 12.1ms | `readFileSync` | `[native code]` |
| 0.5% | 5.1ms | 0.5% | 5.1ms | `node:path` | `node:path:9` |
| 0.4% | 4.5ms | 0.4% | 4.5ms | `validateScope` | `<project>/.claude/tools/aidlc-graph.ts:1813` |
| 0.4% | 4.1ms | 0.4% | 4.1ms | `instructionStates` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.3% | 3.0ms | 0.3% | 3.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.3% | 2.9ms | 0.3% | 2.9ms | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7614` |
| 0.2% | 2.7ms | 0.2% | 2.7ms | `doctorParkedAttempts` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.2% | 2.6ms | 0.2% | 2.6ms | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.2% | 2.6ms | 0.2% | 2.6ms | `existsSync` | `[native code]` |
| 0.2% | 2.2ms | 0.2% | 2.2ms | `/^inputs:\s*(.+?)\s*$/m` | `[native code]` |
| 0.2% | 2.1ms | 0.2% | 2.1ms | `rmSync` | `[native code]` |
| 0.2% | 2.1ms | 0.2% | 2.1ms | `/^\s+([a-z_]+):\s*(.+?)\s*$/` | `[native code]` |
| 0.2% | 2.0ms | 0.5% | 5.2ms | `match` | `[native code]` |
| 0.2% | 2.0ms | 0.2% | 2.0ms | `split` | `[native code]` |
| 0.2% | 2.0ms | 0.2% | 2.0ms | `stageEnabledBySelection` | `<project>/.claude/tools/aidlc-lib.ts:1410` |
| 0.2% | 1.9ms | 0.2% | 1.9ms | `parseInlineDepsList` | `<project>/.claude/tools/aidlc-unit-dag.ts:106` |
| 0.1% | 1.8ms | 0.1% | 1.8ms | `Set` | `[native code]` |
| 0.1% | 1.8ms | 0.2% | 2.5ms | `test` | `[native code]` |
| 0.1% | 1.8ms | 0.1% | 1.8ms | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.1% | 1.8ms | 2.5% | 24.0ms | `filter` | `[native code]` |
| 0.1% | 1.7ms | 0.3% | 3.5ms | `readdirSync` | `[native code]` |
| 0.1% | 1.7ms | 0.1% | 1.7ms | `(anonymous)` | `<project>/.claude/tools/aidlc-unit-dag.ts` |
| 0.1% | 1.7ms | 0.1% | 1.7ms | `normalizePath` | `bun:ffi` |
| 0.1% | 1.7ms | 0.5% | 5.3ms | `scalarField` | `<project>/.claude/tools/aidlc-lib.ts:36582` |
| 0.1% | 1.6ms | 0.1% | 1.6ms | `linuxProcessGeneration` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `probeActiveDirective` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1588` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:84` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `copyDataProperties` | `[native code]` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `validateStageFrontmatter` | `<project>/.claude/tools/aidlc-stage-schema.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `replace` | `[native code]` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1511` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `hostLine` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^support_agents:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^## Rules every agent follows[ \t]*$/m` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `vscodeWorkspaceRequestCapDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.1% | 976us | 0.1% | 976us | `parseArgs` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 966us | 0.1% | 966us | `parseRuleHeadings` | `<project>/.claude/tools/aidlc-graph.ts:1145` |
| 0.0% | 955us | 0.0% | 955us | `knownPluginNames` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 911us | 0.0% | 911us | `agentRulesSection` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 896us | 0.0% | 896us | `activeMemoryCopyDir` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 796us | 0.0% | 796us | `normalizeSpawnArguments` | `node:child_process:472` |
| 0.0% | 782us | 0.0% | 782us | `(anonymous)` | `<project>/.claude/tools/aidlc-source-file-record.ts` |
| 0.0% | 770us | 0.0% | 770us | `(anonymous)` | `<project>/.claude/tools/aidlc-executable-path.ts:43` |
| 0.0% | 754us | 0.0% | 754us | `noteQuestionRow` | `<project>/.claude/tools/aidlc-questions.ts` |
| 0.0% | 748us | 0.0% | 748us | `streamConstruct` | `internal:fs/streams` |
| 0.0% | 745us | 0.0% | 745us | `releasedHarnessData` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 740us | 0.0% | 740us | `walkWorkspaceSource` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 735us | 0.1% | 1.4ms | `realpathSync` | `[native code]` |
| 0.0% | 731us | 0.0% | 731us | `rawFingerprintForm` | `<project>/.claude/tools/aidlc-review-manifest.ts` |
| 0.0% | 727us | 0.0% | 727us | `copyLaunchPreloadRow` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 723us | 0.0% | 723us | `/\bbun\s+[^\n]*(?:aidlc\|\.ts)/` | `[native code]` |
| 0.0% | 723us | 0.0% | 723us | `replaceAll` | `[native code]` |
| 0.0% | 717us | 0.0% | 717us | `(anonymous)` | `internal:streams/readable` |
| 0.0% | 706us | 0.0% | 706us | `/^scopes:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` | `[native code]` |
| 0.0% | 701us | 0.0% | 701us | `parseActiveDirectiveOutOfDate` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 698us | 0.0% | 698us | `walk` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 697us | 0.0% | 697us | `numericStageOrder` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 692us | 0.0% | 692us | `claudeSettingsHookTargets` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.0% | 687us | 0.0% | 687us | `parseRuleHeadings` | `<project>/.claude/tools/aidlc-graph.ts:1180` |
| 0.0% | 683us | 0.0% | 683us | `registryExcludedPath` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 678us | 0.0% | 678us | `add` | `[native code]` |
| 0.0% | 677us | 0.0% | 677us | `isAidlcSensorCachePath` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 673us | 0.0% | 673us | `parseAuditEvents` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 670us | 0.0% | 670us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts:1257` |
| 0.0% | 670us | 0.0% | 670us | `@lazy` | `[native code]` |
| 0.0% | 666us | 0.0% | 666us | `rejoinedByThisMachine` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 665us | 0.0% | 665us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1503` |
| 0.0% | 664us | 0.3% | 3.6ms | `every` | `[native code]` |
| 0.0% | 662us | 0.0% | 662us | `validScopes` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 661us | 0.0% | 661us | `assertNoSymlinkInChainOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2123` |
| 0.0% | 660us | 0.0% | 660us | `normalizeProjectFlagsRecord` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.0% | 653us | 0.0% | 653us | `parseActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 652us | 0.0% | 652us | `detectLeakedLocks` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 651us | 0.0% | 651us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1858` |
| 0.0% | 649us | 0.0% | 649us | `normalizeSpawnArguments` | `node:child_process` |
| 0.0% | 644us | 0.0% | 644us | `deduplicateInventory` | `<project>/.claude/tools/aidlc-plugin.ts` |
| 0.0% | 639us | 0.0% | 639us | `artifactsRegistryFor` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 639us | 0.0% | 639us | `lexicalInstallRoot` | `<project>/.claude/tools/aidlc-install-paths.ts` |
| 0.0% | 634us | 0.0% | 634us | `projectedFileRepair` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 633us | 0.0% | 633us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36691` |
| 0.0% | 632us | 0.0% | 632us | `parseCloneIdFile` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 632us | 0.0% | 632us | `slice` | `[native code]` |
| 0.0% | 632us | 0.0% | 632us | `flagIssues` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.0% | 630us | 0.0% | 630us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6441` |
| 0.0% | 629us | 0.0% | 629us | `flatIntoArray` | `[native code]` |
| 0.0% | 628us | 0.1% | 1.2ms | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:422` |
| 0.0% | 625us | 0.5% | 5.1ms | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36699` |
| 0.0% | 623us | 0.0% | 623us | `beat` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 622us | 0.0% | 622us | `findAllEvents` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 618us | 0.0% | 618us | `engineDirFor` | `<project>/.claude/tools/aidlc-locks.ts:306` |
| 0.0% | 614us | 0.0% | 614us | `parseInlineDepsList` | `<project>/.claude/tools/aidlc-unit-dag.ts:111` |
| 0.0% | 612us | 0.4% | 4.7ms | `(anonymous)` | `[native code]` |
| 0.0% | 611us | 0.0% | 611us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts:1259` |
| 0.0% | 611us | 0.0% | 611us | `listIntentDirs` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 607us | 0.1% | 1.2ms | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts:2459` |
| 0.0% | 605us | 0.0% | 605us | `existsSync` | `node:fs` |
| 0.0% | 604us | 0.0% | 604us | `(module)` | `<project>/.claude/tools/aidlc-model-policy.ts:98` |
| 0.0% | 598us | 0.0% | 598us | `/^outputs:\s*(.+?)\s*$/m` | `[native code]` |
| 0.0% | 596us | 0.0% | 596us | `writeSync` | `node:fs` |
| 0.0% | 592us | 0.0% | 592us | `detectAwsCredentials` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.0% | 590us | 0.0% | 590us | `writeSync` | `[native code]` |
| 0.0% | 587us | 0.0% | 587us | `validSpaceFlag` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 587us | 0.0% | 587us | `humanReport` | `<project>/.claude/tools/aidlc-doctor.ts:640` |
| 0.0% | 586us | 0.0% | 586us | `getHighWaterMark` | `internal:streams/state` |
| 0.0% | 580us | 0.0% | 580us | `(module)` | `bun:main:3` |
| 0.0% | 580us | 0.0% | 580us | `reportResult` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 575us | 0.0% | 575us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 573us | 0.0% | 573us | `priority` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 569us | 0.0% | 569us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts` |
| 0.0% | 569us | 0.0% | 569us | `RegExp` | `[native code]` |
| 0.0% | 569us | 0.0% | 569us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 565us | 0.0% | 565us | `claimOfLocalRecord` | `<project>/.claude/tools/aidlc-audit.ts` |
| 0.0% | 564us | 0.0% | 564us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1859` |
| 0.0% | 563us | 0.0% | 563us | `runDiagnosis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 559us | 0.0% | 559us | `readAppendOnlyFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 557us | 0.0% | 557us | `strongconnect` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 554us | 0.0% | 554us | `syncServiceHolding` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 550us | 0.0% | 550us | `pluginCommandTable` | `<project>/.claude/tools/aidlc-plugin-commands.ts` |
| 0.0% | 535us | 0.0% | 535us | `openSourceFileRecord` | `<project>/.claude/tools/aidlc-source-file-record.ts` |
| 0.0% | 532us | 0.0% | 532us | `(anonymous)` | `<project>/.claude/tools/aidlc-stage-schema.ts` |
| 0.0% | 530us | 0.0% | 530us | `write` | `[native code]` |
| 0.0% | 528us | 0.0% | 528us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36747` |
| 0.0% | 527us | 0.1% | 1.0ms | `statSync` | `[native code]` |
| 0.0% | 525us | 0.0% | 525us | `internal:primordials` | `internal:primordials:76` |
| 0.0% | 521us | 0.0% | 521us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 521us | 0.0% | 521us | `linksSteadyWhileReading` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 521us | 0.0% | 521us | `fromEntries` | `[native code]` |
| 0.0% | 520us | 0.0% | 520us | `comparePluginState` | `<project>/.claude/tools/aidlc-plugin.ts` |
| 0.0% | 515us | 0.1% | 1.0ms | `writeFileSync` | `[native code]` |
| 0.0% | 506us | 0.0% | 506us | `join` | `[native code]` |
| 0.0% | 505us | 0.0% | 505us | `seedCustomIdentifiers` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 497us | 0.0% | 497us | `markReapGateReleasable` | `<project>/.claude/tools/aidlc-locks.ts:1336` |
| 0.0% | 495us | 0.0% | 495us | `(module)` | `<project>/.claude/tools/aidlc-command.ts:249` |

## Call Tree (Total Time)

| Total% | Total | Self% | Self | Function | Location |
|-------:|------:|------:|-----:|----------|----------|
| 65.1% | 623.2ms | 65.1% | 623.2ms | `spawnSync` | `[native code]` |
| 53.2% | 508.9ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7965` |
| 16.1% | 154.1ms | 0.0% | 0us | `spawnSync` | `node:child_process:250` |
| 15.7% | 150.2ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:174` |
| 15.2% | 146.3ms | 4.9% | 47.6ms | `anonymous` | `[native code]` |
| 13.3% | 127.8ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:180` |
| 11.1% | 106.3ms | 0.0% | 0us | `heldWordsRow` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:108` |
| 10.9% | 105.1ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:224` |
| 10.1% | 97.4ms | 0.0% | 0us | `heldWordsRow` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:109` |
| 8.7% | 83.8ms | 0.0% | 0us | `git` | `<project>/.claude/tools/aidlc-git.ts:32` |
| 8.6% | 82.5ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:197` |
| 8.6% | 82.5ms | 0.0% | 0us | `fileURLToPath` | `node:url:762` |
| 8.6% | 82.5ms | 8.6% | 82.5ms | `fileURLToPath` | `[native code]` |
| 8.2% | 78.9ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:205` |
| 7.7% | 74.2ms | 0.0% | 0us | `heldWordsRow` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:111` |
| 6.4% | 61.5ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7972` |
| 5.9% | 56.8ms | 0.0% | 0us | `doctorParkedAttempts` | `<project>/.claude/tools/aidlc-utility.ts:3387` |
| 4.9% | 47.7ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6962` |
| 4.3% | 41.5ms | 0.0% | 0us | `untrackedSetupLine` | `<project>/.claude/tools/aidlc-gitignore.ts:123` |
| 4.1% | 40.0ms | 0.0% | 0us | `committedRecordIgnoreConflicts` | `<project>/.claude/tools/aidlc-gitignore.ts:26` |
| 4.1% | 40.0ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:290` |
| 3.9% | 37.4ms | 0.0% | 0us | `untrackedSetupLine` | `<project>/.claude/tools/aidlc-gitignore.ts:124` |
| 3.6% | 35.1ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:843` |
| 3.5% | 34.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:8016` |
| 3.1% | 30.0ms | 0.0% | 0us | `node:stream` | `node:stream:2` |
| 3.1% | 30.0ms | 0.0% | 0us | `internal:stream` | `internal:stream:2` |
| 3.1% | 30.0ms | 0.0% | 0us | `node:zlib` | `node:zlib:2` |
| 2.5% | 24.0ms | 0.1% | 1.8ms | `filter` | `[native code]` |
| 2.5% | 24.0ms | 2.5% | 24.0ms | `(module)` | `<project>/.claude/tools/aidlc-pdf.ts:24` |
| 1.8% | 18.1ms | 1.8% | 18.1ms | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts` |
| 1.5% | 15.2ms | 0.0% | 0us | `node:crypto` | `node:crypto:2` |
| 1.5% | 15.2ms | 0.0% | 0us | `internal:streams/lazy_transform` | `internal:streams/lazy_transform:2` |
| 1.5% | 15.2ms | 0.0% | 0us | `internal:streams/transform` | `internal:streams/transform:2` |
| 1.5% | 15.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7446` |
| 1.2% | 12.1ms | 0.6% | 6.0ms | `readFileSync` | `[native code]` |
| 1.1% | 11.0ms | 0.0% | 0us | `activeMemoryCopyDrift` | `<project>/.claude/tools/aidlc-includes.ts:497` |
| 1.1% | 11.0ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts:497` |
| 1.0% | 10.3ms | 0.0% | 0us | `installedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:116` |
| 1.0% | 10.3ms | 0.0% | 0us | `copiedText` | `<project>/.claude/tools/aidlc-includes.ts:482` |
| 1.0% | 10.1ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:819` |
| 0.9% | 9.4ms | 0.0% | 0us | `gitStartCheck` | `<project>/.claude/tools/aidlc-doctor.ts:284` |
| 0.9% | 9.4ms | 0.0% | 0us | `fastestOf` | `<project>/.claude/tools/aidlc-doctor.ts:277` |
| 0.9% | 9.4ms | 0.0% | 0us | `startGit` | `<project>/.claude/tools/aidlc-doctor.ts:209` |
| 0.9% | 9.2ms | 0.0% | 0us | `runtimeDoctorChecks` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:3769` |
| 0.9% | 9.2ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4568` |
| 0.9% | 9.1ms | 0.0% | 0us | `refreshActiveMemory` | `<project>/.claude/tools/aidlc-includes.ts:582` |
| 0.9% | 9.1ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5851` |
| 0.8% | 8.5ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5607` |
| 0.8% | 8.4ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7988` |
| 0.8% | 8.4ms | 0.8% | 8.4ms | `parse` | `[native code]` |
| 0.8% | 7.8ms | 0.0% | 0us | `gridCostSummary` | `<project>/.claude/tools/aidlc-lib.ts:38096` |
| 0.8% | 7.8ms | 0.8% | 7.8ms | `set` | `[native code]` |
| 0.8% | 7.8ms | 0.0% | 0us | `validateGrid` | `<project>/.claude/tools/aidlc-graph.ts:1903` |
| 0.8% | 7.7ms | 0.0% | 0us | `refreshActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:517` |
| 0.8% | 7.7ms | 0.0% | 0us | `writeActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:549` |
| 0.7% | 7.5ms | 0.0% | 0us | `map` | `[native code]` |
| 0.7% | 7.5ms | 0.0% | 0us | `defaultRun` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:638` |
| 0.7% | 7.1ms | 0.0% | 0us | `contributionSources` | `<project>/.claude/tools/aidlc-plugin.ts:1718` |
| 0.7% | 6.9ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7620` |
| 0.7% | 6.7ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6262` |
| 0.6% | 6.3ms | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:109` |
| 0.5% | 5.6ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:848` |
| 0.5% | 5.6ms | 0.0% | 0us | `probeHarnessCli` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1052` |
| 0.5% | 5.6ms | 0.0% | 0us | `probeRuntime` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1162` |
| 0.5% | 5.5ms | 0.0% | 0us | `workspaceSourceStateUncached` | `<project>/.claude/tools/aidlc-lib.ts:24475` |
| 0.5% | 5.4ms | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:253` |
| 0.5% | 5.4ms | 0.0% | 0us | `runtimeHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1069` |
| 0.5% | 5.4ms | 0.0% | 0us | `agentRulesSection` | `<project>/.claude/tools/aidlc-includes.ts:94` |
| 0.5% | 5.3ms | 0.0% | 0us | `acquireAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1840` |
| 0.5% | 5.3ms | 0.0% | 0us | `acquireOwnerStampedLockFor` | `<project>/.claude/tools/aidlc-locks.ts:1677` |
| 0.5% | 5.3ms | 0.0% | 0us | `appendDoctorReceipt` | `<project>/.claude/tools/aidlc-utility.ts:992` |
| 0.5% | 5.3ms | 0.0% | 0us | `acquireOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1625` |
| 0.5% | 5.3ms | 0.1% | 1.7ms | `scalarField` | `<project>/.claude/tools/aidlc-lib.ts:36582` |
| 0.5% | 5.2ms | 0.2% | 2.0ms | `match` | `[native code]` |
| 0.5% | 5.1ms | 0.0% | 625us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36699` |
| 0.5% | 5.1ms | 0.5% | 5.1ms | `node:path` | `node:path:9` |
| 0.5% | 5.1ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:822` |
| 0.5% | 5.1ms | 0.0% | 0us | `pluginCheck` | `<project>/.claude/tools/aidlc-doctor.ts:388` |
| 0.5% | 4.8ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:257` |
| 0.5% | 4.8ms | 0.0% | 0us | `projectInRepo` | `<project>/.claude/tools/aidlc-git.ts:131` |
| 0.4% | 4.7ms | 0.0% | 612us | `(anonymous)` | `[native code]` |
| 0.4% | 4.5ms | 0.4% | 4.5ms | `validateScope` | `<project>/.claude/tools/aidlc-graph.ts:1813` |
| 0.4% | 4.2ms | 0.0% | 0us | `resolveRecordDir` | `<project>/.claude/tools/aidlc-record-core.ts:145` |
| 0.4% | 4.2ms | 0.0% | 0us | `defaultScopeResolution` | `<project>/.claude/tools/aidlc-lib.ts:36349` |
| 0.4% | 4.2ms | 0.0% | 0us | `selectionAwareDefaultScope` | `<project>/.claude/tools/aidlc-lib.ts:36361` |
| 0.4% | 4.2ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5539` |
| 0.4% | 4.1ms | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1857` |
| 0.4% | 4.1ms | 0.4% | 4.1ms | `instructionStates` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.4% | 4.1ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4569` |
| 0.4% | 4.1ms | 0.0% | 0us | `instructionFileDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:3640` |
| 0.4% | 4.1ms | 0.0% | 0us | `walkWorkspaceSource` | `<project>/.claude/tools/aidlc-lib.ts:24575` |
| 0.4% | 3.9ms | 0.0% | 0us | `appendDoctorReceipt` | `<project>/.claude/tools/aidlc-utility.ts:994` |
| 0.4% | 3.8ms | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:53` |
| 0.3% | 3.8ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5620` |
| 0.3% | 3.7ms | 0.0% | 0us | `collectPluginStatus` | `<project>/.claude/tools/aidlc-plugin.ts:1090` |
| 0.3% | 3.6ms | 0.0% | 0us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36707` |
| 0.3% | 3.6ms | 0.0% | 664us | `every` | `[native code]` |
| 0.3% | 3.6ms | 0.0% | 0us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2987` |
| 0.3% | 3.6ms | 0.0% | 0us | `validScopes` | `<project>/.claude/tools/aidlc-lib.ts:36320` |
| 0.3% | 3.6ms | 0.0% | 0us | `internal:streams/duplex` | `internal:streams/duplex:2` |
| 0.3% | 3.5ms | 0.1% | 1.7ms | `readdirSync` | `[native code]` |
| 0.3% | 3.4ms | 0.0% | 0us | `spawnSync` | `node:child_process:216` |
| 0.3% | 3.4ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-workspace-sync.ts:75` |
| 0.3% | 3.3ms | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1655` |
| 0.3% | 3.1ms | 0.0% | 0us | `harnessKind` | `<project>/.claude/tools/aidlc-plugin.ts:454` |
| 0.3% | 3.1ms | 0.0% | 0us | `readHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:910` |
| 0.3% | 3.1ms | 0.0% | 0us | `discoverPluginInventory` | `<project>/.claude/tools/aidlc-plugin.ts:794` |
| 0.3% | 3.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4567` |
| 0.3% | 3.0ms | 0.0% | 0us | `find` | `[native code]` |
| 0.3% | 3.0ms | 0.0% | 0us | `auditShards` | `<project>/.claude/tools/aidlc-record-core.ts:2651` |
| 0.3% | 3.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5956` |
| 0.3% | 3.0ms | 0.3% | 3.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-record-core.ts:652` |
| 0.3% | 3.0ms | 0.0% | 0us | `readSessionBinding` | `<project>/.claude/tools/aidlc-record-core.ts:670` |
| 0.3% | 3.0ms | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1528` |
| 0.3% | 2.9ms | 0.3% | 2.9ms | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7614` |
| 0.3% | 2.9ms | 0.0% | 0us | `loadScopeMapping` | `<project>/.claude/tools/aidlc-lib.ts:36268` |
| 0.3% | 2.9ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7629` |
| 0.2% | 2.8ms | 0.0% | 0us | `get WriteStream` | `node:fs:644` |
| 0.2% | 2.8ms | 0.0% | 0us | `filesystemSourceIdentity` | `<project>/.claude/tools/aidlc-lib.ts:24289` |
| 0.2% | 2.7ms | 0.0% | 0us | `workspaceEnginePath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1636` |
| 0.2% | 2.7ms | 0.2% | 2.7ms | `doctorParkedAttempts` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.2% | 2.6ms | 0.0% | 0us | `some` | `[native code]` |
| 0.2% | 2.6ms | 0.2% | 2.6ms | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:83` |
| 0.2% | 2.6ms | 0.2% | 2.6ms | `existsSync` | `[native code]` |
| 0.2% | 2.6ms | 0.0% | 0us | `existsSync` | `node:fs:217` |
| 0.2% | 2.5ms | 0.1% | 1.8ms | `test` | `[native code]` |
| 0.2% | 2.3ms | 0.0% | 0us | `flatIntoArrayWithCallback` | `[native code]` |
| 0.2% | 2.3ms | 0.0% | 0us | `agentRules` | `<project>/.claude/tools/aidlc-includes.ts:105` |
| 0.2% | 2.3ms | 0.0% | 0us | `consumedArtifactProducerCollisions` | `<project>/.claude/tools/aidlc-graph.ts:1532` |
| 0.2% | 2.3ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7693` |
| 0.2% | 2.3ms | 0.0% | 0us | `mapOfListsField` | `<project>/.claude/tools/aidlc-lib.ts:37268` |
| 0.2% | 2.3ms | 0.0% | 0us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36726` |
| 0.2% | 2.3ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:880` |
| 0.2% | 2.3ms | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-doctor.ts:884` |
| 0.2% | 2.3ms | 0.0% | 0us | `readHarnessName` | `<project>/.claude/tools/aidlc-runtime-paths.ts:911` |
| 0.2% | 2.3ms | 0.0% | 0us | `resolveHarnessRoot` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1661` |
| 0.2% | 2.2ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts:5856` |
| 0.2% | 2.2ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5856` |
| 0.2% | 2.2ms | 0.0% | 0us | `loadRules` | `<project>/.claude/tools/aidlc-graph.ts:1271` |
| 0.2% | 2.2ms | 0.2% | 2.2ms | `/^inputs:\s*(.+?)\s*$/m` | `[native code]` |
| 0.2% | 2.1ms | 0.2% | 2.1ms | `rmSync` | `[native code]` |
| 0.2% | 2.1ms | 0.0% | 0us | `releaseOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1573` |
| 0.2% | 2.1ms | 0.0% | 0us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36710` |
| 0.2% | 2.1ms | 0.2% | 2.1ms | `/^\s+([a-z_]+):\s*(.+?)\s*$/` | `[native code]` |
| 0.2% | 2.1ms | 0.0% | 0us | `objectListField` | `<project>/.claude/tools/aidlc-lib.ts:37327` |
| 0.2% | 2.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6359` |
| 0.2% | 2.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:8010` |
| 0.2% | 2.0ms | 0.2% | 2.0ms | `split` | `[native code]` |
| 0.2% | 2.0ms | 0.2% | 2.0ms | `stageEnabledBySelection` | `<project>/.claude/tools/aidlc-lib.ts:1410` |
| 0.2% | 2.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5625` |
| 0.2% | 2.0ms | 0.0% | 0us | `create` | `<project>/.claude/tools/aidlc-locks.ts:1661` |
| 0.2% | 1.9ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:833` |
| 0.2% | 1.9ms | 0.2% | 1.9ms | `parseInlineDepsList` | `<project>/.claude/tools/aidlc-unit-dag.ts:106` |
| 0.2% | 1.9ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6306` |
| 0.2% | 1.9ms | 0.0% | 0us | `readActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:9809` |
| 0.2% | 1.9ms | 0.0% | 0us | `parseJsoncNode` | `<project>/.claude/tools/aidlc-distribution.ts:1464` |
| 0.1% | 1.8ms | 0.0% | 0us | `git` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:84` |
| 0.1% | 1.8ms | 0.1% | 1.8ms | `Set` | `[native code]` |
| 0.1% | 1.8ms | 0.0% | 0us | `probeRuntime` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1145` |
| 0.1% | 1.8ms | 0.0% | 0us | `deriveNonInteractivePath` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:670` |
| 0.1% | 1.8ms | 0.0% | 0us | `readIntentRegistry` | `<project>/.claude/tools/aidlc-record-core.ts:353` |
| 0.1% | 1.8ms | 0.0% | 0us | `listIntents` | `<project>/.claude/tools/aidlc-record-core.ts:500` |
| 0.1% | 1.8ms | 0.1% | 1.8ms | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.1% | 1.8ms | 0.0% | 0us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts:36209` |
| 0.1% | 1.8ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:824` |
| 0.1% | 1.7ms | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.claude/tools/aidlc-audit.ts:1292` |
| 0.1% | 1.7ms | 0.0% | 0us | `parseInlineDepsList` | `<project>/.claude/tools/aidlc-unit-dag.ts:150` |
| 0.1% | 1.7ms | 0.1% | 1.7ms | `(anonymous)` | `<project>/.claude/tools/aidlc-unit-dag.ts` |
| 0.1% | 1.7ms | 0.0% | 0us | `listField` | `<project>/.claude/tools/aidlc-lib.ts:36609` |
| 0.1% | 1.7ms | 0.0% | 0us | `dlopen` | `bun:ffi:154` |
| 0.1% | 1.7ms | 0.0% | 0us | `loadPosixGateApi` | `<project>/.claude/tools/aidlc-locks.ts:696` |
| 0.1% | 1.7ms | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1380` |
| 0.1% | 1.7ms | 0.0% | 0us | `acquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:882` |
| 0.1% | 1.7ms | 0.1% | 1.7ms | `normalizePath` | `bun:ffi` |
| 0.1% | 1.7ms | 0.0% | 0us | `tryAcquireNativeGateMutex` | `<project>/.claude/tools/aidlc-locks.ts:860` |
| 0.1% | 1.6ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1535` |
| 0.1% | 1.6ms | 0.0% | 0us | `processGeneration` | `<project>/.claude/tools/aidlc-locks.ts:920` |
| 0.1% | 1.6ms | 0.0% | 0us | `writeOwnerStamp` | `<project>/.claude/tools/aidlc-locks.ts:961` |
| 0.1% | 1.6ms | 0.0% | 0us | `acquireReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1385` |
| 0.1% | 1.6ms | 0.1% | 1.6ms | `linuxProcessGeneration` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.6ms | 0.0% | 0us | `tryCreateOwnerStampedDir` | `<project>/.claude/tools/aidlc-locks.ts:1233` |
| 0.1% | 1.5ms | 0.0% | 0us | `internal:streams/readable` | `internal:streams/readable:2` |
| 0.1% | 1.5ms | 0.0% | 0us | `listIntents` | `<project>/.claude/tools/aidlc-record-core.ts:501` |
| 0.1% | 1.5ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-utility.ts:6551` |
| 0.1% | 1.5ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6550` |
| 0.1% | 1.5ms | 0.0% | 0us | `listIntentDirs` | `<project>/.claude/tools/aidlc-locks.ts:259` |
| 0.1% | 1.5ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1431` |
| 0.1% | 1.4ms | 0.0% | 735us | `realpathSync` | `[native code]` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `normalizeSpawnArguments` | `node:child_process:477` |
| 0.1% | 1.4ms | 0.0% | 0us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36662` |
| 0.1% | 1.4ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7423` |
| 0.1% | 1.4ms | 0.0% | 0us | `ruleFilesNotHanded` | `<project>/.claude/tools/aidlc-graph.ts:2710` |
| 0.1% | 1.4ms | 0.1% | 1.4ms | `probeActiveDirective` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.1% | 1.4ms | 0.0% | 0us | `detectLeakedLocks` | `<project>/.claude/tools/aidlc-locks.ts:2766` |
| 0.1% | 1.3ms | 0.0% | 0us | `recordIds` | `<project>/.claude/tools/aidlc-message-store.ts:239` |
| 0.1% | 1.3ms | 0.0% | 0us | `hasStoredMessages` | `<project>/.claude/tools/aidlc-message-store.ts:220` |
| 0.1% | 1.3ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6124` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1588` |
| 0.1% | 1.3ms | 0.0% | 0us | `messageRel` | `<project>/.claude/tools/aidlc-message-store.ts:141` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `(anonymous)` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:84` |
| 0.1% | 1.3ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:811` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `copyDataProperties` | `[native code]` |
| 0.1% | 1.3ms | 0.0% | 0us | `readActiveDirectiveMarkerRaw` | `<project>/.claude/tools/aidlc-lib.ts:8993` |
| 0.1% | 1.3ms | 0.0% | 0us | `readActiveDirectiveMarkerSnapshot` | `<project>/.claude/tools/aidlc-lib.ts:9019` |
| 0.1% | 1.3ms | 0.0% | 0us | `switchesOffLines` | `<project>/.claude/tools/aidlc-recorded-switches.ts:609` |
| 0.1% | 1.3ms | 0.0% | 0us | `readRecord` | `<project>/.claude/tools/aidlc-recorded-switches.ts:107` |
| 0.1% | 1.3ms | 0.0% | 0us | `ensureWorkspaceEngineFolder` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1599` |
| 0.1% | 1.3ms | 0.0% | 0us | `realFolderChain` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1448` |
| 0.1% | 1.3ms | 0.0% | 0us | `switchesOff` | `<project>/.claude/tools/aidlc-recorded-switches.ts:145` |
| 0.1% | 1.3ms | 0.0% | 0us | `loadStageGraphAll` | `<project>/.claude/tools/aidlc-lib.ts:35932` |
| 0.1% | 1.3ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5559` |
| 0.1% | 1.3ms | 0.1% | 1.3ms | `validateStageFrontmatter` | `<project>/.claude/tools/aidlc-stage-schema.ts` |
| 0.1% | 1.2ms | 0.0% | 0us | `nearestStockScopes` | `<project>/.claude/tools/aidlc-graph.ts:1749` |
| 0.1% | 1.2ms | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1751` |
| 0.1% | 1.2ms | 0.0% | 0us | `validateGrid` | `<project>/.claude/tools/aidlc-graph.ts:1910` |
| 0.1% | 1.2ms | 0.0% | 0us | `doctorParkedAttempts` | `<project>/.claude/tools/aidlc-utility.ts:3359` |
| 0.1% | 1.2ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5045` |
| 0.1% | 1.2ms | 0.0% | 0us | `jsoncTree` | `<project>/.claude/tools/aidlc-distribution.ts:1488` |
| 0.1% | 1.2ms | 0.0% | 0us | `registryList` | `<project>/.claude/tools/aidlc-record-core.ts:334` |
| 0.1% | 1.2ms | 0.0% | 0us | `jsoncDocumentValue` | `<project>/.claude/tools/aidlc-distribution.ts:1506` |
| 0.1% | 1.2ms | 0.0% | 0us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts:364` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.2ms | 0.0% | 0us | `firingHooksLastFired` | `<project>/.claude/tools/aidlc-utility.ts:4118` |
| 0.1% | 1.2ms | 0.0% | 0us | `sort` | `[native code]` |
| 0.1% | 1.2ms | 0.1% | 1.2ms | `replace` | `[native code]` |
| 0.1% | 1.2ms | 0.0% | 607us | `auditBlockField` | `<project>/.claude/tools/aidlc-record-core.ts:2459` |
| 0.1% | 1.2ms | 0.0% | 0us | `internal:fs/streams` | `internal:fs/streams:2` |
| 0.1% | 1.2ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:876` |
| 0.1% | 1.2ms | 0.0% | 0us | `stripFencedCodeBlocks` | `<project>/.claude/tools/aidlc-markdown.ts:84` |
| 0.1% | 1.2ms | 0.0% | 628us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:422` |
| 0.1% | 1.1ms | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1304` |
| 0.1% | 1.1ms | 0.0% | 0us | `intentRepos` | `<project>/.claude/tools/aidlc-lib.ts:27234` |
| 0.1% | 1.1ms | 0.0% | 0us | `appendAuditBlockAtPath` | `<project>/.claude/tools/aidlc-audit.ts:1630` |
| 0.1% | 1.1ms | 0.0% | 0us | `writeAuditBlockAtPath` | `<project>/.claude/tools/aidlc-audit.ts:1724` |
| 0.1% | 1.1ms | 0.0% | 0us | `writeAll` | `<project>/.claude/tools/aidlc-audit.ts:1326` |
| 0.1% | 1.1ms | 0.0% | 0us | `workspaceSourceState` | `<project>/.claude/tools/aidlc-lib.ts:24454` |
| 0.1% | 1.1ms | 0.1% | 1.1ms | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1511` |
| 0.1% | 1.1ms | 0.0% | 0us | `readIntentRegistry` | `<project>/.claude/tools/aidlc-record-core.ts:354` |
| 0.1% | 1.1ms | 0.0% | 0us | `recordKeptEntries` | `<project>/.claude/tools/aidlc-record-core.ts:400` |
| 0.1% | 1.1ms | 0.0% | 0us | `firingHooksLastFired` | `<project>/.claude/tools/aidlc-utility.ts:4121` |
| 0.1% | 1.1ms | 0.0% | 0us | `releaseAuditLock` | `<project>/.claude/tools/aidlc-locks.ts:1865` |
| 0.1% | 1.1ms | 0.0% | 0us | `appendDoctorReceipt` | `<project>/.claude/tools/aidlc-utility.ts:996` |
| 0.1% | 1.1ms | 0.0% | 0us | `releaseAuditReceipt` | `<project>/.claude/tools/aidlc-locks.ts:1787` |
| 0.1% | 1.1ms | 0.0% | 0us | `modelsPolicyCheck` | `<project>/.claude/tools/aidlc-doctor.ts:441` |
| 0.1% | 1.1ms | 0.0% | 0us | `readGraphStages` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1627` |
| 0.1% | 1.1ms | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1280` |
| 0.1% | 1.0ms | 0.0% | 0us | `pluginsEnabled` | `<project>/.claude/tools/aidlc-lib.ts:1266` |
| 0.1% | 1.0ms | 0.0% | 0us | `readShippedHarnessData` | `<project>/.claude/tools/aidlc-lib.ts:1174` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `hostLine` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `loadScopeMetadata` | `<project>/.claude/tools/aidlc-lib.ts:36210` |
| 0.1% | 1.0ms | 0.0% | 0us | `loadScopeMetadataAll` | `<project>/.claude/tools/aidlc-lib.ts:36067` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 1.0ms | 0.0% | 0us | `listField` | `<project>/.claude/tools/aidlc-lib.ts:36613` |
| 0.1% | 1.0ms | 0.0% | 527us | `statSync` | `[native code]` |
| 0.1% | 1.0ms | 0.0% | 515us | `writeFileSync` | `[native code]` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^support_agents:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` | `[native code]` |
| 0.1% | 1.0ms | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:58` |
| 0.1% | 1.0ms | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5858` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `/^## Rules every agent follows[ \t]*$/m` | `[native code]` |
| 0.1% | 1.0ms | 0.0% | 0us | `exec` | `[native code]` |
| 0.1% | 1.0ms | 0.0% | 0us | `releaseReapClaim` | `<project>/.claude/tools/aidlc-locks.ts:1429` |
| 0.1% | 1.0ms | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:841` |
| 0.1% | 1.0ms | 0.1% | 1.0ms | `vscodeWorkspaceRequestCapDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.1% | 976us | 0.1% | 976us | `parseArgs` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.1% | 976us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:788` |
| 0.1% | 966us | 0.1% | 966us | `parseRuleHeadings` | `<project>/.claude/tools/aidlc-graph.ts:1145` |
| 0.1% | 966us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7748` |
| 0.0% | 955us | 0.0% | 955us | `knownPluginNames` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 955us | 0.0% | 0us | `appendPluginDoctorChecks` | `<project>/.claude/tools/aidlc-utility.ts:3054` |
| 0.0% | 955us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5789` |
| 0.0% | 911us | 0.0% | 911us | `agentRulesSection` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 896us | 0.0% | 896us | `activeMemoryCopyDir` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 896us | 0.0% | 0us | `removeEarlierActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:525` |
| 0.0% | 896us | 0.0% | 0us | `refreshActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:512` |
| 0.0% | 822us | 0.0% | 0us | `collectPluginStatus` | `<project>/.claude/tools/aidlc-plugin.ts:1091` |
| 0.0% | 822us | 0.0% | 0us | `projectEvidence` | `<project>/.claude/tools/aidlc-plugin.ts:859` |
| 0.0% | 796us | 0.0% | 796us | `normalizeSpawnArguments` | `node:child_process:472` |
| 0.0% | 782us | 0.0% | 0us | `walk` | `<project>/.claude/tools/aidlc-lib.ts:24245` |
| 0.0% | 782us | 0.0% | 0us | `generatorResume` | `[native code]` |
| 0.0% | 782us | 0.0% | 782us | `(anonymous)` | `<project>/.claude/tools/aidlc-source-file-record.ts` |
| 0.0% | 782us | 0.0% | 0us | `shas` | `<project>/.claude/tools/aidlc-source-file-record.ts:387` |
| 0.0% | 782us | 0.0% | 0us | `stableFileShas` | `<project>/.claude/tools/aidlc-source-file-record.ts:65` |
| 0.0% | 782us | 0.0% | 0us | `recordFile` | `<project>/.claude/tools/aidlc-lib.ts:23757` |
| 0.0% | 773us | 0.0% | 0us | `applicableTeamUnitScopeStamp` | `<project>/.claude/tools/aidlc-record-core.ts:3252` |
| 0.0% | 773us | 0.0% | 0us | `auditShardName` | `<project>/.claude/tools/aidlc-record-core.ts:2504` |
| 0.0% | 773us | 0.0% | 0us | `readStateFile` | `<project>/.claude/tools/aidlc-record-core.ts:3318` |
| 0.0% | 773us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.claude/tools/aidlc-audit.ts:1291` |
| 0.0% | 773us | 0.0% | 0us | `auditFilePath` | `<project>/.claude/tools/aidlc-record-core.ts:2254` |
| 0.0% | 773us | 0.0% | 0us | `scopedAuditShardName` | `<project>/.claude/tools/aidlc-record-core.ts:2496` |
| 0.0% | 773us | 0.0% | 0us | `stateFilePath` | `<project>/.claude/tools/aidlc-record-core.ts:2092` |
| 0.0% | 770us | 0.0% | 0us | `gitStartCheck` | `<project>/.claude/tools/aidlc-doctor.ts:271` |
| 0.0% | 770us | 0.0% | 770us | `(anonymous)` | `<project>/.claude/tools/aidlc-executable-path.ts:43` |
| 0.0% | 770us | 0.0% | 0us | `envValue` | `<project>/.claude/tools/aidlc-executable-path.ts:43` |
| 0.0% | 754us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.claude/tools/aidlc-audit.ts:1299` |
| 0.0% | 754us | 0.0% | 754us | `noteQuestionRow` | `<project>/.claude/tools/aidlc-questions.ts` |
| 0.0% | 754us | 0.0% | 0us | `tapQuestionLedger` | `<project>/.claude/tools/aidlc-audit.ts:1074` |
| 0.0% | 748us | 0.0% | 748us | `streamConstruct` | `internal:fs/streams` |
| 0.0% | 748us | 0.0% | 0us | `processTicksAndRejections` | `[native code]` |
| 0.0% | 748us | 0.0% | 0us | `constructNT` | `internal:streams/destroy:147` |
| 0.0% | 745us | 0.0% | 0us | `shippedPersonaTwins` | `<project>/.claude/tools/aidlc-plugin.ts:1534` |
| 0.0% | 745us | 0.0% | 0us | `contributionSources` | `<project>/.claude/tools/aidlc-plugin.ts:1681` |
| 0.0% | 745us | 0.0% | 0us | `loadScopeMetadataAll` | `<project>/.claude/tools/aidlc-lib.ts:36087` |
| 0.0% | 745us | 0.0% | 745us | `releasedHarnessData` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 740us | 0.0% | 740us | `walkWorkspaceSource` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 735us | 0.0% | 0us | `filesystemSourceIdentity` | `<project>/.claude/tools/aidlc-lib.ts:23499` |
| 0.0% | 731us | 0.0% | 0us | `walkWorkspaceSource` | `<project>/.claude/tools/aidlc-lib.ts:24606` |
| 0.0% | 731us | 0.0% | 731us | `rawFingerprintForm` | `<project>/.claude/tools/aidlc-review-manifest.ts` |
| 0.0% | 727us | 0.0% | 727us | `copyLaunchPreloadRow` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 727us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4871` |
| 0.0% | 724us | 0.0% | 0us | `loadRules` | `<project>/.claude/tools/aidlc-graph.ts:1235` |
| 0.0% | 723us | 0.0% | 723us | `/\bbun\s+[^\n]*(?:aidlc\|\.ts)/` | `[native code]` |
| 0.0% | 723us | 0.0% | 0us | `probeRuntime` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1148` |
| 0.0% | 723us | 0.0% | 723us | `replaceAll` | `[native code]` |
| 0.0% | 723us | 0.0% | 0us | `doctorParkedAttempts` | `<project>/.claude/tools/aidlc-utility.ts:3384` |
| 0.0% | 723us | 0.0% | 0us | `runtimeRequirements` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:830` |
| 0.0% | 723us | 0.0% | 0us | `recoveryRepoCandidates` | `<project>/.claude/tools/aidlc-lib.ts:27352` |
| 0.0% | 721us | 0.0% | 0us | `loadScopeGridForMapping` | `<project>/.claude/tools/aidlc-lib.ts:36001` |
| 0.0% | 721us | 0.0% | 0us | `loadScopeMapping` | `<project>/.claude/tools/aidlc-lib.ts:36267` |
| 0.0% | 717us | 0.0% | 0us | `async doctorUpdateState` | `<project>/.claude/tools/aidlc-doctor.ts:328` |
| 0.0% | 717us | 0.0% | 717us | `(anonymous)` | `internal:streams/readable` |
| 0.0% | 717us | 0.0% | 0us | `ReadStream` | `internal:fs/streams:86` |
| 0.0% | 717us | 0.0% | 0us | `once` | `node:events:255` |
| 0.0% | 717us | 0.0% | 0us | `Readable` | `internal:streams/readable:162` |
| 0.0% | 717us | 0.0% | 0us | `construct` | `internal:streams/destroy:122` |
| 0.0% | 706us | 0.0% | 706us | `/^scopes:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` | `[native code]` |
| 0.0% | 703us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5663` |
| 0.0% | 701us | 0.0% | 701us | `parseActiveDirectiveOutOfDate` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 701us | 0.0% | 0us | `parseActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts:8957` |
| 0.0% | 698us | 0.0% | 698us | `walk` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 697us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7611` |
| 0.0% | 697us | 0.0% | 697us | `numericStageOrder` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 697us | 0.0% | 0us | `validateGrid` | `<project>/.claude/tools/aidlc-graph.ts:1877` |
| 0.0% | 697us | 0.0% | 0us | `loadAgents` | `<project>/.claude/tools/aidlc-lib.ts:36516` |
| 0.0% | 697us | 0.0% | 0us | `contributionSources` | `<project>/.claude/tools/aidlc-plugin.ts:1717` |
| 0.0% | 697us | 0.0% | 0us | `parseAgentFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36536` |
| 0.0% | 697us | 0.0% | 0us | `unmadeInputs` | `<project>/.claude/tools/aidlc-graph.ts:1941` |
| 0.0% | 692us | 0.0% | 692us | `claudeSettingsHookTargets` | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.0% | 691us | 0.0% | 0us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:201` |
| 0.0% | 687us | 0.0% | 687us | `parseRuleHeadings` | `<project>/.claude/tools/aidlc-graph.ts:1180` |
| 0.0% | 683us | 0.0% | 683us | `registryExcludedPath` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 683us | 0.0% | 0us | `walk` | `<project>/.claude/tools/aidlc-lib.ts:23921` |
| 0.0% | 678us | 0.0% | 0us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36664` |
| 0.0% | 678us | 0.0% | 678us | `add` | `[native code]` |
| 0.0% | 677us | 0.0% | 677us | `isAidlcSensorCachePath` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 677us | 0.0% | 0us | `walk` | `<project>/.claude/tools/aidlc-lib.ts:23970` |
| 0.0% | 673us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6334` |
| 0.0% | 673us | 0.0% | 673us | `parseAuditEvents` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 673us | 0.0% | 0us | `reconstructTimeline` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:373` |
| 0.0% | 670us | 0.0% | 670us | `@lazy` | `[native code]` |
| 0.0% | 670us | 0.0% | 0us | `node:crypto` | `node:crypto:57` |
| 0.0% | 670us | 0.0% | 0us | `parseJsoncNode` | `<project>/.claude/tools/aidlc-distribution.ts:1440` |
| 0.0% | 670us | 0.0% | 670us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts:1257` |
| 0.0% | 670us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7913` |
| 0.0% | 666us | 0.0% | 666us | `rejoinedByThisMachine` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 666us | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1530` |
| 0.0% | 665us | 0.0% | 0us | `scopeGridPath` | `<project>/.claude/tools/aidlc-graph.ts:564` |
| 0.0% | 665us | 0.0% | 0us | `loadScopeGrid` | `<project>/.claude/tools/aidlc-graph.ts:1030` |
| 0.0% | 665us | 0.0% | 0us | `appendAuditEntryUnlocked` | `<project>/.claude/tools/aidlc-audit.ts:1295` |
| 0.0% | 665us | 0.0% | 0us | `validateScope` | `<project>/.claude/tools/aidlc-graph.ts:1811` |
| 0.0% | 665us | 0.0% | 0us | `resolveHarnessPath` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1696` |
| 0.0% | 665us | 0.0% | 0us | `maskSecretShapes` | `<project>/.claude/tools/aidlc-audit.ts:973` |
| 0.0% | 665us | 0.0% | 0us | `renderAuditBlock` | `<project>/.claude/tools/aidlc-audit.ts:1028` |
| 0.0% | 665us | 0.0% | 665us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1503` |
| 0.0% | 665us | 0.0% | 0us | `producersOf` | `<project>/.claude/tools/aidlc-graph.ts:1501` |
| 0.0% | 665us | 0.0% | 0us | `subgraphForScope` | `<project>/.claude/tools/aidlc-graph.ts:1718` |
| 0.0% | 665us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts:1534` |
| 0.0% | 664us | 0.0% | 0us | `withoutCarriedAgentRules` | `<project>/.claude/tools/aidlc-includes.ts:149` |
| 0.0% | 664us | 0.0% | 0us | `copiedText` | `<project>/.claude/tools/aidlc-includes.ts:485` |
| 0.0% | 662us | 0.0% | 662us | `validScopes` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 661us | 0.0% | 0us | `auditShards` | `<project>/.claude/tools/aidlc-record-core.ts:2664` |
| 0.0% | 661us | 0.0% | 661us | `assertNoSymlinkInChainOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2123` |
| 0.0% | 660us | 0.0% | 0us | `modelsPolicyCheck` | `<project>/.claude/tools/aidlc-doctor.ts:448` |
| 0.0% | 660us | 0.0% | 660us | `normalizeProjectFlagsRecord` | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.0% | 660us | 0.0% | 0us | `normalizeAidlcSettings` | `<project>/.claude/tools/aidlc-settings.ts:452` |
| 0.0% | 660us | 0.0% | 0us | `resolveWithLayers` | `<project>/.claude/tools/aidlc-settings.ts:620` |
| 0.0% | 653us | 0.0% | 653us | `parseActiveDirectiveMarker` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 652us | 0.0% | 652us | `detectLeakedLocks` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 651us | 0.0% | 651us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1858` |
| 0.0% | 651us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7966` |
| 0.0% | 651us | 0.0% | 0us | `registeredRepoDoctorChecks` | `<project>/.claude/tools/aidlc-utility.ts:4396` |
| 0.0% | 649us | 0.0% | 649us | `normalizeSpawnArguments` | `node:child_process` |
| 0.0% | 644us | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1602` |
| 0.0% | 644us | 0.0% | 0us | `currentRootInventory` | `<project>/.claude/tools/aidlc-plugin.ts:561` |
| 0.0% | 644us | 0.0% | 644us | `deduplicateInventory` | `<project>/.claude/tools/aidlc-plugin.ts` |
| 0.0% | 643us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7364` |
| 0.0% | 643us | 0.0% | 0us | `stageGraphDrift` | `<project>/.claude/tools/aidlc-graph.ts:2694` |
| 0.0% | 639us | 0.0% | 639us | `artifactsRegistryFor` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 639us | 0.0% | 0us | `machineSettingsPath` | `<project>/.claude/tools/aidlc-settings.ts:472` |
| 0.0% | 639us | 0.0% | 639us | `lexicalInstallRoot` | `<project>/.claude/tools/aidlc-install-paths.ts` |
| 0.0% | 639us | 0.0% | 0us | `cachedUpdateState` | `<project>/.claude/tools/aidlc-update.ts:172` |
| 0.0% | 639us | 0.0% | 0us | `readMachineConfig` | `<project>/.claude/tools/aidlc-machine-config.ts:159` |
| 0.0% | 639us | 0.0% | 0us | `async doctorUpdateState` | `<project>/.claude/tools/aidlc-doctor.ts:353` |
| 0.0% | 639us | 0.0% | 0us | `installRoot` | `<project>/.claude/tools/aidlc-install-paths.ts:32` |
| 0.0% | 639us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7659` |
| 0.0% | 639us | 0.0% | 0us | `async doctorUpdateState` | `<project>/.claude/tools/aidlc-doctor.ts:336` |
| 0.0% | 634us | 0.0% | 634us | `projectedFileRepair` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 634us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5524` |
| 0.0% | 633us | 0.0% | 633us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36691` |
| 0.0% | 632us | 0.0% | 0us | `onlyOwnLookRows` | `<project>/.claude/tools/aidlc-record-core.ts:2584` |
| 0.0% | 632us | 0.0% | 0us | `shardNamedIn` | `<project>/.claude/tools/aidlc-record-core.ts:2617` |
| 0.0% | 632us | 0.0% | 632us | `parseCloneIdFile` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 632us | 0.0% | 632us | `flagIssues` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.0% | 632us | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2973` |
| 0.0% | 632us | 0.0% | 0us | `humanReport` | `<project>/.claude/tools/aidlc-doctor.ts:596` |
| 0.0% | 632us | 0.0% | 0us | `flagsDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:4159` |
| 0.0% | 632us | 0.0% | 632us | `slice` | `[native code]` |
| 0.0% | 632us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-workspace-doctor.ts:258` |
| 0.0% | 630us | 0.0% | 630us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:6441` |
| 0.0% | 629us | 0.0% | 629us | `flatIntoArray` | `[native code]` |
| 0.0% | 629us | 0.0% | 0us | `runDiagnosis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:895` |
| 0.0% | 628us | 0.0% | 0us | `async kiroSessionDoctorChecks` | `<project>/.claude/tools/aidlc-doctor.ts:513` |
| 0.0% | 628us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5971` |
| 0.0% | 628us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:825` |
| 0.0% | 628us | 0.0% | 0us | `async kiroSessionDoctorChecks` | `<project>/.claude/tools/aidlc-doctor.ts:536` |
| 0.0% | 623us | 0.0% | 623us | `beat` | `<project>/.claude/tools/aidlc-utility.ts` |
| 0.0% | 623us | 0.0% | 0us | `firingHooksLastFired` | `<project>/.claude/tools/aidlc-utility.ts:4129` |
| 0.0% | 622us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1293` |
| 0.0% | 622us | 0.0% | 0us | `extractStateFields` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1126` |
| 0.0% | 622us | 0.0% | 622us | `findAllEvents` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 622us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7111` |
| 0.0% | 618us | 0.0% | 618us | `engineDirFor` | `<project>/.claude/tools/aidlc-locks.ts:306` |
| 0.0% | 618us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1291` |
| 0.0% | 618us | 0.0% | 0us | `planFilePath` | `<project>/.claude/tools/aidlc-lib.ts:27907` |
| 0.0% | 618us | 0.0% | 0us | `readMarkers` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1678` |
| 0.0% | 614us | 0.0% | 614us | `parseInlineDepsList` | `<project>/.claude/tools/aidlc-unit-dag.ts:111` |
| 0.0% | 612us | 0.0% | 0us | `node:zlib` | `node:zlib:162` |
| 0.0% | 611us | 0.0% | 611us | `listIntentDirs` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 611us | 0.0% | 0us | `activeDirectiveMarkerPath` | `<project>/.claude/tools/aidlc-lib.ts:8690` |
| 0.0% | 611us | 0.0% | 611us | `skipJsoncString` | `<project>/.claude/tools/aidlc-distribution.ts:1259` |
| 0.0% | 611us | 0.0% | 0us | `parseJsoncNode` | `<project>/.claude/tools/aidlc-distribution.ts:1452` |
| 0.0% | 611us | 0.0% | 0us | `resolveActiveDirectiveTarget` | `<project>/.claude/tools/aidlc-lib.ts:8644` |
| 0.0% | 607us | 0.0% | 0us | `parseAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2972` |
| 0.0% | 605us | 0.0% | 605us | `existsSync` | `node:fs` |
| 0.0% | 605us | 0.0% | 0us | `delegatedWorktreeIntent` | `<project>/.claude/tools/aidlc-record-core.ts:2036` |
| 0.0% | 605us | 0.0% | 0us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1838` |
| 0.0% | 604us | 0.0% | 604us | `(module)` | `<project>/.claude/tools/aidlc-model-policy.ts:98` |
| 0.0% | 598us | 0.0% | 598us | `/^outputs:\s*(.+?)\s*$/m` | `[native code]` |
| 0.0% | 598us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7841` |
| 0.0% | 598us | 0.0% | 0us | `parseRuleHeadings` | `<project>/.claude/tools/aidlc-graph.ts:1139` |
| 0.0% | 597us | 0.0% | 0us | `aidlcDispatcherTarget` | `<project>/.claude/tools/aidlc-distribution.ts:125` |
| 0.0% | 597us | 0.0% | 0us | `claudeSettingsHookTargets` | `<project>/.claude/tools/aidlc-distribution.ts:187` |
| 0.0% | 596us | 0.0% | 596us | `writeSync` | `node:fs` |
| 0.0% | 592us | 0.0% | 0us | `providerDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:4079` |
| 0.0% | 592us | 0.0% | 592us | `detectAwsCredentials` | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.0% | 592us | 0.0% | 0us | `providerIssues` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:2667` |
| 0.0% | 592us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:834` |
| 0.0% | 591us | 0.0% | 0us | `validateStageFrontmatter` | `<project>/.claude/tools/aidlc-stage-schema.ts:728` |
| 0.0% | 590us | 0.0% | 590us | `writeSync` | `[native code]` |
| 0.0% | 590us | 0.0% | 0us | `writeSync` | `node:fs:243` |
| 0.0% | 587us | 0.0% | 587us | `humanReport` | `<project>/.claude/tools/aidlc-doctor.ts:640` |
| 0.0% | 587us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4579` |
| 0.0% | 587us | 0.0% | 0us | `assertKnowledgeRootTrusted` | `<project>/.claude/tools/aidlc-knowledge.ts:1669` |
| 0.0% | 587us | 0.0% | 0us | `unreadDocuments` | `<project>/.claude/tools/aidlc-knowledge.ts:3347` |
| 0.0% | 587us | 0.0% | 587us | `validSpaceFlag` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 586us | 0.0% | 586us | `getHighWaterMark` | `internal:streams/state` |
| 0.0% | 586us | 0.0% | 0us | `Writable` | `internal:streams/writable:181` |
| 0.0% | 586us | 0.0% | 0us | `WritableState` | `internal:streams/writable:139` |
| 0.0% | 586us | 0.0% | 0us | `WriteStream` | `internal:fs/streams:259` |
| 0.0% | 582us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7616` |
| 0.0% | 580us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-lib.ts:10208` |
| 0.0% | 580us | 0.0% | 580us | `reportResult` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.0% | 580us | 0.0% | 580us | `(module)` | `bun:main:3` |
| 0.0% | 576us | 0.0% | 0us | `markerRecord` | `<project>/.claude/tools/aidlc-runtime-paths.ts:337` |
| 0.0% | 576us | 0.0% | 0us | `harnessIdentity` | `<project>/.claude/tools/aidlc-runtime-paths.ts:366` |
| 0.0% | 575us | 0.0% | 0us | `kiroIdeWorkflowsDoctorCheck` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:3839` |
| 0.0% | 575us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:827` |
| 0.0% | 575us | 0.0% | 575us | `readListedIntents` | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.0% | 575us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:406` |
| 0.0% | 575us | 0.0% | 0us | `selectedHarness` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:3739` |
| 0.0% | 573us | 0.0% | 573us | `priority` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 573us | 0.0% | 0us | `discoverProjectHarnesses` | `<project>/.claude/tools/aidlc-runtime-paths.ts:417` |
| 0.0% | 573us | 0.0% | 0us | `(anonymous)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:418` |
| 0.0% | 569us | 0.0% | 569us | `workspaceManifestChecks` | `<project>/.claude/tools/aidlc-workspace-doctor.ts` |
| 0.0% | 569us | 0.0% | 0us | `extractMarkdownSection` | `<project>/.claude/tools/aidlc-markdown.ts:54` |
| 0.0% | 569us | 0.0% | 0us | `refreshActiveMemoryCopy` | `<project>/.claude/tools/aidlc-includes.ts:511` |
| 0.0% | 569us | 0.0% | 0us | `activeMemoryCopyDirs` | `<project>/.claude/tools/aidlc-includes.ts:390` |
| 0.0% | 569us | 0.0% | 569us | `RegExp` | `[native code]` |
| 0.0% | 569us | 0.0% | 569us | `(anonymous)` | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.0% | 565us | 0.0% | 565us | `claimOfLocalRecord` | `<project>/.claude/tools/aidlc-audit.ts` |
| 0.0% | 565us | 0.0% | 0us | `appendAuditBlockAtPath` | `<project>/.claude/tools/aidlc-audit.ts:1628` |
| 0.0% | 564us | 0.0% | 0us | `relativeRecordDir` | `<project>/.claude/tools/aidlc-record-core.ts:226` |
| 0.0% | 564us | 0.0% | 564us | `resolveWorkflowSelection` | `<project>/.claude/tools/aidlc-record-core.ts:1859` |
| 0.0% | 564us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1266` |
| 0.0% | 563us | 0.0% | 563us | `runDiagnosis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 559us | 0.0% | 0us | `readAuditShardTexts` | `<project>/.claude/tools/aidlc-record-core.ts:2700` |
| 0.0% | 559us | 0.0% | 559us | `readAppendOnlyFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.0% | 559us | 0.0% | 0us | `readAuditShardEvents` | `<project>/.claude/tools/aidlc-record-core.ts:2995` |
| 0.0% | 558us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7533` |
| 0.0% | 558us | 0.0% | 0us | `listIntentDirs` | `<project>/.claude/tools/aidlc-locks.ts:251` |
| 0.0% | 557us | 0.0% | 0us | `findCycles` | `<project>/.claude/tools/aidlc-graph.ts:1693` |
| 0.0% | 557us | 0.0% | 557us | `strongconnect` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 557us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:7335` |
| 0.0% | 554us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:4570` |
| 0.0% | 554us | 0.0% | 554us | `syncServiceHolding` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 550us | 0.0% | 550us | `pluginCommandTable` | `<project>/.claude/tools/aidlc-plugin-commands.ts` |
| 0.0% | 550us | 0.0% | 0us | `async collectDoctorReport` | `<project>/.claude/tools/aidlc-utility.ts:5800` |
| 0.0% | 535us | 0.0% | 535us | `openSourceFileRecord` | `<project>/.claude/tools/aidlc-source-file-record.ts` |
| 0.0% | 535us | 0.0% | 0us | `filesystemSourceIdentity` | `<project>/.claude/tools/aidlc-lib.ts:23546` |
| 0.0% | 532us | 0.0% | 0us | `checkStringArray` | `<project>/.claude/tools/aidlc-stage-schema.ts:844` |
| 0.0% | 532us | 0.0% | 0us | `forEach` | `[native code]` |
| 0.0% | 532us | 0.0% | 0us | `validateStageFrontmatter` | `<project>/.claude/tools/aidlc-stage-schema.ts:709` |
| 0.0% | 532us | 0.0% | 532us | `(anonymous)` | `<project>/.claude/tools/aidlc-stage-schema.ts` |
| 0.0% | 530us | 0.0% | 530us | `write` | `[native code]` |
| 0.0% | 530us | 0.0% | 0us | `writeFast` | `internal:fs/streams:382` |
| 0.0% | 530us | 0.0% | 0us | `async main` | `<project>/.claude/tools/aidlc-doctor.ts:875` |
| 0.0% | 528us | 0.0% | 528us | `parseStageFrontmatter` | `<project>/.claude/tools/aidlc-lib.ts:36747` |
| 0.0% | 527us | 0.0% | 0us | `resolveExecutableOnPath` | `<project>/.claude/tools/aidlc-executable-path.ts:30` |
| 0.0% | 527us | 0.0% | 0us | `probeRuntime` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1153` |
| 0.0% | 527us | 0.0% | 0us | `binaryProbe` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:886` |
| 0.0% | 525us | 0.0% | 525us | `internal:primordials` | `internal:primordials:76` |
| 0.0% | 525us | 0.0% | 0us | `internal:errors` | `internal:errors:2` |
| 0.0% | 525us | 0.0% | 0us | `internal:streams/destroy` | `internal:streams/destroy:2` |
| 0.0% | 521us | 0.0% | 521us | `fromEntries` | `[native code]` |
| 0.0% | 521us | 0.0% | 0us | `readRegularFileNoFollowOrThrow` | `<project>/.claude/tools/aidlc-locks.ts:2345` |
| 0.0% | 521us | 0.0% | 521us | `linksSteadyWhileReading` | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.0% | 521us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1271` |
| 0.0% | 521us | 0.0% | 0us | `safeRead` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1760` |
| 0.0% | 521us | 0.0% | 521us | `(anonymous)` | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.0% | 520us | 0.0% | 0us | `collectPluginStatus` | `<project>/.claude/tools/aidlc-plugin.ts:1095` |
| 0.0% | 520us | 0.0% | 520us | `comparePluginState` | `<project>/.claude/tools/aidlc-plugin.ts` |
| 0.0% | 515us | 0.0% | 0us | `markReapGateReleasable` | `<project>/.claude/tools/aidlc-locks.ts:1340` |
| 0.0% | 515us | 0.0% | 0us | `releaseCanonicalOwnerStampedLock` | `<project>/.claude/tools/aidlc-locks.ts:1606` |
| 0.0% | 508us | 0.0% | 0us | `runtimeCommandFiles` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:810` |
| 0.0% | 508us | 0.0% | 0us | `walkTextFiles` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:775` |
| 0.0% | 508us | 0.0% | 0us | `probeRuntime` | `<project>/.claude/tools/aidlc-config-diagnostics.ts:1147` |
| 0.0% | 506us | 0.0% | 0us | `resolveChat` | `<project>/.claude/tools/aidlc-record-core.ts:1527` |
| 0.0% | 506us | 0.0% | 0us | `helperSessionRoot` | `<project>/.claude/tools/aidlc-record-core.ts:996` |
| 0.0% | 506us | 0.0% | 0us | `helperSessionPath` | `<project>/.claude/tools/aidlc-record-core.ts:991` |
| 0.0% | 506us | 0.0% | 0us | `docsRoot` | `<project>/.claude/tools/aidlc-record-core.ts:161` |
| 0.0% | 506us | 0.0% | 0us | `readHookHealth` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1648` |
| 0.0% | 506us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1290` |
| 0.0% | 506us | 0.0% | 0us | `hooksHealthReadDir` | `<project>/.claude/tools/aidlc-lib.ts:27502` |
| 0.0% | 506us | 0.0% | 506us | `join` | `[native code]` |
| 0.0% | 505us | 0.0% | 505us | `seedCustomIdentifiers` | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.0% | 505us | 0.0% | 0us | `runDoctorAnalysis` | `<project>/.claude/tools/aidlc-doctor-bundle.ts:1302` |
| 0.0% | 500us | 0.0% | 0us | `(module)` | `<project>/.claude/tools/aidlc-utility.ts:8180` |
| 0.0% | 497us | 0.0% | 497us | `markReapGateReleasable` | `<project>/.claude/tools/aidlc-locks.ts:1336` |
| 0.0% | 495us | 0.0% | 495us | `(module)` | `<project>/.claude/tools/aidlc-command.ts:249` |
| 0.0% | 484us | 0.0% | 0us | `validateStageFrontmatter` | `<project>/.claude/tools/aidlc-stage-schema.ts:601` |

## Function Details

### `spawnSync`
`[native code]` | Self: 65.1% (623.2ms) | Total: 65.1% (623.2ms) | Samples: 787

**Called by:**
- `spawnSync` (212)
- `heldWordsRow` (145)
- `workspaceManifestChecks` (128)
- `heldWordsRow` (116)
- `heldWordsRow` (85)
- `async collectDoctorReport` (53)
- `committedRecordIgnoreConflicts` (48)

### `fileURLToPath`
`[native code]` | Self: 8.6% (82.5ms) | Total: 8.6% (82.5ms) | Samples: 1

**Called by:**
- `fileURLToPath` (1)

### `anonymous`
`[native code]` | Self: 4.9% (47.6ms) | Total: 15.2% (146.3ms) | Samples: 10

**Called by:**
- `node:crypto` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/transform` (7)
- `internal:streams/duplex` (6)
- `internal:streams/readable` (3)
- `get WriteStream` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (1)
- `internal:stream` (1)
- `internal:errors` (1)
- `node:stream` (1)
- `node:zlib` (1)

**Calls:**
- `internal:streams/transform` (7)
- `internal:streams/lazy_transform` (7)
- `internal:streams/duplex` (6)
- `internal:streams/readable` (3)
- `internal:fs/streams` (2)
- `internal:streams/destroy` (1)
- `node:stream` (1)
- `internal:primordials` (1)
- `internal:stream` (1)
- `internal:errors` (1)

### `(module)`
`<project>/.claude/tools/aidlc-pdf.ts:24` | Self: 2.5% (24.0ms) | Total: 2.5% (24.0ms) | Samples: 1

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 1.8% (18.1ms) | Total: 1.8% (18.1ms) | Samples: 32

**Called by:**
- `async collectDoctorReport` (30)
- `async main` (2)

### `parse`
`[native code]` | Self: 0.8% (8.4ms) | Total: 0.8% (8.4ms) | Samples: 7

**Called by:**
- `loadStageGraphAll` (1)
- `readHarnessName` (1)
- `markerRecord` (1)
- `projectEvidence` (1)
- `workspaceManifestChecks` (1)
- `loadScopeGridForMapping` (1)
- `readGraphStages` (1)

### `set`
`[native code]` | Self: 0.8% (7.8ms) | Total: 0.8% (7.8ms) | Samples: 5

**Called by:**
- `gridCostSummary` (5)

### `readFileSync`
`[native code]` | Self: 0.6% (6.0ms) | Total: 1.2% (12.1ms) | Samples: 6

**Called by:**
- `readFileSync` (6)
- `readHarnessName` (2)
- `agentRules` (2)
- `contributionSources` (1)
- `parseAgentFrontmatter` (1)

**Calls:**
- `readFileSync` (6)

### `node:path`
`node:path:9` | Self: 0.5% (5.1ms) | Total: 0.5% (5.1ms) | Samples: 1

### `validateScope`
`<project>/.claude/tools/aidlc-graph.ts:1813` | Self: 0.4% (4.5ms) | Total: 0.4% (4.5ms) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `instructionStates`
`<project>/.claude/tools/aidlc-config-diagnostics.ts` | Self: 0.4% (4.1ms) | Total: 0.4% (4.1ms) | Samples: 1

**Called by:**
- `instructionFileDoctorCheck` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-record-core.ts:652` | Self: 0.3% (3.0ms) | Total: 0.3% (3.0ms) | Samples: 1

**Called by:**
- `every` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7614` | Self: 0.3% (2.9ms) | Total: 0.3% (2.9ms) | Samples: 1

### `doctorParkedAttempts`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.2% (2.7ms) | Total: 0.2% (2.7ms) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `stripFencedCodeBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:83` | Self: 0.2% (2.6ms) | Total: 0.2% (2.6ms) | Samples: 2

**Called by:**
- `extractMarkdownSection` (2)

### `existsSync`
`[native code]` | Self: 0.2% (2.6ms) | Total: 0.2% (2.6ms) | Samples: 3

**Called by:**
- `existsSync` (3)

### `/^inputs:\s*(.+?)\s*$/m`
`[native code]` | Self: 0.2% (2.2ms) | Total: 0.2% (2.2ms) | Samples: 1

**Called by:**
- `scalarField` (1)

### `rmSync`
`[native code]` | Self: 0.2% (2.1ms) | Total: 0.2% (2.1ms) | Samples: 3

**Called by:**
- `releaseOwnerStampedLock` (3)

### `/^\s+([a-z_]+):\s*(.+?)\s*$/`
`[native code]` | Self: 0.2% (2.1ms) | Total: 0.2% (2.1ms) | Samples: 1

**Called by:**
- `match` (1)

### `match`
`[native code]` | Self: 0.2% (2.0ms) | Total: 0.5% (5.2ms) | Samples: 3

**Called by:**
- `listField` (1)
- `loadRules` (1)
- `scalarField` (1)
- `extractStateFields` (1)
- `objectListField` (1)

**Calls:**
- `/^support_agents:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` (1)
- `/^\s+([a-z_]+):\s*(.+?)\s*$/` (1)

### `split`
`[native code]` | Self: 0.2% (2.0ms) | Total: 0.2% (2.0ms) | Samples: 2

**Called by:**
- `parseStageFrontmatter` (1)
- `parseRuleHeadings` (1)

### `stageEnabledBySelection`
`<project>/.claude/tools/aidlc-lib.ts:1410` | Self: 0.2% (2.0ms) | Total: 0.2% (2.0ms) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `parseInlineDepsList`
`<project>/.claude/tools/aidlc-unit-dag.ts:106` | Self: 0.2% (1.9ms) | Total: 0.2% (1.9ms) | Samples: 2

**Called by:**
- `parseStageFrontmatter` (2)

### `Set`
`[native code]` | Self: 0.1% (1.8ms) | Total: 0.1% (1.8ms) | Samples: 3

**Called by:**
- `(anonymous)` (2)
- `validateStageFrontmatter` (1)

### `test`
`[native code]` | Self: 0.1% (1.8ms) | Total: 0.2% (2.5ms) | Samples: 2

**Called by:**
- `filter` (1)
- `runtimeRequirements` (1)
- `stripFencedCodeBlocks` (1)

**Calls:**
- `/\bbun\s+[^\n]*(?:aidlc\|\.ts)/` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.1% (1.8ms) | Total: 0.1% (1.8ms) | Samples: 3

**Called by:**
- `filter` (2)
- `map` (1)

### `filter`
`[native code]` | Self: 0.1% (1.8ms) | Total: 2.5% (24.0ms) | Samples: 2

**Called by:**
- `activeMemoryCopyDrift` (10)
- `workspaceManifestChecks` (7)
- `(anonymous)` (3)
- `git` (2)
- `humanReport` (1)
- `validateStageFrontmatter` (1)
- `async collectDoctorReport` (1)
- `async collectDoctorReport` (1)
- `realFolderChain` (1)
- `producersOf` (1)

**Calls:**
- `(anonymous)` (10)
- `(anonymous)` (6)
- `some` (2)
- `(anonymous)` (2)
- `(anonymous)` (2)
- `test` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `readdirSync`
`[native code]` | Self: 0.1% (1.7ms) | Total: 0.3% (3.5ms) | Samples: 3

**Called by:**
- `readdirSync` (3)
- `discoverProjectHarnesses` (1)
- `stageGraphDrift` (1)
- `listIntentDirs` (1)

**Calls:**
- `readdirSync` (3)

### `(anonymous)`
`<project>/.claude/tools/aidlc-unit-dag.ts` | Self: 0.1% (1.7ms) | Total: 0.1% (1.7ms) | Samples: 2

**Called by:**
- `map` (2)

### `normalizePath`
`bun:ffi` | Self: 0.1% (1.7ms) | Total: 0.1% (1.7ms) | Samples: 1

**Called by:**
- `dlopen` (1)

### `scalarField`
`<project>/.claude/tools/aidlc-lib.ts:36582` | Self: 0.1% (1.7ms) | Total: 0.5% (5.3ms) | Samples: 2

**Called by:**
- `parseStageFrontmatter` (4)
- `loadScopeMetadataAll` (1)

**Calls:**
- `/^inputs:\s*(.+?)\s*$/m` (1)
- `match` (1)
- `/^outputs:\s*(.+?)\s*$/m` (1)

### `linuxProcessGeneration`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (1.6ms) | Total: 0.1% (1.6ms) | Samples: 1

**Called by:**
- `processGeneration` (1)

### `normalizeSpawnArguments`
`node:child_process:477` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `probeActiveDirective`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.1% (1.4ms) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `detectLeakedLocks` (1)

### `ensureWorkspaceEngineFolder`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1588` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 1

**Called by:**
- `workspaceEnginePath` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:84` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 2

**Called by:**
- `filter` (2)

### `copyDataProperties`
`[native code]` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 2

**Called by:**
- `spawnSync` (1)
- `resolveRecordDir` (1)

### `validateStageFrontmatter`
`<project>/.claude/tools/aidlc-stage-schema.ts` | Self: 0.1% (1.3ms) | Total: 0.1% (1.3ms) | Samples: 2

**Called by:**
- `async collectDoctorReport` (2)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `contributionSources` (1)

### `replace`
`[native code]` | Self: 0.1% (1.2ms) | Total: 0.1% (1.2ms) | Samples: 2

**Called by:**
- `aidlcDispatcherTarget` (1)
- `maskSecretShapes` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts:1511` | Self: 0.1% (1.1ms) | Total: 0.1% (1.1ms) | Samples: 2

**Called by:**
- `some` (2)

### `hostLine`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `readShippedHarnessData` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `map` (1)

### `/^support_agents:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `match` (1)

### `/^## Rules every agent follows[ \t]*$/m`
`[native code]` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `exec` (1)

### `vscodeWorkspaceRequestCapDoctorCheck`
`<project>/.claude/tools/aidlc-config-diagnostics.ts` | Self: 0.1% (1.0ms) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `async main` (1)

### `parseArgs`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.1% (976us) | Total: 0.1% (976us) | Samples: 1

**Called by:**
- `async main` (1)

### `parseRuleHeadings`
`<project>/.claude/tools/aidlc-graph.ts:1145` | Self: 0.1% (966us) | Total: 0.1% (966us) | Samples: 1

**Called by:**
- `loadRules` (1)

### `knownPluginNames`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.0% (955us) | Total: 0.0% (955us) | Samples: 1

**Called by:**
- `appendPluginDoctorChecks` (1)

### `agentRulesSection`
`<project>/.claude/tools/aidlc-includes.ts` | Self: 0.0% (911us) | Total: 0.0% (911us) | Samples: 1

**Called by:**
- `agentRules` (1)

### `activeMemoryCopyDir`
`<project>/.claude/tools/aidlc-includes.ts` | Self: 0.0% (896us) | Total: 0.0% (896us) | Samples: 1

**Called by:**
- `removeEarlierActiveMemoryCopy` (1)

### `normalizeSpawnArguments`
`node:child_process:472` | Self: 0.0% (796us) | Total: 0.0% (796us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-source-file-record.ts` | Self: 0.0% (782us) | Total: 0.0% (782us) | Samples: 1

**Called by:**
- `generatorResume` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-executable-path.ts:43` | Self: 0.0% (770us) | Total: 0.0% (770us) | Samples: 1

**Called by:**
- `find` (1)

### `noteQuestionRow`
`<project>/.claude/tools/aidlc-questions.ts` | Self: 0.0% (754us) | Total: 0.0% (754us) | Samples: 1

**Called by:**
- `tapQuestionLedger` (1)

### `streamConstruct`
`internal:fs/streams` | Self: 0.0% (748us) | Total: 0.0% (748us) | Samples: 1

**Called by:**
- `constructNT` (1)

### `releasedHarnessData`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.0% (745us) | Total: 0.0% (745us) | Samples: 1

**Called by:**
- `shippedPersonaTwins` (1)

### `walkWorkspaceSource`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (740us) | Total: 0.0% (740us) | Samples: 1

**Called by:**
- `workspaceSourceStateUncached` (1)

### `realpathSync`
`[native code]` | Self: 0.0% (735us) | Total: 0.1% (1.4ms) | Samples: 1

**Called by:**
- `realpathSync` (1)
- `filesystemSourceIdentity` (1)

**Calls:**
- `realpathSync` (1)

### `rawFingerprintForm`
`<project>/.claude/tools/aidlc-review-manifest.ts` | Self: 0.0% (731us) | Total: 0.0% (731us) | Samples: 1

**Called by:**
- `walkWorkspaceSource` (1)

### `copyLaunchPreloadRow`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.0% (727us) | Total: 0.0% (727us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `/\bbun\s+[^\n]*(?:aidlc\|\.ts)/`
`[native code]` | Self: 0.0% (723us) | Total: 0.0% (723us) | Samples: 1

**Called by:**
- `test` (1)

### `replaceAll`
`[native code]` | Self: 0.0% (723us) | Total: 0.0% (723us) | Samples: 1

**Called by:**
- `recoveryRepoCandidates` (1)

### `(anonymous)`
`internal:streams/readable` | Self: 0.0% (717us) | Total: 0.0% (717us) | Samples: 1

**Called by:**
- `once` (1)

### `/^scopes:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m`
`[native code]` | Self: 0.0% (706us) | Total: 0.0% (706us) | Samples: 1

**Called by:**
- `listField` (1)

### `parseActiveDirectiveOutOfDate`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (701us) | Total: 0.0% (701us) | Samples: 1

**Called by:**
- `parseActiveDirectiveMarker` (1)

### `walk`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (698us) | Total: 0.0% (698us) | Samples: 1

**Called by:**
- `filesystemSourceIdentity` (1)

### `numericStageOrder`
`<project>/.claude/tools/aidlc-graph.ts` | Self: 0.0% (697us) | Total: 0.0% (697us) | Samples: 1

**Called by:**
- `sort` (1)

### `claudeSettingsHookTargets`
`<project>/.claude/tools/aidlc-distribution.ts` | Self: 0.0% (692us) | Total: 0.0% (692us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `parseRuleHeadings`
`<project>/.claude/tools/aidlc-graph.ts:1180` | Self: 0.0% (687us) | Total: 0.0% (687us) | Samples: 1

**Called by:**
- `loadRules` (1)

### `registryExcludedPath`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (683us) | Total: 0.0% (683us) | Samples: 1

**Called by:**
- `walk` (1)

### `add`
`[native code]` | Self: 0.0% (678us) | Total: 0.0% (678us) | Samples: 1

**Called by:**
- `parseStageFrontmatter` (1)

### `isAidlcSensorCachePath`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (677us) | Total: 0.0% (677us) | Samples: 1

**Called by:**
- `walk` (1)

### `parseAuditEvents`
`<project>/.claude/tools/aidlc-doctor-bundle.ts` | Self: 0.0% (673us) | Total: 0.0% (673us) | Samples: 1

**Called by:**
- `reconstructTimeline` (1)

### `skipJsoncString`
`<project>/.claude/tools/aidlc-distribution.ts:1257` | Self: 0.0% (670us) | Total: 0.0% (670us) | Samples: 1

**Called by:**
- `parseJsoncNode` (1)

### `@lazy`
`[native code]` | Self: 0.0% (670us) | Total: 0.0% (670us) | Samples: 1

**Called by:**
- `node:crypto` (1)

### `rejoinedByThisMachine`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.0% (666us) | Total: 0.0% (666us) | Samples: 1

**Called by:**
- `resolveChat` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts:1503` | Self: 0.0% (665us) | Total: 0.0% (665us) | Samples: 1

**Called by:**
- `filter` (1)

### `every`
`[native code]` | Self: 0.0% (664us) | Total: 0.3% (3.6ms) | Samples: 1

**Called by:**
- `withoutCarriedAgentRules` (1)
- `readSessionBinding` (1)

**Calls:**
- `(anonymous)` (1)

### `validScopes`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (662us) | Total: 0.0% (662us) | Samples: 1

**Called by:**
- `selectionAwareDefaultScope` (1)

### `assertNoSymlinkInChainOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2123` | Self: 0.0% (661us) | Total: 0.0% (661us) | Samples: 1

**Called by:**
- `auditShards` (1)

### `normalizeProjectFlagsRecord`
`<project>/.claude/tools/aidlc-settings.ts` | Self: 0.0% (660us) | Total: 0.0% (660us) | Samples: 1

**Called by:**
- `normalizeAidlcSettings` (1)

### `parseActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (653us) | Total: 0.0% (653us) | Samples: 1

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

### `detectLeakedLocks`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.0% (652us) | Total: 0.0% (652us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1858` | Self: 0.0% (651us) | Total: 0.0% (651us) | Samples: 1

**Called by:**
- `registeredRepoDoctorChecks` (1)

### `normalizeSpawnArguments`
`node:child_process` | Self: 0.0% (649us) | Total: 0.0% (649us) | Samples: 1

**Called by:**
- `spawnSync` (1)

### `deduplicateInventory`
`<project>/.claude/tools/aidlc-plugin.ts` | Self: 0.0% (644us) | Total: 0.0% (644us) | Samples: 1

**Called by:**
- `currentRootInventory` (1)

### `artifactsRegistryFor`
`<project>/.claude/tools/aidlc-graph.ts` | Self: 0.0% (639us) | Total: 0.0% (639us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `lexicalInstallRoot`
`<project>/.claude/tools/aidlc-install-paths.ts` | Self: 0.0% (639us) | Total: 0.0% (639us) | Samples: 1

**Called by:**
- `installRoot` (1)

### `projectedFileRepair`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.0% (634us) | Total: 0.0% (634us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36691` | Self: 0.0% (633us) | Total: 0.0% (633us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `parseCloneIdFile`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.0% (632us) | Total: 0.0% (632us) | Samples: 1

**Called by:**
- `shardNamedIn` (1)

### `slice`
`[native code]` | Self: 0.0% (632us) | Total: 0.0% (632us) | Samples: 1

**Called by:**
- `auditBlockField` (1)

### `flagIssues`
`<project>/.claude/tools/aidlc-config-diagnostics.ts` | Self: 0.0% (632us) | Total: 0.0% (632us) | Samples: 1

**Called by:**
- `flagsDoctorCheck` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6441` | Self: 0.0% (630us) | Total: 0.0% (630us) | Samples: 1

### `flatIntoArray`
`[native code]` | Self: 0.0% (629us) | Total: 0.0% (629us) | Samples: 1

**Called by:**
- `flatIntoArrayWithCallback` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:422` | Self: 0.0% (628us) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `async kiroSessionDoctorChecks` (1)
- `modelsPolicyCheck` (1)

**Calls:**
- `harnessIdentity` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36699` | Self: 0.0% (625us) | Total: 0.5% (5.1ms) | Samples: 1

**Called by:**
- `contributionSources` (3)
- `async collectDoctorReport` (2)

**Calls:**
- `scalarField` (4)

### `beat`
`<project>/.claude/tools/aidlc-utility.ts` | Self: 0.0% (623us) | Total: 0.0% (623us) | Samples: 1

**Called by:**
- `firingHooksLastFired` (1)

### `findAllEvents`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (622us) | Total: 0.0% (622us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `engineDirFor`
`<project>/.claude/tools/aidlc-locks.ts:306` | Self: 0.0% (618us) | Total: 0.0% (618us) | Samples: 1

**Called by:**
- `planFilePath` (1)

### `parseInlineDepsList`
`<project>/.claude/tools/aidlc-unit-dag.ts:111` | Self: 0.0% (614us) | Total: 0.0% (614us) | Samples: 1

**Called by:**
- `mapOfListsField` (1)

### `(anonymous)`
`[native code]` | Self: 0.0% (612us) | Total: 0.4% (4.7ms) | Samples: 1

**Called by:**
- `(module)` (4)
- `async doctorUpdateState` (1)
- `node:zlib` (1)

**Calls:**
- `get WriteStream` (3)
- `ReadStream` (1)
- `WriteStream` (1)

### `skipJsoncString`
`<project>/.claude/tools/aidlc-distribution.ts:1259` | Self: 0.0% (611us) | Total: 0.0% (611us) | Samples: 1

**Called by:**
- `parseJsoncNode` (1)

### `listIntentDirs`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.0% (611us) | Total: 0.0% (611us) | Samples: 1

**Called by:**
- `recordKeptEntries` (1)

### `auditBlockField`
`<project>/.claude/tools/aidlc-record-core.ts:2459` | Self: 0.0% (607us) | Total: 0.1% (1.2ms) | Samples: 1

**Called by:**
- `parseAuditShardEvents` (1)
- `parseAuditShardEvents` (1)

**Calls:**
- `slice` (1)

### `existsSync`
`node:fs` | Self: 0.0% (605us) | Total: 0.0% (605us) | Samples: 1

**Called by:**
- `delegatedWorktreeIntent` (1)

### `(module)`
`<project>/.claude/tools/aidlc-model-policy.ts:98` | Self: 0.0% (604us) | Total: 0.0% (604us) | Samples: 1

### `/^outputs:\s*(.+?)\s*$/m`
`[native code]` | Self: 0.0% (598us) | Total: 0.0% (598us) | Samples: 1

**Called by:**
- `scalarField` (1)

### `writeSync`
`node:fs` | Self: 0.0% (596us) | Total: 0.0% (596us) | Samples: 1

**Called by:**
- `writeAll` (1)

### `detectAwsCredentials`
`<project>/.claude/tools/aidlc-config-diagnostics.ts` | Self: 0.0% (592us) | Total: 0.0% (592us) | Samples: 1

**Called by:**
- `providerIssues` (1)

### `writeSync`
`[native code]` | Self: 0.0% (590us) | Total: 0.0% (590us) | Samples: 1

**Called by:**
- `writeSync` (1)

### `validSpaceFlag`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (587us) | Total: 0.0% (587us) | Samples: 1

**Called by:**
- `assertKnowledgeRootTrusted` (1)

### `humanReport`
`<project>/.claude/tools/aidlc-doctor.ts:640` | Self: 0.0% (587us) | Total: 0.0% (587us) | Samples: 1

**Called by:**
- `async main` (1)

### `getHighWaterMark`
`internal:streams/state` | Self: 0.0% (586us) | Total: 0.0% (586us) | Samples: 1

**Called by:**
- `WritableState` (1)

### `(module)`
`bun:main:3` | Self: 0.0% (580us) | Total: 0.0% (580us) | Samples: 1

### `reportResult`
`<project>/.claude/tools/aidlc-lib.ts` | Self: 0.0% (580us) | Total: 0.0% (580us) | Samples: 1

**Called by:**
- `(module)` (1)

### `readListedIntents`
`<project>/.claude/tools/aidlc-record-core.ts` | Self: 0.0% (575us) | Total: 0.0% (575us) | Samples: 1

**Called by:**
- `readIntentRegistry` (1)

### `priority`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.0% (573us) | Total: 0.0% (573us) | Samples: 1

**Called by:**
- `(anonymous)` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts` | Self: 0.0% (569us) | Total: 0.0% (569us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `RegExp`
`[native code]` | Self: 0.0% (569us) | Total: 0.0% (569us) | Samples: 1

**Called by:**
- `extractMarkdownSection` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts` | Self: 0.0% (569us) | Total: 0.0% (569us) | Samples: 1

**Called by:**
- `map` (1)

### `claimOfLocalRecord`
`<project>/.claude/tools/aidlc-audit.ts` | Self: 0.0% (565us) | Total: 0.0% (565us) | Samples: 1

**Called by:**
- `appendAuditBlockAtPath` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1859` | Self: 0.0% (564us) | Total: 0.0% (564us) | Samples: 1

**Called by:**
- `relativeRecordDir` (1)

### `runDiagnosis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts` | Self: 0.0% (563us) | Total: 0.0% (563us) | Samples: 1

**Called by:**
- `runDoctorAnalysis` (1)

### `readAppendOnlyFileNoFollowOrThrow`
`<project>/.claude/tools/aidlc-locks.ts` | Self: 0.0% (559us) | Total: 0.0% (559us) | Samples: 1

**Called by:**
- `readAuditShardTexts` (1)

### `strongconnect`
`<project>/.claude/tools/aidlc-graph.ts` | Self: 0.0% (557us) | Total: 0.0% (557us) | Samples: 1

**Called by:**
- `findCycles` (1)

### `syncServiceHolding`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.0% (554us) | Total: 0.0% (554us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `pluginCommandTable`
`<project>/.claude/tools/aidlc-plugin-commands.ts` | Self: 0.0% (550us) | Total: 0.0% (550us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `openSourceFileRecord`
`<project>/.claude/tools/aidlc-source-file-record.ts` | Self: 0.0% (535us) | Total: 0.0% (535us) | Samples: 1

**Called by:**
- `filesystemSourceIdentity` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-stage-schema.ts` | Self: 0.0% (532us) | Total: 0.0% (532us) | Samples: 1

**Called by:**
- `forEach` (1)

### `write`
`[native code]` | Self: 0.0% (530us) | Total: 0.0% (530us) | Samples: 1

**Called by:**
- `writeFast` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36747` | Self: 0.0% (528us) | Total: 0.0% (528us) | Samples: 1

**Called by:**
- `async collectDoctorReport` (1)

### `statSync`
`[native code]` | Self: 0.0% (527us) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `resolveExecutableOnPath` (1)
- `statSync` (1)

**Calls:**
- `statSync` (1)

### `internal:primordials`
`internal:primordials:76` | Self: 0.0% (525us) | Total: 0.0% (525us) | Samples: 1

**Called by:**
- `anonymous` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts` | Self: 0.0% (521us) | Total: 0.0% (521us) | Samples: 1

**Called by:**
- `filter` (1)

### `linksSteadyWhileReading`
`<project>/.claude/tools/aidlc-runtime-paths.ts` | Self: 0.0% (521us) | Total: 0.0% (521us) | Samples: 1

**Called by:**
- `readRegularFileNoFollowOrThrow` (1)

### `fromEntries`
`[native code]` | Self: 0.0% (521us) | Total: 0.0% (521us) | Samples: 1

**Called by:**
- `git` (1)

### `comparePluginState`
`<project>/.claude/tools/aidlc-plugin.ts` | Self: 0.0% (520us) | Total: 0.0% (520us) | Samples: 1

**Called by:**
- `collectPluginStatus` (1)

### `writeFileSync`
`[native code]` | Self: 0.0% (515us) | Total: 0.1% (1.0ms) | Samples: 1

**Called by:**
- `writeFileSync` (1)
- `markReapGateReleasable` (1)

**Calls:**
- `writeFileSync` (1)

### `join`
`[native code]` | Self: 0.0% (506us) | Total: 0.0% (506us) | Samples: 1

**Called by:**
- `helperSessionPath` (1)

### `seedCustomIdentifiers`
`<project>/.claude/tools/aidlc-doctor-bundle.ts` | Self: 0.0% (505us) | Total: 0.0% (505us) | Samples: 1

**Called by:**
- `runDoctorAnalysis` (1)

### `markReapGateReleasable`
`<project>/.claude/tools/aidlc-locks.ts:1336` | Self: 0.0% (497us) | Total: 0.0% (497us) | Samples: 1

**Called by:**
- `releaseReapClaim` (1)

### `(module)`
`<project>/.claude/tools/aidlc-command.ts:249` | Self: 0.0% (495us) | Total: 0.0% (495us) | Samples: 1

### `deriveNonInteractivePath`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:670` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `probeRuntime` (3)

**Calls:**
- `defaultRun` (3)

### `projectEvidence`
`<project>/.claude/tools/aidlc-plugin.ts:859` | Self: 0.0% (0us) | Total: 0.0% (822us) | Samples: 0

**Called by:**
- `collectPluginStatus` (1)

**Calls:**
- `parse` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7335` | Self: 0.0% (0us) | Total: 0.0% (557us) | Samples: 0

**Calls:**
- `findCycles` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:880` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `(module)` (3)

**Calls:**
- `async main` (2)
- `async main` (1)

### `probeRuntime`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1145` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `runtimeDoctorChecks` (3)

**Calls:**
- `deriveNonInteractivePath` (3)

### `planFilePath`
`<project>/.claude/tools/aidlc-lib.ts:27907` | Self: 0.0% (0us) | Total: 0.0% (618us) | Samples: 0

**Called by:**
- `readMarkers` (1)

**Calls:**
- `engineDirFor` (1)

### `firingHooksLastFired`
`<project>/.claude/tools/aidlc-utility.ts:4118` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `resolveWorkflowSelection` (1)
- `resolveWorkflowSelection` (1)

### `loadScopeGrid`
`<project>/.claude/tools/aidlc-graph.ts:1030` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `subgraphForScope` (1)

**Calls:**
- `scopeGridPath` (1)

### `spawnSync`
`node:child_process:250` | Self: 0.0% (0us) | Total: 16.1% (154.1ms) | Samples: 0

**Called by:**
- `git` (110)
- `doctorParkedAttempts` (86)
- `defaultRun` (11)
- `startGit` (5)

**Calls:**
- `spawnSync` (212)

### `registeredRepoDoctorChecks`
`<project>/.claude/tools/aidlc-utility.ts:4396` | Self: 0.0% (0us) | Total: 0.0% (651us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `unmadeInputs`
`<project>/.claude/tools/aidlc-graph.ts:1941` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Called by:**
- `validateGrid` (1)

**Calls:**
- `sort` (1)

### `mapOfListsField`
`<project>/.claude/tools/aidlc-lib.ts:37268` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `parseStageFrontmatter` (3)

**Calls:**
- `parseInlineDepsList` (2)
- `parseInlineDepsList` (1)

### `validateGrid`
`<project>/.claude/tools/aidlc-graph.ts:1877` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `unmadeInputs` (1)

### `parseAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2972` | Self: 0.0% (0us) | Total: 0.0% (607us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `auditBlockField` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5663` | Self: 0.0% (0us) | Total: 0.0% (703us) | Samples: 0

**Calls:**
- `filter` (1)

### `releaseAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1865` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (2)

**Calls:**
- `releaseAuditReceipt` (2)

### `activeMemoryCopyDirs`
`<project>/.claude/tools/aidlc-includes.ts:390` | Self: 0.0% (0us) | Total: 0.0% (569us) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `map` (1)

### `heldWordsRow`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:111` | Self: 0.0% (0us) | Total: 7.7% (74.2ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (44)
- `workspaceManifestChecks` (41)

**Calls:**
- `spawnSync` (85)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1385` | Self: 0.0% (0us) | Total: 0.1% (1.6ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `tryCreateOwnerStampedDir` (1)

### `resolveExecutableOnPath`
`<project>/.claude/tools/aidlc-executable-path.ts:30` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `binaryProbe` (1)

**Calls:**
- `statSync` (1)

### `collectPluginStatus`
`<project>/.claude/tools/aidlc-plugin.ts:1090` | Self: 0.0% (0us) | Total: 0.3% (3.7ms) | Samples: 0

**Called by:**
- `pluginCheck` (2)

**Calls:**
- `discoverPluginInventory` (1)
- `currentRootInventory` (1)

### `refreshActiveMemory`
`<project>/.claude/tools/aidlc-includes.ts:582` | Self: 0.0% (0us) | Total: 0.9% (9.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (9)

**Calls:**
- `refreshActiveMemoryCopy` (7)
- `refreshActiveMemoryCopy` (1)
- `refreshActiveMemoryCopy` (1)

### `contributionSources`
`<project>/.claude/tools/aidlc-plugin.ts:1717` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `readFileSync` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:105` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `installedAgentRules` (2)

**Calls:**
- `readFileSync` (2)

### `auditShardName`
`<project>/.claude/tools/aidlc-record-core.ts:2504` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `auditFilePath` (1)

**Calls:**
- `scopedAuditShardName` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:822` | Self: 0.0% (0us) | Total: 0.5% (5.1ms) | Samples: 0

**Calls:**
- `pluginCheck` (4)

### `producersOf`
`<project>/.claude/tools/aidlc-graph.ts:1501` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `filter` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6262` | Self: 0.0% (0us) | Total: 0.7% (6.7ms) | Samples: 0

**Calls:**
- `workspaceSourceStateUncached` (8)
- `workspaceSourceState` (2)

### `ensureWorkspaceEngineFolder`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1599` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `workspaceEnginePath` (1)

**Calls:**
- `realFolderChain` (1)

### `loadScopeMapping`
`<project>/.claude/tools/aidlc-lib.ts:36267` | Self: 0.0% (0us) | Total: 0.0% (721us) | Samples: 0

**Called by:**
- `validScopes` (1)

**Calls:**
- `loadScopeGridForMapping` (1)

### `consumedArtifactProducerCollisions`
`<project>/.claude/tools/aidlc-graph.ts:1532` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (4)

**Calls:**
- `map` (4)

### `hasStoredMessages`
`<project>/.claude/tools/aidlc-message-store.ts:220` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `recordIds` (1)

### `defaultRun`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:638` | Self: 0.0% (0us) | Total: 0.7% (7.5ms) | Samples: 0

**Called by:**
- `probeHarnessCli` (9)
- `deriveNonInteractivePath` (3)

**Calls:**
- `spawnSync` (11)
- `spawnSync` (1)

### `listField`
`<project>/.claude/tools/aidlc-lib.ts:36609` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `parseStageFrontmatter` (2)

**Calls:**
- `match` (1)
- `/^scopes:\s*\n((?:[ \t]+-[ \t]+[^\r\n]+\r?\n?)+)/m` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:205` | Self: 0.0% (0us) | Total: 8.2% (78.9ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (105)

**Calls:**
- `untrackedSetupLine` (56)
- `untrackedSetupLine` (49)

### `walk`
`<project>/.claude/tools/aidlc-lib.ts:23921` | Self: 0.0% (0us) | Total: 0.0% (683us) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `registryExcludedPath` (1)

### `binaryProbe`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:886` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `probeRuntime` (1)

**Calls:**
- `resolveExecutableOnPath` (1)

### `walkTextFiles`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:775` | Self: 0.0% (0us) | Total: 0.0% (508us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `existsSync` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36710` | Self: 0.0% (0us) | Total: 0.2% (2.1ms) | Samples: 0

**Called by:**
- `contributionSources` (1)

**Calls:**
- `objectListField` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts:1751` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `map` (2)

**Calls:**
- `Set` (2)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6359` | Self: 0.0% (0us) | Total: 0.2% (2.0ms) | Samples: 0

**Calls:**
- `detectLeakedLocks` (1)
- `detectLeakedLocks` (1)

### `readIntentRegistry`
`<project>/.claude/tools/aidlc-record-core.ts:354` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `intentRepos` (1)
- `listIntents` (1)

**Calls:**
- `recordKeptEntries` (2)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:54` | Self: 0.0% (0us) | Total: 0.0% (569us) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `RegExp` (1)

### `acquireAuditLock`
`<project>/.claude/tools/aidlc-locks.ts:1840` | Self: 0.0% (0us) | Total: 0.5% (5.3ms) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (5)

**Calls:**
- `acquireOwnerStampedLock` (5)

### `readAuditShardTexts`
`<project>/.claude/tools/aidlc-record-core.ts:2700` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `readAppendOnlyFileNoFollowOrThrow` (1)

### `normalizeAidlcSettings`
`<project>/.claude/tools/aidlc-settings.ts:452` | Self: 0.0% (0us) | Total: 0.0% (660us) | Samples: 0

**Called by:**
- `resolveWithLayers` (1)

**Calls:**
- `normalizeProjectFlagsRecord` (1)

### `committedRecordIgnoreConflicts`
`<project>/.claude/tools/aidlc-gitignore.ts:26` | Self: 0.0% (0us) | Total: 4.1% (40.0ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (48)

**Calls:**
- `spawnSync` (48)

### `node:stream`
`node:stream:2` | Self: 0.0% (0us) | Total: 3.1% (30.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `validateStageFrontmatter`
`<project>/.claude/tools/aidlc-stage-schema.ts:709` | Self: 0.0% (0us) | Total: 0.0% (532us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `checkStringArray` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5856` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Calls:**
- `find` (2)

### `listIntentDirs`
`<project>/.claude/tools/aidlc-locks.ts:251` | Self: 0.0% (0us) | Total: 0.0% (558us) | Samples: 0

**Called by:**
- `recordKeptEntries` (1)

**Calls:**
- `readdirSync` (1)

### `shardNamedIn`
`<project>/.claude/tools/aidlc-record-core.ts:2617` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `onlyOwnLookRows` (1)

**Calls:**
- `parseCloneIdFile` (1)

### `parseActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:8957` | Self: 0.0% (0us) | Total: 0.0% (701us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerSnapshot` (1)

**Calls:**
- `parseActiveDirectiveOutOfDate` (1)

### `resolveActiveDirectiveTarget`
`<project>/.claude/tools/aidlc-lib.ts:8644` | Self: 0.0% (0us) | Total: 0.0% (611us) | Samples: 0

**Called by:**
- `activeDirectiveMarkerPath` (1)

**Calls:**
- `listIntents` (1)

### `listIntents`
`<project>/.claude/tools/aidlc-record-core.ts:501` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `listIntentDirs` (1)

### `extractStateFields`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1126` | Self: 0.0% (0us) | Total: 0.0% (622us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `match` (1)

### `internal:fs/streams`
`internal:fs/streams:2` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `anonymous` (2)

**Calls:**
- `anonymous` (2)

### `realFolderChain`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1448` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `ensureWorkspaceEngineFolder` (1)

**Calls:**
- `filter` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5956` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Calls:**
- `readAuditShardEvents` (1)

### `loadScopeMetadata`
`<project>/.claude/tools/aidlc-lib.ts:36210` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `pluginsEnabled` (1)

### `some`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `filter` (2)
- `async collectDoctorReport` (1)

**Calls:**
- `(anonymous)` (2)
- `(anonymous)` (1)

### `stateFilePath`
`<project>/.claude/tools/aidlc-record-core.ts:2092` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `readStateFile` (1)

**Calls:**
- `resolveRecordDir` (1)

### `unreadDocuments`
`<project>/.claude/tools/aidlc-knowledge.ts:3347` | Self: 0.0% (0us) | Total: 0.0% (587us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `assertKnowledgeRootTrusted` (1)

### `helperSessionPath`
`<project>/.claude/tools/aidlc-record-core.ts:991` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `helperSessionRoot` (1)

**Calls:**
- `join` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7423` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Calls:**
- `ruleFilesNotHanded` (2)

### `runtimeRequirements`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:830` | Self: 0.0% (0us) | Total: 0.0% (723us) | Samples: 0

**Called by:**
- `probeRuntime` (1)

**Calls:**
- `test` (1)

### `loadAgents`
`<project>/.claude/tools/aidlc-lib.ts:36516` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `parseAgentFrontmatter` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:224` | Self: 0.0% (0us) | Total: 10.9% (105.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (128)

**Calls:**
- `spawnSync` (128)

### `readIntentRegistry`
`<project>/.claude/tools/aidlc-record-core.ts:353` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `listIntents` (2)
- `intentRepos` (1)

**Calls:**
- `readListedIntents` (2)
- `readListedIntents` (1)

### `agentRulesSection`
`<project>/.claude/tools/aidlc-includes.ts:94` | Self: 0.0% (0us) | Total: 0.5% (5.4ms) | Samples: 0

**Called by:**
- `agentRules` (5)

**Calls:**
- `extractMarkdownSection` (3)
- `extractMarkdownSection` (1)
- `extractMarkdownSection` (1)

### `contributionSources`
`<project>/.claude/tools/aidlc-plugin.ts:1681` | Self: 0.0% (0us) | Total: 0.0% (745us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `shippedPersonaTwins` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36707` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)
- `contributionSources` (1)
- `async collectDoctorReport` (1)

**Calls:**
- `listField` (2)
- `parseInlineDepsList` (2)

### `appendAuditBlockAtPath`
`<project>/.claude/tools/aidlc-audit.ts:1630` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (2)

**Calls:**
- `writeAuditBlockAtPath` (2)

### `validateScope`
`<project>/.claude/tools/aidlc-graph.ts:1811` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `subgraphForScope` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1838` | Self: 0.0% (0us) | Total: 0.0% (605us) | Samples: 0

**Called by:**
- `firingHooksLastFired` (1)

**Calls:**
- `delegatedWorktreeIntent` (1)

### `assertKnowledgeRootTrusted`
`<project>/.claude/tools/aidlc-knowledge.ts:1669` | Self: 0.0% (0us) | Total: 0.0% (587us) | Samples: 0

**Called by:**
- `unreadDocuments` (1)

**Calls:**
- `validSpaceFlag` (1)

### `internal:errors`
`internal:errors:2` | Self: 0.0% (0us) | Total: 0.0% (525us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `relativeRecordDir`
`<project>/.claude/tools/aidlc-record-core.ts:226` | Self: 0.0% (0us) | Total: 0.0% (564us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `resolveWorkflowSelection` (1)

### `detectLeakedLocks`
`<project>/.claude/tools/aidlc-locks.ts:2766` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `probeActiveDirective` (1)

### `projectInRepo`
`<project>/.claude/tools/aidlc-git.ts:131` | Self: 0.0% (0us) | Total: 0.5% (4.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (6)

**Calls:**
- `git` (6)

### `forEach`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (532us) | Samples: 0

**Called by:**
- `checkStringArray` (1)

**Calls:**
- `(anonymous)` (1)

### `listIntentDirs`
`<project>/.claude/tools/aidlc-locks.ts:259` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `listIntents` (1)

**Calls:**
- `existsSync` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6550` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Calls:**
- `some` (1)

### `doctorParkedAttempts`
`<project>/.claude/tools/aidlc-utility.ts:3384` | Self: 0.0% (0us) | Total: 0.0% (723us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `recoveryRepoCandidates` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7972` | Self: 0.0% (0us) | Total: 6.4% (61.5ms) | Samples: 0

**Calls:**
- `doctorParkedAttempts` (86)
- `doctorParkedAttempts` (2)
- `doctorParkedAttempts` (1)
- `doctorParkedAttempts` (1)

### `resolveRecordDir`
`<project>/.claude/tools/aidlc-record-core.ts:145` | Self: 0.0% (0us) | Total: 0.4% (4.2ms) | Samples: 0

**Called by:**
- `docsRoot` (1)
- `stateFilePath` (1)
- `auditShards` (1)

**Calls:**
- `resolveWorkflowSelection` (2)
- `copyDataProperties` (1)

### `defaultScopeResolution`
`<project>/.claude/tools/aidlc-lib.ts:36349` | Self: 0.0% (0us) | Total: 0.4% (4.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (5)

**Calls:**
- `selectionAwareDefaultScope` (5)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts:1534` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `map` (1)

**Calls:**
- `producersOf` (1)

### `renderAuditBlock`
`<project>/.claude/tools/aidlc-audit.ts:1028` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `maskSecretShapes` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1304` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `runDiagnosis` (1)
- `runDiagnosis` (1)

### `loadScopeMetadata`
`<project>/.claude/tools/aidlc-lib.ts:36209` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `loadScopeMapping` (2)

**Calls:**
- `loadScopeMetadataAll` (1)
- `loadScopeMetadataAll` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4579` | Self: 0.0% (0us) | Total: 0.0% (587us) | Samples: 0

**Calls:**
- `unreadDocuments` (1)

### `exec`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `extractMarkdownSection` (1)

**Calls:**
- `/^## Rules every agent follows[ \t]*$/m` (1)

### `scopedAuditShardName`
`<project>/.claude/tools/aidlc-record-core.ts:2496` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `auditShardName` (1)

**Calls:**
- `applicableTeamUnitScopeStamp` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7446` | Self: 0.0% (0us) | Total: 1.5% (15.0ms) | Samples: 0

**Calls:**
- `validateGrid` (5)
- `validateGrid` (2)
- `validateScope` (1)
- `validateScope` (1)
- `validateGrid` (1)

### `shippedPersonaTwins`
`<project>/.claude/tools/aidlc-plugin.ts:1534` | Self: 0.0% (0us) | Total: 0.0% (745us) | Samples: 0

**Called by:**
- `contributionSources` (1)

**Calls:**
- `releasedHarnessData` (1)

### `recordFile`
`<project>/.claude/tools/aidlc-lib.ts:23757` | Self: 0.0% (0us) | Total: 0.0% (782us) | Samples: 0

**Called by:**
- `walk` (1)

**Calls:**
- `shas` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5625` | Self: 0.0% (0us) | Total: 0.2% (2.0ms) | Samples: 0

**Calls:**
- `stageEnabledBySelection` (1)

### `generatorResume`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (782us) | Samples: 0

**Called by:**
- `stableFileShas` (1)

**Calls:**
- `(anonymous)` (1)

### `acquireOwnerStampedLockFor`
`<project>/.claude/tools/aidlc-locks.ts:1677` | Self: 0.0% (0us) | Total: 0.5% (5.3ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLock` (5)

**Calls:**
- `create` (3)
- `create` (2)

### `existsSync`
`node:fs:217` | Self: 0.0% (0us) | Total: 0.2% (2.6ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)
- `listIntentDirs` (1)
- `walkTextFiles` (1)

**Calls:**
- `existsSync` (3)

### `reconstructTimeline`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:373` | Self: 0.0% (0us) | Total: 0.0% (673us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `parseAuditEvents` (1)

### `writeActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:549` | Self: 0.0% (0us) | Total: 0.8% (7.7ms) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (7)

**Calls:**
- `activeMemoryCopyDrift` (7)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:58` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `agentRulesSection` (1)

**Calls:**
- `exec` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-graph.ts:1535` | Self: 0.0% (0us) | Total: 0.1% (1.6ms) | Samples: 0

**Called by:**
- `map` (3)

**Calls:**
- `filter` (3)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6962` | Self: 0.0% (0us) | Total: 4.9% (47.7ms) | Samples: 0

**Calls:**
- `spawnSync` (53)

### `untrackedSetupLine`
`<project>/.claude/tools/aidlc-gitignore.ts:123` | Self: 0.0% (0us) | Total: 4.3% (41.5ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (49)

**Calls:**
- `git` (49)

### `acquireReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1380` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `create` (1)

**Calls:**
- `acquireNativeGateMutex` (1)

### `probeRuntime`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1153` | Self: 0.0% (0us) | Total: 0.0% (527us) | Samples: 0

**Called by:**
- `runtimeDoctorChecks` (1)

**Calls:**
- `binaryProbe` (1)

### `installedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:116` | Self: 0.0% (0us) | Total: 1.0% (10.3ms) | Samples: 0

**Called by:**
- `copiedText` (9)

**Calls:**
- `agentRules` (6)
- `agentRules` (2)
- `resolveHarnessRoot` (1)

### `filesystemSourceIdentity`
`<project>/.claude/tools/aidlc-lib.ts:24289` | Self: 0.0% (0us) | Total: 0.2% (2.8ms) | Samples: 0

**Called by:**
- `walkWorkspaceSource` (4)

**Calls:**
- `walk` (1)
- `walk` (1)
- `walk` (1)
- `walk` (1)

### `internal:streams/duplex`
`internal:streams/duplex:2` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `anonymous` (6)

**Calls:**
- `anonymous` (6)

### `async doctorUpdateState`
`<project>/.claude/tools/aidlc-doctor.ts:336` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `async doctorUpdateState` (1)

**Calls:**
- `cachedUpdateState` (1)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1602` | Self: 0.0% (0us) | Total: 0.0% (644us) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseOwnerStampedLock` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5559` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Calls:**
- `loadStageGraphAll` (1)

### `find`
`[native code]` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)
- `envValue` (1)

**Calls:**
- `(anonymous)` (2)
- `(anonymous)` (1)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2995` | Self: 0.0% (0us) | Total: 0.0% (559us) | Samples: 0

**Called by:**
- `firingHooksLastFired` (1)

**Calls:**
- `readAuditShardTexts` (1)

### `installRoot`
`<project>/.claude/tools/aidlc-install-paths.ts:32` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `machineSettingsPath` (1)

**Calls:**
- `lexicalInstallRoot` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5539` | Self: 0.0% (0us) | Total: 0.4% (4.2ms) | Samples: 0

**Calls:**
- `defaultScopeResolution` (5)

### `onlyOwnLookRows`
`<project>/.claude/tools/aidlc-record-core.ts:2584` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `shardNamedIn` (1)

### `walkWorkspaceSource`
`<project>/.claude/tools/aidlc-lib.ts:24606` | Self: 0.0% (0us) | Total: 0.0% (731us) | Samples: 0

**Called by:**
- `workspaceSourceStateUncached` (1)

**Calls:**
- `rawFingerprintForm` (1)

### `readShippedHarnessData`
`<project>/.claude/tools/aidlc-lib.ts:1174` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `pluginsEnabled` (1)

**Calls:**
- `hostLine` (1)

### `probeHarnessCli`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1052` | Self: 0.0% (0us) | Total: 0.5% (5.6ms) | Samples: 0

**Called by:**
- `probeRuntime` (9)

**Calls:**
- `defaultRun` (9)

### `Readable`
`internal:streams/readable:162` | Self: 0.0% (0us) | Total: 0.0% (717us) | Samples: 0

**Called by:**
- `ReadStream` (1)

**Calls:**
- `construct` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7966` | Self: 0.0% (0us) | Total: 0.0% (651us) | Samples: 0

**Calls:**
- `registeredRepoDoctorChecks` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:811` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `async doctorUpdateState` (1)
- `async doctorUpdateState` (1)

### `loadRules`
`<project>/.claude/tools/aidlc-graph.ts:1271` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)
- `ruleFilesNotHanded` (1)
- `async collectDoctorReport` (1)

**Calls:**
- `parseRuleHeadings` (1)
- `parseRuleHeadings` (1)
- `parseRuleHeadings` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36726` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)
- `contributionSources` (1)

**Calls:**
- `mapOfListsField` (3)

### `refreshActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:512` | Self: 0.0% (0us) | Total: 0.0% (896us) | Samples: 0

**Called by:**
- `refreshActiveMemory` (1)

**Calls:**
- `removeEarlierActiveMemoryCopy` (1)

### `heldWordsRow`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:108` | Self: 0.0% (0us) | Total: 11.1% (106.3ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (85)
- `workspaceManifestChecks` (61)

**Calls:**
- `spawnSync` (145)
- `git` (1)

### `claudeSettingsHookTargets`
`<project>/.claude/tools/aidlc-distribution.ts:187` | Self: 0.0% (0us) | Total: 0.0% (597us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `aidlcDispatcherTarget` (1)

### `writeAuditBlockAtPath`
`<project>/.claude/tools/aidlc-audit.ts:1724` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `appendAuditBlockAtPath` (2)

**Calls:**
- `writeAll` (2)

### `appendDoctorReceipt`
`<project>/.claude/tools/aidlc-utility.ts:992` | Self: 0.0% (0us) | Total: 0.5% (5.3ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (4)
- `async collectDoctorReport` (1)

**Calls:**
- `acquireAuditLock` (5)

### `parseJsoncNode`
`<project>/.claude/tools/aidlc-distribution.ts:1440` | Self: 0.0% (0us) | Total: 0.0% (670us) | Samples: 0

**Called by:**
- `parseJsoncNode` (1)

**Calls:**
- `skipJsoncString` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:290` | Self: 0.0% (0us) | Total: 4.1% (40.0ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (48)

**Calls:**
- `committedRecordIgnoreConflicts` (48)

### `recordIds`
`<project>/.claude/tools/aidlc-message-store.ts:239` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `hasStoredMessages` (1)

**Calls:**
- `messageRel` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:788` | Self: 0.0% (0us) | Total: 0.1% (976us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `parseArgs` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:406` | Self: 0.0% (0us) | Total: 0.0% (575us) | Samples: 0

**Called by:**
- `selectedHarness` (1)

**Calls:**
- `readdirSync` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-utility.ts:6551` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `some` (1)

**Calls:**
- `listIntents` (1)

### `writeOwnerStamp`
`<project>/.claude/tools/aidlc-locks.ts:961` | Self: 0.0% (0us) | Total: 0.1% (1.6ms) | Samples: 0

**Called by:**
- `tryCreateOwnerStampedDir` (1)

**Calls:**
- `processGeneration` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4568` | Self: 0.0% (0us) | Total: 0.9% (9.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (15)

**Calls:**
- `runtimeDoctorChecks` (15)

### `messageRel`
`<project>/.claude/tools/aidlc-message-store.ts:141` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `recordIds` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `validateStageFrontmatter`
`<project>/.claude/tools/aidlc-stage-schema.ts:601` | Self: 0.0% (0us) | Total: 0.0% (484us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `filter` (1)

### `acquireOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1625` | Self: 0.0% (0us) | Total: 0.5% (5.3ms) | Samples: 0

**Called by:**
- `acquireAuditLock` (5)

**Calls:**
- `acquireOwnerStampedLockFor` (5)

### `switchesOffLines`
`<project>/.claude/tools/aidlc-recorded-switches.ts:609` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `switchesOff` (1)

### `sort`
`[native code]` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)
- `unmadeInputs` (1)

**Calls:**
- `numericStageOrder` (1)
- `(anonymous)` (1)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1655` | Self: 0.0% (0us) | Total: 0.3% (3.3ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (2)

**Calls:**
- `acquireReapClaim` (1)
- `acquireReapClaim` (1)

### `withoutCarriedAgentRules`
`<project>/.claude/tools/aidlc-includes.ts:149` | Self: 0.0% (0us) | Total: 0.0% (664us) | Samples: 0

**Called by:**
- `copiedText` (1)

**Calls:**
- `every` (1)

### `async kiroSessionDoctorChecks`
`<project>/.claude/tools/aidlc-doctor.ts:536` | Self: 0.0% (0us) | Total: 0.0% (628us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async kiroSessionDoctorChecks` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:253` | Self: 0.0% (0us) | Total: 0.5% (5.4ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (7)

**Calls:**
- `filter` (7)

### `readGraphStages`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1627` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `parse` (1)

### `readHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:910` | Self: 0.0% (0us) | Total: 0.3% (3.1ms) | Samples: 0

**Called by:**
- `runtimeHarnessName` (1)

**Calls:**
- `parse` (1)

### `extractMarkdownSection`
`<project>/.claude/tools/aidlc-markdown.ts:53` | Self: 0.0% (0us) | Total: 0.4% (3.8ms) | Samples: 0

**Called by:**
- `agentRulesSection` (3)

**Calls:**
- `stripFencedCodeBlocks` (2)
- `stripFencedCodeBlocks` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:819` | Self: 0.0% (0us) | Total: 1.0% (10.1ms) | Samples: 0

**Calls:**
- `gitStartCheck` (7)
- `gitStartCheck` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:257` | Self: 0.0% (0us) | Total: 0.5% (4.8ms) | Samples: 0

**Called by:**
- `filter` (6)

**Calls:**
- `projectInRepo` (6)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:827` | Self: 0.0% (0us) | Total: 0.0% (575us) | Samples: 0

**Calls:**
- `kiroIdeWorkflowsDoctorCheck` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1266` | Self: 0.0% (0us) | Total: 0.0% (564us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `relativeRecordDir` (1)

### `doctorParkedAttempts`
`<project>/.claude/tools/aidlc-utility.ts:3359` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `readAuditShardEvents` (1)
- `flatIntoArrayWithCallback` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4569` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `instructionFileDoctorCheck` (1)

### `applicableTeamUnitScopeStamp`
`<project>/.claude/tools/aidlc-record-core.ts:3252` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `scopedAuditShardName` (1)

**Calls:**
- `readStateFile` (1)

### `listIntents`
`<project>/.claude/tools/aidlc-record-core.ts:500` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)
- `async collectDoctorReport` (1)
- `resolveActiveDirectiveTarget` (1)

**Calls:**
- `readIntentRegistry` (2)
- `readIntentRegistry` (1)

### `(module)`
`<project>/.claude/tools/aidlc-doctor.ts:884` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Calls:**
- `async main` (3)

### `humanReport`
`<project>/.claude/tools/aidlc-doctor.ts:596` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `filter` (1)

### `recordKeptEntries`
`<project>/.claude/tools/aidlc-record-core.ts:400` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `readIntentRegistry` (2)

**Calls:**
- `listIntentDirs` (1)
- `listIntentDirs` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5524` | Self: 0.0% (0us) | Total: 0.0% (634us) | Samples: 0

**Calls:**
- `projectedFileRepair` (1)

### `dlopen`
`bun:ffi:154` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `loadPosixGateApi` (1)

**Calls:**
- `normalizePath` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:180` | Self: 0.0% (0us) | Total: 13.3% (127.8ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (159)

**Calls:**
- `heldWordsRow` (61)
- `heldWordsRow` (57)
- `heldWordsRow` (41)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:824` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Calls:**
- `modelsPolicyCheck` (2)
- `modelsPolicyCheck` (1)

### `appendDoctorReceipt`
`<project>/.claude/tools/aidlc-utility.ts:996` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)
- `async collectDoctorReport` (1)

**Calls:**
- `releaseAuditLock` (2)

### `appendAuditBlockAtPath`
`<project>/.claude/tools/aidlc-audit.ts:1628` | Self: 0.0% (0us) | Total: 0.0% (565us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `claimOfLocalRecord` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5607` | Self: 0.0% (0us) | Total: 0.8% (8.5ms) | Samples: 0

**Calls:**
- `contributionSources` (7)
- `contributionSources` (1)
- `contributionSources` (1)

### `readRecord`
`<project>/.claude/tools/aidlc-recorded-switches.ts:107` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `switchesOff` (1)

**Calls:**
- `workspaceEnginePath` (1)

### `markerRecord`
`<project>/.claude/tools/aidlc-runtime-paths.ts:337` | Self: 0.0% (0us) | Total: 0.0% (576us) | Samples: 0

**Called by:**
- `harnessIdentity` (1)

**Calls:**
- `parse` (1)

### `readMachineConfig`
`<project>/.claude/tools/aidlc-machine-config.ts:159` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `cachedUpdateState` (1)

**Calls:**
- `machineSettingsPath` (1)

### `readActiveDirectiveMarkerSnapshot`
`<project>/.claude/tools/aidlc-lib.ts:9019` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarkerRaw` (2)

**Calls:**
- `parseActiveDirectiveMarker` (1)
- `parseActiveDirectiveMarker` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7616` | Self: 0.0% (0us) | Total: 0.0% (582us) | Samples: 0

**Calls:**
- `existsSync` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1271` | Self: 0.0% (0us) | Total: 0.0% (521us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `safeRead` (1)

### `node:crypto`
`node:crypto:57` | Self: 0.0% (0us) | Total: 0.0% (670us) | Samples: 0

**Calls:**
- `@lazy` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7988` | Self: 0.0% (0us) | Total: 0.8% (8.4ms) | Samples: 0

**Calls:**
- `appendDoctorReceipt` (5)
- `appendDoctorReceipt` (4)
- `appendDoctorReceipt` (1)

### `parseJsoncNode`
`<project>/.claude/tools/aidlc-distribution.ts:1452` | Self: 0.0% (0us) | Total: 0.0% (611us) | Samples: 0

**Called by:**
- `parseJsoncNode` (1)

**Calls:**
- `skipJsoncString` (1)

### `appendAuditEntryUnlocked`
`<project>/.claude/tools/aidlc-audit.ts:1299` | Self: 0.0% (0us) | Total: 0.0% (754us) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (1)

**Calls:**
- `tapQuestionLedger` (1)

### `shas`
`<project>/.claude/tools/aidlc-source-file-record.ts:387` | Self: 0.0% (0us) | Total: 0.0% (782us) | Samples: 0

**Called by:**
- `recordFile` (1)

**Calls:**
- `stableFileShas` (1)

### `async kiroSessionDoctorChecks`
`<project>/.claude/tools/aidlc-doctor.ts:513` | Self: 0.0% (0us) | Total: 0.0% (628us) | Samples: 0

**Called by:**
- `async kiroSessionDoctorChecks` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `auditFilePath`
`<project>/.claude/tools/aidlc-record-core.ts:2254` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `auditShardName` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:843` | Self: 0.0% (0us) | Total: 3.6% (35.1ms) | Samples: 0

**Calls:**
- `async collectDoctorReport` (52)
- `async collectDoctorReport` (2)

### `(module)`
`<project>/.claude/tools/aidlc-utility.ts:8180` | Self: 0.0% (0us) | Total: 0.0% (500us) | Samples: 0

**Calls:**
- `map` (1)

### `ruleFilesNotHanded`
`<project>/.claude/tools/aidlc-graph.ts:2710` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `loadRules` (1)
- `loadRules` (1)

### `fastestOf`
`<project>/.claude/tools/aidlc-doctor.ts:277` | Self: 0.0% (0us) | Total: 0.9% (9.4ms) | Samples: 0

**Called by:**
- `gitStartCheck` (7)

**Calls:**
- `startGit` (7)

### `ReadStream`
`internal:fs/streams:86` | Self: 0.0% (0us) | Total: 0.0% (717us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Readable` (1)

### `auditShards`
`<project>/.claude/tools/aidlc-record-core.ts:2651` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `resolveRecordDir` (1)

### `gridCostSummary`
`<project>/.claude/tools/aidlc-lib.ts:38096` | Self: 0.0% (0us) | Total: 0.8% (7.8ms) | Samples: 0

**Called by:**
- `validateGrid` (5)

**Calls:**
- `set` (5)

### `loadScopeMetadataAll`
`<project>/.claude/tools/aidlc-lib.ts:36087` | Self: 0.0% (0us) | Total: 0.0% (745us) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `scalarField` (1)

### `writeFast`
`internal:fs/streams:382` | Self: 0.0% (0us) | Total: 0.0% (530us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `write` (1)

### `(module)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:197` | Self: 0.0% (0us) | Total: 8.6% (82.5ms) | Samples: 0

**Calls:**
- `fileURLToPath` (1)

### `readAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2987` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)
- `doctorParkedAttempts` (1)

**Calls:**
- `auditShards` (1)
- `auditShards` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5789` | Self: 0.0% (0us) | Total: 0.0% (955us) | Samples: 0

**Calls:**
- `appendPluginDoctorChecks` (1)

### `validateGrid`
`<project>/.claude/tools/aidlc-graph.ts:1903` | Self: 0.0% (0us) | Total: 0.8% (7.8ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (5)

**Calls:**
- `gridCostSummary` (5)

### `workspaceEnginePath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1636` | Self: 0.0% (0us) | Total: 0.2% (2.7ms) | Samples: 0

**Called by:**
- `readRecord` (1)
- `messageRel` (1)

**Calls:**
- `ensureWorkspaceEngineFolder` (1)
- `ensureWorkspaceEngineFolder` (1)

### `walk`
`<project>/.claude/tools/aidlc-lib.ts:24245` | Self: 0.0% (0us) | Total: 0.0% (782us) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `recordFile` (1)

### `internal:stream`
`internal:stream:2` | Self: 0.0% (0us) | Total: 3.1% (30.0ms) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `copiedText`
`<project>/.claude/tools/aidlc-includes.ts:482` | Self: 0.0% (0us) | Total: 1.0% (10.3ms) | Samples: 0

**Called by:**
- `(anonymous)` (9)

**Calls:**
- `installedAgentRules` (9)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:875` | Self: 0.0% (0us) | Total: 0.0% (530us) | Samples: 0

**Calls:**
- `writeFast` (1)

### `jsoncTree`
`<project>/.claude/tools/aidlc-distribution.ts:1488` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `jsoncDocumentValue` (2)

**Calls:**
- `parseJsoncNode` (2)

### `releaseReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1431` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `create` (2)

**Calls:**
- `releaseOwnerStampedLock` (2)

### `jsoncDocumentValue`
`<project>/.claude/tools/aidlc-distribution.ts:1506` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `registryList` (2)

**Calls:**
- `jsoncTree` (2)

### `appendAuditEntryUnlocked`
`<project>/.claude/tools/aidlc-audit.ts:1295` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (1)

**Calls:**
- `renderAuditBlock` (1)

### `switchesOff`
`<project>/.claude/tools/aidlc-recorded-switches.ts:145` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `switchesOffLines` (1)

**Calls:**
- `readRecord` (1)

### `intentRepos`
`<project>/.claude/tools/aidlc-lib.ts:27234` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `workspaceSourceState` (2)

**Calls:**
- `readIntentRegistry` (1)
- `readIntentRegistry` (1)

### `currentRootInventory`
`<project>/.claude/tools/aidlc-plugin.ts:561` | Self: 0.0% (0us) | Total: 0.0% (644us) | Samples: 0

**Called by:**
- `collectPluginStatus` (1)

**Calls:**
- `deduplicateInventory` (1)

### `stripFencedCodeBlocks`
`<project>/.claude/tools/aidlc-markdown.ts:84` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `extractMarkdownSection` (1)

**Calls:**
- `test` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:825` | Self: 0.0% (0us) | Total: 0.0% (628us) | Samples: 0

**Calls:**
- `async kiroSessionDoctorChecks` (1)

### `releaseReapClaim`
`<project>/.claude/tools/aidlc-locks.ts:1429` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `releaseCanonicalOwnerStampedLock` (1)
- `create` (1)

**Calls:**
- `markReapGateReleasable` (1)
- `markReapGateReleasable` (1)

### `refreshActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:517` | Self: 0.0% (0us) | Total: 0.8% (7.7ms) | Samples: 0

**Called by:**
- `refreshActiveMemory` (7)

**Calls:**
- `writeActiveMemoryCopy` (7)

### `objectListField`
`<project>/.claude/tools/aidlc-lib.ts:37327` | Self: 0.0% (0us) | Total: 0.2% (2.1ms) | Samples: 0

**Called by:**
- `parseStageFrontmatter` (1)

**Calls:**
- `match` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5858` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `activeMemoryCopyDrift` (1)

### `gitStartCheck`
`<project>/.claude/tools/aidlc-doctor.ts:284` | Self: 0.0% (0us) | Total: 0.9% (9.4ms) | Samples: 0

**Called by:**
- `async main` (7)

**Calls:**
- `fastestOf` (7)

### `walk`
`<project>/.claude/tools/aidlc-lib.ts:23970` | Self: 0.0% (0us) | Total: 0.0% (677us) | Samples: 0

**Called by:**
- `filesystemSourceIdentity` (1)

**Calls:**
- `isAidlcSensorCachePath` (1)

### `refreshActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:511` | Self: 0.0% (0us) | Total: 0.0% (569us) | Samples: 0

**Called by:**
- `refreshActiveMemory` (1)

**Calls:**
- `activeMemoryCopyDirs` (1)

### `loadScopeMetadataAll`
`<project>/.claude/tools/aidlc-lib.ts:36067` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `listField` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5620` | Self: 0.0% (0us) | Total: 0.3% (3.8ms) | Samples: 0

**Calls:**
- `parseStageFrontmatter` (2)
- `parseStageFrontmatter` (1)

### `contributionSources`
`<project>/.claude/tools/aidlc-plugin.ts:1718` | Self: 0.0% (0us) | Total: 0.7% (7.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (7)

**Calls:**
- `parseStageFrontmatter` (3)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)

### `appendPluginDoctorChecks`
`<project>/.claude/tools/aidlc-utility.ts:3054` | Self: 0.0% (0us) | Total: 0.0% (955us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `knownPluginNames` (1)

### `firingHooksLastFired`
`<project>/.claude/tools/aidlc-utility.ts:4129` | Self: 0.0% (0us) | Total: 0.0% (623us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `beat` (1)

### `filesystemSourceIdentity`
`<project>/.claude/tools/aidlc-lib.ts:23546` | Self: 0.0% (0us) | Total: 0.0% (535us) | Samples: 0

**Called by:**
- `walkWorkspaceSource` (1)

**Calls:**
- `openSourceFileRecord` (1)

### `readHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:911` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `runtimeHarnessName` (2)

**Calls:**
- `readFileSync` (2)

### `map`
`[native code]` | Self: 0.0% (0us) | Total: 0.7% (7.5ms) | Samples: 0

**Called by:**
- `consumedArtifactProducerCollisions` (4)
- `nearestStockScopes` (2)
- `parseInlineDepsList` (2)
- `listField` (1)
- `(module)` (1)
- `activeMemoryCopyDirs` (1)

**Calls:**
- `(anonymous)` (3)
- `(anonymous)` (2)
- `(anonymous)` (2)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)
- `(anonymous)` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1530` | Self: 0.0% (0us) | Total: 0.0% (666us) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `rejoinedByThisMachine` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5045` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Calls:**
- `claudeSettingsHookTargets` (1)
- `claudeSettingsHookTargets` (1)

### `acquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:882` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `tryAcquireNativeGateMutex` (1)

### `releaseAuditReceipt`
`<project>/.claude/tools/aidlc-locks.ts:1787` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `releaseAuditLock` (2)

**Calls:**
- `releaseCanonicalOwnerStampedLock` (1)
- `releaseCanonicalOwnerStampedLock` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7693` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Calls:**
- `consumedArtifactProducerCollisions` (4)

### `parseInlineDepsList`
`<project>/.claude/tools/aidlc-unit-dag.ts:150` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `mapOfListsField` (2)

**Calls:**
- `map` (2)

### `loadScopeGridForMapping`
`<project>/.claude/tools/aidlc-lib.ts:36001` | Self: 0.0% (0us) | Total: 0.0% (721us) | Samples: 0

**Called by:**
- `loadScopeMapping` (1)

**Calls:**
- `parse` (1)

### `cachedUpdateState`
`<project>/.claude/tools/aidlc-update.ts:172` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `async doctorUpdateState` (1)

**Calls:**
- `readMachineConfig` (1)

### `discoverProjectHarnesses`
`<project>/.claude/tools/aidlc-runtime-paths.ts:417` | Self: 0.0% (0us) | Total: 0.0% (573us) | Samples: 0

**Called by:**
- `modelsPolicyCheck` (1)

**Calls:**
- `sort` (1)

### `parseAgentFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36536` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Called by:**
- `loadAgents` (1)

**Calls:**
- `readFileSync` (1)

### `once`
`node:events:255` | Self: 0.0% (0us) | Total: 0.0% (717us) | Samples: 0

**Called by:**
- `construct` (1)

**Calls:**
- `(anonymous)` (1)

### `stableFileShas`
`<project>/.claude/tools/aidlc-source-file-record.ts:65` | Self: 0.0% (0us) | Total: 0.0% (782us) | Samples: 0

**Called by:**
- `shas` (1)

**Calls:**
- `generatorResume` (1)

### `stageGraphDrift`
`<project>/.claude/tools/aidlc-graph.ts:2694` | Self: 0.0% (0us) | Total: 0.0% (643us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `readdirSync` (1)

### `aidlcDispatcherTarget`
`<project>/.claude/tools/aidlc-distribution.ts:125` | Self: 0.0% (0us) | Total: 0.0% (597us) | Samples: 0

**Called by:**
- `claudeSettingsHookTargets` (1)

**Calls:**
- `replace` (1)

### `doctorParkedAttempts`
`<project>/.claude/tools/aidlc-utility.ts:3387` | Self: 0.0% (0us) | Total: 5.9% (56.8ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (86)

**Calls:**
- `spawnSync` (86)

### `probeRuntime`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1148` | Self: 0.0% (0us) | Total: 0.0% (723us) | Samples: 0

**Called by:**
- `runtimeDoctorChecks` (1)

**Calls:**
- `runtimeRequirements` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4570` | Self: 0.0% (0us) | Total: 0.0% (554us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `syncServiceHolding` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7533` | Self: 0.0% (0us) | Total: 0.0% (558us) | Samples: 0

**Calls:**
- `listIntents` (1)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36662` | Self: 0.0% (0us) | Total: 0.1% (1.4ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `split` (1)

### `readMarkers`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1678` | Self: 0.0% (0us) | Total: 0.0% (618us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `planFilePath` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4871` | Self: 0.0% (0us) | Total: 0.0% (727us) | Samples: 0

**Calls:**
- `copyLaunchPreloadRow` (1)

### `firingHooksLastFired`
`<project>/.claude/tools/aidlc-utility.ts:4121` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `readAuditShardEvents` (1)
- `flatIntoArrayWithCallback` (1)

### `spawnSync`
`node:child_process:216` | Self: 0.0% (0us) | Total: 0.3% (3.4ms) | Samples: 0

**Called by:**
- `startGit` (2)
- `defaultRun` (1)
- `git` (1)

**Calls:**
- `normalizeSpawnArguments` (1)
- `normalizeSpawnArguments` (1)
- `normalizeSpawnArguments` (1)
- `copyDataProperties` (1)

### `loadRules`
`<project>/.claude/tools/aidlc-graph.ts:1235` | Self: 0.0% (0us) | Total: 0.0% (724us) | Samples: 0

**Called by:**
- `ruleFilesNotHanded` (1)

**Calls:**
- `match` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:876` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Calls:**
- `humanReport` (1)
- `humanReport` (1)

### `node:crypto`
`node:crypto:2` | Self: 0.0% (0us) | Total: 1.5% (15.2ms) | Samples: 0

**Calls:**
- `anonymous` (7)

### `processGeneration`
`<project>/.claude/tools/aidlc-locks.ts:920` | Self: 0.0% (0us) | Total: 0.1% (1.6ms) | Samples: 0

**Called by:**
- `writeOwnerStamp` (1)

**Calls:**
- `linuxProcessGeneration` (1)

### `writeSync`
`node:fs:243` | Self: 0.0% (0us) | Total: 0.0% (590us) | Samples: 0

**Called by:**
- `writeAll` (1)

**Calls:**
- `writeSync` (1)

### `flatIntoArrayWithCallback`
`[native code]` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `firingHooksLastFired` (1)
- `runDiagnosis` (1)
- `runtimeCommandFiles` (1)
- `doctorParkedAttempts` (1)

**Calls:**
- `walkTextFiles` (1)
- `parseAuditShardEvents` (1)
- `flatIntoArray` (1)
- `parseAuditShardEvents` (1)

### `Writable`
`internal:streams/writable:181` | Self: 0.0% (0us) | Total: 0.0% (586us) | Samples: 0

**Called by:**
- `WriteStream` (1)

**Calls:**
- `WritableState` (1)

### `registryList`
`<project>/.claude/tools/aidlc-record-core.ts:334` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `readListedIntents` (2)

**Calls:**
- `jsoncDocumentValue` (2)

### `probeRuntime`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1147` | Self: 0.0% (0us) | Total: 0.0% (508us) | Samples: 0

**Called by:**
- `runtimeDoctorChecks` (1)

**Calls:**
- `runtimeCommandFiles` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:848` | Self: 0.0% (0us) | Total: 0.5% (5.6ms) | Samples: 0

**Calls:**
- `runDoctorAnalysis` (2)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)
- `runDoctorAnalysis` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:841` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Calls:**
- `vscodeWorkspaceRequestCapDoctorCheck` (1)

### `appendDoctorReceipt`
`<project>/.claude/tools/aidlc-utility.ts:994` | Self: 0.0% (0us) | Total: 0.4% (3.9ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (5)
- `async collectDoctorReport` (1)

**Calls:**
- `appendAuditEntryUnlocked` (3)
- `appendAuditEntryUnlocked` (1)
- `appendAuditEntryUnlocked` (1)
- `appendAuditEntryUnlocked` (1)

### `internal:streams/lazy_transform`
`internal:streams/lazy_transform:2` | Self: 0.0% (0us) | Total: 1.5% (15.2ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `docsRoot`
`<project>/.claude/tools/aidlc-record-core.ts:161` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `hooksHealthReadDir` (1)

**Calls:**
- `resolveRecordDir` (1)

### `subgraphForScope`
`<project>/.claude/tools/aidlc-graph.ts:1718` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `validateScope` (1)

**Calls:**
- `loadScopeGrid` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7965` | Self: 0.0% (0us) | Total: 53.2% (508.9ms) | Samples: 0

**Calls:**
- `workspaceManifestChecks` (190)
- `workspaceManifestChecks` (159)
- `workspaceManifestChecks` (128)
- `workspaceManifestChecks` (105)
- `workspaceManifestChecks` (48)
- `workspaceManifestChecks` (7)
- `workspaceManifestChecks` (1)
- `workspaceManifestChecks` (1)

### `scopeGridPath`
`<project>/.claude/tools/aidlc-graph.ts:564` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `loadScopeGrid` (1)

**Calls:**
- `resolveHarnessPath` (1)

### `readSessionBinding`
`<project>/.claude/tools/aidlc-record-core.ts:670` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `every` (1)

### `copiedText`
`<project>/.claude/tools/aidlc-includes.ts:485` | Self: 0.0% (0us) | Total: 0.0% (664us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `withoutCarriedAgentRules` (1)

### `selectionAwareDefaultScope`
`<project>/.claude/tools/aidlc-lib.ts:36361` | Self: 0.0% (0us) | Total: 0.4% (4.2ms) | Samples: 0

**Called by:**
- `defaultScopeResolution` (5)

**Calls:**
- `validScopes` (4)
- `validScopes` (1)

### `auditShards`
`<project>/.claude/tools/aidlc-record-core.ts:2664` | Self: 0.0% (0us) | Total: 0.0% (661us) | Samples: 0

**Called by:**
- `readAuditShardEvents` (1)

**Calls:**
- `assertNoSymlinkInChainOrThrow` (1)

### `selectedHarness`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:3739` | Self: 0.0% (0us) | Total: 0.0% (575us) | Samples: 0

**Called by:**
- `kiroIdeWorkflowsDoctorCheck` (1)

**Calls:**
- `discoverProjectHarnesses` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7748` | Self: 0.0% (0us) | Total: 0.1% (966us) | Samples: 0

**Calls:**
- `loadRules` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:4567` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (5)

**Calls:**
- `firingHooksLastFired` (2)
- `firingHooksLastFired` (2)
- `firingHooksLastFired` (1)

### `readHookHealth`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1648` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `hooksHealthReadDir` (1)

### `internal:streams/destroy`
`internal:streams/destroy:2` | Self: 0.0% (0us) | Total: 0.0% (525us) | Samples: 0

**Called by:**
- `anonymous` (1)

**Calls:**
- `anonymous` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1290` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `readHookHealth` (1)

### `async doctorUpdateState`
`<project>/.claude/tools/aidlc-doctor.ts:353` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `async doctorUpdateState` (1)

### `hooksHealthReadDir`
`<project>/.claude/tools/aidlc-lib.ts:27502` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `readHookHealth` (1)

**Calls:**
- `docsRoot` (1)

### `runDiagnosis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:895` | Self: 0.0% (0us) | Total: 0.0% (629us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `providerIssues`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:2667` | Self: 0.0% (0us) | Total: 0.0% (592us) | Samples: 0

**Called by:**
- `providerDoctorCheck` (1)

**Calls:**
- `detectAwsCredentials` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1280` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `readGraphStages` (1)

### `get WriteStream`
`node:fs:644` | Self: 0.0% (0us) | Total: 0.2% (2.8ms) | Samples: 0

**Called by:**
- `(anonymous)` (3)

**Calls:**
- `anonymous` (3)

### `parseStageFrontmatter`
`<project>/.claude/tools/aidlc-lib.ts:36664` | Self: 0.0% (0us) | Total: 0.0% (678us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `add` (1)

### `tryCreateOwnerStampedDir`
`<project>/.claude/tools/aidlc-locks.ts:1233` | Self: 0.0% (0us) | Total: 0.1% (1.6ms) | Samples: 0

**Called by:**
- `acquireReapClaim` (1)

**Calls:**
- `writeOwnerStamp` (1)

### `parseAuditShardEvents`
`<project>/.claude/tools/aidlc-record-core.ts:2973` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `flatIntoArrayWithCallback` (1)

**Calls:**
- `auditBlockField` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-runtime-paths.ts:418` | Self: 0.0% (0us) | Total: 0.0% (573us) | Samples: 0

**Called by:**
- `sort` (1)

**Calls:**
- `priority` (1)

### `walkWorkspaceSource`
`<project>/.claude/tools/aidlc-lib.ts:24575` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `workspaceSourceStateUncached` (6)

**Calls:**
- `filesystemSourceIdentity` (4)
- `filesystemSourceIdentity` (1)
- `filesystemSourceIdentity` (1)

### `resolveWithLayers`
`<project>/.claude/tools/aidlc-settings.ts:620` | Self: 0.0% (0us) | Total: 0.0% (660us) | Samples: 0

**Called by:**
- `modelsPolicyCheck` (1)

**Calls:**
- `normalizeAidlcSettings` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5971` | Self: 0.0% (0us) | Total: 0.0% (628us) | Samples: 0

**Calls:**
- `filter` (1)

### `runtimeDoctorChecks`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:3769` | Self: 0.0% (0us) | Total: 0.9% (9.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (15)

**Calls:**
- `probeRuntime` (9)
- `probeRuntime` (3)
- `probeRuntime` (1)
- `probeRuntime` (1)
- `probeRuntime` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1527` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `helperSessionRoot` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:8016` | Self: 0.0% (0us) | Total: 3.5% (34.0ms) | Samples: 0

**Called by:**
- `async main` (52)

**Calls:**
- `async collectDoctorReport` (30)
- `async collectDoctorReport` (15)
- `async collectDoctorReport` (5)
- `async collectDoctorReport` (1)
- `async collectDoctorReport` (1)

### `maskSecretShapes`
`<project>/.claude/tools/aidlc-audit.ts:973` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `renderAuditBlock` (1)

**Calls:**
- `replace` (1)

### `WriteStream`
`internal:fs/streams:259` | Self: 0.0% (0us) | Total: 0.0% (586us) | Samples: 0

**Called by:**
- `(anonymous)` (1)

**Calls:**
- `Writable` (1)

### `delegatedWorktreeIntent`
`<project>/.claude/tools/aidlc-record-core.ts:2036` | Self: 0.0% (0us) | Total: 0.0% (605us) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `existsSync` (1)

### `gitStartCheck`
`<project>/.claude/tools/aidlc-doctor.ts:271` | Self: 0.0% (0us) | Total: 0.0% (770us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `envValue` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7364` | Self: 0.0% (0us) | Total: 0.0% (643us) | Samples: 0

**Calls:**
- `stageGraphDrift` (1)

### `harnessKind`
`<project>/.claude/tools/aidlc-plugin.ts:454` | Self: 0.0% (0us) | Total: 0.3% (3.1ms) | Samples: 0

**Called by:**
- `discoverPluginInventory` (1)

**Calls:**
- `runtimeHarnessName` (1)

### `internal:streams/transform`
`internal:streams/transform:2` | Self: 0.0% (0us) | Total: 1.5% (15.2ms) | Samples: 0

**Called by:**
- `anonymous` (7)

**Calls:**
- `anonymous` (7)

### `(anonymous)`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:258` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `filter` (1)

**Calls:**
- `onlyOwnLookRows` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:201` | Self: 0.0% (0us) | Total: 0.0% (691us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `parse` (1)

### `resolveHarnessRoot`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1661` | Self: 0.0% (0us) | Total: 0.2% (2.3ms) | Samples: 0

**Called by:**
- `resolveHarnessPath` (1)
- `installedAgentRules` (1)

**Calls:**
- `runtimeHarnessName` (2)

### `activeMemoryCopyDrift`
`<project>/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `writeActiveMemoryCopy` (7)
- `(anonymous)` (2)
- `async collectDoctorReport` (1)

**Calls:**
- `filter` (10)

### `tryAcquireNativeGateMutex`
`<project>/.claude/tools/aidlc-locks.ts:860` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `acquireNativeGateMutex` (1)

**Calls:**
- `loadPosixGateApi` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1302` | Self: 0.0% (0us) | Total: 0.0% (505us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `seedCustomIdentifiers` (1)

### `workspaceManifestChecks`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:174` | Self: 0.0% (0us) | Total: 15.7% (150.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (190)

**Calls:**
- `heldWordsRow` (85)
- `heldWordsRow` (61)
- `heldWordsRow` (44)

### `probeRuntime`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:1162` | Self: 0.0% (0us) | Total: 0.5% (5.6ms) | Samples: 0

**Called by:**
- `runtimeDoctorChecks` (9)

**Calls:**
- `probeHarnessCli` (9)

### `checkStringArray`
`<project>/.claude/tools/aidlc-stage-schema.ts:844` | Self: 0.0% (0us) | Total: 0.0% (532us) | Samples: 0

**Called by:**
- `validateStageFrontmatter` (1)

**Calls:**
- `forEach` (1)

### `git`
`<project>/.claude/tools/aidlc-git.ts:32` | Self: 0.0% (0us) | Total: 8.7% (83.8ms) | Samples: 0

**Called by:**
- `untrackedSetupLine` (56)
- `untrackedSetupLine` (49)
- `projectInRepo` (6)

**Calls:**
- `spawnSync` (110)
- `spawnSync` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:834` | Self: 0.0% (0us) | Total: 0.0% (592us) | Samples: 0

**Calls:**
- `providerDoctorCheck` (1)

### `agentRules`
`<project>/.claude/tools/aidlc-includes.ts:109` | Self: 0.0% (0us) | Total: 0.6% (6.3ms) | Samples: 0

**Called by:**
- `installedAgentRules` (6)

**Calls:**
- `agentRulesSection` (5)
- `agentRulesSection` (1)

### `flagsDoctorCheck`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:4159` | Self: 0.0% (0us) | Total: 0.0% (632us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `flagIssues` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7841` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Calls:**
- `loadRules` (1)

### `writeAll`
`<project>/.claude/tools/aidlc-audit.ts:1326` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `writeAuditBlockAtPath` (2)

**Calls:**
- `writeSync` (1)
- `writeSync` (1)

### `readActiveDirectiveMarkerRaw`
`<project>/.claude/tools/aidlc-lib.ts:8993` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (2)

**Calls:**
- `readActiveDirectiveMarkerSnapshot` (2)

### `envValue`
`<project>/.claude/tools/aidlc-executable-path.ts:43` | Self: 0.0% (0us) | Total: 0.0% (770us) | Samples: 0

**Called by:**
- `gitStartCheck` (1)

**Calls:**
- `find` (1)

### `resolveWorkflowSelection`
`<project>/.claude/tools/aidlc-record-core.ts:1857` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `resolveRecordDir` (2)
- `firingHooksLastFired` (1)

**Calls:**
- `resolveChat` (1)
- `resolveChat` (1)
- `resolveChat` (1)

### `findCycles`
`<project>/.claude/tools/aidlc-graph.ts:1693` | Self: 0.0% (0us) | Total: 0.0% (557us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `strongconnect` (1)

### `modelsPolicyCheck`
`<project>/.claude/tools/aidlc-doctor.ts:441` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async main` (2)

**Calls:**
- `discoverProjectHarnesses` (1)
- `discoverProjectHarnesses` (1)

### `validScopes`
`<project>/.claude/tools/aidlc-lib.ts:36320` | Self: 0.0% (0us) | Total: 0.3% (3.6ms) | Samples: 0

**Called by:**
- `selectionAwareDefaultScope` (4)

**Calls:**
- `loadScopeMapping` (3)
- `loadScopeMapping` (1)

### `activeDirectiveMarkerPath`
`<project>/.claude/tools/aidlc-lib.ts:8690` | Self: 0.0% (0us) | Total: 0.0% (611us) | Samples: 0

**Called by:**
- `readActiveDirectiveMarker` (1)

**Calls:**
- `resolveActiveDirectiveTarget` (1)

### `validateStageFrontmatter`
`<project>/.claude/tools/aidlc-stage-schema.ts:728` | Self: 0.0% (0us) | Total: 0.0% (591us) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `Set` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7659` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Calls:**
- `artifactsRegistryFor` (1)

### `validateGrid`
`<project>/.claude/tools/aidlc-graph.ts:1910` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `nearestStockScopes` (2)

### `startGit`
`<project>/.claude/tools/aidlc-doctor.ts:209` | Self: 0.0% (0us) | Total: 0.9% (9.4ms) | Samples: 0

**Called by:**
- `fastestOf` (7)

**Calls:**
- `spawnSync` (5)
- `spawnSync` (2)

### `constructNT`
`internal:streams/destroy:147` | Self: 0.0% (0us) | Total: 0.0% (748us) | Samples: 0

**Called by:**
- `processTicksAndRejections` (1)

**Calls:**
- `streamConstruct` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7620` | Self: 0.0% (0us) | Total: 0.7% (6.9ms) | Samples: 0

**Calls:**
- `parseStageFrontmatter` (2)
- `parseStageFrontmatter` (2)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)
- `parseStageFrontmatter` (1)

### `helperSessionRoot`
`<project>/.claude/tools/aidlc-record-core.ts:996` | Self: 0.0% (0us) | Total: 0.0% (506us) | Samples: 0

**Called by:**
- `resolveChat` (1)

**Calls:**
- `helperSessionPath` (1)

### `collectPluginStatus`
`<project>/.claude/tools/aidlc-plugin.ts:1095` | Self: 0.0% (0us) | Total: 0.0% (520us) | Samples: 0

**Called by:**
- `pluginCheck` (1)

**Calls:**
- `comparePluginState` (1)

### `fileURLToPath`
`node:url:762` | Self: 0.0% (0us) | Total: 8.6% (82.5ms) | Samples: 0

**Called by:**
- `(module)` (1)

**Calls:**
- `fileURLToPath` (1)

### `markReapGateReleasable`
`<project>/.claude/tools/aidlc-locks.ts:1340` | Self: 0.0% (0us) | Total: 0.0% (515us) | Samples: 0

**Called by:**
- `releaseReapClaim` (1)

**Calls:**
- `writeFileSync` (1)

### `parseJsoncNode`
`<project>/.claude/tools/aidlc-distribution.ts:1464` | Self: 0.0% (0us) | Total: 0.2% (1.9ms) | Samples: 0

**Called by:**
- `jsoncTree` (2)
- `parseJsoncNode` (1)

**Calls:**
- `parseJsoncNode` (1)
- `parseJsoncNode` (1)
- `parseJsoncNode` (1)

### `filesystemSourceIdentity`
`<project>/.claude/tools/aidlc-lib.ts:23499` | Self: 0.0% (0us) | Total: 0.0% (735us) | Samples: 0

**Called by:**
- `walkWorkspaceSource` (1)

**Calls:**
- `realpathSync` (1)

### `releaseOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1573` | Self: 0.0% (0us) | Total: 0.2% (2.1ms) | Samples: 0

**Called by:**
- `releaseReapClaim` (2)
- `releaseCanonicalOwnerStampedLock` (1)

**Calls:**
- `rmSync` (3)

### `readStateFile`
`<project>/.claude/tools/aidlc-record-core.ts:3318` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `applicableTeamUnitScopeStamp` (1)

**Calls:**
- `stateFilePath` (1)

### `kiroIdeWorkflowsDoctorCheck`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:3839` | Self: 0.0% (0us) | Total: 0.0% (575us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `selectedHarness` (1)

### `pluginsEnabled`
`<project>/.claude/tools/aidlc-lib.ts:1266` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `loadScopeMetadata` (1)

**Calls:**
- `readShippedHarnessData` (1)

### `resolveHarnessPath`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1696` | Self: 0.0% (0us) | Total: 0.0% (665us) | Samples: 0

**Called by:**
- `scopeGridPath` (1)

**Calls:**
- `resolveHarnessRoot` (1)

### `(module)`
`<project>/.claude/tools/aidlc-lib.ts:10208` | Self: 0.0% (0us) | Total: 0.0% (580us) | Samples: 0

**Calls:**
- `reportResult` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5800` | Self: 0.0% (0us) | Total: 0.0% (550us) | Samples: 0

**Calls:**
- `pluginCommandTable` (1)

### `WritableState`
`internal:streams/writable:139` | Self: 0.0% (0us) | Total: 0.0% (586us) | Samples: 0

**Called by:**
- `Writable` (1)

**Calls:**
- `getHighWaterMark` (1)

### `readRegularFileNoFollowOrThrow`
`<project>/.claude/tools/aidlc-locks.ts:2345` | Self: 0.0% (0us) | Total: 0.0% (521us) | Samples: 0

**Called by:**
- `safeRead` (1)

**Calls:**
- `linksSteadyWhileReading` (1)

### `heldWordsRow`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:109` | Self: 0.0% (0us) | Total: 10.1% (97.4ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (61)
- `workspaceManifestChecks` (57)

**Calls:**
- `spawnSync` (116)
- `git` (2)

### `parseRuleHeadings`
`<project>/.claude/tools/aidlc-graph.ts:1139` | Self: 0.0% (0us) | Total: 0.0% (598us) | Samples: 0

**Called by:**
- `loadRules` (1)

**Calls:**
- `split` (1)

### `removeEarlierActiveMemoryCopy`
`<project>/.claude/tools/aidlc-includes.ts:525` | Self: 0.0% (0us) | Total: 0.0% (896us) | Samples: 0

**Called by:**
- `refreshActiveMemoryCopy` (1)

**Calls:**
- `activeMemoryCopyDir` (1)

### `processTicksAndRejections`
`[native code]` | Self: 0.0% (0us) | Total: 0.0% (748us) | Samples: 0

**Calls:**
- `constructNT` (1)

### `pluginCheck`
`<project>/.claude/tools/aidlc-doctor.ts:388` | Self: 0.0% (0us) | Total: 0.5% (5.1ms) | Samples: 0

**Called by:**
- `async main` (4)

**Calls:**
- `collectPluginStatus` (2)
- `collectPluginStatus` (1)
- `collectPluginStatus` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6124` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Calls:**
- `hasStoredMessages` (1)

### `loadScopeMapping`
`<project>/.claude/tools/aidlc-lib.ts:36268` | Self: 0.0% (0us) | Total: 0.3% (2.9ms) | Samples: 0

**Called by:**
- `validScopes` (3)

**Calls:**
- `loadScopeMetadata` (2)
- `loadScopeMetadata` (1)

### `modelsPolicyCheck`
`<project>/.claude/tools/aidlc-doctor.ts:448` | Self: 0.0% (0us) | Total: 0.0% (660us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `resolveWithLayers` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:8010` | Self: 0.0% (0us) | Total: 0.2% (2.0ms) | Samples: 0

**Calls:**
- `appendDoctorReceipt` (1)
- `appendDoctorReceipt` (1)
- `appendDoctorReceipt` (1)

### `recoveryRepoCandidates`
`<project>/.claude/tools/aidlc-lib.ts:27352` | Self: 0.0% (0us) | Total: 0.0% (723us) | Samples: 0

**Called by:**
- `doctorParkedAttempts` (1)

**Calls:**
- `replaceAll` (1)

### `runtimeCommandFiles`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:810` | Self: 0.0% (0us) | Total: 0.0% (508us) | Samples: 0

**Called by:**
- `probeRuntime` (1)

**Calls:**
- `flatIntoArrayWithCallback` (1)

### `readListedIntents`
`<project>/.claude/tools/aidlc-record-core.ts:364` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `readIntentRegistry` (2)

**Calls:**
- `registryList` (2)

### `releaseCanonicalOwnerStampedLock`
`<project>/.claude/tools/aidlc-locks.ts:1606` | Self: 0.0% (0us) | Total: 0.0% (515us) | Samples: 0

**Called by:**
- `releaseAuditReceipt` (1)

**Calls:**
- `releaseReapClaim` (1)

### `providerDoctorCheck`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:4079` | Self: 0.0% (0us) | Total: 0.0% (592us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `providerIssues` (1)

### `nearestStockScopes`
`<project>/.claude/tools/aidlc-graph.ts:1749` | Self: 0.0% (0us) | Total: 0.1% (1.2ms) | Samples: 0

**Called by:**
- `validateGrid` (2)

**Calls:**
- `map` (2)

### `create`
`<project>/.claude/tools/aidlc-locks.ts:1661` | Self: 0.0% (0us) | Total: 0.2% (2.0ms) | Samples: 0

**Called by:**
- `acquireOwnerStampedLockFor` (3)

**Calls:**
- `releaseReapClaim` (2)
- `releaseReapClaim` (1)

### `listField`
`<project>/.claude/tools/aidlc-lib.ts:36613` | Self: 0.0% (0us) | Total: 0.1% (1.0ms) | Samples: 0

**Called by:**
- `loadScopeMetadataAll` (1)

**Calls:**
- `map` (1)

### `workspaceSourceState`
`<project>/.claude/tools/aidlc-lib.ts:24454` | Self: 0.0% (0us) | Total: 0.1% (1.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (2)

**Calls:**
- `intentRepos` (2)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1293` | Self: 0.0% (0us) | Total: 0.0% (622us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `extractStateFields` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7913` | Self: 0.0% (0us) | Total: 0.0% (670us) | Samples: 0

**Calls:**
- `listIntents` (1)

### `workspaceSourceStateUncached`
`<project>/.claude/tools/aidlc-lib.ts:24475` | Self: 0.0% (0us) | Total: 0.5% (5.5ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (8)

**Calls:**
- `walkWorkspaceSource` (6)
- `walkWorkspaceSource` (1)
- `walkWorkspaceSource` (1)

### `node:zlib`
`node:zlib:162` | Self: 0.0% (0us) | Total: 0.0% (612us) | Samples: 0

**Calls:**
- `(anonymous)` (1)

### `async doctorUpdateState`
`<project>/.claude/tools/aidlc-doctor.ts:328` | Self: 0.0% (0us) | Total: 0.0% (717us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `(anonymous)` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:5851` | Self: 0.0% (0us) | Total: 0.9% (9.1ms) | Samples: 0

**Calls:**
- `refreshActiveMemory` (9)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7629` | Self: 0.0% (0us) | Total: 0.3% (2.9ms) | Samples: 0

**Calls:**
- `validateStageFrontmatter` (2)
- `validateStageFrontmatter` (1)
- `validateStageFrontmatter` (1)
- `validateStageFrontmatter` (1)

### `loadPosixGateApi`
`<project>/.claude/tools/aidlc-locks.ts:696` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `tryAcquireNativeGateMutex` (1)

**Calls:**
- `dlopen` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6334` | Self: 0.0% (0us) | Total: 0.0% (673us) | Samples: 0

**Calls:**
- `reconstructTimeline` (1)

### `safeRead`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1760` | Self: 0.0% (0us) | Total: 0.0% (521us) | Samples: 0

**Called by:**
- `runDoctorAnalysis` (1)

**Calls:**
- `readRegularFileNoFollowOrThrow` (1)

### `harnessIdentity`
`<project>/.claude/tools/aidlc-runtime-paths.ts:366` | Self: 0.0% (0us) | Total: 0.0% (576us) | Samples: 0

**Called by:**
- `discoverProjectHarnesses` (1)

**Calls:**
- `markerRecord` (1)

### `tapQuestionLedger`
`<project>/.claude/tools/aidlc-audit.ts:1074` | Self: 0.0% (0us) | Total: 0.0% (754us) | Samples: 0

**Called by:**
- `appendAuditEntryUnlocked` (1)

**Calls:**
- `noteQuestionRow` (1)

### `async main`
`<project>/.claude/tools/aidlc-doctor.ts:833` | Self: 0.0% (0us) | Total: 0.2% (1.9ms) | Samples: 0

**Calls:**
- `flagsDoctorCheck` (1)
- `switchesOffLines` (1)

### `git`
`<project>/.claude/tools/aidlc-workspace-doctor.ts:84` | Self: 0.0% (0us) | Total: 0.1% (1.8ms) | Samples: 0

**Called by:**
- `heldWordsRow` (2)
- `heldWordsRow` (1)

**Calls:**
- `filter` (2)
- `fromEntries` (1)

### `runDoctorAnalysis`
`<project>/.claude/tools/aidlc-doctor-bundle.ts:1291` | Self: 0.0% (0us) | Total: 0.0% (618us) | Samples: 0

**Called by:**
- `async main` (1)

**Calls:**
- `readMarkers` (1)

### `(module)`
`<project>/.claude/tools/aidlc-workspace-sync.ts:75` | Self: 0.0% (0us) | Total: 0.3% (3.4ms) | Samples: 0

**Calls:**
- `(anonymous)` (4)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7111` | Self: 0.0% (0us) | Total: 0.0% (622us) | Samples: 0

**Calls:**
- `findAllEvents` (1)

### `runtimeHarnessName`
`<project>/.claude/tools/aidlc-runtime-paths.ts:1069` | Self: 0.0% (0us) | Total: 0.5% (5.4ms) | Samples: 0

**Called by:**
- `resolveHarnessRoot` (2)
- `harnessKind` (1)

**Calls:**
- `readHarnessName` (2)
- `readHarnessName` (1)

### `appendAuditEntryUnlocked`
`<project>/.claude/tools/aidlc-audit.ts:1291` | Self: 0.0% (0us) | Total: 0.0% (773us) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (1)

**Calls:**
- `auditFilePath` (1)

### `appendAuditEntryUnlocked`
`<project>/.claude/tools/aidlc-audit.ts:1292` | Self: 0.0% (0us) | Total: 0.1% (1.7ms) | Samples: 0

**Called by:**
- `appendDoctorReceipt` (3)

**Calls:**
- `appendAuditBlockAtPath` (2)
- `appendAuditBlockAtPath` (1)

### `loadStageGraphAll`
`<project>/.claude/tools/aidlc-lib.ts:35932` | Self: 0.0% (0us) | Total: 0.1% (1.3ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `parse` (1)

### `internal:streams/readable`
`internal:streams/readable:2` | Self: 0.0% (0us) | Total: 0.1% (1.5ms) | Samples: 0

**Called by:**
- `anonymous` (3)

**Calls:**
- `anonymous` (3)

### `machineSettingsPath`
`<project>/.claude/tools/aidlc-settings.ts:472` | Self: 0.0% (0us) | Total: 0.0% (639us) | Samples: 0

**Called by:**
- `readMachineConfig` (1)

**Calls:**
- `installRoot` (1)

### `collectPluginStatus`
`<project>/.claude/tools/aidlc-plugin.ts:1091` | Self: 0.0% (0us) | Total: 0.0% (822us) | Samples: 0

**Called by:**
- `pluginCheck` (1)

**Calls:**
- `projectEvidence` (1)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:6306` | Self: 0.0% (0us) | Total: 0.2% (1.9ms) | Samples: 0

**Calls:**
- `readActiveDirectiveMarker` (3)

### `async collectDoctorReport`
`<project>/.claude/tools/aidlc-utility.ts:7611` | Self: 0.0% (0us) | Total: 0.0% (697us) | Samples: 0

**Calls:**
- `loadAgents` (1)

### `(anonymous)`
`<project>/.claude/tools/aidlc-utility.ts:5856` | Self: 0.0% (0us) | Total: 0.2% (2.2ms) | Samples: 0

**Called by:**
- `find` (2)

**Calls:**
- `activeMemoryCopyDrift` (2)

### `(anonymous)`
`<project>/.claude/tools/aidlc-includes.ts:497` | Self: 0.0% (0us) | Total: 1.1% (11.0ms) | Samples: 0

**Called by:**
- `filter` (10)

**Calls:**
- `copiedText` (9)
- `copiedText` (1)

### `readActiveDirectiveMarker`
`<project>/.claude/tools/aidlc-lib.ts:9809` | Self: 0.0% (0us) | Total: 0.2% (1.9ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (3)

**Calls:**
- `readActiveDirectiveMarkerRaw` (2)
- `activeDirectiveMarkerPath` (1)

### `construct`
`internal:streams/destroy:122` | Self: 0.0% (0us) | Total: 0.0% (717us) | Samples: 0

**Called by:**
- `Readable` (1)

**Calls:**
- `once` (1)

### `node:zlib`
`node:zlib:2` | Self: 0.0% (0us) | Total: 3.1% (30.0ms) | Samples: 0

**Calls:**
- `anonymous` (1)

### `resolveChat`
`<project>/.claude/tools/aidlc-record-core.ts:1528` | Self: 0.0% (0us) | Total: 0.3% (3.0ms) | Samples: 0

**Called by:**
- `resolveWorkflowSelection` (1)

**Calls:**
- `readSessionBinding` (1)

### `instructionFileDoctorCheck`
`<project>/.claude/tools/aidlc-config-diagnostics.ts:3640` | Self: 0.0% (0us) | Total: 0.4% (4.1ms) | Samples: 0

**Called by:**
- `async collectDoctorReport` (1)

**Calls:**
- `instructionStates` (1)

### `untrackedSetupLine`
`<project>/.claude/tools/aidlc-gitignore.ts:124` | Self: 0.0% (0us) | Total: 3.9% (37.4ms) | Samples: 0

**Called by:**
- `workspaceManifestChecks` (56)

**Calls:**
- `git` (56)

### `discoverPluginInventory`
`<project>/.claude/tools/aidlc-plugin.ts:794` | Self: 0.0% (0us) | Total: 0.3% (3.1ms) | Samples: 0

**Called by:**
- `collectPluginStatus` (1)

**Calls:**
- `harnessKind` (1)

## Files

| Self% | Self | File |
|------:|-----:|------|
| 84.9% | 812.2ms | `[native code]` |
| 3.0% | 29.2ms | `<project>/.claude/tools/aidlc-utility.ts` |
| 2.5% | 24.0ms | `<project>/.claude/tools/aidlc-pdf.ts` |
| 1.7% | 16.5ms | `<project>/.claude/tools/aidlc-lib.ts` |
| 1.0% | 10.4ms | `<project>/.claude/tools/aidlc-graph.ts` |
| 0.7% | 6.7ms | `<project>/.claude/tools/aidlc-record-core.ts` |
| 0.6% | 6.6ms | `<project>/.claude/tools/aidlc-locks.ts` |
| 0.6% | 6.4ms | `<project>/.claude/tools/aidlc-config-diagnostics.ts` |
| 0.5% | 5.1ms | `node:path` |
| 0.4% | 4.4ms | `<project>/.claude/tools/aidlc-runtime-paths.ts` |
| 0.4% | 4.3ms | `<project>/.claude/tools/aidlc-unit-dag.ts` |
| 0.3% | 2.9ms | `node:child_process` |
| 0.2% | 2.6ms | `<project>/.claude/tools/aidlc-markdown.ts` |
| 0.2% | 2.3ms | `<project>/.claude/tools/aidlc-includes.ts` |
| 0.2% | 1.9ms | `<project>/.claude/tools/aidlc-distribution.ts` |
| 0.2% | 1.9ms | `<project>/.claude/tools/aidlc-workspace-doctor.ts` |
| 0.1% | 1.8ms | `<project>/.claude/tools/aidlc-stage-schema.ts` |
| 0.1% | 1.7ms | `<project>/.claude/tools/aidlc-doctor-bundle.ts` |
| 0.1% | 1.7ms | `bun:ffi` |
| 0.1% | 1.3ms | `<project>/.claude/tools/aidlc-source-file-record.ts` |
| 0.1% | 1.2ms | `node:fs` |
| 0.1% | 1.1ms | `<project>/.claude/tools/aidlc-plugin.ts` |
| 0.0% | 770us | `<project>/.claude/tools/aidlc-executable-path.ts` |
| 0.0% | 754us | `<project>/.claude/tools/aidlc-questions.ts` |
| 0.0% | 748us | `internal:fs/streams` |
| 0.0% | 731us | `<project>/.claude/tools/aidlc-review-manifest.ts` |
| 0.0% | 717us | `internal:streams/readable` |
| 0.0% | 660us | `<project>/.claude/tools/aidlc-settings.ts` |
| 0.0% | 639us | `<project>/.claude/tools/aidlc-install-paths.ts` |
| 0.0% | 604us | `<project>/.claude/tools/aidlc-model-policy.ts` |
| 0.0% | 587us | `<project>/.claude/tools/aidlc-doctor.ts` |
| 0.0% | 586us | `internal:streams/state` |
| 0.0% | 580us | `bun:main` |
| 0.0% | 565us | `<project>/.claude/tools/aidlc-audit.ts` |
| 0.0% | 550us | `<project>/.claude/tools/aidlc-plugin-commands.ts` |
| 0.0% | 525us | `internal:primordials` |
| 0.0% | 495us | `<project>/.claude/tools/aidlc-command.ts` |
