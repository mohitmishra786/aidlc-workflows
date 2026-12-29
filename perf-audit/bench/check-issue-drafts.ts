#!/usr/bin/env bun
// Checks each issue draft against its GitHub form: every field heading present, in order, required ones filled, dropdown values allowed.
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
const repo = resolve(import.meta.dir, "../.."), dir = join(repo, "perf-audit/03-GITHUB-ISSUES-PACK");
let bad = 0;
for (const f of readdirSync(dir).filter((x) => /^issue-\d+/.test(x)).sort()) {
  const text = readFileSync(join(dir, f), "utf8"), tpl = text.match(/template: (\w+\.yml)/)?.[1];
  if (!tpl) { console.log(`${f}: comment on ${text.match(/EXISTING (#\d+)/)?.[1]}`); continue; }
  const form = Bun.YAML.parse(readFileSync(join(repo, ".github/ISSUE_TEMPLATE", tpl), "utf8")) as any, out: string[] = [];
  let at = 0;
  for (const field of form.body.filter((b: any) => b.type !== "markdown")) {
    const head = `### ${field.attributes.label}`, i = text.indexOf(`\n${head}\n`, at);
    if (i < 0) { out.push(`missing or out of order: ${head}${field.validations?.required ? " (required)" : " (optional)"}`); continue; }
    const body = text.slice(i + head.length + 2).split(/\n### /)[0]!.trim(); at = i + 1;
    if (!body && field.validations?.required) out.push(`empty: ${head}`);
    if (field.type === "dropdown" && !field.attributes.options.includes(body)) out.push(`not an option of ${head}: ${body} [${field.attributes.options.join(" | ")}]`);
  }
  const labels = new Set(form.body.map((b: any) => b.attributes?.label)); for (const h of text.matchAll(/^### (.+)$/gm)) if (!labels.has(h[1])) out.push(`extra heading: ${h[1]}`);
  if (!text.split("\n")[1]!.startsWith(`# ${String(form.title ?? "").trim()}`)) out.push(`title prefix should be ${form.title}`);
  bad += out.length; console.log(`${f}: ${tpl} ${out.length ? out.join("; ") : "ok"}`);
}
process.exit(bad ? 1 : 0);
