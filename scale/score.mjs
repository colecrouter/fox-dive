import { readFileSync as read, writeFileSync as write } from "node:fs";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { cases, wasm } from "../pipeline/engines.mjs";
const get = (f) => JSON.parse(read(f));
const dir = "generated/scale/";
const { samples, wider } = get(dir + "cases.json");
const names = Object.keys(get("scale/versions.json"));
const keys = ["functions", "strings", "properties"];
const baseline = get("pipeline/db.json");
const sorted = (db) =>
  Object.fromEntries(
    Object.entries(db).map(([n, d]) => [n, keys.map((k) => d[k].toSorted())]),
  );
const refs = {};
const raw = (name) => get(dir + name + ".json");
for (const name of names)
  refs[name] = [
    raw(name),
    raw(name.toLowerCase() + 1),
    raw(name.toLowerCase() + 3),
  ];
const extra = Object.fromEntries(wider.map((n) => [n, [raw("extra-" + n)]]));
const bg = ["helpers", "react", "redux", "signals"].map(raw);
function catalog(depth, width = 0, cap = Infinity, swc = false) {
  const selection = (n) => {
    const rows = refs[n].slice(0, depth);
    if (swc)
      rows.push(
        ...[n, n.toLowerCase() + 1, n.toLowerCase() + 3]
          .slice(0, depth)
          .map((k) => raw(k + ".swc")),
      );
    return rows;
  };
  const data = {
    ...Object.fromEntries(names.map((n) => [n, selection(n)])),
    ...Object.fromEntries(
      Object.entries(extra)
        .filter(([n]) => !["redux", "immer", "reselect"].includes(n))
        .slice(0, width),
    ),
  };
  const db = Object.fromEntries(Object.keys(data).map((n) => [n, {}]));
  for (const k of keys) {
    const owner = new Map();
    for (const row of swc
      ? [
          ...bg,
          ...["helpers", "react", "redux", "signals"].map((k) =>
            raw(k + ".swc"),
          ),
        ]
      : bg)
      for (const key of row[k]) owner.set(key, null);
    for (const [n, list] of Object.entries(data))
      for (const row of list)
        for (const key of row[k]) {
          if (!owner.has(key)) owner.set(key, n);
          else if (owner.get(key) !== n) owner.set(key, null);
        }
    for (const [n, list] of Object.entries(data)) {
      const counts = new Map();
      for (const row of list)
        for (const v of row[k])
          if (owner.get(v) === n) counts.set(v, (counts.get(v) ?? 0) + 1);
      const values = [...counts.keys()];
      db[n][k] =
        cap === Infinity
          ? values
          : values
              .sort((a, b) => counts.get(b) - counts.get(a) || (a < b ? -1 : 1))
              .slice(0, cap);
    }
  }
  return db;
}
const diff = [];
const root = catalog(1);
for (const n of names)
  for (const [i, k] of keys.entries()) {
    const x = new Set(root[n][k]),
      y = new Set(baseline[n][k]);
    if (x.symmetricDifference(y).size)
      diff.push([n, k, x.size, y.size, x.symmetricDifference(y).size]);
  }
console.log("baseline discrepancies", diff);
assert.deepEqual(sorted(root), sorted(baseline));
assert.equal(samples.length, 132);
const dbs = {
  original: baseline,
  plusOne: catalog(2),
  plusTwo: catalog(3),
  cap128: catalog(3, 0, 128),
  cap512: catalog(3, 0, 512),
  swc: catalog(1, 0, Infinity, true),
  both: catalog(3, 0, Infinity, true),
  wide: catalog(3, wider.length),
};
const observed = await wasm();
const inputs = samples
  .filter((r) => r.i !== 5)
  .map((row) => ({
    ...row,
    features: observed(
      [read(dir + row.p + "-" + row.tool + ".js", "utf8")],
      true,
    ),
  }));
