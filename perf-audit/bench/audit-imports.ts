// Static import-graph and byte-weight audit for the CLI dispatcher and every core hook.
// Evidence: perf-audit/local-raw/reports/imports.json + perf-audit/results/imports.md

import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { ensureDirs, rawPath, reportPath, REPO_ROOT, walkFiles, writeJson, writeReport } from "./lib.ts";

interface ImportRef {
  specifier: string;
  resolved: string | null;
  bytes: number;
  kind: "static" | "dynamic";
}

interface ModuleInfo {
  path: string;
  bytes: number;
  staticImports: string[];
  dynamicImports: string[];
  parseErrors: string[];
}

const IMPORT_STATIC = /(?:import|export)\s+(?:type\s+)?(?:[^"'`]*?\s+from\s+)?["']([^"']+)["']/g;
const IMPORT_DYNAMIC = /import\s*\(\s*["']([^"']+)["']\s*\)/g;
const REQUIRE_LAZY = /require\s*\(\s*["']([^"']+)["']\s*\)/g;

function resolveSpecifier(from: string, spec: string): string | null {
  if (!spec.startsWith(".")) return null;
  const base = resolve(dirname(from), spec);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function parseModule(path: string): ModuleInfo {
  const text = readFileSync(path, "utf-8");
  const staticImports: string[] = [];
  const dynamicImports: string[] = [];
  const parseErrors: string[] = [];
  for (const match of text.matchAll(IMPORT_STATIC)) {
    const spec = match[1];
    if (spec.startsWith(".")) {
      const resolved = resolveSpecifier(path, spec);
      if (resolved) staticImports.push(resolved);
      else parseErrors.push(`unresolved static import: ${spec}`);
    }
  }
  for (const pattern of [IMPORT_DYNAMIC, REQUIRE_LAZY]) {
    for (const match of text.matchAll(pattern)) {
      const spec = match[1];
      if (!spec.startsWith(".")) continue;
      const resolved = resolveSpecifier(path, spec);
      if (resolved) {
        if (!staticImports.includes(resolved) && !dynamicImports.includes(resolved)) dynamicImports.push(resolved);
      }
    }
  }
  return { path, bytes: Buffer.byteLength(text, "utf-8"), staticImports: [...new Set(staticImports)].sort(), dynamicImports: [...new Set(dynamicImports)].sort(), parseErrors };
}

function staticClosure(entry: string, cache: Map<string, ModuleInfo>): { modules: string[]; bytes: number } {
  const seen = new Set<string>();
  const stack = [entry];
  let bytes = 0;
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (seen.has(current)) continue;
    seen.add(current);
    let info = cache.get(current);
    if (!info) {
      info = parseModule(current);
      cache.set(current, info);
    }
    bytes += info.bytes;
    for (const dep of info.staticImports) if (!seen.has(dep)) stack.push(dep);
  }
  return { modules: [...seen].sort(), bytes };
}

function dynamicClosure(entry: string, cache: Map<string, ModuleInfo>): string[] {
  const seen = new Set<string>();
  const stack = [entry];
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (seen.has(current)) continue;
    seen.add(current);
    let info = cache.get(current);
    if (!info) {
      info = parseModule(current);
      cache.set(current, info);
    }
    for (const dep of [...info.staticImports, ...info.dynamicImports]) if (!seen.has(dep)) stack.push(dep);
  }
  return [...seen].sort();
}

function main(): void {
  ensureDirs();
  const entry = join(REPO_ROOT, "core", "tools", "aidlc.ts");
  const hooks = walkFiles(join(REPO_ROOT, "core", "hooks"), (p) => p.endsWith(".ts")).sort();
  const entries = [entry, ...hooks];
  const cache = new Map<string, ModuleInfo>();
  const results = entries.map((entryPath) => {
    const closure = staticClosure(entryPath, cache);
    const dynamic = dynamicClosure(entryPath, cache);
    const info = cache.get(entryPath)!;
    const topModules = closure.modules
      .map((path) => ({ path: relative(REPO_ROOT, path), bytes: cache.get(path)?.bytes ?? statSync(path).size }))
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 12);
    return {
      entry: relative(REPO_ROOT, entryPath),
      entryBytes: info.bytes,
      staticModules: closure.modules.length,
      staticBytes: closure.bytes,
      allReachableModules: dynamic.length,
      directStatic: info.staticImports.map((p) => relative(REPO_ROOT, p)),
      dynamicImports: info.dynamicImports.map((p) => relative(REPO_ROOT, p)),
      parseErrors: info.parseErrors,
      topModules,
    };
  });

  const allModules = [...cache.values()].map((m) => ({ path: relative(REPO_ROOT, m.path), bytes: m.bytes }));
  allModules.sort((a, b) => b.bytes - a.bytes);
  const report = {
    generatedAt: new Date().toISOString(),
    entries: results,
    largestReachableModules: allModules.slice(0, 30),
    totalUniqueReachableModules: allModules.length,
    totalReachableBytes: allModules.reduce((sum, m) => sum + m.bytes, 0),
  };
  writeJson(rawPath("reports", "imports.json"), report);

  const lines: string[] = [];
  lines.push("# Static import graph and byte weight");
  lines.push("");
  lines.push(`Generated: ${report.generatedAt}`);
  lines.push("");
  lines.push(`Unique reachable modules: **${report.totalUniqueReachableModules}**, total source bytes: **${report.totalReachableBytes.toLocaleString()}** (${(report.totalReachableBytes / 1024).toFixed(1)} KiB).`);
  lines.push("");
  lines.push("| Entry | Entry bytes | Static modules | Static closure bytes | All reachable (incl. lazy) |");
  lines.push("|---|---:|---:|---:|---:|");
  for (const row of results) {
    lines.push(`| \`${row.entry}\` | ${row.entryBytes.toLocaleString()} | ${row.staticModules} | ${row.staticBytes.toLocaleString()} | ${row.allReachableModules} |`);
  }
  lines.push("");
  lines.push("## Top static closures");
  lines.push("");
  for (const row of [...results].sort((a, b) => b.staticBytes - a.staticBytes).slice(0, 8)) {
    lines.push(`### \`${row.entry}\` — ${row.staticBytes.toLocaleString()} bytes, ${row.staticModules} modules`);
    lines.push("");
    lines.push("| Module | Bytes |");
    lines.push("|---|---:|");
    for (const mod of row.topModules) lines.push(`| \`${mod.path}\` | ${mod.bytes.toLocaleString()} |`);
    lines.push("");
  }
  lines.push("## Largest reachable modules");
  lines.push("");
  lines.push("| Module | Bytes |");
  lines.push("|---|---:|");
  for (const mod of report.largestReachableModules) lines.push(`| \`${mod.path}\` | ${mod.bytes.toLocaleString()} |`);
  lines.push("");
  writeReport("imports.md", `${lines.join("\n")}\n`);
  console.log(`imports: ${results.length} entries, ${allModules.length} unique modules, ${report.totalReachableBytes} bytes`);
}

main();
