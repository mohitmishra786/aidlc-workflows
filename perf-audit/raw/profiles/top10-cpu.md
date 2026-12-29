# Top 10 functions by self time, per profiled process

From the Bun CPU profiles beside this file (0.5 ms sampling, Bun 1.4.5, VM). Profiles were taken while other audit work ran on the machine, so read the shares, not the milliseconds. A line with one long sample is a stretch where the engine was loading modules and the sampler could not run.

## claude-doctor.cpu.1.md (1.00s, 1501 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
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

## claude-doctor.cpu.2.md (956.8ms, 1009 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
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

## claude-orchestrate-next.cpu.1.md (555.6ms, 816 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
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

## claude-orchestrate-next.cpu.2.md (496.9ms, 392 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 21.4% | 106.3ms | 21.4% | 106.3ms | `spawnSync` | `[native code]` |
| 15.3% | 76.0ms | 15.3% | 76.0ms | `@lazy` | `[native code]` |
| 11.4% | 57.0ms | 11.4% | 57.0ms | `test` | `[native code]` |
| 5.5% | 27.5ms | 5.5% | 27.5ms | `record` | `<project>/.claude/tools/aidlc-markdown.ts:395` |
| 5.2% | 26.3ms | 14.6% | 72.7ms | `anonymous` | `[native code]` |
| 2.7% | 13.4ms | 2.7% | 13.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 2.4% | 12.2ms | 2.4% | 12.2ms | `html` | `[native code]` |
| 2.2% | 11.0ms | 2.2% | 11.0ms | `bound` | `node:os:123` |
| 1.6% | 8.1ms | 3.2% | 16.2ms | `readFileSync` | `[native code]` |
| 1.5% | 7.9ms | 2.6% | 13.1ms | `render` | `[native code]` |

## claude-stop-continue-workflow.cpu.1.md (471.2ms, 607 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 73.4% | 345.7ms | 73.4% | 345.7ms | `spawnSync` | `[native code]` |
| 7.0% | 33.2ms | 7.0% | 33.2ms | `(module)` | `<project>/.claude/tools/aidlc-markdown.ts:527` |
| 5.2% | 24.8ms | 5.2% | 24.8ms | `internal:streams/operators` | `internal:streams/operators:110` |
| 3.7% | 17.6ms | 25.8% | 121.5ms | `anonymous` | `[native code]` |
| 1.3% | 6.5ms | 2.7% | 13.0ms | `realpathSync` | `[native code]` |
| 1.3% | 6.1ms | 1.3% | 6.1ms | `rmSync` | `[native code]` |
| 0.6% | 2.9ms | 0.7% | 3.5ms | `filter` | `[native code]` |
| 0.5% | 2.6ms | 0.5% | 2.6ms | `recordHookTrace` | `<project>/.claude/tools/aidlc-lib.ts` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `split` | `[native code]` |
| 0.2% | 1.1ms | 0.2% | 1.1ms | `async stop` | `<project>/.claude/hooks/aidlc-continue-workflow.ts` |

