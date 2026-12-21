// Replay locally archived, hash-pinned OSS distributions. Source maps are
// supporting evidence only. They can omit bundled deps and include dead code.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { engine } from "@fox-dive/parser";
import { inspect, products } from "@fox-dive/engine";
import { technologies } from "@fox-dive/technologies";
const read = (f) => readFileSync("dist/development/" + f);
const scan = await engine(
  read("engine.wasm"),
  read("catalog.bin"),
  JSON.parse(read("signals.json")),
);
const rows = [];
for (const { name, assets, sources } of JSON.parse(readFileSync("labs/hundred/corpus.json"))) {
  const files = assets.map(({ hash }) => {
    const bytes = readFileSync("labs/generated/oss/verified/" + hash + ".js");
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
    return { code: bytes.toString() };
  });
  const raw = inspect(scan, files);
  assert(!files.some((f) => f.error));
  const results = products(raw);
  rows.push({
    name,
    raw: raw.map((f) => f.name),
    products: results.map((f) => f.name),
    unconfirmed: results
      .filter((f) => !["Probable", "Confirmed match"].includes(f.level))
      .map((f) => f.name),
    review: raw
      .filter((f) => technologies[f.name]?.package && !sources[technologies[f.name].package])
      .map((f) => f.name),
  });
}
console.log(JSON.stringify(rows, null, 2));
