<!-- NEW UPSTREAM ISSUE | template: feature_request.yml | labels: enhancement | priority: P1 -->
# [Feature]: Bundle the hook adapters and core hooks into the native binary

### Description

The native binary bundles the engine, but it loads hook adapters and core hooks as TypeScript files from the `runtime/` folder beside it (`runAdapter` and `runHook` in `core/tools/aidlc.ts` import `action.path`). Each of those files imports its own copy of the engine modules from the same folder. So one native hook parses the bundled engine, then reads and transpiles about 45 more files, 3.3 MB of transpiled code, that the binary already contains in another form.

Listing the packaged adapters and hooks in a static import table, the way `DELEGATES` lists the tools, puts them in the bundle. They then share the engine chunks that are already there.

### Use Case

Native installs, on every tool call. In a trial build with the Kiro CLI adapter and its four guards bundled and run as one group, the hooks before one shell call went from 1,485 / 1,852 / 2,161 ms to 107 / 132 / 203 ms with `--splitting` alone, and to 27 / 49 / 69 ms with ESM bytecode on top (Linux / macOS / Windows, p50 of 15). `--splitting` without bundling the adapters reached 637 / 787 / 1,580 ms.

### Version

v2 (current on main)

### Area

Harness support

### Additional Context

**What has to stay true**

- The binary runs the packaged hook, never the project's copy. Bundling makes that stronger, since no path is resolved at run time. The gates `native-hook-ignores-project-copy`, `native-adapter-ignores-project-copy` and `native-hook-rejects-escaped-distribution` should pass unchanged.
- The status line keeps its project-first lookup, because customising it is documented.
- Team and plugin hooks are not in the packaged list and keep loading from disk, so overlays are not affected.
- `HOOKS_DIR` and anything else read from `import.meta.url` needs a look in each adapter: inside a binary it points into the bundle.

**Order.** This builds on `--splitting` (separate request). Without it, every adapter added to the bundle would be parsed on every start.

In the trial, five shell commands, three of them writes to protected files, got the same verdict and refusal text from all five builds. The trial patches a copy of the tree in a temporary folder and is not a proposed implementation.

Evidence: `perf-audit/bench/prototype-native-embedded.ts`, `perf-audit/bench/probe-transpiler-cache.ts` (45 cached files, 3,274,104 bytes for one Kiro CLI hook) on the fork branch `perf/phase0-duet-audit`.
