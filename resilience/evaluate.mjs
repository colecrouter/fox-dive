import { readFileSync as read, writeFileSync as save } from "node:fs";
import { cases, wasm } from "../pipeline/engines.mjs";
import { store } from "./store.mjs";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
const json = (p) => JSON.parse(read(p)),
  scale = (p) => json("generated/scale/" + p);
const root = scale("original.db"),
  more = scale("both.db"),
  names = Object.keys(root);
const ownedOnly = process.argv.includes("--owned-only");
const owners = ownedOnly ? json("generated/ownership/owners.json") : null;
const engine = await wasm();
const prior = json("lab/results.json"),
  { samples, wider } = scale("cases.json");
const data = [];
function add(group, id, truth, chunks) {
  const features = new Set(engine(chunks, true).functions);
  const start = performance.now();
  const scope = !ownedOnly && chunks.some(store);
  data.push({
    group,
    id,
    truth,
    features,
    scope,
    scopeMs: performance.now() - start,
  });
}
for (const { app, tool, chunks } of cases)
  add(
    "prior",
    app + "-" + tool,
    prior
      .filter((x) => x.id === app && x.tool === tool && x.truth)
      .map((x) => x.name),
    chunks,
  );
for (const s of samples)
  add(
    s.i === 5 ? "fresh" : "training",
    s.p + "-" + s.tool,
    [s.name],
    [read("generated/scale/" + s.p + "-" + s.tool + ".js", "utf8")],
  );
const manifest = json("generated/manifest.json");
for (const { id, truth } of manifest.fixtures.filter((x) => !x.truth.length))
  for (const t of manifest.tools)
    add("negatives", id + "-" + t, truth, [
      read("generated/" + id + "-" + t + ".js", "utf8"),
    ]);
const train = data.filter((r) => r.group === "prior" || r.group === "training");
const controls = new Set(
  wider.flatMap((n) => scale("extra-" + n + ".json").functions),
);
const methods = { full: {}, stable: {}, greedy: {}, balanced: {} };
const details = {};
for (const n of names) {
  const versions = [n, n.toLowerCase() + 1, n.toLowerCase() + 3].map(
    (k) =>
      new Set([
        ...scale(k + ".json").functions,
        ...scale(k + ".swc.json").functions,
      ]),
  );
  const support = (h) => versions.reduce((s, v) => s + Number(v.has(h)), 0);
  const positives = train.filter((x) => x.truth.includes(n));
  const negatives = new Set(controls);
  for (const x of train)
    if (!x.truth.includes(n) && !(n === "RxJS" && x.id.startsWith("angular")))
      for (const h of x.features) negatives.add(h);
  const original = new Set(root[n].functions);
  const expanded = new Set(
    ["Svelte", "RxJS", "Toolkit"].includes(n) ? more[n].functions : [],
  );
  if (ownedOnly) {
    for (const pool of [original, expanded]) {
      for (const h of pool) {
        const sources = owners[n][h];
        if (sources?.length !== 1 || sources[0] !== n) pool.delete(h);
      }
    }
  }
  const union = original.union(expanded);
  const stable = new Set(
    [...union].filter((h) => support(h) >= 2 && !negatives.has(h)),
  );
  // Aim for redundant evidence in each positive, stopping when no
  // further distinct hash helps any example below the requested count.
  function select(pool, target) {
    const cover = [...pool]
      .filter((h) => !negatives.has(h))
      .map((h) => ({
        h,
        support: support(h),
        matches: positives.flatMap((x, i) => (x.features.has(h) ? [i] : [])),
      }))
      .filter((r) => r.matches.length);
    const needs = positives.map(() => target),
      chosen = new Set();
    while (true) {
      let best,
        score = 0;
      for (const row of cover) {
        if (chosen.has(row.h)) continue;
        const gain = row.matches.filter((i) => needs[i] > 0).length;
        if (!gain) continue;
        const value = gain * 10 + row.support;
        if (value > score || (value === score && row.h < best.h)) {
          best = row;
          score = value;
        }
      }
      if (!best) break;
      chosen.add(best.h);
      for (const i of best.matches) needs[i]--;
    }
    return chosen;
  }
  const greedy = [select(original, 6), select(expanded, 12)];
  methods.full[n] = [original, expanded];
  methods.stable[n] = [
    original.intersection(stable),
    expanded.intersection(stable),
  ];
  methods.greedy[n] = greedy;
  methods.balanced[n] = greedy.map((set, i) => set.union(methods.stable[n][i]));
  details[n] = {
    total: union.size,
    stable: stable.size,
    greedy: greedy[0].union(greedy[1]).size,
    blocked: union.intersection(negatives).size,
  };
}
const sizes = {};
for (const [method, db] of Object.entries(methods)) {
  const parts = [];
  for (const [name, [a, b]] of Object.entries(db)) {
    parts.push(Buffer.from(name + "\0"));
    for (const group of [a.intersection(b), a.difference(b), b.difference(a)]) {
      const count = Buffer.alloc(4);
      count.writeUInt32LE(group.size);
      parts.push(count, Buffer.from([...group].sort().join(""), "hex"));
    }
  }
  const packed = Buffer.concat(parts);
  sizes[method] = gzipSync(packed, { level: 9 }).length;
  if (!ownedOnly) save("resilience/" + method + ".bin", packed);
  else if (method === "greedy") save("ownership/reselected.bin", packed);
}
console.log("frozen", sizes);
if (ownedOnly) process.exit(0);
for (const { name, assets, sources } of json("resilience/corpus.json")) {
  const chunks = assets.map((x) =>
    read("generated/oss/verified/" + x.hash + ".js", "utf8"),
  );
  console.log("scanning", name);
  add("external", name, Object.keys(sources), chunks);
}
const rows = [];
for (const { group, id, truth, features, scope, scopeMs } of data) {
  for (const n of names) {
    if (n === "RxJS" && id.startsWith("angular")) continue;
    const r = { group, id, name: n, truth: truth.includes(n) };
    for (const [method, db] of Object.entries(methods)) {
      const [a, b] = db[n].map((set) => set.intersection(features).size);
      r[method] = a >= 2 || b >= 8;
      if (method === "full") Object.assign(r, { a, b });
      r[method + "Scope"] = r[method] || (n === "Zustand" && scope);
    }
    if (n === "Zustand") Object.assign(r, { scope, scopeMs });
    rows.push(r);
  }
}
const summary = {};
for (const group of new Set(rows.map((x) => x.group))) {
  const subset = rows.filter((x) => x.group === group);
  summary[group] = {};
  for (const method of Object.keys(methods).flatMap((m) => [m, m + "Scope"])) {
    const tp = subset.filter((x) => x.truth && x[method]).length,
      fp = subset.filter((x) => !x.truth && x[method]).length,
      n = subset.filter((x) => x.truth).length;
    summary[group][method] = { tp, n, fp, neg: subset.length - n };
  }
}
console.log(summary);
console.log(
  rows
    .filter((x) => x.group === "external" && (x.fullScope || x.truth))
    .map((x) => [
      x.id,
      x.name,
      x.truth,
      x.a,
      x.b,
      x.scope,
      x.stable,
      x.greedy,
      x.balanced,
    ]),
);
assert.equal(summary.fresh.full.tp, 30);
assert.equal(summary.training.full.tp, 88);
save(
  "resilience/results.json",
  JSON.stringify({ sizes, details, summary, rows }, null, 2),
);