## claude-stop-continue-workflow.cpu.2.md (328.7ms, 199 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 32.8% | 107.9ms | 88.2% | 290.0ms | `anonymous` | `[native code]` |
| 16.9% | 55.6ms | 16.9% | 55.6ms | `(module)` | `<project>/.claude/tools/aidlc-runtime-paths.ts:1250` |
| 6.5% | 21.4ms | 6.5% | 21.4ms | `exec` | `[native code]` |
| 2.2% | 7.4ms | 3.0% | 10.1ms | `render` | `[native code]` |
| 1.8% | 5.9ms | 1.8% | 5.9ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts` |
| 1.7% | 5.9ms | 1.7% | 5.9ms | `html` | `[native code]` |
| 1.2% | 4.1ms | 1.2% | 4.1ms | `spawnSync` | `[native code]` |
| 1.1% | 3.7ms | 1.1% | 3.7ms | `routeNext` | `<project>/.claude/tools/aidlc-orchestrate.ts` |
| 1.0% | 3.4ms | 1.0% | 3.4ms | `renderMarkdownTree` | `<project>/.claude/tools/aidlc-markdown.ts:211` |
| 0.9% | 3.0ms | 0.9% | 3.0ms | `(anonymous)` | `<project>/.claude/tools/aidlc-markdown.ts:373` |

## kiro-ide-pretooluse-shell.cpu.1.md (650.4ms, 801 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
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

## kiro-ide-pretooluse-shell.cpu.2.md (86.8ms, 37 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 23.8% | 20.6ms | 23.8% | 20.6ms | `test` | `[native code]` |
| 23.4% | 20.3ms | 23.4% | 20.3ms | `node:util` | `node:util:19` |
| 21.6% | 18.8ms | 21.6% | 18.8ms | `RegExp` | `[native code]` |
| 12.2% | 10.6ms | 46.7% | 40.5ms | `anonymous` | `[native code]` |
| 2.9% | 2.5ms | 2.9% | 2.5ms | `internal:shared` | `internal:shared:172` |
| 1.4% | 1.2ms | 1.4% | 1.2ms | `async run` | `<project>/.kiro/hooks/aidlc-rebuild-stage-graph.ts` |
| 1.2% | 1.0ms | 1.2% | 1.0ms | `node:url` | `node:url:2` |
| 0.8% | 708us | 0.8% | 708us | `stream` | `[native code]` |
| 0.8% | 707us | 0.8% | 707us | `(module)` | `<project>/.kiro/tools/aidlc-lib.ts:10217` |
| 0.7% | 674us | 0.7% | 674us | `Set` | `[native code]` |

## kiro-ide-pretooluse-shell.cpu.3.md (148.8ms, 29 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 65.1% | 96.9ms | 65.1% | 96.9ms | `(anonymous)` | `<project>/.kiro/tools/aidlc-settings.ts` |
| 24.6% | 36.7ms | 82.3% | 122.5ms | `anonymous` | `[native code]` |
| 1.8% | 2.7ms | 1.8% | 2.7ms | `node:fs` | `node:fs:613` |
| 0.8% | 1.2ms | 0.8% | 1.2ms | `(anonymous)` | `<project>/.kiro/tools/aidlc.ts` |
| 0.8% | 1.2ms | 1.6% | 2.5ms | `readFileSync` | `[native code]` |
| 0.7% | 1.0ms | 0.7% | 1.0ms | `enterHookWorkflow` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 849us | 0.5% | 849us | `Writable` | `internal:streams/writable` |
| 0.5% | 748us | 0.5% | 748us | `(anonymous)` | `<project>/.kiro/tools/aidlc-plugin.ts` |
| 0.4% | 671us | 0.4% | 671us | `auditShards` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.4% | 667us | 0.8% | 1.2ms | `async syncStatus` | `<project>/.kiro/hooks/aidlc-sync-workflow-state.ts:76` |

## kiro-ide-pretooluse-shell.cpu.4.md (101.5ms, 42 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 29.9% | 30.4ms | 29.9% | 30.4ms | `node:util` | `node:util:19` |
| 27.8% | 28.2ms | 27.8% | 28.2ms | `fileURLToPath` | `node:url` |
| 14.1% | 14.3ms | 34.8% | 35.3ms | `anonymous` | `[native code]` |
| 4.5% | 4.6ms | 9.1% | 9.3ms | `readFileSync` | `[native code]` |
| 4.0% | 4.0ms | 4.0% | 4.0ms | `test` | `[native code]` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `RegExp` | `[native code]` |
| 1.4% | 1.4ms | 1.4% | 1.4ms | `resolveWorkflowSelection` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `importModule` | `[native code]` |
| 1.2% | 1.2ms | 1.2% | 1.2ms | `posixBackslashEscapes` | `<project>/.kiro/hooks/review-freeze-command.ts:17` |
| 1.1% | 1.1ms | 2.2% | 2.3ms | `node:zlib` | `node:zlib:2` |

## kiro-ide-pretooluse-shell.cpu.5.md (67.3ms, 24 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 49.3% | 33.2ms | 100.0% | 194.8ms | `anonymous` | `[native code]` |
| 33.6% | 22.6ms | 33.6% | 22.6ms | `toPosix` | `<project>/.kiro/tools/aidlc-review-records.ts` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:19` |
| 2.1% | 1.4ms | 2.1% | 1.4ms | `internal:stream` | `internal:stream:2` |
| 1.2% | 858us | 1.2% | 858us | `node:fs` | `node:fs:12` |
| 1.0% | 692us | 1.0% | 692us | `workflowParticipation` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 664us | 0.9% | 664us | `(anonymous)` | `internal:streams/readable` |
| 0.9% | 662us | 0.9% | 662us | `resolveChat` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.9% | 660us | 0.9% | 660us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 0.9% | 653us | 0.9% | 653us | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts:413` |

## kiro-ide-pretooluse-shell.cpu.6.md (69.0ms, 35 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 41.3% | 28.5ms | 76.5% | 52.8ms | `anonymous` | `[native code]` |
| 36.6% | 25.3ms | 36.6% | 25.3ms | `isCompiledModuleUrl` | `<project>/.kiro/tools/aidlc-runtime-paths.ts` |
| 2.4% | 1.6ms | 2.4% | 1.6ms | `node:util` | `node:util:2` |
| 2.2% | 1.5ms | 2.2% | 1.5ms | `setName` | `node:fs:673` |
| 1.2% | 868us | 1.2% | 868us | `protectedShell` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 645us | 0.9% | 645us | `internal:streams/destroy` | `internal:streams/destroy:16` |
| 0.9% | 636us | 0.9% | 636us | `runtimeIntegrityViolation` | `<project>/.kiro/hooks/runtime-integrity.ts` |
| 0.9% | 634us | 0.9% | 634us | `checkListener` | `node:events` |
| 0.9% | 633us | 0.9% | 633us | `assign` | `[native code]` |
| 0.9% | 630us | 0.9% | 630us | `heredocReading` | `<project>/.kiro/hooks/review-freeze-command.ts` |

## kiro-pretooluse-plan-approval-guard.cpu.1.md (247.6ms, 234 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 51.3% | 127.2ms | 51.3% | 127.2ms | `spawnSync` | `[native code]` |
| 13.9% | 34.4ms | 13.9% | 34.4ms | `arrayIteratorNextHelper` | `[native code]` |
| 10.8% | 26.9ms | 10.8% | 26.9ms | `node:util` | `node:util:252` |
| 9.2% | 22.9ms | 31.3% | 77.4ms | `anonymous` | `[native code]` |
| 3.7% | 9.2ms | 3.7% | 9.2ms | `join` | `[native code]` |
| 1.3% | 3.4ms | 15.2% | 37.8ms | `Set` | `[native code]` |
| 0.9% | 2.3ms | 0.9% | 2.3ms | `async run` | `<project>/.kiro/hooks/aidlc-kiro-adapter.ts` |
| 0.9% | 2.2ms | 0.9% | 2.2ms | `internal:streams/writable` | `internal:streams/writable:120` |
| 0.7% | 1.7ms | 0.7% | 1.7ms | `pathToFileURL` | `node:url` |
| 0.5% | 1.2ms | 0.5% | 1.2ms | `node:url` | `node:url:2` |

## kiro-pretooluse-plan-approval-guard.cpu.2.md (115.8ms, 53 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 42.0% | 48.7ms | 100.0% | 154.1ms | `anonymous` | `[native code]` |
| 25.6% | 29.7ms | 25.6% | 29.7ms | `fileURLToPath` | `node:url` |
| 5.2% | 6.0ms | 5.2% | 6.0ms | `node:fs` | `node:fs:2` |
| 4.3% | 5.0ms | 4.3% | 5.0ms | `installed` | `<project>/.kiro/hooks/system-install.ts` |
| 3.0% | 3.5ms | 3.0% | 3.5ms | `async evaluate` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 1.5% | 1.7ms | 1.5% | 1.7ms | `shellInvocation` | `<project>/.kiro/hooks/review-freeze-command.ts` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `isHarnessDirName` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 1.0% | 1.2ms | 1.0% | 1.2ms | `shellUsesDynamicEvaluation` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.9% | 1.0ms | 0.9% | 1.0ms | `async mutationIntent` | `<project>/.kiro/hooks/aidlc-plan-approval-guard.ts` |
| 0.8% | 956us | 0.8% | 956us | `(module)` | `<project>/.kiro/hooks/review-freeze-command.ts:843` |

## kiro-userpromptsubmit-verb-intercept.cpu.1.md (732.5ms, 1068 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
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

## kiro-userpromptsubmit-verb-intercept.cpu.2.md (591.5ms, 825 samples)

| Self% | Self | Total% | Total | Function | Location |
|---:|---:|---:|---:|---|---|
| 79.6% | 471.0ms | 79.6% | 471.0ms | `sleepSync` | `[native code]` |
| 6.9% | 40.9ms | 6.9% | 40.9ms | `node:util` | `node:util:126` |
| 2.9% | 17.6ms | 2.9% | 17.6ms | `Set` | `[native code]` |
| 2.7% | 16.4ms | 11.5% | 68.1ms | `anonymous` | `[native code]` |
| 0.7% | 4.1ms | 0.7% | 4.1ms | `rmSync` | `[native code]` |
| 0.5% | 3.1ms | 0.5% | 3.1ms | `normalizeLegacyGuardRecovery` | `<project>/.kiro/tools/aidlc-lib.ts` |
| 0.5% | 3.0ms | 0.5% | 3.0ms | `map` | `[native code]` |
| 0.4% | 2.8ms | 0.4% | 2.8ms | `symbolToStringify` | `node:os:157` |
| 0.3% | 1.9ms | 0.3% | 1.9ms | `auditBlockField` | `<project>/.kiro/tools/aidlc-record-core.ts` |
| 0.2% | 1.2ms | 0.2% | 1.2ms | `copyProps` | `internal:primordials` |
