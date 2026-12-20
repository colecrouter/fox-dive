import { readFileSync as read, writeFileSync as save } from "node:fs";
import { wasm } from "../pipeline/engines.mjs";
import { engine } from "../native/engine.mjs";
import assert from "node:assert/strict";
const get = (f) => JSON.parse(read(f));
const registry = get("catalog/registry.json"),
  hashes = get("generated/catalog/hashes.json"),
  base = get("hundred/results.json");
const parts = [];
for (const [id, list] of Object.entries(hashes)) {
  const counts = Buffer.alloc(8);
  counts.writeUInt32LE(list.length, 4);
  parts.push(
    Buffer.from(id + "\0"),
    counts,
    Buffer.from(list.join(""), "hex"),
    Buffer.alloc(4),
  );
}
const db = Buffer.concat(parts);
save("catalog/catalog.bin", db);
const index = new Map();
for (const [name, list] of Object.entries(hashes))
  for (const h of list) {
    if (!index.has(h)) index.set(h, []);
    index.get(h).push(name);
  }
const run = await engine(read("native/engine.wasm"), db, []);
const extract = await wasm();
const rows = [];
function score(p, group, tool, features, shapes) {
  const before = base.rows.find(
    (r) => r.p === p && r.group === group && r.tool === tool,
  );
  assert(before, p);
  const counts = {};
  for (const h of new Set(features))
    for (const n of index.get(h) ?? []) counts[n] = (counts[n] ?? 0) + 1;
  const hits = Object.keys(registry).filter(
    (n) => counts[n] >= registry[n].min || shapes.includes(registry[n].shape),
  );
  const families = Object.keys(counts).filter(
    (n) => n.startsWith("family:") && counts[n] >= 2,
  );
  const runtimes = Object.keys(counts).filter(
    (n) => n.startsWith("runtime:") && counts[n] >= 2,
  );
  rows.push({
    group,
    p,
    tool,
    runtimes,
    truth: before.truth,
    before: before.hits.hybrid,
    hits,
    families,
    counts,
  });
}
for (const id of Object.keys(registry)) {
  const d = get("generated/hundred/" + id.replace("/", "_") + ".json");
  for (const s of d.samples)
    if (s.group !== "train") score(id, s.group, s.tool, s.hashes, s.shapes);
}
for (const s of get("generated/hundred/mixed.json"))
  score(s.p, s.group, s.tool, s.hashes, s.shapes);
for (const app of get("hundred/corpus.json")) {
  const chunks = app.assets.map((x) =>
    read("generated/oss/verified/" + x.hash + ".js", "utf8"),
  );
  const result = run(chunks);
  score(
    app.name,
    "external",
    "published or Vite",
    extract(chunks, true).functions,
    result.shapes,
  );
  const row = rows.at(-1);
  console.log(
    app.name,
    "extra",
    row.hits.filter((x) => !row.truth.includes(x)),
    "gains",
    row.hits.filter((x) => row.truth.includes(x) && !row.before.includes(x)),
    "lost",
    row.before.filter((x) => row.truth.includes(x) && !row.hits.includes(x)),
    row.families,
  );
}
assert.equal(rows.length, 620);
const summary = {};
for (const group of ["current", "older", "mixed", "external"]) {
  const subset = rows.filter((r) => r.group === group);
  summary[group] = {};
  for (const method of ["before", "hits"]) {
    const tp = subset.flatMap((r) =>
      r[method].filter((n) => r.truth.includes(n)),
    ).length;
    const fp = subset.flatMap((r) =>
      r[method].filter((n) => !r.truth.includes(n)),
    ).length;
    const direct = subset.filter((r) => r[method].includes(r.p)).length;
    summary[group][method] = { tp, fp, direct };
  }
}
console.log(summary);
save("catalog/results.json", JSON.stringify({ summary, rows }, null, 2));
