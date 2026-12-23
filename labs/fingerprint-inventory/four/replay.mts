import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { copyFileSync, mkdtempSync, rmSync, readFileSync as read } from "node:fs";
import { engine } from "@fox-dive/parser";
import { inspect } from "@fox-dive/engine";
import { baseline } from "../baseline.mts";
import assert from "node:assert/strict";
import { join } from "node:path";
import { digest } from "../inventory.mts";

const dir = import.meta.dirname;
const cwd = mkdtempSync(join(tmpdir(), "fox-four-"));
try {
  for (const f of [".npmrc", "package.json", "package-lock.json", "generate.mjs"])
    copyFileSync(join(dir, f), join(cwd, f));
  execFileSync("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund", "--prefer-offline"], {
    cwd,
  });
  execFileSync(process.execPath, ["generate.mjs"], { cwd });
  for (const line of read(join(dir, "checksums.txt"), "utf8").trim().split("\n")) {
    const [expected, file] = line.split("  ");
    assert.equal(digest(read(join(cwd, file))), expected, file);
  }
  const root = "dist/development/";
  const scans = await Promise.all(
    [baseline(true), read(root + "catalog.bin")].map((db) =>
      engine(read(root + "engine.wasm"), db, JSON.parse(read(root + "signals.json", "utf8"))),
    ),
  );
  let changes = 0;
  for (const row of JSON.parse(read(join(cwd, "cases.json"), "utf8"))) {
    const values = scans.map((scan) => {
      const files: { code: string; error?: string }[] = [{ code: row.js }];
      const hits = inspect(scan, files);
      assert(!files[0].error, row.id);
      return hits.find((h) => h.id === row.pkg)?.level ?? "-";
    });
    if (!row.expected) assert.equal(values[1], "-", row.id);
    if (values[0] !== values[1]) changes++;
    console.log(row.pkg, row.id, row.expected, ...values);
  }
  assert.equal(changes, 0);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
