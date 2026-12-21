import { cases } from "../pipeline/engines.mjs";
import { readFileSync as read, writeFileSync as save } from "node:fs";
import assert from "node:assert/strict";
const dbs = JSON.parse(read("scale/results.json"));
const module = await WebAssembly.compile(read("pipeline/engine.wasm"));
const dir = "generated/scale/";
const enc = new TextEncoder(),
  dec = new TextDecoder();
const now = () => performance.now();
const median = (xs) => xs.toSorted((a, b) => a - b)[Math.floor(xs.length / 2)];
function copy(w, buf) {
  const p = w.reserve(buf.length);
  new Uint8Array(w.memory.buffer, p, buf.length).set(buf);
}
const ready = async (id) => {
  const db = read(dir + id + ".db"),
    load = [],
    pages = [];
  let w;
  for (let i = 0; i < 8; i++) {
    w = (await WebAssembly.instantiate(module, {})).exports;
    const before = w.memory.buffer.byteLength,
      t = now();
    copy(w, db);
    w.load(db.length);
    if (i) {
      load.push(now() - t);
      pages.push(w.memory.buffer.byteLength - before);
    }
  }
  function scan(chunks) {
    const start = now();
    w.reset();
    for (const s of chunks) {
      const cap = s.length * 3,
        p = w.reserve(cap);
      const { written } = enc.encodeInto(
        s,
        new Uint8Array(w.memory.buffer, p, cap),
      );
      if (w.chunk(written)) throw Error("parse failure");
    }
    const match = now(),
      len = w.finish(false);
    const rows = JSON.parse(
      dec.decode(new Uint8Array(w.memory.buffer, w.output(), len)),
    );
    const done = now();
    return { rows, ms: done - start, match: done - match };
  }
  return { load: median(load), growth: median(pages), scan };
};
const ids = Object.keys(dbs);
const engines = {};
for (const id of ids) {
  const e = (engines[id] = await ready(id));
  for (const r of dbs[id].scan) {
    const { rows } = e.scan([read(dir + r.p + "-" + r.tool + ".js", "utf8")]);
    assert.equal(rows.find((x) => x.name === r.name).f, r.matches);
  }
}
const selected = cases
  .toSorted((a, b) => a.bytes - b.bytes)
  .filter((_, i) => i % 8 === 7);
const timings = [];
for (let round = 0; round < 3; round++)
  for (const [i, c] of selected.entries())
    for (let j = 0; j < ids.length; j++) {
      const id = ids[(round + i + j) % ids.length];
      const { ms, match } = engines[id].scan(c.chunks);
      timings.push({ id, round, i, ms, match });
    }
const summary = {};
for (const id of ids) {
  const e = engines[id];
  const agg = (k) =>
    median(
      selected.map((_, i) =>
        median(
          timings.filter((t) => t.i === i && t.id === id).map((t) => t[k]),
        ),
      ),
    );
  summary[id] = {
    load: e.load,
    growth: e.growth,
    ms: agg("ms"),
    match: agg("match"),
  };
}
console.table(summary);
save(
  "scale/timing.json",
  JSON.stringify(
    { summary, selected: selected.map(({ chunks, ...r }) => r), timings },
    null,
    2,
  ),
);
