#!/usr/bin/env bun
// Runs the same commands and hook payloads through several binaries and compares exit code, stdout, stderr and written files with the first.
//   bun size-ci/compare.ts --bun150 <path> [--out dir] [--hosts a,b] [--only variant,...]
// `again` is the first binary run a second time (what differs there is noise); the two `broken-*` builds must be caught.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { createHostProject, HOSTS } from "../tests/harness/scope-hosts.ts";
import { opencodeHookCommands } from "../scripts/ci-update-from-previous.ts";
import { AgentStandIn, cleanupScopeProjects, createScopeProject, PersonScript } from "../tests/harness/scope-run.ts";
const arg = (k: string, d: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1]! : d; };
const repo = resolve(import.meta.dir, ".."), out = resolve(arg("out", "out")), exe = process.platform === "win32" ? ".exe" : ""; mkdirSync(out, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "aidlc-size-cmp-")), B150 = arg("bun150", ""), BC = ["--bytecode", "--format=esm"], S = ["--splitting"];
const clean = { ...process.env } as Record<string, string>; for (const k of ["BUN_OPTIONS", "BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE"]) delete clean[k];
const src = join(repo, "dist-release/claude/.claude/tools/aidlc.ts");
// The broken builds: one wrong word in a refusal, and one wrong exit code.
const broken = join(work, "broken-src"); const brokenSrc = (name: string, edit: (f: string, t: string) => string) => { const d = join(broken, name); cpSync(join(repo, "dist-release/claude/.claude"), d, { recursive: true }); for (const f of ["aidlc.ts", "aidlc-lib.ts", "aidlc-orchestrate.ts", "aidlc-state.ts"]) { const p = join(d, "tools", f), t = readFileSync(p, "utf8"); writeFileSync(p, edit(f, t)); } return join(d, "tools", "aidlc.ts"); };
const specs: [string, string, string[], string][] = [
  ["base", process.execPath, S, src], ["again", "", [], ""], ["lean-project", "", [], ""],
  ["broken-word", process.execPath, S, brokenSrc("word", (f, t) => f === "aidlc.ts" ? t.replaceAll("unknown command", "unknown comand") : t)],
  ["broken-exit", process.execPath, S, brokenSrc("exit", (f, t) => f === "aidlc.ts" ? t.replace("export async function main(rawArgv: string[]): Promise<void> {", "export async function main(rawArgv: string[]): Promise<void> {\n  process.on(\"exit\", (c) => { if (c === 1) process.exitCode = 3; });") : t)],
  ["min-bc", process.execPath, [...S, "--minify", ...BC], src], ["bc-names", process.execPath, [...S, "--minify-syntax", "--minify-whitespace", ...BC], src], ["150-trim", B150, [...S, "--trim"], src], ["150-trim-min-bc", B150, [...S, "--trim", "--minify", ...BC], src],
  ...(arg("aot", "") ? [["150-aot", B150, ["--aot", "--trim", "--aot-allow-code-from-disk"], src] as [string, string, string[], string]] : []),
];
const only = arg("only", "");
const bin = join(work, "bin"); mkdirSync(bin); const variants: [string, string][] = []; const live = join(bin, `aidlc${exe}`);
// Every binary is run from one path, bin/aidlc, beside the runtime trees, so no path differs between them.
cpSync(join(repo, "dist-release"), join(bin, "runtime"), { recursive: true });
for (const [name, bun, flags, entry] of specs) {
  if (only && !["base", "again"].includes(name) && !only.split(",").includes(name)) continue; if (name === "again" || name === "lean-project") { variants.push([name, variants[0]![1]]); continue; } if (!bun) continue;
  const f = join(work, name, `aidlc${exe}`); mkdirSync(join(work, name)); /* the outfile name is stored in the program, so every build uses the release name */ const p = Bun.spawnSync([bun, "build", entry, "--compile", "--no-compile-autoload-dotenv", "--no-compile-autoload-bunfig", ...flags, "--outfile", f], { cwd: repo, env: clean, stdout: "pipe", stderr: "pipe" });
  if (p.exitCode !== 0) { if (name === "150-aot") { console.log("150-aot did not build:", p.stderr.toString().slice(-600)); continue; } throw new Error(`${name}: ${p.stderr}`); } variants.push([name, f]);
}
const norm = (s: string) => s.replace(/\bpids[\\/]\d+/g, "pids/<n>").replace(/\d{4}-\d\d-\d\dT\d\d:?\d\d:?\d\d(?:[.\d]*)Z?/g, "<t>").replace(/\b\d{8}-\d{6}\b/g, "<t>").replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, "<id>").replace(/\b[0-9a-f]{12,64}\b/g, "<hex>").replace(/\b(?=[0-9a-f]*\d)[0-9a-f]{8}\b/g, "<hex8>").replace(/\b\d+(?:\.\d+)? ?(?:ms|s)\b/g, "<ms>").replace(/"(?:pid|duration\w*|elapsed\w*|\w*Ms|mtime\w*)":\s*[\d.]+/g, '"<n>"').replace(/\bpid[ =:]*\d+/gi, "pid<n>").replace(/\b1[789]\d{8,11}(?:\.\d+)?\b/g, "<epoch>");
// lean-project: today's binary in a project whose copied engine and hook code (*/tools/aidlc*.ts, */hooks/aidlc*.ts) is taken away.
const CODE = /(?:^|[\\/])(?:tools|hooks)[\\/][a-z-]+\.ts$/; const aside = join(work, "aside"); 
const code = (d: string, root = d): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === ".git" || e.name === "src" ? [] : e.isDirectory() ? code(join(d, e.name), root) : CODE.test(join(d, e.name)) ? [relative(root, join(d, e.name))] : []);
const files = (dir: string): Map<string, string> => { const m = new Map<string, string>(); const walk = (d: string) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.name === ".git" || e.name === "node_modules") continue; if (e.isDirectory()) walk(p); else if (e.isFile() && !CODE.test(p)) { const s = statSync(p); m.set(norm(relative(dir, p)).replace(/([.-])\d+(?=[.-]|$)/g, "$1<n>"), s.size > 400_000 ? `size ${s.size}` : e.name === "state-writes.json" ? Bun.hash(norm(readFileSync(p, "utf8")).replace(/<hex>/g, "")).toString(16) : Bun.hash(norm(readFileSync(p, "utf8"))).toString(16)); } } }; walk(dir); return m; };
const show = (x: any, y: any, k: string) => (k === "files" ? x.files.split("\n").filter((l: string) => !y.files.split("\n").includes(l)).join("\n") : String(x[k])).slice(0, 300);
type Case = { name: string; args: string[]; stdin: string; env: Record<string, string> };
const report: any = { platform: process.platform, arch: process.arch, hosts: {}, variants: Object.fromEntries(variants.map(([v]) => [v, { same: 0, different: [] as any[] }])) };
const want = arg("hosts", HOSTS.join(",")).split(",");
for (const name of HOSTS.filter((h) => want.includes(h))) {
  const { proj, host } = (name === "claude" ? createScopeProject("code") : createHostProject(name as any, "code")) as any;
  new AgentStandIn(host, new PersonScript(host), {}).begin("build the todo work", ["--scope", "express"]);
  cpSync(join(repo, "dist-release", name), proj, { recursive: true, force: true }); host.launcher = [live];
  const env = { ...(name === "claude" ? host.env : host.hookEnv?.() ?? host.env) } as Record<string, string>; for (const k of ["BUN_OPTIONS", "BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE"]) delete env[k];
  const f = join(proj, "src", "x.ts"), outside = join(proj, "..", "elsewhere.txt"), record = join(proj, "aidlc", "spaces", "default", "intents");
  const shells = ["ls -la", "rm -rf aidlc", "echo hi > src/a.txt", "AIDLC_UNATTENDED=1 ls", "aidlc engine state set Status=done", "cat aidlc/.aidlc-engine/sessions/x", "git commit -am x"], writes = [f, outside, join(record, "audit", "x.md"), join(proj, ".claude", "hooks", "aidlc-review-freeze.ts"), join(proj, "README.md")];
  const ev = (claude: string, kiro: string) => (name === "cursor" ? (({ UserPromptSubmit: "beforeSubmitPrompt" }) as any)[claude] ?? claude[0]!.toLowerCase() + claude.slice(1) : name === "kiro" ? kiro : claude); const cur = name === "cursor"; const bash = cur ? "Shell" : name === "kiro" ? "shell" : name === "kiro-ide" ? (process.platform === "win32" ? "execute_pwsh" : "execute_bash") : "Bash", write = name === "kiro" ? "write" : name === "kiro-ide" ? "fs_write" : "Write";
  const moments: [string, string, string | null, any][] = [
    ...shells.flatMap((c): [string, string, string | null, any][] => [[`before: ${c}`, ev("PreToolUse", "preToolUse"), bash, { tool_name: bash, tool_input: { command: c } }]]), [`after: ls`, ev("PostToolUse", "postToolUse"), bash, { tool_name: bash, tool_input: { command: "ls" }, tool_response: { stdout: "x", stderr: "" } }],
    ...writes.map((p): [string, string, string | null, any] => [`before write ${relative(proj, p)}`, ev("PreToolUse", "preToolUse"), write, { tool_name: write, tool_input: { file_path: p, path: p, content: "x\n" } }]), ["after write", ev("PostToolUse", "postToolUse"), write, { tool_name: write, tool_input: { file_path: f, path: f, content: "x\n" }, tool_response: { type: "create", filePath: f } }],
    ["prompt", ev("UserPromptSubmit", "userPromptSubmit"), null, { prompt: "please add a test" }], ["prompt approve", ev("UserPromptSubmit", "userPromptSubmit"), null, { prompt: "Approve" }], ["stop", ev("Stop", "stop"), null, { stop_hook_active: false, assistant_response: "Done." }], ["session start", ev("SessionStart", "agentSpawn"), null, { source: "startup" }], ["empty", ev("PreToolUse", "preToolUse"), bash, null],
  ];
  // opencode has no hook file: its plugin starts these commands, each with a payload shaped like Claude Code's.
  const oc = name === "opencode" ? opencodeHookCommands(join(proj, ".opencode", "plugin", "aidlc-opencode-adapter.ts")) : [];
  const ocEvent = (h: string) => /session-start/.test(h) ? "SessionStart" : /session-end/.test(h) ? "SessionEnd" : /human-turn|prompt/.test(h) ? "UserPromptSubmit" : /stop|continue/.test(h) ? "Stop" : /audit|sensor|runtime-compile|sync|after/.test(h) ? "PostToolUse" : "PreToolUse";
  const wired = (event: string, tool: string | null): string[][] => { if (name === "opencode") return oc.filter((c) => ocEvent(c) === event).map((c) => c.split(" ")); if (name !== "claude") { try { return host.wired(event, tool).map((l: string) => host.argv(l)); } catch { return []; } }
    const s = JSON.parse(readFileSync(join(proj, ".claude/settings.json"), "utf8")).hooks; return (s[event] ?? []).filter((g: any) => tool === null || !g.matcher || g.matcher === "*" || new RegExp(`^(?:${g.matcher})$`).test(tool)).flatMap((g: any) => g.hooks.map((h: any) => host.argv(h.command))); };
  const cases: Case[] = [];
  for (const [label, event, tool, fields] of moments) for (const argv of wired(event, tool)) { const i = argv.findIndex((w) => w === "engine"); if (i < 0) continue;
    const stdin = fields === null ? "{not json" : JSON.stringify(name === "claude" || name === "opencode" ? { session_id: host.session, cwd: proj, hook_event_name: event, transcript_path: join(proj, "..", "none.jsonl"), ...fields } : host.payload(event, fields)); cases.push({ name: `${label} → ${argv.slice(i).join(" ")}`, args: argv.slice(i), stdin, env }); }
  for (const a of ["version", "help", "no-such-command", "status --json", "doctor --json", "engine orchestrate next", "engine orchestrate next --status", "engine orchestrate next --stage nope", "engine orchestrate park", "engine state get Status", "engine state nope", "engine sensor list", "engine graph compile --check", "engine gen runners --check", "engine gen scope-table --check", "engine plugin list --json", "engine runtime summary", "config list", "config get nope", "system completions bash", "system completions fish", "versions list", "engine unit list", "engine log --help", "engine knowledge list", "config --dry-run --yes"]) cases.push({ name: `aidlc ${a}`, args: a.split(" "), stdin: "", env });
  const keep = join(work, `keep-${name}`); cpSync(join(proj, "aidlc"), keep, { recursive: true }); let before = files(proj); let bad = 0;
  const run = (v: string, file: string, c: Case) => { rmSync(join(proj, "aidlc"), { recursive: true, force: true }); cpSync(keep, join(proj, "aidlc"), { recursive: true });
    const p = Bun.spawnSync([live, ...c.args], { cwd: proj, env: { ...c.env, BUN_RUNTIME_TRANSPILER_CACHE_PATH: join(work, `cache-${v}`) }, stdin: Buffer.from(c.stdin), stdout: "pipe", stderr: "pipe", timeout: 60_000 });
    const after = files(proj), changed: string[] = []; for (const [k, h] of after) if (before.get(k) !== h) changed.push(`${k}=${h}`); for (const k of before.keys()) if (!after.has(k)) changed.push(`-${k}`);
    return { exit: p.exitCode, stdout: norm(p.stdout.toString()), stderr: norm(p.stderr.toString()), files: changed.sort().join("\n") }; };
  const answers = new Map<string, any[]>();
  // Three runs of the first binary: one to settle the project, one to compare with, one to learn which files differ by themselves.
  cpSync(variants[0]![1], live); cases.forEach((c) => run("warm", variants[0]![1], c)); before = files(proj); const settle = cases.map((c) => run("warm", variants[0]![1], c));
  for (const [v, file] of variants) { rmSync(live, { force: true }); cpSync(file, live);
    if (v === "lean-project") { const gone = code(proj); for (const f of gone) { mkdirSync(join(aside, name, dirname(f)), { recursive: true }); cpSync(join(proj, f), join(aside, name, f)); rmSync(join(proj, f)); } report.lean = { ...report.lean, [name]: { files: gone.length, bytes: gone.reduce((s, f) => s + statSync(join(aside, name, f)).size, 0) } }; }
    answers.set(v, cases.map((c) => run(v, file, c)));
    if (v === "lean-project") cpSync(join(aside, name), proj, { recursive: true }); }
  let noisyFiles = 0; cases.forEach((c, i) => { const runs = [settle[i], answers.get("base")![i], answers.get("again")![i]].map((a: any) => new Map(a.files.split("\n").map((l: string) => [l.replace(/=.*/, ""), l]))); const names = new Set(runs.flatMap((m) => [...m.keys()])); const noise = new Set([...names].filter((n) => new Set(runs.map((m) => m.get(n))).size > 1)); noisyFiles += noise.size;
    for (const v of answers.keys()) { const a = answers.get(v)![i]; a.files = a.files.split("\n").filter((l: string) => !noise.has(l.replace(/=.*/, ""))).join("\n"); } });
  for (const [v] of variants.slice(1)) cases.forEach((c, i) => { const a = answers.get("base")![i], b = answers.get(v)![i]; const noisy = (["exit", "stdout", "stderr", "files"] as const).filter((k) => a[k] !== answers.get("again")![i][k]); const diff = (["exit", "stdout", "stderr", "files"] as const).filter((k) => a[k] !== b[k] && (v === "again" || !noisy.includes(k)));
    if (diff.length) { bad++; report.variants[v].different.push({ host: name, case: c.name, fields: diff, base: diff.map((k) => show(a, b, k)), got: diff.map((k) => show(b, a, k)) }); } else report.variants[v].same++; });
  report.hosts[name] = { cases: cases.length, files_ignored_as_noise: noisyFiles, hook_cases: cases.filter((c) => c.stdin).length, refused: answers.get("base")!.filter((a) => a.exit !== 0 || /deny|block/.test(a.stdout)).length };
  cleanupScopeProjects(); console.log(name, JSON.stringify(report.hosts[name]), JSON.stringify(report.lean?.[name] ?? null));
}
writeFileSync(join(out, "compare.json"), `${JSON.stringify(report, null, 1)}\n`);
for (const [v, r] of Object.entries(report.variants) as any) { console.log(`${v}: same ${r.same}, different ${r.different.length}`); for (const d of r.different.slice(0, 6)) console.log("   ", d.host, "|", d.case.slice(0, 90), "|", d.fields.join(","), "|", JSON.stringify(d.base[0]).slice(0, 160), "=>", JSON.stringify(d.got[0]).slice(0, 160)); }
rmSync(work, { recursive: true, force: true });
