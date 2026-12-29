// Drives one shipped scope from request to done with no model, through the repo's own
// scripted stand-in (tests/harness/scope-run.ts), and records every engine command, hook
// process and directive byte the harness would put in the agent's context.
//   bun perf-audit/bench/trace-scope-run.ts --host claude|kiro|kiro-ide|copilot --scope express [--out dir] [--first-chat] [--io]
// --io also counts file and process work inside each process (slower: do not read its timings).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHostProject } from "../../tests/harness/scope-hosts.ts";
import { cleanupScopeProjects, createScopeProject, runScope, type ScopeHost } from "../../tests/harness/scope-run.ts";

const arg = (name: string, fallback: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1]! : fallback; };
const repo = resolve(import.meta.dir, "..", "..");
const hostName = arg("host", "claude") as "claude" | "kiro" | "kiro-ide" | "copilot";
const scope = arg("scope", "express");
const out = resolve(arg("out", join(repo, "perf-audit/raw/scope-runs")));
const io = process.argv.includes("--io");
const warm = !process.argv.includes("--first-chat");
mkdirSync(out, { recursive: true });
const ioDir = join(out, `io-${hostName}-${scope}`);
if (io) mkdirSync(ioDir, { recursive: true });

interface Row { n: number; type: "engine" | "hook" | "git"; name: string; ms: number; status: number; stdin: number; stdout: number; stderr: number; kind?: string; stage?: string; unit?: string; fields?: Record<string, number>; read_files?: string[]; paths?: string[]; rule_paths?: string[] }
const rows: Row[] = [];
let project = "";
const size = (s: string) => Buffer.byteLength(s);

/** The engine verb without volatile ids, so equal calls group together. */
function verb(argv: string[]): string {
  const at = argv.findIndex((w) => w === "engine");
  const words = (at >= 0 ? argv.slice(at + 1) : argv.map((w) => w.split(/[\\/]/).pop()!).slice(argv.findIndex((w) => /aidlc[^/\\]*\.ts$/.test(w))));
  const kept: string[] = [];
  for (const w of words) { if (w.startsWith("-") || kept.length >= 3) break; kept.push(w); }
  if (kept[0] === "orchestrate" && kept[1] === "continue") kept.length = 2;
  return kept.join(" ");
}

function instrument(host: ScopeHost): void {
  const h = host as unknown as { spawn: (what: string, argv: string[], stdin?: string, env?: NodeJS.ProcessEnv) => { status: number; stdout: string; stderr: string }; env: NodeJS.ProcessEnv };
  const original = h.spawn.bind(host);
  if (io) { h.env.BUN_OPTIONS = `--preload ${join(import.meta.dir, "io-preload.ts").replaceAll("\\", "/")}`; h.env.PERF_AUDIT_IO_DIR = ioDir; }
  h.spawn = (what, argv, stdin, env) => {
    // Claude Code gives its shell and hooks the chat's id; the engine reads it to know which chat holds the rules.
    if (hostName === "claude") h.env.CLAUDE_CODE_SESSION_ID = host.session;
    const t = Bun.nanoseconds();
    const res = original(what, argv, stdin, env);
    const ms = Math.round((Bun.nanoseconds() - t) / 1e4) / 100;
    const isHook = /^(hook |agentSpawn|userPromptSubmit|preToolUse|postToolUse|stop:|SessionStart|UserPromptSubmit|PreToolUse|PostToolUse|Stop|SubagentStart|SubagentStop)/.test(what);
    const type = argv[0] === "git" ? "git" : isHook ? "hook" : "engine";
    const hookName = (w: string) => { const m = /^([A-Za-z]+(?: [A-Za-z_-]+)?)(?::|$)/.exec(w); const target = /(?:adapter [a-z-]+ |adapter\.ts )([a-z-]+)/.exec(w); return target ? `${m?.[1]} -> ${target[1]}` : w; };
    const row: Row = { n: rows.length, type, name: type === "hook" ? hookName(what) : type === "git" ? argv.slice(0, 2).join(" ") : verb(argv), ms, status: res.status, stdin: size(stdin ?? ""), stdout: size(res.stdout), stderr: size(res.stderr) };
    if (type === "engine") {
      try {
        const d = JSON.parse(res.stdout) as Record<string, any>;
        row.kind = d.kind; row.stage = d.stage; row.unit = d.unit;
        row.fields = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, size(JSON.stringify(v) ?? "")]));
        if (typeof d.stage_file === "string") row.read_files = [d.stage_file, ...(Array.isArray(d.inline_context_paths) ? d.inline_context_paths : [])];
        const rules = d.rules_content;
        if (Array.isArray(rules)) row.rule_paths = rules.map((r: any) => `${r.path}|${size(r.text ?? "")}`);
        if (typeof d.protocol_note === "string") row.paths = [...new Set(d.protocol_note.match(/[^\s,()]+\.md/g) ?? [])] as string[];
      } catch { /* not a directive */ }
    }
    rows.push(row);
    return res;
  };
}

