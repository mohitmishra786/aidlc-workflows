#!/usr/bin/env bun
// Runs the repository's OWN release gates (scripts/build-binaries.ts --target native) on a binary built with other flags.
//   bun perf-audit/bench/verify-binary-variant.ts --variant splitting|bytecode|base [--out dir]
// It clones the checkout to a temporary folder and edits the clone's flag list there; this checkout stays as it is.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const variant = arg("variant", "splitting");
const out = resolve(arg("out", join(repo, "perf-audit/raw/runtime")));
mkdirSync(out, { recursive: true });
const flags = { base: [], splitting: ["--splitting"], bytecode: ["--splitting", "--minify", "--bytecode", "--format=esm"] }[variant];
if (!flags) throw new Error(`unknown variant ${variant}`);
const clone = join(mkdtempSync(join(tmpdir(), `aidlc-gates-${variant}-`)), "repo");
const sh = (argv: string[], cwd: string) => { const p = Bun.spawnSync(argv, { cwd, stdout: "pipe", stderr: "pipe" }); return { code: p.exitCode, text: `${p.stdout}${p.stderr}` }; };
const cloned = sh(["git", "clone", "--quiet", "--no-hardlinks", "--shared", repo, clone], repo);
if (cloned.code !== 0) throw new Error(cloned.text);
cpSync(join(repo, "node_modules"), join(clone, "node_modules"), { recursive: true, verbatimSymlinks: true });
const file = join(clone, "scripts", "build-binaries.ts");
const text = readFileSync(file, "utf8");
const anchor = '    "--no-compile-autoload-bunfig",\n';
if (!text.replaceAll("\r\n", "\n").includes(anchor)) throw new Error("flag list not found");
writeFileSync(file, text.replaceAll("\r\n", "\n").replace(anchor, anchor + flags.map((f) => `    ${JSON.stringify(f)},\n`).join("")));
const t = Date.now();
const run = sh([process.execPath, "scripts/build-binaries.ts", "--target", "native"], clone);
const results = join(clone, "build", "binaries", "build-results-native.json");
let gates: { name: string; ok: boolean; detail?: string; expected?: string; actual?: string }[] = [];
const scrub = (s: string) => s.replaceAll(clone, "<clone>").replaceAll(clone.replaceAll("\\", "\\\\"), "<clone>").replaceAll(repo, "<repo>");
if (existsSync(results)) { const d = JSON.parse(readFileSync(results, "utf8")); gates = (d.results ?? d.targets ?? [d]).flatMap((r: any) => r.gates ?? []).map((g: any) => ({ name: g.name, ok: g.ok, ...(g.ok ? {} : { detail: scrub(String(g.detail ?? "")).slice(0, 500), expected: scrub(String(g.expected ?? "")).slice(0, 300), actual: scrub(String(g.actual ?? "")).slice(0, 500) }) })); }
const doc = { variant, flags, bun: Bun.version, platform: process.platform, arch: process.arch, date: new Date().toISOString(), exit: run.code, seconds: Math.round((Date.now() - t) / 1000), gates_total: gates.length, gates_failed: gates.filter((g) => !g.ok).length, gates, tail: scrub(run.text).split("\n").slice(-25) };
writeFileSync(join(out, `release-gates-${variant}.json`), `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify({ ...doc, gates: doc.gates.filter((g) => !g.ok), }, null, 1));
