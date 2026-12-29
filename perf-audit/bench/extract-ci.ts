#!/usr/bin/env bun
// Turns the job logs of one perf-baseline run into files and the three-system tables.
//   bun perf-audit/bench/extract-ci.ts <folder with one .log per job> <run id>
// The workflow prints every result file between @@FILE and @@END lines, so a log is a full copy of the job's artifact.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
const [logs, run] = process.argv.slice(2) as [string, string];
const root = join(import.meta.dir, "..", "ci-raw", `run-${run}`);
rmSync(root, { recursive: true, force: true }); mkdirSync(root, { recursive: true });
const tests: string[][] = [];
const data: Record<string, Record<string, any>> = {};
for (const f of readdirSync(logs).filter((f) => f.endsWith(".log")).sort()) {
  const job = f.replace(/\.log$/, "").replace(/-\./, "-").replace(/\.$/, "");
  const lines = readFileSync(join(logs, f), "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).map((l) => l.replace(/^\d{4}-\d\d-\d\dT[\d:.]+Z ?/, ""));
  let name = "", body: string[] = [];
  for (const l of lines) {
    const start = /^@@FILE \.\/(.+)$/.exec(l), end = /^@@END \.\/(.+)$/.exec(l);
    if (start) { name = start[1]!; body = []; } else if (end && name) {
      const to = join(root, job, name); mkdirSync(dirname(to), { recursive: true }); const text = `${body.join("\n").trimEnd()}\n`; writeFileSync(to, text);
      if (name.endsWith(".json")) try { (data[job] ??= {})[name.replace(/^.*\//, "")] = JSON.parse(text); } catch { /* keep the file as it is */ }
      name = "";
    } else if (name) body.push(l);
  }
  if (job.startsWith("tests-")) {
    let file = "";
    for (const l of lines) {
      const at = /(t[\w-]*\.test\.ts)/.exec(l); if (at) file = at[1]!;
      const ran = /^Ran (\d+) tests? across 1 file\. \[([\d.]+)s\]/.exec(l); if (ran) tests.push([job, file, ran[1]!, ran[2]!]);
    }
  }
}
const os = (job: string) => /ubuntu|macos|windows/.exec(job)?.[0] ?? "?";
const key = new Map<string, Record<string, any>>();
for (const [job, files] of Object.entries(data)) for (const [file, d] of Object.entries(files)) if (/^runtime-/.test(file)) for (const r of d.results) {
  const k = `${r.group}|${r.channel}|${r.state}|${r.scenario}`; (key.get(k) ?? key.set(k, {}).get(k)!)[os(job)] = r;
}
const cell = (r: any) => r ? `${r.p50} / ${r.p95} / ${r.max}` : "";
const md = [`# Three-system results, workflow run ${run}`, "", "Whole process, milliseconds: p50 / p95 / max of 15 samples (nearest rank, so p95 and p99 equal the max at this count). RSS is the process's own peak in MB.", "",
  "| Host | Channel | Workflow | Command or hook | Linux | macOS | Windows | RSS Linux | RSS macOS | RSS Windows |", "|---|---|---|---|---:|---:|---:|---:|---:|---:|",
  ...[...key].map(([k, v]) => `| ${k.split("|").join(" | ")} | ${cell(v.ubuntu)} | ${cell(v.macos)} | ${cell(v.windows)} | ${v.ubuntu?.peak_rss_mb ?? ""} | ${v.macos?.peak_rss_mb ?? ""} | ${v.windows?.peak_rss_mb ?? ""} |`), ""];
const fans = new Map<string, Record<string, any>>();
for (const [job, files] of Object.entries(data)) for (const [file, d] of Object.entries(files)) if (/^runtime-/.test(file)) for (const x of d.fanout ?? []) { const k = `${x.host}|${x.channel}|${x.state}|${x.moment}`; (fans.get(k) ?? fans.set(k, {}).get(k)!)[os(job)] = x; }
md.push("## Hook time per moment", "", "Sum of the p50 of every command the host has registered for that moment.", "", "| Host | Channel | Workflow | Moment | Commands | Bun processes | Linux ms | macOS ms | Windows ms |", "|---|---|---|---|---:|---:|---:|---:|---:|",
  ...[...fans].map(([k, v]) => { const a = v.ubuntu ?? v.macos ?? v.windows; return `| ${k.split("|").join(" | ")} | ${a.registered_processes} | ${a.total_processes ?? ""} | ${v.ubuntu?.p50_sum_ms ?? ""} | ${v.macos?.p50_sum_ms ?? ""} | ${v.windows?.p50_sum_ms ?? ""} |`; }), "");
md.push("## Test files", "", "| Job | File | Tests | Seconds |", "|---|---|---:|---:|", ...tests.map((t) => `| ${t.join(" | ")} |`), "");
md.push("## Machines", "", "| Job | CPU | Cores | Memory GB | OS release | Bun | Image |", "|---|---|---:|---:|---|---|---|", ...Object.entries(data).filter(([, f]) => f["machine.json"]).map(([j, f]) => { const m = f["machine.json"]; return `| ${j} | ${m.cpu} | ${m.cores} | ${m.memory_gb} | ${m.platform} ${m.release} ${m.arch} | ${m.bun} | ${m.image} ${m.image_version} |`; }), "");
writeFileSync(join(root, "SUMMARY.md"), md.join("\n"));
console.log(root, Object.keys(data).length, "jobs with files,", key.size, "scenarios,", tests.length, "test files");
