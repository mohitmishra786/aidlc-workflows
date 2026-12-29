// Static + dynamic import graph and parsed byte size for every AI-DLC entry point.
// Zero dependencies (Bun stdlib). Usage:
//   bun perf-audit/bench/audit-imports.ts [--out <dir>]
// Reads core/ always, and dist/<harness>/ for the host adapters when it was built.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

const repo = resolve(import.meta.dir, "..", "..");
const outIndex = process.argv.indexOf("--out");
const out = resolve(outIndex > 0 ? process.argv[outIndex + 1]! : join(repo, "perf-audit/raw/imports"));
mkdirSync(out, { recursive: true });

const MONOLITHS = [
  "aidlc-lib.ts", "aidlc-orchestrate.ts", "aidlc-unit.ts", "aidlc-utility.ts", "aidlc-init.ts", "aidlc-state.ts",
];
const slash = (p: string) => p.split(sep).join("/");
const rel = (p: string) => slash(relative(repo, p));

interface Mod { path: string; bytes: number; lines: number; statics: string[]; lazies: string[]; external: string[] }
const mods = new Map<string, Mod>();
const transpiler = new Bun.Transpiler({ loader: "ts", target: "bun" });

function load(path: string): Mod {
  const hit = mods.get(path);
  if (hit) return hit;
  const src = readFileSync(path, "utf8");
  const mod: Mod = { path, bytes: Buffer.byteLength(src), lines: src.split("\n").length, statics: [], lazies: [], external: [] };
  mods.set(path, mod);
  if (!path.endsWith(".ts")) return mod; // text and JSON imports are embedded, not parsed as code
  // scanImports drops type-only and unused imports, as Bun's own loader does.
  for (const { kind, path: spec } of transpiler.scanImports(src.replace(/^#!.*/, ""))) {
    if (!spec.startsWith(".")) { mod.external.push(spec); continue; }
    const target = resolve(dirname(path), spec);
    if (!existsSync(target)) { mod.external.push(`UNRESOLVED:${spec}`); continue; }
    (kind === "import-statement" ? mod.statics : mod.lazies).push(target);
  }
  mod.statics = [...new Set(mod.statics)];
  mod.lazies = [...new Set(mod.lazies)];
  return mod;
}

function closure(entry: string, follow: (m: Mod) => string[]): { set: Set<string>; parent: Map<string, string> } {
  const set = new Set<string>([entry]);
  const parent = new Map<string, string>();
  const queue = [entry];
  while (queue.length) {
    const path = queue.shift()!;
    for (const next of follow(load(path))) {
      if (set.has(next)) continue;
      set.add(next); parent.set(next, path); queue.push(next);
    }
  }
  return { set, parent };
}
const sum = (paths: Iterable<string>) => { let b = 0; for (const p of paths) b += load(p).bytes; return b; };
const statics = (m: Mod) => m.statics;
const everything = (m: Mod) => [...m.statics, ...m.lazies];
function chain(parent: Map<string, string>, to: string): string[] {
  const names = [basename(to)];
  for (let p = parent.get(to); p; p = parent.get(p)) names.unshift(basename(p));
  return names;
}

function audit(entry: string, dispatcher: string | null) {
  const eager = closure(entry, statics);
  const all = closure(entry, everything);
  const withDispatcher = dispatcher ? new Set([...closure(dispatcher, statics).set, ...eager.set]) : eager.set;
  const eagerBytes = sum(eager.set);
  // What each direct import alone is responsible for: bytes that leave the
  // eager closure when that one edge is cut.
  const cuts = load(entry).statics.map((dep) => {
    const without = closure(entry, (m) => (m.path === entry ? m.statics.filter((s) => s !== dep) : m.statics)).set;
    return { import: basename(dep), saves_bytes: eagerBytes - sum(without), saves_modules: eager.set.size - without.size };
  }).filter((c) => c.saves_bytes > 0).sort((a, b) => b.saves_bytes - a.saves_bytes);
  return {
    entry: rel(entry),
    own_bytes: load(entry).bytes,
    eager_modules: eager.set.size,
    eager_bytes: eagerBytes,
    eager_with_dispatcher_modules: withDispatcher.size,
    eager_with_dispatcher_bytes: sum(withDispatcher),
    reachable_modules: all.set.size,
    reachable_bytes: sum(all.set),
    monoliths_eager: MONOLITHS.filter((name) => [...eager.set].some((p) => basename(p) === name)),
    monolith_chains: Object.fromEntries(MONOLITHS.flatMap((name) => {
      const hit = [...eager.set].find((p) => basename(p) === name);
      return hit && hit !== entry ? [[name, chain(eager.parent, hit)]] : [];
    })),
    largest_eager: [...eager.set].map((p) => ({ file: basename(p), bytes: load(p).bytes })).sort((a, b) => b.bytes - a.bytes).slice(0, 10),
    single_import_cuts: cuts.slice(0, 5),
  };
}

const tools = join(repo, "core/tools");
const hooks = join(repo, "core/hooks");
const dispatcher = join(tools, "aidlc.ts");
const reports = [audit(dispatcher, null)];
for (const f of readdirSync(hooks).filter((f) => f.endsWith(".ts")).sort()) reports.push(audit(join(hooks, f), dispatcher));
reports.push(audit(join(tools, "aidlc-hook-front-gate.ts"), dispatcher));
for (const f of ["orchestrate", "state", "utility", "init", "unit", "doctor", "sensor", "plugin", "knowledge", "log", "usage", "runtime", "audit", "graph"]) {
  reports.push(audit(join(tools, `aidlc-${f}.ts`), dispatcher));
}
const adapters: Array<[string, string, string]> = [
  ["dist/kiro/.kiro", "hooks/aidlc-kiro-adapter.ts", "tools/aidlc.ts"],
  ["dist/kiro-ide/.kiro", "hooks/aidlc-kiro-adapter.ts", "tools/aidlc.ts"],
  ["dist/copilot/.aidlc", "hooks/aidlc-copilot-adapter.ts", "tools/aidlc.ts"],
];
for (const [root, file, disp] of adapters) {
  const entry = join(repo, root, file);
  if (existsSync(entry)) reports.push(audit(entry, join(repo, root, disp)));
}

// Who imports aidlc-lib.ts, and for which names: the split candidates.
const libUse: Record<string, string[]> = {};
for (const dir of [hooks, tools]) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
    const src = readFileSync(join(dir, f), "utf8");
    const names = new Set<string>();
    for (const m of src.matchAll(/import\s*(type\s*)?\{([^}]*)\}\s*from\s*"[^"]*aidlc-lib\.ts"/g)) {
      if (m[1]) continue;
      for (const raw of m[2]!.replace(/\/\/[^\n]*/g, "").split(",")) {
        const name = raw.trim();
        if (name && !name.startsWith("type ")) names.add(name.split(/\s+as\s+/)[0]!);
      }
    }
    if (names.size) libUse[`${basename(dir)}/${f}`] = [...names].sort();
  }
}

