// Deterministic payload inventory + directive-size sweep across scopes and harnesses.
// Evidence: perf-audit/local-raw/reports/payloads.json, directives.jsonl, prefix-analysis.json
//           perf-audit/results/payloads.md

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  appendJsonl,
  bytesOf,
  cloneFixture,
  createFixtureProject,
  DEFAULT_RECORD_DIR,
  ensureDirs,
  FIXTURE_ROOT,
  HARNESS_DIR,
  HARNESSES,
  type Harness,
  projectHookEnv,
  projectOrchestrateArgv,
  rawPath,
  readJson,
  removeFixture,
  REPO_ROOT,
  round,
  runOnce,
  scopeGrid,
  stageSlugs,
  stateAt,
  summarize,
  walkFiles,
  writeJson,
  writeReport,
} from "./lib.ts";

interface FileEntry { path: string; bytes: number }

function inventoryCategory(rootRel: string): { files: number; bytes: number; largest: FileEntry[] } {
  const root = join(REPO_ROOT, rootRel);
  const files = walkFiles(root).map((path) => ({ path: relative(REPO_ROOT, path), bytes: bytesOf(path) }));
  files.sort((a, b) => b.bytes - a.bytes);
  return { files: files.length, bytes: files.reduce((sum, f) => sum + f.bytes, 0), largest: files.slice(0, 8) };
}

function inventoryLoopFiles(rel: string): FileEntry[] {
  const base = join(REPO_ROOT, rel);
  const files = walkFiles(base).map((path) => ({ path: relative(REPO_ROOT, path), bytes: bytesOf(path) }));
  return files.sort((a, b) => b.bytes - a.bytes);
}

function sha12(text: string | Buffer): string {
  return createHash("sha256").update(text).digest("hex").slice(0, 12);
}

function commonPrefixLength(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  let i = 0;
  while (i < n && a.charCodeAt(i) === b.charCodeAt(i)) i++;
  return i;
}

function startupPayload(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const harness of HARNESSES) {
    const root = join(REPO_ROOT, "dist", harness);
    const dir = HARNESS_DIR[harness];
    const skillDir = harness === "copilot" ? join(root, ".github", "skills", "aidlc") : join(root, dir, "skills", "aidlc");
    const skillFiles = walkFiles(skillDir)
      .filter((path) => path.endsWith(".md"))
      .map((path) => ({ file: relative(root, path), bytes: bytesOf(path) }));
    const rootInstruction = harness === "claude" ? join(root, ".claude", "CLAUDE.md") : join(root, "AGENTS.md");
    const rules = walkFiles(join(root, dir, "rules")).map((path) => ({ file: relative(root, path), bytes: bytesOf(path) }));
    const extra: FileEntry[] = [];
    if (harness === "kiro") {
      const agent = readJson<{ prompt?: string }>(join(root, ".kiro", "agents", "aidlc.json"));
      extra.push({ path: `${dir}/agents/aidlc.json#prompt`, bytes: Buffer.byteLength(agent.prompt ?? "", "utf-8") });
    }
    out[harness] = {
      harnessDir: dir,
      rootInstruction: { path: relative(REPO_ROOT, rootInstruction), bytes: bytesOf(rootInstruction) },
      skillFiles,
      skillBytes: skillFiles.reduce((sum, f) => sum + f.bytes, 0),
      rules,
      rulesBytes: rules.reduce((sum, f) => sum + f.bytes, 0),
      extra,
    };
  }
  return out;
}

interface HopRecord {
  hop: number;
  kind?: string;
  stage?: string;
  unit?: string;
  part?: number | string;
  parts?: number | string;
  receipt?: string;
  bytes: number;
  rules?: Array<{ path?: string; chars?: number }>;
  keys?: string[];
  error?: string;
}

