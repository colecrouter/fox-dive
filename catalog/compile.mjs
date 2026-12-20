import { definitions, background } from "./definitions.mjs";
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { resolve } from "node:path";
import { minify } from "@swc/core";
import { TraceMap } from "@jridgewell/trace-mapping";
import { reference, es, code } from "../hundred/reference.mjs";
import { wasm } from "../pipeline/engines.mjs";
const run = await wasm(),
  negative = new Set(),
  families = {},
  pool = {},
  seen = new Map();
const cache = new Map();
function load(d) {
  if (!cache.has(d.id))
    cache.set(
      d.id,
      JSON.parse(read("generated/hundred/" + d.id.replace("/", "_") + ".json")),
    );
  return cache.get(d.id);
}
async function build(p, dir = "catalog/inputs") {
  const refs = {},
    all = new Set();
  for (const min of [true, false]) {
    const { js, map } = await es(resolve(dir), code(p, "*"), min, true);
    function add(text, m, parent) {
      reference(text, m, parent, refs);
      for (const h of run([text], true).functions) all.add(h);
    }
    add(js, map, null);
    if (!min) {
      const r = await minify(js, {
        compress: true,
        mangle: true,
        ecma: 2022,
        sourceMap: true,
      });
      add(r.code, new TraceMap(r.map), map);
    }
  }
  return {
    all,
    owned: new Set(
      Object.keys(refs).filter(
        (h) => refs[h].size === 1 && refs[h].has(p.split("/")[0]),
      ),
    ),
  };
}
for (const p of background) {
  const { all } = await build(p);
  for (const h of all) negative.add(h);
}
for (const d of definitions) {
  const { refs } = load(d);
  const set = (pool[d.id] = new Set());
  for (const [h, owners] of Object.entries(refs)) {
    if (!seen.has(h)) seen.set(h, new Set());
    for (const p of owners) seen.get(h).add(p);
    if (owners.includes(d.id)) set.add(h);
  }
  for (const p of [...(d.references ?? []), ...(d.current ?? [])]) {
    const { owned } = await build(
      p,
      d.current?.includes(p) ? "hundred/current" : "catalog/inputs",
    );
    for (const h of owned) {
      set.add(h);
      if (!seen.has(h)) seen.set(h, new Set());
      seen.get(h).add(d.id);
    }
  }
  if (d.siblings) {
    const shared = (families[d.family] = new Set());
    for (const p of d.siblings) {
      const { all } = await build(p);
      for (const h of all) if (set.has(h)) shared.add(h);
    }
  }
  console.log(d.id, set.size);
}
const out = {},
  registry = {};
for (const d of definitions) {
  const blocked = new Set(negative);
  for (const other of definitions)
    for (const s of load(other).samples)
      if (s.group === "train" && !s.truth.includes(d.id))
        for (const h of s.hashes) blocked.add(h);
  const keep = (h) => seen.get(h)?.size === 1 && !blocked.has(h);
  const specific = [...pool[d.id]].filter(
    (h) => keep(h) && !families[d.family]?.has(h),
  );
  if (d.familyOnly) for (const h of specific) families[d.family].add(h);
  out[d.id] = d.familyOnly ? [] : specific;
  registry[d.id] = { ...d, hashes: out[d.id].length };
}
for (const d of definitions) {
  if (!d.runtime || d.runtime === "@solidjs/signals" || registry[d.runtime])
    continue;
  const children =
    d.runtime === "framer-motion"
      ? ["motion-dom", "motion-utils", d.runtime]
      : [d.runtime];
  for (const child of children) {
    out["runtime:" + child] = Object.keys(load(d).refs).filter(
      (h) =>
        seen.get(h)?.size === 1 && seen.get(h).has(child) && !negative.has(h),
    );
  }
}
for (const [family, hashes] of Object.entries(families))
  out["family:" + family] = [...hashes].filter((h) => !negative.has(h));
save("catalog/registry.json", JSON.stringify(registry, null, 2));
save("generated/catalog/hashes.json", JSON.stringify(out));
