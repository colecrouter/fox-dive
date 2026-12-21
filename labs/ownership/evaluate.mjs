import { readFileSync as read, writeFileSync as save } from "node:fs";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { cases, wasm } from "../pipeline/engines.mjs";
import { structure } from "./structure.mjs";
import { store } from "../resilience/store.mjs";
const json = (f) => JSON.parse(read(f)),
  owners = json("generated/ownership/owners.json");
const policies = {},
  stats = {};
for (const kind of ["full", "greedy", "reselected"]) {
  const db = read(
      (kind === "reselected" ? "ownership/" : "resilience/") + kind + ".bin",
    ),
    original = {},
    filtered = {},
    parts = [];
  stats[kind] = {};
  for (let pos = 0; pos < db.length;) {
    const end = db.indexOf(0, pos),
      name = db.toString("utf8", pos, end);
    parts.push(db.subarray(pos, end + 1));
    pos = end + 1;
    const before = (original[name] = [new Set(), new Set()]),
      after = (filtered[name] = [new Set(), new Set()]);
    const count = (stats[kind][name] = { total: 0, kept: 0, rejected: {} });
    for (const mask of [3, 1, 2]) {
      const n = db.readUInt32LE(pos);
      pos += 4;
      const hashes = [];
      for (let i = 0; i < n; i++) {
        const buf = db.subarray(pos, pos + 12),
          h = buf.toString("hex");
        pos += 12;
        const sources = owners[name][h] ?? ["unmapped"];
        const keep = sources.length === 1 && sources[0] === name;
        count.total++;
        if (keep) {
          count.kept++;
          hashes.push(buf);
        } else {
          const k = sources.join(",");
          count.rejected[k] = (count.rejected[k] ?? 0) + 1;
        }
        for (const j of [0, 1])
          if (mask & (1 << j)) {
            before[j].add(h);
            if (keep) after[j].add(h);
          }
      }
      const size = Buffer.alloc(4);
      size.writeUInt32LE(hashes.length);
      parts.push(size, ...hashes);
    }
  }
  policies[kind] = original;
  if (kind !== "reselected") policies[kind + "Owned"] = filtered;
  const packed = Buffer.concat(parts);
  if (kind === "reselected") assert.deepEqual(packed, db);
  else save("ownership/" + kind + ".bin", packed);
  stats[kind].gzip = gzipSync(packed, { level: 9 }).length;
}
const engine = await wasm(),
  rows = [],
  timing = [];
const old = json("resilience/results.json").rows;
function scan(group, id, chunks, expected) {
  const before = old.filter((x) => x.group === group && x.id === id);
  const features = new Set(engine(chunks, true).functions);
  const start = performance.now();
  const shapes = new Set(chunks.flatMap((c) => [...structure(c)]));
  const ms = performance.now() - start;
  if (
    before.length
      ? before.find((x) => x.name === "Zustand").scope
      : chunks.some(store)
  )
    shapes.add("Zustand");
  const known = new Set();
  for (const name of ["RxJS", "Effect"]) {
    const [a, b] = policies.reselected[name].map(
      (s) => s.intersection(features).size,
    );
    if (a >= 2 || b >= 8) known.add(name);
  }
  const fallbackStart = performance.now();
  const recovered = new Set(chunks.flatMap((c) => [...structure(c, known)]));
  const fallbackMs = performance.now() - fallbackStart;
  assert.deepEqual(
    recovered,
    shapes.difference(known).difference(new Set(["Zustand"])),
    id,
  );
  timing.push({
    group,
    id,
    ms,
    fallbackMs,
    recovered: [...recovered],
    shapes: [...shapes],
  });
  for (const name of Object.keys(policies.full)) {
    const prior = before.find((x) => x.name === name);
    if (!expected && !prior) continue;
    const r = {
      group,
      id,
      name,
      truth: prior?.truth ?? expected.includes(name),
      structure: shapes.has(name),
    };
    for (const [policy, db] of Object.entries(policies)) {
      const [a, b] = db[name].map((s) => s.intersection(features).size);
      r[policy] = a >= 2 || b >= 8;
      if (prior && Object.hasOwn(prior, policy))
        assert.equal(r[policy], prior[policy], id + " " + name);
      r[policy + "Z"] = r[policy] || (name === "Zustand" && r.structure);
      r[policy + "All"] = r[policy] || r.structure;
    }
    rows.push(r);
  }
}
for (const { app, tool, chunks } of cases)
  scan("prior", app + "-" + tool, chunks);
for (const x of json("generated/scale/cases.json").samples) {
  const id = x.p + "-" + x.tool;
  scan(x.i === 5 ? "fresh" : "training", id, [
    read("generated/scale/" + id + ".js", "utf8"),
  ]);
}
for (const r of old.filter(
  (r) => r.group === "negatives" && r.name === "Zustand",
))
  scan(r.group, r.id, [read("generated/" + r.id + ".js", "utf8")]);
for (const app of json("resilience/corpus.json"))
  scan(
    "external",
    app.name,
    app.assets.map((x) =>
      read("generated/oss/verified/" + x.hash + ".js", "utf8"),
    ),
  );
for (const r of json("ownership/corpus.json"))
  scan(
    r.kind,
    r.id,
    [read("generated/ownership/" + r.hash + ".js", "utf8")],
    Object.keys(r.evidence),
  );
const summary = {};
for (const g of new Set(rows.map((r) => r.group))) {
  const cases = rows.filter((r) => r.group === g);
  if (g === "unscored") {
    for (const r of cases) r.truth = null;
    continue;
  }
  const s = (summary[g] = {});
  for (const k of [
    "fullZ",
    "fullOwnedZ",
    "greedyZ",
    "greedyOwnedZ",
    "greedyOwnedAll",
    "fullOwnedAll",
    "reselectedZ",
    "reselectedAll",
    "structure",
  ]) {
    const subset =
      k === "structure"
        ? cases.filter((x) => ["Effect", "RxJS"].includes(x.name))
        : cases;
    s[k] = {
      tp: subset.filter((x) => x.truth && x[k]).length,
      n: subset.filter((x) => x.truth).length,
      fp: subset.filter((x) => !x.truth && x[k]).length,
      neg: subset.filter((x) => !x.truth).length,
    };
  }
}
console.log(summary);
console.table(
  rows
    .filter(
      (x) =>
        ["local", "published", "unscored"].includes(x.group) &&
        (x.truth || x.structure || x.full || x.greedy),
    )
    .map((x) => [
      x.id,
      x.name,
      x.truth,
      x.full,
      x.fullOwned,
      x.greedyOwned,
      x.structure,
    ]),
);
console.log(
  "lost",
  rows
    .filter((r) => r.truth && r.full && !r.fullOwned)
    .map((x) => [x.id, x.name]),
);
console.log(
  "extra",
  rows
    .filter((r) => r.truth && !r.greedyOwnedZ && r.greedyOwnedAll)
    .map((x) => [x.id, x.name]),
);
for (const c of json("resilience/collisions.json"))
  assert.deepEqual(owners.Svelte[c.hash], ["clsx"]);
assert.equal(timing.length, 330);
save(
  "ownership/results.json",
  JSON.stringify({ stats, summary, timing, rows }, null, 2),
);