function summarizeDirective(stdout: string): HopRecord {
  const bytes = Buffer.byteLength(stdout, "utf-8");
  try {
    const parsed = JSON.parse(stdout) as Record<string, unknown>;
    const rules = Array.isArray(parsed.rules_content)
      ? (parsed.rules_content as Array<Record<string, unknown>>).map((entry) => ({
          path: typeof entry?.path === "string" ? entry.path : undefined,
          chars: typeof entry?.text === "string" ? entry.text.length : undefined,
        }))
      : undefined;
    return {
      hop: 0,
      kind: typeof parsed.kind === "string" ? parsed.kind : undefined,
      stage: typeof parsed.stage === "string" ? parsed.stage : undefined,
      unit: typeof parsed.unit === "string" ? parsed.unit : undefined,
      part: typeof parsed.part === "number" ? parsed.part : undefined,
      parts: typeof parsed.parts === "number" ? parsed.parts : undefined,
      receipt: typeof parsed.receipt === "string" ? parsed.receipt : undefined,
      bytes,
      rules,
      keys: Object.keys(parsed).sort(),
      error: parsed.kind === "error" && typeof parsed.message === "string" ? parsed.message : undefined,
    };
  } catch {
    return { hop: 0, bytes, error: "invalid JSON stdout" };
  }
}

