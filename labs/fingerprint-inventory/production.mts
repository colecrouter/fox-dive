// Paired replay of the shipped reader against the prior ungrouped reference data.
import { readFileSync as read } from "node:fs";
import { join } from "node:path";
import { registerHooks } from "node:module";
import { engine } from "@fox-dive/parser";
import assert from "node:assert/strict";
import { baseline } from "./baseline.mts";
const dev = process.argv.includes("--development");
if (!dev)
  registerHooks({
    resolve(id, context, next) {
      if (["@fox-dive/technologies", "@fox-dive/technologies/generated"].includes(id))
        return {
          shortCircuit: true,
          url: new URL("../../packages/technologies/dist/production.mjs", import.meta.url).href,
        };
      return next(id, context);
    },
  });
const { inspect } = await import("@fox-dive/engine");
const root = dev ? "dist/development" : "dist/extension";
const wasm = read(join(root, "engine.wasm")),
  signals = JSON.parse(read(join(root, "signals.json"), "utf8"));
const db = [baseline(dev), read(join(root, dev ? "catalog.bin" : "db.bin"))];
const quality = process.argv[2];
const rows = JSON.parse(read(join(quality, "inputs.json"), "utf8"));
const scans = await Promise.all(db.map((bytes) => engine(wasm, bytes, signals)));
const init = [[], []],
  times = [[], []];
for (let i = 0; i < 22; i++)
  for (const j of [i % 2, 1 - (i % 2)]) {
    const start = performance.now();
    await engine(wasm, db[j], signals);
    if (i >= 2) init[j].push(performance.now() - start);
  }
const changes = [];
for (const [i, row] of rows.entries()) {
  const code = read(join(quality, row.file), "utf8");
  const results = [];
  for (const j of [i % 2, 1 - (i % 2)]) {
    const files = [{ code }];
    const start = performance.now();
    const hits = inspect(scans[j], files);
    times[j].push(performance.now() - start);
    assert(!files[0].error);
    results[j] = JSON.stringify(hits.map((f) => [f.id, f.level, f.matchLevel]).sort());
  }
  if (results[0] !== results[1]) changes.push(row.file);
}
function summary(list: number[]) {
  const sorted = list.toSorted((a, b) => a - b);
  return {
    total: list.reduce((a, b) => a + b, 0),
    median: sorted[Math.floor(list.length / 2)],
    p95: sorted[Math.ceil(list.length * 0.95) - 1],
  };
}
console.log(
  JSON.stringify({
    root,
    cases: rows.length,
    changes,
    bytes: db.map((b) => b.length),
    init: init.map(summary),
    scan: times.map(summary),
  }),
);
assert.equal(changes.length, 0);
