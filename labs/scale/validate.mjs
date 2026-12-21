import { readFileSync as read, writeFileSync as write } from "node:fs";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { cases, wasm } from "../pipeline/engines.mjs";
const get = (p) => JSON.parse(read(p));
const dir = "generated/scale/";
const base = get(dir + "original.db"),
  more = get(dir + "both.db");
const engine = await wasm(),
  names = Object.keys(base);
const { samples, wider } = get(dir + "cases.json");
assert.equal(samples.length, 132);
const prior = get("lab/results.json"),
  manifest = get("generated/manifest.json");
const rows = [];
function pack(selected) {
  const masks = new Map(),
    parts = [];
  for (const n of names) {
    const a = new Set(base[n].functions),
      b = new Set(selected.includes(n) ? more[n].functions : []);
    // Pack membership by grouping hashes shared between the two catalogs.
    parts.push(Buffer.from(n + "\0"));
    for (const group of [a.intersection(b), a.difference(b), b.difference(a)]) {
      const count = Buffer.alloc(4);
      count.writeUInt32LE(group.size);
      parts.push(count, Buffer.from([...group].join(""), "hex"));
    }
  }
  const packed = Buffer.concat(parts);
  let pos = 0;
  while (pos < packed.length) {
    const end = packed.indexOf(0, pos),
      name = packed.toString("utf8", pos, end);
    pos = end + 1;
    for (const mask of [3, 1, 2]) {
      const count = packed.readUInt32LE(pos);
      pos += 4;
      for (let i = 0; i < count; i++) {
        const key = packed.toString("hex", pos, pos + 12);
        pos += 12;
        if (!masks.has(key)) masks.set(key, []);
        masks.get(key).push([name, mask]);
      }
    }
  }
  assert.equal(pos, packed.length);
  return { packed, masks };
}
const { packed, masks } = pack(names);
const selected = ["RxJS", "Svelte", "Toolkit"];
const small = pack(selected);
write(dir + "tiered.bin", packed);
write("scale/selective.bin", small.packed);
function score(group, id, truth, features) {
  const hits = Object.fromEntries(names.map((n) => [n, [0, 0]]));
  for (const f of features.functions)
    for (const [n, mask] of masks.get(f) ?? []) {
      if (mask & 1) hits[n][0]++;
      if (mask & 2) hits[n][1]++;
    }
  const selectedHits = Object.fromEntries(names.map((n) => [n, [0, 0]]));
  for (const f of features.functions)
    for (const [n, mask] of small.masks.get(f) ?? []) {
      if (mask & 1) selectedHits[n][0]++;
      if (mask & 2) selectedHits[n][1]++;
    }
  for (const [name, [a, b]] of Object.entries(hits)) {
    if (
      (group === "initial" || group === "fresh") &&
      id.startsWith("angular") &&
      name === "RxJS"
    )
      continue;
    const [c, d] = selectedHits[name];
    assert.equal(c, a);
    assert.equal(d, selected.includes(name) ? b : 0);
    rows.push({
      group,
      id,
      name,
      truth: truth.includes(name),
      a,
      b,
      base: a >= 2,
      expanded: b >= 2,
      tiered: a >= 2 || b >= 8,
      selective: c >= 2 || d >= 8,
    });
  }
}
for (const s of samples)
  score(
    s.i === 5 ? "fresh" : "initial",
    s.p + "-" + s.tool,
    [s.name],
    engine([read(dir + s.p + "-" + s.tool + ".js", "utf8")], true),
  );
for (const c of cases)
  score(
    "prior",
    c.app + "-" + c.tool,
    prior
      .filter((r) => r.id === c.app && r.tool === c.tool && r.truth)
      .map((r) => r.name),
    engine(c.chunks, true),
  );
for (const p of wider)
  score("controls", p, [], get(dir + "extra-" + p + ".json"));
for (const c of manifest.fixtures.filter((x) => x.truth.length === 0))
  for (const tool of manifest.tools) {
    const id = c.id + "-" + tool;
    score(
      "smallControls",
      id,
      [],
      engine([read("generated/" + id + ".js", "utf8")], true),
    );
  }
const summary = {};
for (const group of new Set(rows.map((x) => x.group))) {
  const sub = rows.filter((x) => x.group === group);
  summary[group] = {};
  for (const k of ["base", "expanded", "tiered", "selective"]) {
    const tp = sub.filter((r) => r.truth && r[k]).length,
      fp = sub.filter((r) => !r.truth && r[k]).length,
      n = sub.filter((r) => r.truth).length;
    summary[group][k] = { tp, n, fp, neg: sub.length - n };
  }
}
const sizes = {
  selectiveRaw: small.packed.length,
  selectiveGzip: gzipSync(small.packed, { level: 9 }).length,
  raw: packed.length,
  gzip: gzipSync(packed, { level: 9 }).length,
};
console.log(summary, sizes);
console.log(
  "new misses",
  rows
    .filter((r) => r.group === "fresh" && r.truth && !r.tiered)
    .map((r) => [r.id, r.a, r.b]),
);
console.log(
  "false alarms",
  rows.filter((r) => r.tiered && !r.truth).map((r) => [r.id, r.name]),
);
write(
  "scale/validation.json",
  JSON.stringify(
    {
      sizes,
      summary,
      rows: rows.filter((r) => r.truth || r.expanded || r.base),
    },
    null,
    2,
  ),
);
