import { mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "bun:test";

import { createArchive } from "./deploy";

const createdPaths: string[] = [];

afterEach(async () => {
  for (const createdPath of createdPaths.splice(0)) {
    await rm(createdPath, { "recursive": true, "force": true });
  }
});

describe("createArchive", () => {
  it("writes the archive outside the archived directory", async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), "notya-archive-fixture-"));

    createdPaths.push(cwd);
    await writeFile(path.join(cwd, "a.txt"), "hello");

    const before = await stat(cwd);
    const { archivePath, tempDir } = await createArchive(cwd, "deploy.tar.gz", ["a.txt"]);

    createdPaths.push(tempDir);
    const after = await stat(cwd);

    expect(after.mtimeMs).toBe(before.mtimeMs);
    expect(path.dirname(archivePath)).not.toBe(cwd);
    expect(await Bun.file(archivePath).exists()).toBe(true);
  });
});