const started = Date.now();
let final = "", error: string | null = null, turns = 0;
try {
  const run = runScope(scope, {
    shape: "code",
    project: (shape) => {
      const made = hostName === "claude" ? createScopeProject(shape) : createHostProject(hostName, shape);
      project = made.proj;
      instrument(made.host);
      if (warm) {
        // The first chat after files are copied in writes the engine's memory copy while the host is already
        // loading, so that chat never counts as holding the rules. A person's later chats do: measure one of those.
        made.host.sessionStart("startup");
        (made.host as unknown as { session: string }).session = (made.host as unknown as { sessionName(n: number): string }).sessionName(2);
        rows.length = 0;
      }
      return made;
    },
  });
  final = String(run.final.kind); turns = run.person.said.length;
} catch (e) { error = String((e as Error).message).slice(0, 2000); }

// Bytes of the files a directive sends the agent to read (measured in this project's tree).
const fileBytes: Record<string, number> = {};
for (const r of rows) for (const p of [...(r.read_files ?? []), ...(r.paths ?? [])]) {
  const abs = join(project, p.replace(/#.*$/, ""));
  if (!(p in fileBytes)) fileBytes[p] = existsSync(abs) ? readFileSync(abs).length : -1;
}
const group = (type: Row["type"]) => {
  const g = new Map<string, { calls: number; ms: number; stdout: number }>();
  for (const r of rows.filter((x) => x.type === type)) { const e = g.get(r.name) ?? { calls: 0, ms: 0, stdout: 0 }; e.calls++; e.ms += r.ms; e.stdout += r.stdout; g.set(r.name, e); }
  return Object.fromEntries([...g].sort((a, b) => b[1].ms - a[1].ms).map(([k, v]) => [k, { ...v, ms: Math.round(v.ms) }]));
};
const total = (type: Row["type"], f: (r: Row) => number) => Math.round(rows.filter((r) => r.type === type).reduce((n, r) => n + f(r), 0));
const summary = {
  host: hostName, scope, platform: process.platform, arch: process.arch, bun: Bun.version, instrumented: io, chat: warm ? "later chat" : "first chat after copy install", final, error, person_turns: turns, wall_ms: Date.now() - started,
  engine_calls: total("engine", () => 1), engine_ms: total("engine", (r) => r.ms), engine_stdout_bytes: total("engine", (r) => r.stdout),
  hook_processes: total("hook", () => 1), hook_ms: total("hook", (r) => r.ms), hook_stdout_bytes: total("hook", (r) => r.stdout),
  engine_by_verb: group("engine"), hooks_by_name: group("hook"), named_file_bytes: fileBytes,
};
const base = join(out, `${hostName}-${scope}${warm ? "" : "-first-chat"}${io ? "-io" : ""}`);
const scrub = (s: string) => s.replaceAll(project, "<project>").replaceAll(project.replaceAll("\\", "\\\\"), "<project>");
writeFileSync(`${base}.json`, scrub(`${JSON.stringify(summary, null, 1)}\n`));
writeFileSync(`${base}.ndjson`, scrub(rows.map((r) => JSON.stringify(r)).join("\n") + "\n"));
console.log(JSON.stringify({ ...summary, named_file_bytes: undefined }, null, 1));
cleanupScopeProjects();
