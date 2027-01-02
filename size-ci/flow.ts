#!/usr/bin/env bun
// Installs, updates, repairs, rolls back and uninstalls a prototype release served over local HTTP, and counts the bytes each step downloads.
//   bun size-ci/flow.ts --new <release dir> --newer <second release dir> [--old 2.12.0,2.11.0,2.10.0] [--out dir]
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, relative, resolve } from "node:path";
const arg = (k: string, d: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1]! : d; };
const dirs = [resolve(arg("new", "")), resolve(arg("newer", ""))], versions = dirs.map((d) => JSON.parse(readFileSync(join(d, "version.json"), "utf8")).version as string);
const win = process.platform === "win32", out = resolve(arg("out", "out")), work = mkdtempSync(join(tmpdir(), "aidlc-size-flow-")); mkdirSync(out, { recursive: true });
let got: [string, number][] = []; const rows: any[] = []; let failed = 0;
const server = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch(req) { const u = new URL(req.url), name = basename(u.pathname); const dir = dirs[versions.findIndex((v) => u.pathname.includes(`/v${v}/`))] ?? dirs[1]!; const p = join(dir, name);
  if (!existsSync(p)) { got.push([`404 ${name}`, 0]); return new Response("no", { status: 404 }); } got.push([name, statSync(p).size]); return new Response(Bun.file(p)); } });
const url = `http://127.0.0.1:${server.port}`;
async function run(label: string, cmd: string[], env: Record<string, string>, want = 0): Promise<string> {
  got = []; const t = performance.now(); const p = Bun.spawn(cmd, { env, cwd: work, stdin: "ignore", stdout: "pipe", stderr: "pipe" }); const [a, b, code] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited]);
  const row = { label, exit: code, ok: code === want, ms: Math.round(performance.now() - t), downloaded: got.reduce((s, [, n]) => s + n, 0), files: got.map(([n, s]) => `${n}:${s}`), tail: `${a}${b}`.trim().split("\n").slice(-4).join(" / ").slice(0, 500) };
  if (!row.ok) failed++; rows.push(row); console.log(JSON.stringify(row)); return `${a}${b}`; }
const check = (label: string, ok: boolean, detail = "") => { if (!ok) failed++; rows.push({ label, ok, detail }); console.log(JSON.stringify({ label, ok, detail })); };
const tree = (d: string) => { const m: Record<string, string> = {}; const walk = (x: string) => { for (const e of readdirSync(x, { withFileTypes: true })) { const p = join(x, e.name); if (e.isDirectory()) walk(p); else m[relative(d, p)] = Bun.hash(readFileSync(p)).toString(16); } }; walk(d); return m; };
const size = (d: string): number => readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
function home(name: string) { const h = join(work, name); mkdirSync(join(h, "home"), { recursive: true }); mkdirSync(join(h, "tmp"), { recursive: true });
  const env = { ...process.env } as Record<string, string>; for (const k of Object.keys(env)) if (/^(GH_|GITHUB_|ACTIONS_|AIDLC_|BUN_)|TOKEN/i.test(k)) delete env[k];
  const root = join(h, "machine"), bin = win ? join(root, "bin") : join(h, "bin"); Object.assign(env, { HOME: join(h, "home"), USERPROFILE: join(h, "home"), LOCALAPPDATA: join(h, "home"), TMPDIR: join(h, "tmp"), AIDLC_INSTALL_ROOT: root, AIDLC_BIN_DIR: bin, AIDLC_GH_BIN: join(h, "no-gh"), NO_COLOR: "1" });
  const exe = () => { const v = readFileSync(join(root, "active-version"), "utf8").trim(); return join(root, "versions", v, win ? "aidlc.exe" : "aidlc"); };
  return { env, root, aidlc: (...a: string[]) => (win ? [exe(), ...a] : [join(bin, "aidlc"), ...a]) }; }
const installer = (dir: string, ...a: string[]) => win ? ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join(dir, "install.ps1"), ...a] : ["sh", join(dir, "install.sh"), ...a];
const [n, n2] = versions as [string, string]; const h = home("fresh");
await run(`fresh install ${n}`, installer(dirs[0]!, ...(win ? ["-Version", n, "-NoModifyPath"] : ["--version", n, "--yes"])), { ...h.env, AIDLC_RELEASE_BASE_URL: url });
check("fresh version", (await run("aidlc version", h.aidlc("version"), h.env)).includes(n)); const fresh = tree(join(h.root, "versions", n, "runtime")); check("installed size", true, String(size(h.root)));
await run(`update ${n} to ${n2}`, h.aidlc("update", "--version", n2, "--release-base-url", url), h.env); check("new version active", (await run("aidlc version", h.aidlc("version"), h.env)).includes(n2));
appendFileSync(join(h.root, "versions", n2, "runtime/claude/.claude/tools/aidlc-lib.ts"), "x"); await run("repair after damage", h.aidlc("update", "--version", n2, "--release-base-url", url), h.env);
await run("rollback", h.aidlc("system", "rollback"), h.env); check("rolled back", (await run("aidlc version", h.aidlc("version"), h.env)).includes(n));
await run("uninstall", h.aidlc("uninstall", "--purge", "--yes"), h.env); for (let i = 0; i < 180 && existsSync(h.root); i++) await Bun.sleep(1000); check("nothing left", !existsSync(h.root));
for (const old of arg("old", "2.12.0,2.11.0,2.10.0").split(",").filter(Boolean)) {
  const r = join(work, `rel-${old}`); mkdirSync(r); const base = `https://github.com/awslabs/aidlc-workflows/releases/download/v${old}`; const target = `aidlc-${win ? "windows" : process.platform}-${process.arch}${win ? ".exe" : ""}`;
  for (const f of ["version.json", "checksums.txt", win ? "install.ps1" : "install.sh", target, `aidlc-runtime-${old}.tar.gz`, "aidlc-release.intoto.jsonl"]) { const a = await fetch(`${base}/${f}`); if (a.ok) await Bun.write(join(r, f), a); else console.log("missing", old, f, a.status); }
  const o = home(`old-${old}`); await run(`install ${old} with its own installer`, installer(r, ...(win ? ["-From", r, ...(readFileSync(join(r, "install.ps1"), "utf8").includes("NoModifyPath") ? ["-NoModifyPath"] : [])] : ["--from", r, "--yes"])), o.env);
  await run(`update ${old} to ${n}`, o.aidlc("update", "--version", n, "--release-base-url", url), o.env); check("version after update", (await run("aidlc version", o.aidlc("version"), o.env)).includes(n));
  const now = tree(join(o.root, "versions", n, "runtime")); check("same runtime as a fresh install", JSON.stringify(Object.entries(now).sort()) === JSON.stringify(Object.entries(fresh).sort()), `${Object.keys(now).length} files`);
  await run(`roll back to ${old}`, o.aidlc("system", "rollback"), o.env); check("old version works again", (await run("aidlc version", o.aidlc("version"), o.env)).includes(old));
}
writeFileSync(join(out, "flow.json"), `${JSON.stringify({ platform: process.platform, arch: process.arch, failed, rows }, null, 1)}\n`); server.stop(true); rmSync(work, { recursive: true, force: true, maxRetries: 5 }); console.log(failed ? `${failed} failed` : "all passed"); process.exit(failed ? 1 : 0);
