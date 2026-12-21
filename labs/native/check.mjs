import { readFileSync as read, writeFileSync as save } from "node:fs";
import { engine } from "./engine.mjs";
import { cases } from "../pipeline/engines.mjs";
import assert from "node:assert/strict";
const json = (f) => JSON.parse(read(f));
const signals = json("native/signals.json");
const run = await engine(
  read("native/engine.wasm"),
  read("ownership/reselected.bin"),
  signals,
);
const { rows: old, timing } = json("ownership/results.json"),
  out = [];
function scan(group, id, chunks) {
  const t = run(chunks),
    saved = old.filter((x) => x.group === group && x.id === id);
  const previous = timing.find((r) => r.group === group && r.id === id);
  const diff = previous.shapes
    .filter((n) => !t.shapes.includes(n))
    .concat(
      t.shapes.filter((n) => n !== "Toolkit" && !previous.shapes.includes(n)),
    );
  assert.deepEqual(diff, [], id);
  for (const r of saved) {
    const recovered =
      r.name === "Toolkit" && /^toolkit[45]-(SWC|Vite)$/.test(id);
    assert.equal(
      t.hits.includes(r.name),
      r.reselectedAll || recovered,
      id + " " + r.name,
    );
  }
  if (t.signalCount >= 3 || saved.some((x) => x.truth && x.name === "Solid"))
    console.log("SIGNAL", id, t.signalCount, t.hits);
  out.push({ group, id, ...t, diff });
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
assert.equal(out.length, 330);
assert.equal(out.filter((x) => x.signals).length, 16);
for (const r of out.filter((x) => x.signals)) {
  assert.match(
    r.id,
    /^(inventory-|reactive-|signals-|solid0-|@solidjs\/signals@)/,
  );
  assert(!r.hits.includes("Solid"));
}
save("native/results.json", JSON.stringify(out, null, 2));
assert.equal(out.filter((r) => r.solidReview).length, 7);
for (const r of out.filter((r) => r.solidReview))
  assert.match(r.id, /^(inventory-|solid0-)/);
