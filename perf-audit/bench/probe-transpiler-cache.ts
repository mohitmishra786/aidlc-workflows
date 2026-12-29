#!/usr/bin/env bun
// Does Bun's runtime transpiler cache serve the hook adapters? Copy channel (bun + .ts) against the compiled binary.
//   bun perf-audit/bench/probe-transpiler-cache.ts --native <aidlc binary with runtime/ beside it> [--n 15] [--out dir]
// Each channel gets an empty cache folder of its own. A served entry keeps its modification time; a rewritten one does not.
import { cpSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { cleanupScopeProjects } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const n = Number(arg("n", "15"));
const native = resolve(arg("native", join(repo, "build/binaries/native/aidlc")));
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
mkdirSync(out, { recursive: true });
const round = (x: number) => Math.round(x * 10) / 10;
const p50 = (a: number[]) => round([...a].sort((x, y) => x - y)[Math.ceil(a.length / 2) - 1]!);

const rows: any[] = [];
for (const channel of ["bun", "native"] as const) {
  const { proj, host } = createHostProject("kiro", "code") as { proj: string; host: any };
  if (channel === "native") cpSync(join(repo, "dist-release", "kiro"), proj, { recursive: true, force: true });
  const argv = channel === "native" ? [native, "engine", "adapter", "kiro", "guard-tool-call"] : [process.execPath, ...host.bunWords().slice(1), ".kiro/tools/aidlc.ts", "engine", "adapter", "kiro", "guard-tool-call"];
  const stdin = Buffer.from(JSON.stringify(host.payload("preToolUse", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls -la" } })));
  const cache = mkdtempSync(join(tmpdir(), "perf-tcache-"));
  const env = { ...host.hookEnv(), BUN_RUNTIME_TRANSPILER_CACHE_PATH: cache };
  const run = (e: Record<string, string>) => { const t = Bun.nanoseconds(); const p = Bun.spawnSync(argv, { cwd: proj, env: e, stdin, stdout: "pipe", stderr: "pipe" }); return { ms: (Bun.nanoseconds() - t) / 1e6, code: p.exitCode, err: p.stderr.toString().slice(0, 200) }; };
  const state = () => Object.fromEntries(readdirSync(cache).filter((f) => f.endsWith(".pile")).map((f) => { const s = statSync(join(cache, f), { bigint: true }); return [f, `${s.mtimeNs}`]; }));
  const starts: any[] = []; let before: Record<string, string> = {};
  for (let i = 1; i <= 4; i++) {
    const r = run(env); const after = state();
    const kept = Object.keys(after).filter((f) => before[f] === after[f]).length;
    starts.push({ start: i, exit: r.code, entries: Object.keys(after).length, kept, written: Object.keys(after).length - kept });
    before = after;
  }
  const bytes = readdirSync(cache).reduce((t, f) => t + statSync(join(cache, f)).size, 0);
  const on: number[] = [], off: number[] = []; let last = { code: 0, err: "" } as { code: number | null; err: string };
  for (let i = 0; i < n; i++) { const a = run(env); on.push(a.ms); off.push(run({ ...env, BUN_RUNTIME_TRANSPILER_CACHE_PATH: "0" }).ms); last = a; }
  rows.push({ channel, starts, cache_bytes: bytes, n, p50_cache_on: p50(on), p50_cache_off: p50(off), exit: last.code, stderr: last.err });
  rmSync(cache, { recursive: true, force: true });
}
cleanupScopeProjects();
const doc = { bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), command: "engine adapter kiro guard-tool-call", rows };
writeFileSync(join(out, "transpiler-cache.json"), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(doc, null, 1));
