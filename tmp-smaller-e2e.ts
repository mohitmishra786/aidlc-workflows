// bun smaller-e2e.ts <release dir>: installs a built release with the real installers, over HTTP and from a folder.
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
const release = resolve(process.argv[2]);
const win = process.platform === "win32";
const manifest = JSON.parse(readFileSync(join(release, "version.json"), "utf-8"));
const version = manifest.version as string;
const os = { darwin: "darwin", linux: "linux", win32: "windows" }[process.platform as "darwin"];
const program = `aidlc-${os}-${process.arch}${win ? ".exe" : ""}`, runtime = `aidlc-runtime-${version}.tar.gz`;
const small = [`${program}.gz`, `aidlc-runtime-${version}.tar.zst`];
const tmp = mkdtempSync(join(tmpdir(), "aidlc-e2e-"));
let bad = 0;
const check = (ok: boolean, what: string, more = "") => { if (!ok) bad++; console.log(`${ok ? "ok  " : "FAIL"} ${what}${ok ? "" : `\n${more}`}`); };
function site(change: (dir: string) => void = () => {}) {
  const dir = mkdtempSync(join(tmp, "site-"));
  for (const n of ["version.json", "checksums.txt", "install.sh", "install.ps1", program, runtime, ...small]) cpSync(join(release, n), join(dir, n));
  writeFileSync(join(dir, "aidlc-release.intoto.jsonl"), "fixture\n");
  change(dir);
  const log: string[] = []; let bytes = 0;
  const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch(q) {
    const n = new URL(q.url).pathname.split("/").at(-1)!, p = join(dir, n);
    if (!existsSync(p)) { log.push(`${n}:404`); return new Response("no", { status: 404 }); }
    log.push(n); bytes += statSync(p).size;
    return new Response(Bun.file(p), { headers: { "content-type": "application/octet-stream" } });
  } });
  return { dir, log, size: () => bytes, url: `http://127.0.0.1:${server.port}`, stop: () => server.stop(true) };
}
function run(cmd: string[], machine: string, cwd = tmp): Promise<{ code: number; out: string; ms: number }> {
  const t = performance.now();
  return new Promise((done) => {
    const c = spawn(cmd[0], cmd.slice(1), { cwd, env: { ...process.env, AIDLC_INSTALL_ROOT: machine, AIDLC_BIN_DIR: join(machine, "bin"), AIDLC_GH_BIN: join(tmp, "no-gh"), NO_PROXY: "127.0.0.1", AIDLC_BUILD_VERSION: "", ...(cmd[0] === "powershell.exe" ? { PSModulePath: undefined } : {}) } });
    let out = ""; c.stdout.on("data", (d) => out += d); c.stderr.on("data", (d) => out += d);
    c.on("close", (code) => done({ code: code ?? -1, out, ms: Math.round(performance.now() - t) }));
  });
}
const shells = win ? [["powershell.exe"], ["pwsh"]] : [["sh"]];
const installer = (shell: string[], dir: string, o: { url?: string; from?: string }) => win
  ? [...shell, "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join(dir, "install.ps1"), "-Version", version, "-NoModifyPath", ...(o.from ? ["-From", o.from, "-Offline"] : ["-ReleaseBaseUrl", o.url!])]
  : [...shell, join(dir, "install.sh"), "--version", version, "--yes", ...(process.getuid?.() === 0 ? ["--allow-root"] : []), ...(o.from ? ["--from", o.from, "--offline"] : ["--release-base-url", o.url!])];
const aidlc = (m: string) => join(m, "bin", win ? "aidlc.exe" : "aidlc");
const state = (m: string) => readFileSync(join(m, "versions", version, "installed-files.json"), "utf-8");
const machine = () => mkdtempSync(join(tmp, "m-"));
const assets = (log: string[]) => log.filter((n) => !/json|checksums|^install/.test(n)).sort().join(" ");

const plain = machine(), ps = site((d) => small.forEach((n) => rmSync(join(d, n))));
const base = await run(installer(shells[0], ps.dir, { url: ps.url }), plain);
check(base.code === 0, `site with only the files it always had: ${assets(ps.log)} (${base.ms} ms)`, base.out); ps.stop();
for (const shell of shells) {
  const m = machine(), s = site();
  const r = await run(installer(shell, s.dir, { url: s.url }), m);
  check(r.code === 0 && assets(s.log) === [...small].sort().join(" "), `${shell[0]}: new install fetched ${assets(s.log)}, ${(s.size() / 1e6).toFixed(1)} MB in all (${r.ms} ms)`, r.out);
  check(state(m) === state(plain), `${shell[0]}: every installed file is the same as from the larger files`);
  const v = await run([aidlc(m), "version"], m); check(v.code === 0 && v.out.includes(version), `version: ${v.out.trim().split("\n")[0]}`, v.out);
  const project = mkdtempSync(join(tmp, "p-")); await run(["git", "init", "-q", project], m);
  const c = await run([aidlc(m), "config", "--project-dir", project, "--harness", "claude", "--mcp", "none", "--quiet"], m); check(c.code === 0, "config", c.out);
  const d = await run([aidlc(m), "doctor", "--project-dir", project, "--quiet"], m); check(d.code === 0, "doctor", d.out);
  const n = s.log.length, u = await run([aidlc(m), "update", "--version", version, "--release-base-url", s.url], m);
  check(u.code === 0 && !/put back|missing or changed/.test(u.out) && assets(s.log.slice(n)) === small[1], `update to the same release fetched ${assets(s.log.slice(n))}, put nothing back (${u.ms} ms)`, u.out);
  const broken = join(m, "versions", version, "runtime"), file = readdirSync(broken).includes("claude") ? join(broken, "claude", ".claude", "settings.json") : "";
  if (file && existsSync(file)) { rmSync(file, { force: true }); const f = await run([aidlc(m), "update", "--version", version, "--release-base-url", s.url], m); check(f.code === 0 && existsSync(file), "a deleted runtime file is put back", f.out); } else check(false, "no file to delete", file);
  s.stop();
  const fm = machine(), fs = site((x) => { rmSync(join(x, program)); rmSync(join(x, runtime)); });
  const f = await run(installer(shell, fs.dir, { from: fs.dir }), fm); check(f.code === 0 && state(fm) === state(plain), `${shell[0]}: from a folder with only the smaller files, offline (${f.ms} ms)`, f.out); fs.stop();
  for (const name of small) for (const how of ["cut", "changed"]) {
    const bm = machine(), b = site((x) => { const p = join(x, name), a = readFileSync(p); if (how === "cut") writeFileSync(p, a.subarray(0, a.length >> 1)); else { a[a.length >> 1] ^= 1; writeFileSync(p, a); } });
    const r = await run(installer(shell, b.dir, { url: b.url }), bm);
    check(r.code === 4 && /hecksum mismatch/.test(r.out) && !existsSync(aidlc(bm)), `${shell[0]}: ${name} ${how} is refused, nothing installed`, `${r.code}\n${r.out}`); b.stop();
  }
}
rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
console.log(bad ? `${bad} FAILED` : "ALL PASSED"); process.exit(bad ? 1 : 0);
