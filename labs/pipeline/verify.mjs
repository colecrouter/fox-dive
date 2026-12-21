import { cases, js, wasm } from "./engines.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const acorn = js(),
  oxc = await wasm();
const prior = JSON.parse(
  readFileSync(new URL("../lab/results.json", import.meta.url)),
);
const diffs = [],
  featureDiffs = [],
  rows = [];
const fields = [
  "s",
  "p",
  "f",
  "automatic",
  "rule",
  "high",
  "initial",
  "confidence",
];
for (const { app, tool, chunks } of cases) {
  const a = acorn(chunks, true),
    b = oxc(chunks, true);
  for (const k of ["strings", "properties", "functions"]) {
    const other = new Set(b[k]);
    const left = [...a[k].difference(other)],
      right = [...other.difference(a[k])];
    if (left.length || right.length)
      featureDiffs.push({
        app,
        tool,
        k,
        missing: left.length,
        extra: right.length,
        sample: [left.slice(0, 2), right.slice(0, 2)],
      });
  }
  assert.equal(a.shapes.has("store"), b.store);
  for (const r of oxc(chunks)) {
    const old = prior.find(
      (x) => x.id === app && x.tool === tool && x.name === r.name,
    );
    for (const k of fields)
      if (r[k] !== old[k])
        diffs.push({ app, tool, name: r.name, k, acorn: old[k], oxc: r[k] });
    rows.push({ app, tool, truth: old.truth, ...r });
  }
}
console.log(
  "changes",
  diffs.length,
  diffs.slice(0, 6),
  "features",
  featureDiffs.length,
  featureDiffs.slice(0, 3),
);
for (const k of ["functions", "strings", "properties"])
  console.log(
    k,
    featureDiffs.filter((r) => r.k === k).reduce((n, r) => n + r.missing, 0),
  );
assert.equal(rows.length, prior.length);
writeFileSync(
  new URL("accuracy.json", import.meta.url),
  JSON.stringify({ diffs, featureDiffs, rows }, null, 2),
);
assert.deepEqual(diffs, []);
assert.deepEqual(featureDiffs, []);
