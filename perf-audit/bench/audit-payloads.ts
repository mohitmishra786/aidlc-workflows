#!/usr/bin/env bun
// Plane 2 audit: what the framework puts in front of the model.
//   bun perf-audit/bench/audit-payloads.ts [--out perf-audit/raw/payloads] [--runs perf-audit/raw/scope-runs]
// Part 1 counts every payload file under core/. Part 2 reads the directives recorded by trace-scope-run.ts.
// Token figures are ESTIMATES (characters / 4) and every table says so; no tokenizer is used.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dir, "..", "..");
const arg = (k: string, d: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const out = arg("--out", join(root, "perf-audit/raw/payloads"));
const runs = arg("--runs", join(root, "perf-audit/raw/scope-runs"));
mkdirSync(out, { recursive: true });

const slash = (p: string) => p.replaceAll("\\", "/");
const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]).sort();
interface Size { file: string; bytes: number; lines: number; words: number; est_tokens: number }
const measure = (file: string, text: string): Size => ({ file, bytes: Buffer.byteLength(text), lines: text === "" ? 0 : text.split("\n").length - (text.endsWith("\n") ? 1 : 0), words: (text.match(/\S+/g) ?? []).length, est_tokens: Math.round([...text].length / 4) });
const n = (x: number) => Math.round(x).toLocaleString("en-US");
const table = (head: string[], rows: (string | number)[][]) => [`| ${head.join(" | ")} |`, `|${head.map((_, i) => i ? "---:" : "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

// ---------- Part 1: static files ----------
const dirs = ["core/aidlc-common/protocols", "core/aidlc-common/stages", "core/aidlc-common/conductor.md", "core/agents", "core/knowledge", "core/scopes", "core/sensors", "core/memory", "core/skills"];
const files: Record<string, Size[]> = {};
for (const d of dirs) {
  const abs = join(root, d);
  if (!existsSync(abs)) continue;
  files[d] = (statSync(abs).isDirectory() ? walk(abs) : [abs]).map((f) => measure(slash(relative(root, f)), readFileSync(f, "utf8")));
}
const sum = (a: Size[], k: "bytes" | "lines" | "words" | "est_tokens") => a.reduce((t, x) => t + x[k], 0);
const section = (file: string) => {
  const text = readFileSync(join(root, file), "utf8");
  const parts: { title: string; level: number; body: string }[] = [{ title: "(preamble)", level: 0, body: "" }];
  let fence = false;
  for (const line of text.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const m = fence ? null : /^(#{1,3}) (.*)/.exec(line);
    if (m) parts.push({ title: m[2], level: m[1].length, body: "" });
    parts[parts.length - 1].body += `${line}\n`;
  }
  return parts.map((p) => ({ title: p.title, level: p.level, ...measure(file, p.body) })).filter((p) => p.words > 0);
};
const sectionFiles = ["core/aidlc-common/protocols/stage-protocol.md", "core/aidlc-common/stages/construction/code-generation.md", "core/aidlc-common/stages/construction/build-and-test.md"];
const sections = Object.fromEntries(sectionFiles.map((f) => [f, section(f)]));

// Repeated sentences: exact normalised sentences of 60+ characters found in more than one place across protocols, stages and conductor.
const norm = (s: string) => s.replace(/[*_`>#-]/g, "").replace(/\s+/g, " ").trim();
const seen = new Map<string, Set<string>>(); let repeatedBytes = 0;
for (const f of [...files["core/aidlc-common/protocols"], ...files["core/aidlc-common/stages"]]) {
  const text = readFileSync(join(root, f.file), "utf8");
  for (const s of text.split(/(?<=[.:?!])\s+|\n/).map(norm).filter((s) => s.length >= 60)) {
    const at = seen.get(s) ?? new Set<string>(); if (at.size || seen.has(s)) repeatedBytes += Buffer.byteLength(s);
    at.add(f.file); seen.set(s, at);
  }
}
const repeated = [...seen].filter(([, v]) => v.size > 1).sort((a, b) => b[1].size * b[0].length - a[1].size * a[0].length).slice(0, 40).map(([s, v]) => ({ sentence: s.slice(0, 220), files: [...v] }));

// ---------- Part 2: recorded directives ----------
interface Row { n: number; type: string; name: string; ms: number; stdin: number; stdout: number; kind?: string; stage?: string; unit?: string; fields?: Record<string, number>; read_files?: string[]; paths?: string[]; rule_paths?: string[] }
interface Call { stage: string; unit?: string; call: string; kind?: string; stdout: number; fields: Record<string, number>; files: string[]; protocols: string[] }
const bookkeeping = /^(orchestrate report|log |.*aidlc-log\.ts|workspace codekb|.*codekb-|.*aidlc-learnings|.*aidlc-testing-posture)/;
const runsOut: any[] = [];
for (const f of existsSync(runs) ? readdirSync(runs).filter((x) => x.endsWith(".ndjson") && !/-io|-first-chat/.test(x)).sort() : []) {
  const key = f.replace(/\.ndjson$/, "");
  const summary = JSON.parse(readFileSync(join(runs, `${key}.json`), "utf8"));
  const rows = readFileSync(join(runs, f), "utf8").trim().split("\n").map((l) => JSON.parse(l) as Row);
  const engine = rows.filter((r) => r.type === "engine");
  const sizeOf = (p: string) => Math.max(0, summary.named_file_bytes[p] ?? 0);
  const calls: Call[] = engine.filter((r) => r.stage && r.kind).map((r) => ({ stage: r.stage as string, unit: r.unit, call: r.name, kind: r.kind, stdout: r.stdout, fields: r.fields ?? {}, files: r.read_files ?? [], protocols: r.paths ?? [] }));
  // Order of first appearance; a file is counted the first time a chat is told to read it, and every time under "named".
  const stages = new Map<string, { directives: number; directive_bytes: number; rules_bytes: number; persona_bytes: number; notes_bytes: number; stage_file: number; knowledge: number; protocols: number; new_file_bytes: number }>();
  const read = new Set<string>(); let cumulative = 0; const growth: { stage: string; cumulative_bytes: number }[] = [];
  for (const c of calls) {
    const s = stages.get(c.stage) ?? { directives: 0, directive_bytes: 0, rules_bytes: 0, persona_bytes: 0, notes_bytes: 0, stage_file: 0, knowledge: 0, protocols: 0, new_file_bytes: 0 };
    s.directives++; s.directive_bytes += c.stdout;
    s.rules_bytes += (c.fields.rules_content ?? 0) > 4 ? c.fields.rules_content : 0;
    s.persona_bytes += (c.fields.conductor_persona ?? 0) + (c.fields.lead_persona ?? 0);
    s.notes_bytes += Object.entries(c.fields).filter(([k]) => k.endsWith("_note")).reduce((t, [, v]) => t + v, 0);
    if (s.directives === 1) {
      s.stage_file = sizeOf(c.files[0] ?? ""); s.knowledge = c.files.slice(1).reduce((t, p) => t + sizeOf(p), 0); s.protocols = c.protocols.reduce((t, p) => t + sizeOf(p), 0);
    }
    for (const p of [...c.files, ...c.protocols]) if (!read.has(p)) { read.add(p); s.new_file_bytes += sizeOf(p); cumulative += sizeOf(p); }
    cumulative += c.stdout; stages.set(c.stage, s);
    if (growth.at(-1)?.stage === c.stage) growth[growth.length - 1].cumulative_bytes = cumulative; else growth.push({ stage: c.stage, cumulative_bytes: cumulative });
  }
  // Same field bytes sent again: persona and rules repeats.
  const book = engine.filter((r) => bookkeeping.test(r.name));
  runsOut.push({
    run: key, host: summary.host, scope: summary.scope, final: summary.final, person_turns: summary.person_turns,
    engine_calls: engine.length, engine_stdout: engine.reduce((t, r) => t + r.stdout, 0), bookkeeping_calls: book.length, bookkeeping_stdout: book.reduce((t, r) => t + r.stdout, 0),
    hook_processes: rows.filter((r) => r.type === "hook").length, hook_stdout: rows.filter((r) => r.type === "hook").reduce((t, r) => t + r.stdout, 0),
    rules_bytes: calls.reduce((t, c) => t + ((c.fields.rules_content ?? 0) > 4 ? c.fields.rules_content : 0), 0), rules_full_deliveries: calls.filter((c) => (c.fields.rules_content ?? 0) > 4).length,
    lead_persona_deliveries: calls.filter((c) => c.fields.lead_persona).length, lead_persona_bytes: calls.reduce((t, c) => t + (c.fields.lead_persona ?? 0), 0),
    conductor_persona_deliveries: calls.filter((c) => c.fields.conductor_persona).length, conductor_persona_bytes: calls.reduce((t, c) => t + (c.fields.conductor_persona ?? 0), 0),
    note_bytes: calls.reduce((t, c) => t + Object.entries(c.fields).filter(([k]) => k.endsWith("_note")).reduce((a, [, v]) => a + v, 0), 0),
    distinct_files_named: read.size, distinct_file_bytes: [...read].reduce((t, p) => t + sizeOf(p), 0),
    named_file_bytes_with_repeats: calls.reduce((t, c) => t + [...c.files, ...c.protocols].reduce((a, p) => a + sizeOf(p), 0), 0),
    verbs: summary.engine_by_verb, stages: Object.fromEntries(stages), growth,
  });
}

const json = { generated_for: "core/ at the audited commit", token_note: "est_tokens = characters / 4, an estimate, not a tokenizer count", totals: Object.fromEntries(Object.entries(files).map(([d, a]) => [d, { files: a.length, bytes: sum(a, "bytes"), lines: sum(a, "lines"), words: sum(a, "words"), est_tokens: sum(a, "est_tokens") }])), files, sections, repeated_sentence_bytes: repeatedBytes, repeated, runs: runsOut };
writeFileSync(join(out, "payloads.json"), `${JSON.stringify(json, null, 1)}\n`);

const md: string[] = ["# Payload audit", "", "Token columns are estimates (characters / 4). Nothing here was counted with a model tokenizer.", "", "## Totals by directory", "", table(["Directory", "Files", "Bytes", "Lines", "Words", "Est. tokens"], Object.entries(json.totals).map(([d, t]) => [`\`${d}\``, t.files, n(t.bytes), n(t.lines), n(t.words), n(t.est_tokens)])), ""];
for (const [d, a] of Object.entries(files)) md.push(`## \`${d}\` files`, "", table(["File", "Bytes", "Lines", "Words", "Est. tokens"], [...a].sort((x, y) => y.bytes - x.bytes).map((x) => [`\`${x.file}\``, n(x.bytes), n(x.lines), n(x.words), n(x.est_tokens)])), "");
for (const [f, a] of Object.entries(sections)) md.push(`## Sections of \`${f}\``, "", table(["Section", "Level", "Bytes", "Est. tokens"], [...a].sort((x, y) => y.bytes - x.bytes).map((x) => [x.title.replaceAll("|", "\\|"), x.level, n(x.bytes), n(x.est_tokens)])), "");
md.push("## Recorded runs", "", table(["Run", "Engine calls", "Bookkeeping calls", "Hook processes", "Engine output B", "Rules text B (full sends)", "Conductor persona B (sends)", "Lead persona B (sends)", "Notes B", "Distinct files named B (files)"], runsOut.map((r) => [r.run, r.engine_calls, r.bookkeeping_calls, r.hook_processes, n(r.engine_stdout), `${n(r.rules_bytes)} (${r.rules_full_deliveries})`, `${n(r.conductor_persona_bytes)} (${r.conductor_persona_deliveries})`, `${n(r.lead_persona_bytes)} (${r.lead_persona_deliveries})`, n(r.note_bytes), `${n(r.distinct_file_bytes)} (${r.distinct_files_named})`])), "");
for (const r of runsOut) md.push(`### ${r.run}: per stage`, "", table(["Stage", "Directives", "Directive B", "of which rules B", "of which personas B", "of which notes B", "Stage file B", "Knowledge B", "Protocol files B", "Files new to this chat B", "Running total B", "Running total est. tokens"], Object.entries(r.stages as Record<string, any>).map(([s, v]) => { const g = [...r.growth].reverse().find((x: any) => x.stage === s); return [s, v.directives, n(v.directive_bytes), n(v.rules_bytes), n(v.persona_bytes), n(v.notes_bytes), n(v.stage_file), n(v.knowledge), n(v.protocols), n(v.new_file_bytes), n(g.cumulative_bytes), n(g.cumulative_bytes / 4)]; })), "");
writeFileSync(join(out, "payloads.md"), `${md.join("\n")}\n`);
console.log(JSON.stringify(json.totals, null, 1)); console.log("repeated sentence bytes", repeatedBytes, "runs", runsOut.length);
