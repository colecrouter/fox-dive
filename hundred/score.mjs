import { readFileSync as read, writeFileSync as save } from "node:fs";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { engine } from "../native/engine.mjs";
import { wasm } from "../pipeline/engines.mjs";
const get = (f) => JSON.parse(read(f)),
  dir = "generated/hundred/";
const names = Object.keys(get("hundred/current/package.json").dependencies);
assert.equal(new Set(names).size, 100);
const data = names.map((p) => get(dir + p.replace("/", "_") + ".json"));
const aliases = {
  RxJS: "rxjs",
  Effect: "effect",
  Toolkit: "@reduxjs/toolkit",
  Zustand: "zustand",
};
const maps = { naive: new Map(), owned: new Map(), compact: new Map() },
  registry = {};
const seen = new Map();
for (const { refs } of data)
  for (const [h, owners] of Object.entries(refs)) {
    if (!seen.has(h)) seen.set(h, new Set());
    for (const n of owners) seen.get(h).add(n);
  }
function add(map, h, p) {
  if (!map.has(h)) map.set(h, []);
  map.get(h).push(p);
}
for (const { p, a, b, versions, samples, refs, errors } of data) {
  assert.equal(samples.length, 8, p);
  assert.deepEqual(errors, []);
  assert.notEqual(...versions);
  const train = samples
    .filter((x) => x.group === "train")
    .map((x) => new Set(x.hashes));
  const all = Object.keys(refs);
  const owned = all.filter(
    (h) => seen.get(h).size === 1 && seen.get(h).has(p) && refs[h].includes(p),
  );
  const selected = new Set();
  const sorted = owned.sort(
    (a, b) =>
      train.filter((t) => t.has(b)).length -
        train.filter((t) => t.has(a)).length || a.localeCompare(b),
  );
  for (const t of train)
    for (const h of sorted.filter((h) => t.has(h)).slice(0, 12))
      selected.add(h);
  for (const h of sorted) {
    if (selected.size >= 24) break;
    selected.add(h);
  }
  for (const h of all) add(maps.naive, h, p);
  for (const h of owned) add(maps.owned, h, p);
  for (const h of selected) add(maps.compact, h, p);
  const shape = Object.keys(aliases).find((k) => aliases[k] === p);
  registry[p] = {
    versions,
    train: a,
    test: b,
    all: all.length,
    owned: owned.length,
    selected: selected.size,
    shape: shape ?? null,
  };
}
const sizes = {};
for (const [id, index] of Object.entries(maps)) {
  const parts = [];
  for (const p of names) {
    const rows = [...index].filter(([, v]) => v.includes(p)).map(([h]) => h);
    const counts = Buffer.alloc(12);
    counts.writeUInt32LE(rows.length, 4);
    parts.push(
      Buffer.from(p + "\0"),
      counts.subarray(0, 8),
      Buffer.from(rows.join(""), "hex"),
      counts.subarray(8),
    );
  }
  const buffer = Buffer.concat(parts);
  save("hundred/" + id + ".bin", buffer);
  sizes[id] = {
    keys: index.size,
    shared: [...index.values()].filter((v) => v.length > 1).length,
    bytes: buffer.length,
    gzip: gzipSync(buffer, { level: 9 }).length,
  };
}
const policies = [
  "naive",
  "owned",
  "compact",
  "one",
  "four",
  "hybrid",
  "smallHybrid",
];
const samples = data
  .flatMap(({ p, samples }) =>
    samples.filter((x) => x.group !== "train").map((x) => ({ ...x, p })),
  )
  .concat(get(dir + "mixed.json"));
const extract = await wasm(),
  scan = await engine(
    read("native/engine.wasm"),
    read("hundred/owned.bin"),
    [],
  );
for (const app of get("hundred/corpus.json")) {
  const chunks = app.assets.map((x) =>
    read("generated/oss/verified/" + x.hash + ".js", "utf8"),
  );
  samples.push({
    group: "external",
    p: app.name,
    truth: Object.keys(app.sources),
    hashes: extract(chunks, true).functions,
    shapes: scan(chunks).shapes,
    tool: "published or Vite",
  });
}
const rows = [];
for (const { group, p, truth, tool, hashes, shapes, imports } of samples) {
  const votes = {};
  for (const [id, index] of Object.entries(maps)) {
    const c = {};
    for (const h of new Set(hashes))
      for (const n of index.get(h) ?? []) c[n] = (c[n] ?? 0) + 1;
    votes[id] = c;
  }
  const hits = {};
  for (const key of policies) {
    const counts =
      votes[key] ?? (key === "smallHybrid" ? votes.compact : votes.owned);
    const threshold = key === "one" ? 1 : key === "four" ? 4 : 2;
    hits[key] = Object.keys(counts).filter((n) => counts[n] >= threshold);
    if (["hybrid", "smallHybrid"].includes(key))
      hits[key] = [
        ...new Set([...hits[key], ...shapes.map((s) => aliases[s])]),
      ];
  }
  rows.push({ group, p, tool, imports, truth, hits, votes });
}
function score(set, k) {
  const expected = set.flatMap((x) => x.truth).length;
  const fp = set.flatMap((x) =>
    x.hits[k].filter((n) => !x.truth.includes(n)),
  ).length;
  const tp = set.flatMap((x) =>
    x.hits[k].filter((n) => x.truth.includes(n)),
  ).length;
  const direct = set.filter((x) => x.hits[k].includes(x.p)).length;
  return { direct, tp, expected, fp, negative: 100 * set.length - expected };
}
const summary = {};
for (const g of ["current", "older", "mixed", "external"]) {
  const set = rows.filter((x) => x.group === g);
  summary[g] = Object.fromEntries(policies.map((k) => [k, score(set, k)]));
  console.log(g, summary[g]);
}
for (const [p, r] of Object.entries(registry)) {
  const set = rows.filter((x) => x.p === p && x.group === "older");
  r.olderHits = set.filter((x) => x.hits.hybrid.includes(p)).length;
  r.emitted = set.filter((x) => x.truth.includes(p)).length;
  r.route = !r.owned
    ? "inspect re-exports"
    : r.olderHits === 3
      ? "portable"
      : r.olderHits
        ? "toolchain-sensitive"
        : "inspect API coverage";
}
console.log(sizes);
save("hundred/results.json", JSON.stringify({ summary, sizes, rows }, null, 2));
save("hundred/registry.json", JSON.stringify(registry, null, 2));
