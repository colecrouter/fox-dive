import { readFileSync as read, writeFileSync as save } from "node:fs";
import { engine } from "../../packages/parser/index.mjs";
import { inspect } from "../../packages/engine/index.mjs";
import { cases } from "../pipeline/engines.mjs";
import assert from "node:assert/strict";
const json = (f) => JSON.parse(read(f));
const run = await engine(
  read("../dist/extension-compact/engine.wasm"),
  read("../dist/extension-compact/db.bin"),
  json("../dist/extension-compact/signals.json"),
);
const old = json("ownership/results.json").rows;
const reference = json("native/results.json");
let count = 0;
function scan(group, id, chunks) {
  const expected = reference.find((r) => r.group === group && r.id === id);
  const scripts = chunks.map((code) => ({ code }));
  const found = inspect(run, scripts);
  assert(!scripts.some((s) => s.error));
  assert.deepEqual(
    found.map((x) => x.name).sort(),
    [
      ...expected.hits,
      ...(expected.signals ? ["@solidjs/signals"] : []),
      ...(expected.solidReview ? ["Solid"] : []),
    ].sort(),
    id,
  );
  count++;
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
assert.equal(count, 330);
console.log(count, "extension scans agree with the original engine");
