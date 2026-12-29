#!/usr/bin/env bun
// Runs the repository's own tests against a prototype. The prototype is applied to a temporary CLONE; this checkout stays as it is.
//   bun perf-audit/bench/verify-prototypes.ts --patch kiro|prompt-sleep|none --level unit|integration --filter <regex> [--timeout 170] [--out dir]
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const patch = arg("patch", "none"), level = arg("level", "unit"), filter = arg("filter", ""), limit = Number(arg("timeout", "170"));
const out = resolve(arg("out", join(repo, "perf-audit/raw/tests"))); mkdirSync(out, { recursive: true });
const clone = resolve(arg("clone", join(mkdtempSync(join(tmpdir(), `aidlc-proto-${patch}-`)), "repo")));
const sh = (argv: string[], cwd: string, ms?: number) => { const t = Date.now(); const p = Bun.spawnSync(argv, { cwd, stdout: "pipe", stderr: "pipe", timeout: ms, env: { ...process.env, AIDLC_TEST_PACKAGE_READY: "1" } }); return { code: p.exitCode, signal: p.signalCode ?? null, seconds: Math.round((Date.now() - t) / 1000), text: `${p.stdout}${p.stderr}` }; };
if (!existsSync(clone)) {
  const c = sh(["git", "clone", "--quiet", "--shared", repo, clone], repo); if (c.code !== 0) throw new Error(c.text);
  cpSync(join(repo, "node_modules"), join(clone, "node_modules"), { recursive: true, verbatimSymlinks: true });
  const edit = (file: string, f: (s: string) => string) => { const path = join(clone, file), a = readFileSync(path, "utf8"), b = f(a); if (a === b) throw new Error(`nothing patched in ${file}`); writeFileSync(path, b); };
  if (patch === "prompt-sleep") edit("core/tools/aidlc-locks.ts", (s) => s.replace("          attempt >= attempts) {", "          attempt >= (code === \"ENOENT\" ? 2 : attempts)) {"));
  if (patch === "kiro") edit("harness/kiro/hooks/aidlc-kiro-adapter.ts", (s) => {
    const a = s.indexOf('if (target === "state-transition-guard") {'), b = s.indexOf('if (target === "deliver-stage-rules") {');
    s = s.slice(0, a) + s.slice(a, b).replaceAll("Bun.spawnSync(", "await coreHere(") + s.slice(b);
    s = s.replace("} from \"../tools/aidlc-lib.ts\";", "  runHookHere,\n} from \"../tools/aidlc-lib.ts\";");
    return s.replace("export async function run(\n", `async function coreHere(command: string[], opts: { stdin: Buffer; env?: Record<string, string | undefined> }) {
  const last = command[command.length - 1]!;
  const file = last.endsWith(".ts") ? last : join(HOOKS_DIR, \`aidlc-\${last}.ts\`);
  const pins: Record<string, string> = {};
  for (const k of ["AIDLC_PROJECT_DIR", "CLAUDE_PROJECT_DIR"]) { const v = opts.env?.[k]; if (v !== undefined && v !== process.env[k]) pins[k] = v; }
  const here = await runHookHere(file, opts.stdin.toString("utf-8"), pins);
  if (here === null) return Bun.spawnSync(command, { ...opts, stdout: "pipe", stderr: "pipe" } as never) as unknown as { exitCode: number; stdout: Buffer; stderr: Buffer };
  return { exitCode: here.code, stdout: Buffer.from(here.stdout), stderr: Buffer.from(here.stderr) };
}
export async function run(\n`);
  });
  const p = sh([process.execPath, "scripts/package.ts"], clone); if (p.code !== 0) throw new Error(p.text.slice(-2000));
}
const r = sh(["bash", "tests/run-tests.sh", "--verbose", "--no-llm", `--${level}`, "--filter", filter, "-P", "3", "--file-timeout", String(limit), "--run-timeout", String(limit)], clone, (limit + 60) * 1000);
const lines = r.text.replaceAll(clone, "<clone>").split("\n");
const doc = { patch, level, filter, exit: r.code, signal: r.signal, seconds: r.seconds, bun: Bun.version, platform: process.platform, date: new Date().toISOString(), summary: lines.filter((l) => /^(PASS|FAIL|ok|not ok|Ran |Executed|Skipped|Total|Passed|Failed|\s*\d+ (pass|fail))|\(fail\)|✗|t[\w-]+\.test\.ts.*(\d+s|ms)/.test(l)).slice(0, 200), tail: lines.slice(-30) };
const name = `prototype-${patch}-${level}-${Bun.hash(filter).toString(16).slice(0, 6)}.json`;
writeFileSync(join(out, name), `${JSON.stringify(doc, null, 1)}\n`);
console.log(clone, name, "exit", r.code, r.seconds, "s"); console.log(doc.summary.join("\n")); if (r.code !== 0) console.log(doc.tail.join("\n"));
