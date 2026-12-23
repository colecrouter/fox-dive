import assert from "node:assert/strict";
import { readFileSync, statSync, readdirSync } from "node:fs";
import { ZipEntry } from "node:zlib";

for (const [variant, release] of [
  ["extension", "fox-dive-100.zip"],
  ["extension-compact", "fox-dive.zip"],
]) {
  const reference = "../../dist/" + variant;
  const output = ".output/" + variant;
  const archive = readFileSync(output + ".zip");
  const entries = [...ZipEntry.read(archive)].filter((entry) => !entry.name.endsWith("/"));
  const files = readdirSync(output, { recursive: true }).filter((path) =>
    statSync(output + "/" + path).isFile(),
  );
  assert.deepEqual(entries.map((entry) => entry.name).sort(), files.sort());
  for (const entry of entries) {
    assert.ok(entry.contentSync().equals(readFileSync(output + "/" + entry.name)), entry.name);
  }
  const manifest = (dir) => JSON.parse(readFileSync(dir + "/manifest.json", "utf8"));
  assert.deepEqual(manifest(output), manifest(reference));
  for (const name of ["engine.wasm", "db.bin", "signals.json", "worker.mjs"]) {
    assert.ok(readFileSync(output + "/" + name).equals(readFileSync(reference + "/" + name)), name);
  }
  console.log(
    variant,
    "ZIP bytes",
    archive.length,
    "release bytes",
    statSync("../../dist/" + release).size,
  );
}
