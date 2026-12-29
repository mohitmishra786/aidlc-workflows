#!/usr/bin/env bun
// Experiment, not a product change: the same compiled entry built with different `bun build` flags.
//   bun perf-audit/bench/bench-binary-variants.ts [--n 15] [--out dir] [--work dir]
// Needs dist-release/ (bun scripts/package.ts). Every binary is written to a temporary folder outside the repository.
// `base` is exactly the flag list of buildTarget() in scripts/build-binaries.ts.
import { cpSync, existsSync, mkdirSync, mkdtempSync, statSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { AgentStandIn, cleanupScopeProjects, PersonScript, type ScopeHost } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const n = Number(arg("n", "15"));
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
const work = resolve(arg("work", mkdtempSync(join(tmpdir(), "aidlc-variants-"))));
mkdirSync(out, { recursive: true }); mkdirSync(work, { recursive: true });

const variants: Record<string, string[]> = {
  base: [],
  minify: ["--minify"],
  splitting: ["--splitting"],
  "bytecode-cjs": ["--bytecode"],
  "bytecode-esm": ["--bytecode", "--format=esm"],
  "splitting-minify-bytecode-esm": ["--splitting", "--minify", "--bytecode", "--format=esm"],
};
const entry = "dist-release/claude/.claude/tools/aidlc.ts";
const round = (x: number) => Math.round(x * 10) / 10;
const rank = (s: number[], p: number) => s[Math.min(s.length - 1, Math.ceil(p * s.length) - 1)]!;
const built: any[] = [], rows: any[] = [];
// The release layout: the packaged runtime trees sit beside the binary, and hook adapters load from there.
for (const h of ["claude", "kiro"]) cpSync(join(repo, "dist-release", h), join(work, "runtime", h), { recursive: true, force: true });

const { proj, host } = createHostProject("kiro", "code") as { proj: string; host: any };
new AgentStandIn(host as ScopeHost, new PersonScript(host as ScopeHost), {}).begin("build the todo work", ["--scope", "express"]);
cpSync(join(repo, "dist-release", "kiro"), proj, { recursive: true, force: true });
const env = host.hookEnv();
const shell = JSON.stringify(host.payload("preToolUse", { tool_name: "shell", tool_tags: ["shell", "@builtin"], tool_input: { command: "ls -la" } }));
const cases: [string, string[], string][] = [
  ["aidlc --version", ["--version"], ""],
  ["hook: guard-tool-call", ["engine", "adapter", "kiro", "guard-tool-call"], shell],
  ["hook: review-freeze (starts a child engine)", ["engine", "adapter", "kiro", "review-freeze"], shell],
  ["hook: plan-approval-guard (starts a child engine)", ["engine", "adapter", "kiro", "plan-approval-guard"], shell],
  ["engine orchestrate next", ["engine", "orchestrate", "next"], ""],
];
const hash = (s: string) => Bun.hash(s.replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>")).toString(16);

const ready: [string, string][] = [];
for (const [name, flags] of Object.entries(variants)) {
  const file = join(work, `aidlc-${name}${process.platform === "win32" ? ".exe" : ""}`);
  const t = Bun.nanoseconds();
  const p = Bun.spawnSync([process.execPath, "build", entry, "--compile", "--no-compile-autoload-dotenv", "--no-compile-autoload-bunfig", ...flags, "--outfile", file], { cwd: repo, stdout: "pipe", stderr: "pipe" });
  const ok = p.exitCode === 0 && existsSync(file);
  built.push({ name, flags, exit: p.exitCode, seconds: round((Bun.nanoseconds() - t) / 1e9), bytes: ok ? statSync(file).size : 0, error: ok ? null : p.stderr.toString().replaceAll(repo, "<repo>").slice(0, 600) });
  if (ok) ready.push([name, file]);
}
// Two controls for the part of a hook that no build flag reaches: the adapter and its engine files load from the
// runtime tree as TypeScript, so Bun transpiles them at every start of the compiled binary.
// Interleaved rounds, so a slow moment on the machine touches every variant alike.
const samples = new Map<string, { ms: number[]; exits: Set<number>; hashes: Set<string>; err: string }>();
for (let i = 0; i <= n; i++) for (const [label, args, stdin] of cases) for (const [name, file] of ready) {
  const t = Bun.nanoseconds();
  // Each variant keeps a transpiler cache of its own: entries written by one build do not serve another.
  const p = Bun.spawnSync([file, ...args], { cwd: proj, env: { ...env, BUN_RUNTIME_TRANSPILER_CACHE_PATH: join(work, `cache-${name}`) }, stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe" });
  const ms = (Bun.nanoseconds() - t) / 1e6;
  const key = `${label}|${name}`; const s = samples.get(key) ?? { ms: [], exits: new Set(), hashes: new Set(), err: "" };
  s.exits.add(p.exitCode ?? -1); s.hashes.add(hash(p.stdout.toString())); s.err ||= p.stderr.toString().replaceAll(proj, "<project>").slice(0, 200);
  if (i > 0) s.ms.push(ms); // round 0 warms the page cache
  samples.set(key, s);
}
for (const [label] of cases) for (const [name] of ready) {
  const s = samples.get(`${label}|${name}`)!; const ms = [...s.ms].sort((a, b) => a - b);
  rows.push({ scenario: label, variant: name, n, min: round(ms[0]!), p50: round(rank(ms, 0.5)), p95: round(rank(ms, 0.95)), max: round(ms.at(-1)!), exit: [...s.exits], same_stdout_as_base: [...s.hashes].some((h) => samples.get(`${label}|base`)?.hashes.has(h)), stderr: s.err });
}
cleanupScopeProjects();
const doc = { bun: Bun.version, platform: process.platform, arch: process.arch, cpu: cpus()[0]?.model, cores: cpus().length, bun_options: process.env.BUN_OPTIONS ?? null, date: new Date().toISOString(), entry, built, rows };
writeFileSync(join(out, "binary-variants.json"), `${JSON.stringify(doc, null, 1)}\n`);
const md = [`# Compiled binary variants: ${process.platform}/${process.arch}, Bun ${Bun.version}, ${cpus().length} x ${cpus()[0]?.model}`, "", `Whole process, milliseconds, ${n} interleaved samples after one warm round.`, "",
  "| Variant | Flags added | Build exit | Build s | Binary bytes | Error |", "|---|---|---:|---:|---:|---|", ...built.map((b) => `| ${b.name} | \`${b.flags.join(" ") || "none"}\` | ${b.exit} | ${b.seconds} | ${b.bytes} | ${(b.error ?? "").split("\n").filter((l: string) => /error/i.test(l))[0] ?? ""} |`), "",
  "| Scenario | Variant | min | p50 | p95 | max | Exit | Same stdout as base |", "|---|---|---:|---:|---:|---:|---|---|", ...rows.map((r) => `| ${r.scenario} | ${r.variant} | ${r.min} | ${r.p50} | ${r.p95} | ${r.max} | ${r.exit.join(",")} | ${r.same_stdout_as_base} |`), ""];
writeFileSync(join(out, "binary-variants.md"), md.join("\n"));
console.log(md.join("\n"));