function main(): void {
  ensureDirs();
  const generatedAt = new Date().toISOString();

  const categories: Record<string, unknown> = {
    "core/aidlc-common/protocols": inventoryCategory("core/aidlc-common/protocols"),
    "core/aidlc-common/stages": inventoryCategory("core/aidlc-common/stages"),
    "core/aidlc-common (all)": inventoryCategory("core/aidlc-common"),
    "core/agents": inventoryCategory("core/agents"),
    "core/knowledge": inventoryCategory("core/knowledge"),
    "core/scopes": inventoryCategory("core/scopes"),
    "core/sensors": inventoryCategory("core/sensors"),
    "core/memory": inventoryCategory("core/memory"),
    "core/skills": inventoryCategory("core/skills"),
    "core/hooks": inventoryCategory("core/hooks"),
    "core/tools": inventoryCategory("core/tools"),
    "core/tools (code only, no data)": {
      files: walkFiles(join(REPO_ROOT, "core/tools"), (p) => p.endsWith(".ts")).length,
      bytes: walkFiles(join(REPO_ROOT, "core/tools"), (p) => p.endsWith(".ts")).reduce((sum, p) => sum + bytesOf(p), 0),
    },
  };
  const protocols = inventoryLoopFiles("core/aidlc-common/protocols");
  const stages = inventoryLoopFiles("core/aidlc-common/stages");
  const agents = inventoryLoopFiles("core/agents");
  const knowledge = inventoryLoopFiles("core/knowledge");

  const grid = scopeGrid();
  const scopes = ["express", "feature", "enterprise"] as const;
  const stagesList = stageSlugs();
  const directiveLog = rawPath("reports", "directives.jsonl");
  // Start fresh each run.
  writeFileSync(directiveLog, "");

  const templates = new Map<Harness, string>();
  for (const harness of HARNESSES) {
    templates.set(harness, createFixtureProject(harness, { name: `payload-template-${harness}` }));
  }

  const sweep: Array<Record<string, unknown>> = [];
  let counter = 0;
  for (const harness of HARNESSES) {
    for (const scope of scopes) {
      for (const stage of stagesList) {
        if (grid[scope].stages[stage] !== "EXECUTE") continue;
        const template = templates.get(harness)!;
        const proj = join(FIXTURE_ROOT, `payload-${harness}-${scope}-${stage}-${process.pid}-${counter++}`);
        cloneFixture(template, proj);
        try {
          const recordDir = join(proj, "aidlc", "spaces", "default", "intents", DEFAULT_RECORD_DIR);
          mkdirSync(join(recordDir, "audit"), { recursive: true });
          writeFileSync(join(recordDir, "aidlc-state.md"), stateAt(scope, stage));
          copyFileSync(join(REPO_ROOT, "tests", "fixtures", "audit-sample.md"), join(recordDir, "audit", "fixture-host-fixturecloneid01.md"));
          const env = projectHookEnv(proj);
          const hops: Array<Record<string, unknown>> = [];
          let args = ["next"];
          let finalKind = "";
          let firstStdout = "";
          for (let hop = 0; hop < 25; hop++) {
            const res = runOnce({ argv: projectOrchestrateArgv(proj, harness, args), cwd: proj, env, timeoutMs: 90_000 });
            if (res.status !== 0) {
              hops.push({ hop, status: res.status, stderr: res.stderr.slice(0, 1000), stdoutBytes: Buffer.byteLength(res.stdout) });
              finalKind = "process-error";
              break;
            }
            const summary = summarizeDirective(res.stdout);
            summary.hop = hop;
            if (hop === 0) firstStdout = res.stdout;
            appendJsonl(directiveLog, [{
              harness,
              scope,
              stage,
              hop,
              bytes: summary.bytes,
              status: res.status,
              stderr: res.stderr,
              stdout: res.stdout,
            }]);
            hops.push(summary as unknown as Record<string, unknown>);
            finalKind = summary.kind ?? "";
            if (summary.kind === "load-steering" && summary.receipt) {
              args = ["continue", summary.receipt];
              continue;
            }
            break;
          }
          sweep.push({
            harness,
            scope,
            stage,
            hops,
            finalKind,
            directiveCount: hops.length,
            maxBytes: Math.max(0, ...hops.map((h) => Number(h.bytes ?? 0))),
            finalBytes: Number(hops[hops.length - 1]?.bytes ?? 0),
            firstBytes: Number(hops[0]?.bytes ?? 0),
            firstStdoutHash: firstStdout ? sha12(firstStdout) : "",
          });
        } finally {
          removeFixture(proj);
        }
      }
      console.log(`payload sweep: ${harness}/${scope} done (${sweep.length} stage-runs)`);
    }
  }
  for (const template of templates.values()) removeFixture(template);

  // Aggregate by harness+scope.
  const aggregate: Array<Record<string, unknown>> = [];
  for (const harness of HARNESSES) {
    for (const scope of scopes) {
      const rows = sweep.filter((r) => r.harness === harness && r.scope === scope);
      const allBytes = rows.flatMap((r) => (r.hops as Array<Record<string, unknown>>).map((h) => Number(h.bytes ?? 0)));
      const finalBytes = rows.map((r) => Number(r.finalBytes ?? 0));
      const firstBytes = rows.map((r) => Number(r.firstBytes ?? 0));
      const steeringHops = allBytes.length - rows.length;
      const stats = summarize(allBytes);
      const finalStats = summarize(finalBytes);
      const budget = harness === "copilot" ? 19000 : 28672;
      const violations = rows.flatMap((r) => (r.hops as Array<Record<string, unknown>>).filter((h) => Number(h.bytes ?? 0) > budget).map((h) => ({ stage: r.stage, hop: h.hop, bytes: h.bytes })));
      aggregate.push({
        harness,
        scope,
        stageRuns: rows.length,
        directives: allBytes.length,
        steeringHops,
        totalBytes: allBytes.reduce((a, b) => a + b, 0),
        meanBytes: round(stats.mean, 1),
        p50Bytes: stats.p50,
        p95Bytes: stats.p95,
        p99Bytes: stats.p99,
        maxBytes: stats.max,
        minBytes: stats.min,
        firstMeanBytes: round(summarize(firstBytes).mean, 1),
        finalMeanBytes: round(finalStats.mean, 1),
        finalMaxBytes: finalStats.max,
        budgetBytes: budget,
        overBudget: violations.length,
        violations,
        errors: rows.filter((r) => r.finalKind === "process-error" || r.finalKind === "error").map((r) => ({ stage: r.stage, kind: r.finalKind, hops: r.hops })),
      });
    }
  }

  // Prefix stability analysis: raw directive JSON common prefix for adjacent stages (same scope+harness),
  // and first-hop vs final-hop differences; plus rule content identities across stages.
  const prefixRows: Array<Record<string, unknown>> = [];
  for (const harness of HARNESSES) {
    for (const scope of scopes) {
      const rows = sweep
        .filter((r) => r.harness === harness && r.scope === scope)
        .sort((a, b) => stagesList.indexOf(String(a.stage)) - stagesList.indexOf(String(b.stage)));
      // Re-read the raw JSONL first outputs for this harness/scope? We have stdout only in JSONL; load those lines once.
      prefixRows.push({ harness, scope, stages: rows.length, note: "analyzed from directive records" });
    }
  }
  // Reconstruct first/final stdout arrays from directives.jsonl (small enough, ~5 MB).
  const rawLines = readFileSync(directiveLog, "utf-8").trim().split("\n").filter(Boolean).map((line: string) => JSON.parse(line) as Record<string, unknown>);
  const byKey = new Map<string, Array<Record<string, unknown>>>();
  for (const line of rawLines) {
    const key = `${line.harness}/${line.scope}/${line.stage}`;
    const arr = byKey.get(key) ?? [];
    arr.push(line);
    byKey.set(key, arr);
  }
  const prefixDetails: Array<Record<string, unknown>> = [];
  for (const harness of HARNESSES) {
    for (const scope of scopes) {
      const stages = stagesList.filter((stage) => grid[scope].stages[stage] === "EXECUTE");
      let prev: string | null = null;
      const commonPrefixes: Array<{ from: string; to: string; commonPrefixChars: number; shorterChars: number; pct: number }> = [];
      for (const stage of stages) {
        const hops = byKey.get(`${harness}/${scope}/${stage}`) ?? [];
        if (hops.length === 0) continue;
        const first = String(hops[0].stdout ?? "");
        if (prev !== null) {
          const common = commonPrefixLength(prev, first);
          const shorter = Math.min(prev.length, first.length);
          commonPrefixes.push({ from: stages[stages.indexOf(stage) - 1], to: stage, commonPrefixChars: common, shorterChars: shorter, pct: round((common / Math.max(1, shorter)) * 100, 1) });
        }
        prev = first;
      }
      const avgPct = commonPrefixes.length ? round(commonPrefixes.reduce((a, b) => a + b.pct, 0) / commonPrefixes.length, 2) : 0;
      const totalCommon = commonPrefixes.reduce((a, b) => a + b.commonPrefixChars, 0);
      const totalShorter = commonPrefixes.reduce((a, b) => a + b.shorterChars, 0);
      prefixDetails.push({
        harness,
        scope,
        adjacentPairs: commonPrefixes.length,
        avgCommonPrefixPct: avgPct,
        weightedCommonPrefixPct: totalShorter ? round((totalCommon / totalShorter) * 100, 2) : 0,
        medianCommonPrefixChars: summarize(commonPrefixes.map((c) => c.commonPrefixChars)).p50,
        maxCommonPrefixChars: Math.max(0, ...commonPrefixes.map((c) => c.commonPrefixChars)),
        examples: commonPrefixes.slice(0, 5),
      });
    }
  }

  // Stable leading bytes: sha of the startup skill bundle per harness; rule bundles from directives.
  const ruleBundles: Record<string, { count: number; hashes: Record<string, number> }> = {};
  for (const line of rawLines) {
    if (line.hop !== 0) continue;
    let parsed: Record<string, unknown>;
    try { parsed = JSON.parse(String(line.stdout)) as Record<string, unknown>; } catch { continue; }
    const rules = Array.isArray(parsed.rules_content) ? parsed.rules_content as Array<Record<string, unknown>> : [];
    if (rules.length === 0) continue;
    const key = `${line.harness}/${line.scope}`;
    const bundle = rules.map((r) => `${String(r.path ?? "")}:${String(r.text ?? "").length}:${sha12(String(r.text ?? ""))}`).join("|");
    const bucket = ruleBundles[key] ?? { count: 0, hashes: {} };
    bucket.count++;
    bucket.hashes[bundle] = (bucket.hashes[bundle] ?? 0) + 1;
    ruleBundles[key] = bucket;
  }

  const report = {
    generatedAt,
    categories,
    largest: { protocols, stages, agents, knowledge },
    startupPayload: startupPayload(),
    scopes: Object.fromEntries(scopes.map((scope) => [scope, stagesList.filter((s) => grid[scope].stages[s] === "EXECUTE")])),
    sweepSummary: {
      harnesses: HARNESSES,
      scopes,
      totalStageRuns: sweep.length,
      aggregate,
      failures: sweep.filter((r) => r.finalKind === "process-error" || r.finalKind === "error").map((r) => ({ harness: r.harness, scope: r.scope, stage: r.stage, finalKind: r.finalKind, hops: r.hops })),
    },
    prefixDetails,
    ruleBundles,
  };
  writeJson(rawPath("reports", "payloads.json"), report);
  writeJson(rawPath("reports", "prefix-analysis.json"), { prefixDetails, ruleBundles });

  const lines: string[] = [];
  lines.push("# Payload and directive size audit");
  lines.push("");
  lines.push(`Generated: ${generatedAt}`);
  lines.push("");
  lines.push("## Core source inventory");
  lines.push("");
  lines.push("| Category | Files | Bytes | KiB |");
  lines.push("|---|---:|---:|---:|");
  for (const [name, data] of Object.entries(categories)) {
    const d = data as { files: number; bytes: number };
    lines.push(`| ${name} | ${d.files} | ${d.bytes.toLocaleString()} | ${(d.bytes / 1024).toFixed(1)} |`);
  }
  lines.push("");
  lines.push("### Largest files per payload category");
  lines.push("");
  for (const [name, list] of Object.entries({ protocols, stages, agents, knowledge })) {
    lines.push(`**${name}** (${list.length} files, ${list.reduce((a, b) => a + b.bytes, 0).toLocaleString()} bytes)`);
    lines.push("");
    lines.push("| File | Bytes |");
    lines.push("|---|---:|");
    for (const f of list.slice(0, 5)) lines.push(`| \`${f.path}\` | ${f.bytes.toLocaleString()} |`);
    lines.push("");
  }
  lines.push("## Startup instruction bytes per harness (dist projection)");
  lines.push("");
  lines.push("| Harness | Root instruction | Skill bundle | Rules | Extra | Total root+skill+rules+extra |");
  lines.push("|---|---:|---:|---:|---:|---:|");
  for (const harness of HARNESSES) {
    const d = report.startupPayload[harness] as any;
    const extra = d.extra.reduce((sum: number, f: FileEntry) => sum + f.bytes, 0);
    const total = d.rootInstruction.bytes + d.skillBytes + d.rulesBytes + extra;
    lines.push(`| ${harness} | ${d.rootInstruction.bytes.toLocaleString()} (\`${d.rootInstruction.path}\`) | ${d.skillBytes.toLocaleString()} | ${d.rulesBytes.toLocaleString()} | ${extra.toLocaleString()} | **${total.toLocaleString()}** |`);
  }
  lines.push("");
  lines.push("Skill bundle files:");
  lines.push("");
  for (const harness of HARNESSES) {
    const d = report.startupPayload[harness] as any;
    lines.push(`- **${harness}**: ` + d.skillFiles.map((f: { file: string; bytes: number }) => `\`${f.file}\`=${f.bytes.toLocaleString()}B`).join(", "));
  }
  lines.push("");
  lines.push("## Directive sweep (next + load-steering continuations)");
  lines.push("");
  lines.push(`Stage-runs: **${sweep.length}** across ${HARNESSES.join(", ")} × ${scopes.join(", ")}. Failures: **${report.sweepSummary.failures.length}**.`);
  lines.push("");
  lines.push("| Harness | Scope | Stages | Directives | Steering hops | Mean B | p50 B | p95 B | Max B | Final mean B | Budget B | Over budget |");
  lines.push("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|");
  for (const row of aggregate) {
    lines.push(`| ${row.harness} | ${row.scope} | ${row.stageRuns} | ${row.directives} | ${row.steeringHops} | ${row.meanBytes} | ${row.p50Bytes} | ${row.p95Bytes} | ${row.maxBytes} | ${row.finalMeanBytes} | ${row.budgetBytes} | ${row.overBudget} |`);
  }
  lines.push("");
  lines.push("## Prefix stability of first-hop directive JSON (adjacent stages, same harness+scope)");
  lines.push("");
  lines.push("| Harness | Scope | Adjacent pairs | Weighted common prefix % | Avg common prefix % | Median prefix chars | Max prefix chars |");
  lines.push("|---|---|---:|---:|---:|---:|---:|");
  for (const row of prefixDetails) {
    lines.push(`| ${row.harness} | ${row.scope} | ${row.adjacentPairs} | ${row.weightedCommonPrefixPct}% | ${row.avgCommonPrefixPct}% | ${row.medianCommonPrefixChars} | ${row.maxCommonPrefixChars} |`);
  }
  lines.push("");
  lines.push("Rule bundle variety (first hop with rules_content present):");
  lines.push("");
  for (const [key, value] of Object.entries(ruleBundles)) {
    const unique = Object.keys(value.hashes).length;
    lines.push(`- ${key}: ${value.count} first-hops, ${unique} distinct rule bundles`);
  }
  lines.push("");
  writeReport("payloads.md", `${lines.join("\n")}\n`);
  console.log(`payloads: ${sweep.length} stage-runs, ${rawLines.length} directives, failures=${report.sweepSummary.failures.length}`);
}

main();