// Import cycles among the core tools (strongly connected components of static edges).
function sccs(): string[][] {
  const index = new Map<string, number>(), low = new Map<string, number>(), on = new Set<string>(), stack: string[] = [], found: string[][] = [];
  let n = 0;
  const visit = (v: string) => {
    index.set(v, n); low.set(v, n++); stack.push(v); on.add(v);
    for (const w of load(v).statics) {
      if (!index.has(w)) { visit(w); low.set(v, Math.min(low.get(v)!, low.get(w)!)); }
      else if (on.has(w)) low.set(v, Math.min(low.get(v)!, index.get(w)!));
    }
    if (low.get(v) === index.get(v)) {
      const group: string[] = [];
      let w: string;
      do { w = stack.pop()!; on.delete(w); group.push(w); } while (w !== v);
      if (group.length > 1) found.push(group);
    }
  };
  for (const f of readdirSync(tools).filter((f) => f.endsWith(".ts"))) { const p = join(tools, f); if (!index.has(p)) visit(p); }
  return found;
}
const cycles = sccs().map((g) => ({ modules: g.length, bytes: sum(g), members: g.map((p) => basename(p)).sort() }));

const result = {
  bun: Bun.version, platform: process.platform, arch: process.arch,
  core_tools: { files: readdirSync(tools).length, bytes: readdirSync(tools, { withFileTypes: true }).filter((e) => e.isFile()).reduce((n, e) => n + Bun.file(join(tools, e.name)).size, 0) },
  import_cycles: cycles, entries: reports, aidlc_lib_named_imports: libUse,
};
writeFileSync(join(out, "imports.json"), `${JSON.stringify(result, null, 2)}\n`);
const kb = (n: number) => (n / 1024).toFixed(0);
const md = [
  `# Import audit (${process.platform}/${process.arch}, Bun ${Bun.version})`, "",
  "Eager = static closure of the entry. With dispatcher = eager plus the static closure of tools/aidlc.ts, which every registered command loads first.", "",
  "| Entry | Own KB | Eager modules | Eager KB | + dispatcher KB | Reachable KB (lazy too) | Eager monoliths |", "|---|---:|---:|---:|---:|---:|---|",
  ...reports.map((r) => `| ${r.entry} | ${kb(r.own_bytes)} | ${r.eager_modules} | ${kb(r.eager_bytes)} | ${kb(r.eager_with_dispatcher_bytes)} | ${kb(r.reachable_bytes)} | ${r.monoliths_eager.map((m) => m.replace("aidlc-", "").replace(".ts", "")).join(", ") || "none"} |`),
  "", "## Static import cycles in core/tools", "",
  ...(cycles.length ? cycles.map((c) => `- ${c.modules} modules, ${kb(c.bytes)} KB: ${c.members.join(", ")}`) : ["None."]),
];
writeFileSync(join(out, "imports.md"), `${md.join("\n")}\n`);
console.log(md.join("\n"));
