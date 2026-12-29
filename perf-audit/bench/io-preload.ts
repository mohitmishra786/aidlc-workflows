// Counts synchronous file work and child processes inside a real AI-DLC process.
// Loaded with BUN_OPTIONS="--preload <this file>", so child Bun processes are counted too.
// Set PERF_AUDIT_IO_DIR to an absolute directory: each process appends one JSON line there at exit.
// It wraps node:fs, node:child_process and Bun.spawn*; behaviour and return values are untouched.
const dir = process.env.PERF_AUDIT_IO_DIR;
if (dir) {
  const fs = require("node:fs");
  const cp = require("node:child_process");
  const append = fs.appendFileSync;
  const count: Record<string, number> = {};
  const ms: Record<string, number> = {};
  const readBytes = { n: 0 };
  const reads = new Map<string, number>();
  const spawns: { cmd: string; ms: number }[] = [];
  const depth = { n: 0 };
  const add = (k: string, t: number) => { count[k] = (count[k] ?? 0) + 1; ms[k] = (ms[k] ?? 0) + t; };
  const wrap = (obj: any, name: string, after?: (args: any[], out: any) => void) => {
    const original = obj[name];
    if (typeof original !== "function") return;
    const wrapped = function (this: unknown, ...args: any[]) {
      const t = Bun.nanoseconds();
      depth.n++;
      let out: any;
      try { out = original.apply(this, args); } finally {
        depth.n--;
        // Only the outermost call counts: readFileSync may use openSync inside.
        if (depth.n === 0) add(name, (Bun.nanoseconds() - t) / 1e6);
      }
      if (depth.n === 0) after?.(args, out);
      return out;
    };
    Object.assign(wrapped, original);
    obj[name] = wrapped;
  };
  wrap(fs, "readFileSync", (a, out) => {
    const path = typeof a[0] === "string" ? a[0] : `fd`;
    reads.set(path, (reads.get(path) ?? 0) + 1);
    readBytes.n += out?.length ?? 0;
  });
  for (const f of ["writeFileSync", "appendFileSync", "statSync", "lstatSync", "existsSync", "readdirSync", "realpathSync", "openSync", "closeSync", "fsyncSync", "renameSync", "unlinkSync", "rmSync", "mkdirSync", "copyFileSync", "linkSync", "accessSync", "readlinkSync", "utimesSync", "chmodSync", "readSync", "writeSync"]) wrap(fs, f);
  const label = (argv: any): string => (Array.isArray(argv) ? argv : [String(argv)]).map(String).slice(0, 8).join(" ").slice(0, 200);
  const spawnDepth = { n: 0 }; // execFileSync calls spawnSync inside: one child, one row
  const spawnWrap = (obj: any, name: string, argvOf: (a: any[]) => any) => {
    const original = obj[name];
    if (typeof original !== "function") return;
    obj[name] = function (this: unknown, ...args: any[]) {
      const t = Bun.nanoseconds();
      spawnDepth.n++;
      try { return original.apply(this, args); } finally {
        if (--spawnDepth.n === 0) spawns.push({ cmd: label(argvOf(args)), ms: Math.round((Bun.nanoseconds() - t) / 1e4) / 100 });
      }
    };
  };
  const nodeArgv = (a: any[]) => [a[0], ...(Array.isArray(a[1]) ? a[1] : [])];
  spawnWrap(cp, "spawnSync", nodeArgv);
  spawnWrap(cp, "execFileSync", nodeArgv);
  spawnWrap(cp, "execSync", (a) => [a[0]]);
  spawnWrap(cp, "spawn", nodeArgv);
  const bunArgv = (a: any[]) => (Array.isArray(a[0]) ? a[0] : a[0]?.cmd);
  spawnWrap(Bun, "spawnSync", bunArgv);
  spawnWrap(Bun, "spawn", bunArgv);
  const slept = { n: 0, ms: 0 };
  const sleepSync = Bun.sleepSync;
  (Bun as any).sleepSync = (t: number) => { slept.n++; slept.ms += Number(t) || 0; return sleepSync(t); };
  process.on("exit", () => {
    try {
      const top = [...reads.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 12);
      append(`${dir}/io.ndjson`, `${JSON.stringify({
        pid: process.pid, ppid: process.ppid, argv: process.argv.slice(1, 9).map((s) => s.slice(0, 160)), wall_ms: Math.round(performance.now()),
        count, ms: Object.fromEntries(Object.entries(ms).map(([k, v]) => [k, Math.round(v * 100) / 100])),
        read_bytes: readBytes.n, distinct_files_read: reads.size, repeated_reads: top, spawns, sleep_calls: slept.n, slept_ms: slept.ms,
      })}\n`);
    } catch { /* measurement only */ }
  });
}
