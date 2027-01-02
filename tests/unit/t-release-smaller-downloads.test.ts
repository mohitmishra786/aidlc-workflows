// covers: function:readReleaseProgram function:releaseDownloadName function:verifyReleaseDownload file:scripts/install.sh
//
// A release publishes a smaller file beside the program, listed in the
// `downloads` of version.json. The installers and `aidlc update` take it; what
// gets installed is the program the release lists, byte for byte. A release
// from before it, or a mirror without it, is installed from the program itself.

import { afterEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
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

describe("aidlc update takes the program's smaller file", () => {
  test("it installs the program the release lists, without downloading the program itself", async () => {
    const root = release();
    const machine = temp("machine");
    await served(root, async ({ baseUrl, fetched }) => {
      const first = await update(machine, "--release-base-url", baseUrl);
      expect(first.status, first.output).toBe(0);
      expect(fetched()).toContain(PACKED);
      expect(fetched()).not.toContain(PROGRAM);
      expect(digest(installedProgram(machine))).toBe(digest(join(root, PROGRAM)));
      // A release that knows nothing of the smaller files reads this one too.
      const installed = JSON.parse(
        readFileSync(join(machine, "versions", AIDLC_VERSION, "version.json"), "utf-8"),
      ) as ReleaseManifest;
      expect(installed.assets.map(({ name }) => name).sort()).toEqual([PROGRAM, releaseRuntimeAsset(AIDLC_VERSION)].sort());

      // The installed program stands in for both, so a second run fetches neither.
      const before = fetched().length;
      const again = await update(machine, "--release-base-url", baseUrl);
      expect(again.status, again.output).toBe(0);
      expect(again.output).not.toContain("put back");
      expect(fetched().slice(before)).not.toContain(PACKED);
      expect(fetched().slice(before)).not.toContain(PROGRAM);
    });
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("from a mirror without it, or a release from before it, the program itself is downloaded", async () => {
    const mirror = release();
    rmSync(join(mirror, PACKED));
    const older = release();
    rmSync(join(older, PACKED));
    rewriteManifest(older, (manifest) => delete manifest.downloads);
    for (const [root, asked] of [[mirror, true], [older, false]] as const) {
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await update(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).toBe(0);
        expect(fetched().includes(PACKED)).toBe(asked);
        expect(fetched()).toContain(PROGRAM);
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
      [other, undefined, `${PACKED}: checksum mismatch for ${PROGRAM}`],
    ] as const) {
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await update(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).not.toBe(0);
        expect(result.output).toContain(reason);
        expect(fetched()).not.toContain(PROGRAM);
        expect(existsSync(join(machine, "versions", AIDLC_VERSION))).toBe(false);
      }, fault);
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("--from takes a folder that holds only the smaller file", async () => {
    const root = release();
    const program = digest(join(root, PROGRAM));
    rmSync(join(root, PROGRAM));
    const machine = temp("machine");
    const result = await update(machine, "--from", root);
    expect(result.status, result.output).toBe(0);
    expect(digest(installedProgram(machine))).toBe(program);
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);
});

describe.skipIf(WINDOWS)("install.sh takes the program's smaller file", () => {
  // A program that stands in for the release's: it puts itself on PATH, as the
  // real one's install does.
  function installable(): string {
    const root = temp("release");
    const binary = join(temp("program"), "aidlc");
    writeFileSync(binary, [
      "#!/bin/sh",
      'if [ "$3" = "install-apply" ]; then',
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

  test("from the site, and the program itself when the site has no such file", async () => {
    for (const mirror of [false, true]) {
      const root = installable();
      if (mirror) rmSync(join(root, PACKED));
      const machine = temp("machine");
      await served(root, async ({ baseUrl, fetched }) => {
        const result = await install(machine, "--release-base-url", baseUrl);
        expect(result.status, result.output).toBe(0);
        expect(fetched()).toContain(PACKED);
        expect(fetched().includes(PROGRAM)).toBe(mirror);
        expect(digest(join(machine, "bin", "aidlc"))).toBe(digest(join(root, PROGRAM)));
      });
    }
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("from a folder that holds only that file", async () => {
    const root = installable();
    const program = digest(join(root, PROGRAM));
    rmSync(join(root, PROGRAM));
    const machine = temp("machine");
    const result = await install(machine, "--from", root, "--offline");
    expect(result.status, result.output).toBe(0);
    expect(digest(join(machine, "bin", "aidlc"))).toBe(program);
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);

  test("a changed file is refused before the program runs", async () => {
    const root = installable();
    const machine = temp("machine");
    await served(root, async ({ baseUrl, fetched }) => {
      const result = await install(machine, "--release-base-url", baseUrl);
      expect(result.status, result.output).toBe(4);
      expect(result.output).toContain(`Checksum mismatch for ${PACKED}.`);
      expect(fetched()).not.toContain(PROGRAM);
      expect(existsSync(join(machine, "bin", "aidlc"))).toBe(false);
    }, { kind: "captive-portal", asset: PACKED });
  }, NATIVE_FIXTURE_SETUP_TIMEOUT_MS);
});
