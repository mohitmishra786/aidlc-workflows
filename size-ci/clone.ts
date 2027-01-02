#!/usr/bin/env bun
// How much disk do copies of one file take: written again, copied with a clone request, hard linked? Free space before and after, in this machine's temp folder.
import { constants, copyFileSync, linkSync, mkdirSync, mkdtempSync, rmSync, statfsSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { randomBytes } from "node:crypto";
const d = mkdtempSync(join(process.env.RUNNER_TEMP ?? tmpdir(), "clone-")), src = join(d, "src"), data = randomBytes(20 * 2 ** 20), rows: any[] = []; writeFileSync(src, data);
const free = () => { if (process.platform !== "win32") Bun.spawnSync(["sync"]); const s = statfsSync(d); return s.bavail * s.bsize; };
for (const [name, make] of [["write again", (p: string) => writeFileSync(p, data)], ["copyFile with clone request", (p: string) => copyFileSync(src, p, constants.COPYFILE_FICLONE)], ["copyFile, clone required", (p: string) => copyFileSync(src, p, constants.COPYFILE_FICLONE_FORCE)], ["hard link", (p: string) => linkSync(src, p)]] as const) {
  const to = join(d, name.replace(/\W/g, "")); mkdirSync(to); await Bun.sleep(1500); const a = free(), t = performance.now(); let error = ""; try { for (let i = 0; i < 10; i++) make(join(to, `f${i}`)); } catch (e) { error = String(e).slice(0, 120); }
  const ms = Math.round(performance.now() - t); await Bun.sleep(1500); rows.push({ name, copies_mb: 200, used_mb: Math.round((a - free()) / 1e6), ms, error }); }
rmSync(d, { recursive: true, force: true }); console.log(JSON.stringify({ platform: process.platform, rows }, null, 1));