const prior = get("lab/results.json");
const previous = cases.map(({ app, tool, chunks }) => ({
  app,
  tool,
  truth: prior
    .filter((r) => r.id === app && r.tool === tool && r.truth)
    .map((r) => r.name),
  features: observed(chunks, true),
}));
function test(db) {
  const index = new Map(
    names.flatMap((n) => db[n].functions.map((k) => [k, n])),
  );
  function score(obs) {
    const hits = Object.fromEntries(names.map((n) => [n, 0]));
    for (const f of obs.functions) {
      const n = index.get(f);
      if (n) hits[n]++;
    }
    return hits;
  }
  const scan = inputs.map(({ features, ...row }) => {
    const hits = score(features);
    return {
      ...row,
      matches: hits[row.name],
      hits,
      other: names.filter((n) => n !== row.name && hits[n] >= 2),
    };
  });
  const control = Object.entries(extra).flatMap(([id, [feature]]) =>
    Object.entries(score(feature))
      .filter(([, f]) => f >= 2)
      .map(([name, f]) => ({ id, name, f })),
  );
  const legacy = previous.flatMap(({ app, tool, truth, features }) =>
    Object.entries(score(features))
      .filter(([, f]) => f >= 2)
      .map(([name, f]) => ({
        app,
        tool,
        name,
        f,
        truth: truth.includes(name),
      })),
  );
  const byName = Object.fromEntries(
    names.map((n) => [
      n,
      scan.filter((x) => x.name === n && x.matches >= 2).length,
    ]),
  );
  const thresholds = [2, 3, 4, 5, 6, 8, 10].map((min) => ({
    min,
    held: scan.filter((x) => x.matches >= min).length,
    prior: legacy.filter((x) => x.truth && x.f >= min).length,
    cross: scan.reduce(
      (sum, x) =>
        sum +
        Object.entries(x.hits).filter(([n, v]) => x.name !== n && v >= min)
          .length,
      0,
    ),
    controls: control.filter((x) => x.f >= min).length,
    priorFP: legacy.filter((x) => !x.truth && x.f >= min).length,
  }));
  return {
    thresholds,
    priorErrors: legacy.filter((x) => !x.truth),
    tp: scan.filter((x) => x.matches >= 2).length,
    priorTP: legacy.filter((x) => x.truth).length,
    priorFP: legacy.filter((x) => !x.truth).length,
    controlFP: control.length,
    byName,
    control,
    other: scan.filter((x) => x.other.length),
    scan,
  };
}
const results = {};
for (const [id, db] of Object.entries(dbs)) {
  const buf = Buffer.from(JSON.stringify(db));
  write(dir + id + ".db", buf);
  // Separate size-only encoding for the two-function policy. Each group has
  // a UTF-8 label, zero delimiter, 32-bit count and 12 bytes per unique hash.
  const packed = Buffer.concat(
    Object.entries(db).flatMap(([name, row]) => {
      const count = Buffer.alloc(4);
      count.writeUInt32LE(row.functions.length);
      return [
        Buffer.from(name + "\0"),
        count,
        Buffer.from(row.functions.join(""), "hex"),
      ];
    }),
  );
  let pos = 0;
  for (const [name, row] of Object.entries(db)) {
    const end = packed.indexOf(0, pos);
    assert.equal(packed.toString("utf8", pos, end), name);
    const len = packed.readUInt32LE(end + 1);
    pos = end + 5;
    assert.equal(len, row.functions.length);
    for (const h of row.functions) {
      assert.equal(packed.toString("hex", pos, pos + 12), h);
      pos += 12;
    }
  }
  assert.equal(pos, packed.length);
  write(dir + id + ".hashes", packed);
  const stats = {
    packed: gzipSync(packed, { level: 9 }).length,
    libraries: Object.keys(db).length,
    bytes: buf.length,
    gzip: gzipSync(buf, { level: 9 }).length,
    hashes: Object.values(db).reduce((s, row) => s + row.functions.length, 0),
  };
  const { scan, control, other, ...rest } = test(db);
  results[id] = { ...stats, ...rest, scan, control, other };
  console.log(
    id,
    stats,
    rest,
    control.slice(0, 5),
    other.map((x) => x.name + "->" + x.other).slice(0, 5),
  );
}
assert.equal(results.original.priorTP, 108);
assert.equal(results.original.priorFP, 0);
write("scale/results.json", JSON.stringify(results, null, 2));
