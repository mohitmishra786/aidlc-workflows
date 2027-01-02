// covers: function:readReleaseProgram function:extractReleaseRuntime function:releaseDownloadName function:verifyReleaseDownload function:createTarZst function:readTarZst function:extractTarZst file:scripts/install.sh
//
// A release publishes a smaller file beside the program and beside the runtime,
// listed in the `downloads` of version.json. The installers and `aidlc update`
// take them; what gets installed is the same, byte for byte. A release from
// before them, or a mirror without them, is installed from the files themselves.

import { afterEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { type ArchiveEntry, createTarGz, createTarZst, readTarGz, readTarZst } from "../../core/tools/aidlc-archive.ts";
import { targetTriple } from "../../core/tools/aidlc-install-paths.ts";
import { digest, type ReleaseManifest, releaseRuntimeAsset } from "../../core/tools/aidlc-release.ts";
import { AIDLC_VERSION } from "../../core/tools/aidlc-version.ts";
import { REPO_ROOT } from "../harness/fixtures.ts";
import { type ReleaseServerFault, serveReleaseFixture, writeReleaseFixture } from "../harness/release-fixture.ts";
import { NATIVE_FIXTURE_SETUP_TIMEOUT_MS } from "../harness/test-budget.ts";

const LIFECYCLE = join(REPO_ROOT, "core", "tools", "aidlc-lifecycle.ts");
const INSTALL_SH = join(REPO_ROOT, "scripts", "install.sh");
const WINDOWS = process.platform === "win32";
const PROGRAM = `aidlc-${targetTriple()}${WINDOWS ? ".exe" : ""}`;
const PACKED = `${PROGRAM}.gz`;
const RUNTIME = releaseRuntimeAsset(AIDLC_VERSION);
const PACKED_RUNTIME = RUNTIME.replace(/\.gz$/, ".zst");

const temporary: string[] = [];
afterEach(() => {
  for (const path of temporary.splice(0)) rmSync(path, { recursive: true, force: true });
});

function temp(name: string): string {
  const path = mkdtempSync(join(realpathSync(tmpdir()), `aidlc-downloads-${name}-`));
  temporary.push(path);
  return path;
}

function release(): string {
  const root = temp("release");
  writeReleaseFixture({ root, repoRoot: REPO_ROOT, distributions: ["claude"], downloads: true, binary: "executable" });
  return root;
}

// Writes version.json and its checksum again after a test changed the release.
function rewriteManifest(root: string, change: (manifest: ReleaseManifest) => void): void {
  const path = join(root, "version.json");
  const before = digest(path);
  const manifest = JSON.parse(readFileSync(path, "utf-8")) as ReleaseManifest;
  change(manifest);
  writeFileSync(path, `${JSON.stringify(manifest, null, 2)}\n`);
  const checksums = join(root, "checksums.txt");
  writeFileSync(checksums, readFileSync(checksums, "utf-8").replace(before, digest(path)));
}

async function run(command: string[], machine: string) {
  const project = temp("project");
  mkdirSync(join(project, ".git"));
  const child = Bun.spawn(command, {
    cwd: project,
    env: {
      ...process.env,
      AIDLC_INSTALL_ROOT: machine,
      AIDLC_BIN_DIR: join(machine, "bin"),
      AIDLC_OFFLINE: "0",
      NO_PROXY: "127.0.0.1",
      // A missing gh: the fixture release has no real attestation to verify.
      AIDLC_GH_BIN: join(machine, "no-gh"),
    },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [status, stdout, stderr] = await Promise.all([
    child.exited,
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ]);
  return { status, output: `${stdout}${stderr}` };
}

async function served<T>(
  root: string,
  use: (site: { baseUrl: string; fetched: () => string[] }) => Promise<T>,
  fault?: ReleaseServerFault,
): Promise<T> {
  const server = serveReleaseFixture(root, fault);
  try {
    return await use({
      baseUrl: server.baseUrl,
      fetched: () => server.requests.map((path) => path.split("/").at(-1) ?? ""),
    });
  } finally {
    server.stop();
  }
}

const update = (machine: string, ...args: string[]) =>
  run([process.execPath, LIFECYCLE, "update", "--version", AIDLC_VERSION, ...args], machine);
const installedProgram = (machine: string) =>
  join(machine, "versions", AIDLC_VERSION, WINDOWS ? "aidlc.exe" : "aidlc");
// Every installed file with its content, as the release's own record lists them.
const installedFiles = (machine: string) =>
  readFileSync(join(machine, "versions", AIDLC_VERSION, "installed-files.json"), "utf-8");

describe("the .tar.zst archive", () => {
  const file = (path: string, text: string, mode = 0o644): ArchiveEntry =>
    ({ path, type: "file", mode, data: Buffer.from(text) });
  const entries = [
    file("runtime/a/tool.ts", "same\n".repeat(400)),
    file("runtime/b/run.sh", "#!/bin/sh\n", 0o755),
    file("runtime/b/tool.ts", "same\n".repeat(400)),
    file("runtime/c/empty", ""),
  ];

  test("holds what the .tar.gz of the same files holds", () => {
    const root = temp("archive");
    writeFileSync(join(root, "a.tar.gz"), createTarGz(entries));
    writeFileSync(join(root, "a.tar.zst"), createTarZst(entries));
    expect(readTarZst(join(root, "a.tar.zst"))).toEqual(readTarGz(join(root, "a.tar.gz")));
    expect(readTarZst(join(root, "a.tar.zst")).map(({ path }) => path)).toEqual(entries.map(({ path }) => path));
  });

  test("one that is cut, changed or too large is refused", () => {
    const root = temp("archive");
    // Random content does not compress, so a cut at half is a cut at a file.
    const random = Buffer.alloc(2 * 1024 * 1024);
    for (let at = 0, value = 1; at < random.length; at += 4) {
      value = Math.imul(value, 1664525) + 1013904223 | 0;
      random.writeInt32LE(value, at);
    }
    const whole = createTarZst([{ path: "one", type: "file", mode: 0o644, data: random }, file("two", "2\n")], 1);
    const path = join(root, "a.tar.zst");
    for (const length of [whole.length >> 1, whole.length >> 3, 0]) {
      writeFileSync(path, whole.subarray(0, length));
      expect(() => readTarZst(path), String(length)).toThrow();
    }
    const changed = Buffer.from(whole);
    changed[changed.length >> 1] ^= 1;
    writeFileSync(path, changed);
    expect(() => readTarZst(path)).toThrow();
    writeFileSync(path, whole);
    expect(readTarZst(path)).toHaveLength(2);
    writeFileSync(path, createTarZst(entries));
    expect(() => readTarZst(path, { maxBytes: 4096 })).toThrow("expanded archive exceeds");
  });
});

describe("aidlc update takes the smaller files", () => {
  test("it installs what the release lists, without downloading the larger files", async () => {
    const root = release();
    const machine = temp("machine");
    await served(root, async ({ baseUrl, fetched }) => {
      const first = await update(machine, "--release-base-url", baseUrl);
      expect(first.status, first.output).toBe(0);
      expect(fetched()).toContain(PACKED);
      expect(fetched()).toContain(PACKED_RUNTIME);
      expect(fetched()).not.toContain(PROGRAM);
      expect(fetched()).not.toContain(RUNTIME);
      expect(digest(installedProgram(machine))).toBe(digest(join(root, PROGRAM)));
      const whole = temp("machine");
      rmSync(join(root, PACKED));
      const fromWhole = await update(whole, "--from", root);
      expect(fromWhole.status, fromWhole.output).toBe(0);
      expect(installedFiles(machine)).toBe(installedFiles(whole));
      // A release that knows nothing of the smaller files reads this one too.
      const installed = JSON.parse(
        readFileSync(join(machine, "versions", AIDLC_VERSION, "version.json"), "utf-8"),
      ) as ReleaseManifest;
      expect(installed.assets.map(({ name }) => name).sort()).toEqual([PROGRAM, RUNTIME].sort());

      // The installed program stands in for both of its files, so a second run fetches neither.
      const before = fetched().length;
      const again = await update(machine, "--release-base-url", baseUrl);
      expect(again.status, again.output).toBe(0);
      expect(again.output).not.toContain("put back");
      expect(fetched().slice(before)).not.toContain(PACKED);
      expect(fetched().slice(before)).not.toContain(PROGRAM);
    });
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("from a mirror without them, or a release from before them, the files themselves are downloaded", async () => {
    const mirror = release();
    const older = release();
    for (const root of [mirror, older]) for (const name of [PACKED, PACKED_RUNTIME]) rmSync(join(root, name));
    rewriteManifest(older, (manifest) => delete manifest.downloads);
    for (const [root, asked] of [[mirror, true], [older, false]] as const) {
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await update(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).toBe(0);
        expect(fetched().includes(PACKED)).toBe(asked);
        expect(fetched().includes(PACKED_RUNTIME)).toBe(asked);
        expect(fetched()).toContain(PROGRAM);
        expect(fetched()).toContain(RUNTIME);
        expect(digest(installedProgram(machine))).toBe(digest(join(root, PROGRAM)));
      });
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("a changed file, or one that holds another program, installs nothing", async () => {
    const other = release();
    const bytes = gzipSync(Buffer.from("another program\n"));
    writeFileSync(join(other, PACKED), bytes);
    rewriteManifest(other, (manifest) => {
      for (const item of manifest.downloads ?? []) {
        if (item.name !== PACKED) continue;
        item.sha256 = createHash("sha256").update(bytes).digest("hex");
        item.bytes = bytes.length;
      }
    });
    for (const [root, fault, reason] of [
      [release(), { kind: "truncate", asset: PACKED }, `${PACKED}: checksum mismatch (`],
      [release(), { kind: "truncate", asset: PACKED_RUNTIME }, `${PACKED_RUNTIME}: checksum mismatch (`],
      [other, undefined, `${PACKED}: checksum mismatch for ${PROGRAM}`],
    ] as const) {
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await update(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).not.toBe(0);
        expect(result.output).toContain(reason);
        expect(fetched()).not.toContain(PROGRAM);
        expect(fetched()).not.toContain(RUNTIME);
        expect(existsSync(join(machine, "versions", AIDLC_VERSION))).toBe(false);
      }, fault);
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("--from takes a folder that holds only the smaller files", async () => {
    const root = release();
    const program = digest(join(root, PROGRAM));
    rmSync(join(root, PROGRAM));
    rmSync(join(root, RUNTIME));
    const machine = temp("machine");
    const result = await update(machine, "--from", root);
    expect(result.status, result.output).toBe(0);
    expect(digest(installedProgram(machine))).toBe(program);
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);
});

describe.skipIf(WINDOWS)("install.sh takes the smaller files", () => {
  // A program that stands in for the release's: it puts itself on PATH, as the
  // real one's install does, and keeps the names of the files it was handed.
  function installable(): string {
    const root = temp("release");
    const binary = join(temp("program"), "aidlc");
    writeFileSync(binary, [
      "#!/bin/sh",
      'if [ "$3" = "install-apply" ]; then',
      '  ls "$5" >"$AIDLC_INSTALL_ROOT/handed"',
      '  mkdir -p "$AIDLC_BIN_DIR" && cp "$0" "$AIDLC_BIN_DIR/aidlc" && chmod 755 "$AIDLC_BIN_DIR/aidlc"',
      "  exit 0",
      "fi",
      "exit 2",
      "",
    ].join("\n"));
    writeReleaseFixture({ root, repoRoot: REPO_ROOT, distributions: ["claude"], downloads: true, binaryFrom: binary });
    return root;
  }
  const install = (machine: string, ...args: string[]) =>
    run(["sh", INSTALL_SH, "--version", AIDLC_VERSION, "--quiet", ...args], machine);
  const handed = (machine: string) => readFileSync(join(machine, "handed"), "utf-8").split("\n");

  test("from the site, and the files themselves when the site has no smaller ones", async () => {
    for (const mirror of [false, true]) {
      const root = installable();
      if (mirror) for (const name of [PACKED, PACKED_RUNTIME]) rmSync(join(root, name));
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await install(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).toBe(0);
        expect(fetched()).toContain(PACKED);
        expect(fetched()).toContain(PACKED_RUNTIME);
        expect(fetched().includes(PROGRAM)).toBe(mirror);
        expect(fetched().includes(RUNTIME)).toBe(mirror);
        expect(handed(machine)).toContain(mirror ? RUNTIME : PACKED_RUNTIME);
        expect(digest(join(machine, "bin", "aidlc"))).toBe(digest(join(root, PROGRAM)));
      });
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("from a folder that holds only those", async () => {
    const root = installable();
    const program = digest(join(root, PROGRAM));
    rmSync(join(root, PROGRAM));
    rmSync(join(root, RUNTIME));
    const machine = temp("machine");
    const result = await install(machine, "--from", root, "--offline");
    expect(result.status, result.output).toBe(0);
    expect(digest(join(machine, "bin", "aidlc"))).toBe(program);
    expect(handed(machine)).toContain(PACKED_RUNTIME);
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("a changed file is refused before the program runs", async () => {
    for (const [name, whole] of [[PACKED, PROGRAM], [PACKED_RUNTIME, RUNTIME]]) {
      const root = installable();
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await install(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).toBe(4);
        expect(result.output).toContain(`Checksum mismatch for ${name}.`);
        expect(fetched()).not.toContain(whole);
        expect(existsSync(join(machine, "bin", "aidlc"))).toBe(false);
      }, { kind: "captive-portal", asset: name });
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);
});
