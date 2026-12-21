import { readFileSync as read, writeFileSync as save } from "node:fs";
import assert from "node:assert/strict";
import { cases } from "../pipeline/engines.mjs";
import { store } from "./store.mjs";
const {
  instance: { exports: w },
} = await WebAssembly.instantiate(read("resilience/candidates.wasm"), {});
const enc = new TextEncoder(),
  dec = new TextDecoder();
const unpack = (len) =>
  JSON.parse(dec.decode(new Uint8Array(w.memory.buffer, w.output(), len)));
const db = read("resilience/greedy.bin");
const index = new Map();
for (let pos = 0; pos < db.length;) {
  const end = db.indexOf(0, pos),
    name = db.toString("utf8", pos, end);
  pos = end + 1;
  for (const mask of [3, 1, 2]) {
    const count = db.readUInt32LE(pos);
    pos += 4;
    for (let i = 0; i < count; i++) {
      const key = db.toString("hex", pos, pos + 12);
      pos += 12;
      if (!index.has(key)) index.set(key, []);
      index.get(key).push({ name, mask });
    }
  }
}
function run(chunks) {
  const start = performance.now();
  let scopeMs = 0,
    bytes = 0,
    scope = false;
  w.reset();
  for (const src of chunks) {
    const cap = src.length * 3,
      p = w.reserve(cap);
    const { written } = enc.encodeInto(
      src,
      new Uint8Array(w.memory.buffer, p, cap),
    );
    assert.equal(w.chunk(written), 0);
    const check = performance.now(),
      length = w.candidates();
    if (length && !scope)
      for (const [from, to] of unpack(length)) {
        assert(from <= to && to <= written);
        bytes += to - from;
        const text = dec.decode(
          new Uint8Array(w.memory.buffer, p + from, to - from),
        );
        try {
          scope = store("(" + text + ")");
        } catch (e) {
          if (!(e instanceof SyntaxError)) throw e;
          scope = store(src);
        }
        if (scope) break;
      }
    scopeMs += performance.now() - check;
  }
  const hashes = unpack(w.finish(true)).functions;
  const counts = {};
  for (const h of hashes)
    for (const { name, mask } of index.get(h) ?? []) {
      const c = (counts[name] ??= [0, 0]);
      if (mask & 1) c[0]++;
      if (mask & 2) c[1]++;
    }
  const hits = Object.keys(counts).filter(
    (k) => counts[k][0] >= 2 || counts[k][1] >= 8,
  );
  if (scope && !hits.includes("Zustand")) hits.push("Zustand");
  return {
    scope,
    scopeMs,
    bytes,
    hits: hits.sort(),
    ms: performance.now() - start,
  };
}
const json = (p) => JSON.parse(read(p));
const { rows } = json("resilience/results.json");
const all = cases.map((c) => ({
  id: c.app + "-" + c.tool,
  group: "prior",
  chunks: c.chunks,
}));
for (const x of json("generated/scale/cases.json").samples) {
  const id = x.p + "-" + x.tool;
  all.push({
    id,
    group: x.i === 5 ? "fresh" : "training",
    chunks: [read("generated/scale/" + id + ".js", "utf8")],
  });
}
for (const r of rows.filter(
  (x) => x.group === "negatives" && x.name === "Zustand",
))
  all.push({
    id: r.id,
    group: r.group,
    chunks: [read("generated/" + r.id + ".js", "utf8")],
  });
for (const app of json("resilience/corpus.json"))
  all.push({
    group: "external",
    id: app.name,
    chunks: app.assets.map((f) =>
      read("generated/oss/verified/" + f.hash + ".js", "utf8"),
    ),
  });
const output = [];
for (const c of all) {
  const saved = rows.filter((r) => r.group === c.group && r.id === c.id);
  const t = run(c.chunks);
  assert.equal(t.scope, saved.find((x) => x.name === "Zustand").scope, c.id);
  assert.deepEqual(
    t.hits.filter((h) => saved.some((x) => x.name === h)),
    saved
      .filter((x) => x.greedyScope)
      .map((x) => x.name)
      .sort(),
    c.id,
  );
  if (c.group === "external") {
    const times = [t, run(c.chunks), run(c.chunks)];
    for (const k of ["ms", "scopeMs"])
      t[k] = times.map((x) => x[k]).sort((a, b) => a - b)[1];
  }
  output.push({ id: c.id, group: c.group, ...t });
}
save("resilience/fast.json", JSON.stringify(output, null, 2));
console.table(output.filter((x) => x.group === "external"));
