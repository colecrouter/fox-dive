import { readFileSync } from "node:fs";
import { engine } from "@fox-dive/parser";
import { inspect, products } from "@fox-dive/engine";
import { loadCatalog } from "../../../tools/catalog/source.mts";
import assert from "node:assert/strict";
const read = (path) => readFileSync("dist/development/" + path);
const scan = await engine(
  read("engine.wasm"),
  read("catalog.bin"),
  JSON.parse(read("signals.json")),
);
const { entries } = loadCatalog();
const packages = entries.filter((d) => d.package);
const dir = "labs/generated/quality/";
const rows = JSON.parse(readFileSync(dir + "inputs.json"));
assert.equal(rows.filter((r) => r.test === r.api).length, packages.length * 6);
for (const row of rows) {
  const files = [{ code: readFileSync(dir + row.file, "utf8") }];
  const hits = inspect(scan, files);
  assert(!files[0].error, row.file);
  const strong = (f) => ["Probable", "Confirmed match"].includes(f.level);
  row.weak = hits.filter((f) => !strong(f)).map((f) => f.name);
  row.raw = hits.filter(strong).map((f) => f.id);
  row.products = products(hits)
    .filter(strong)
    .map((f) => f.id);
}
const table = packages.map((d) => {
  const cases = rows.filter((r) => r.pkg === d.package);
  assert([6, 12].includes(cases.length), d.id);
  const product = d.componentOf ?? d.id;

  const hit = (r) => r.products.includes(product);
  const raw = (r) => r.raw.includes(d.id);
  const emitted = (r) => r.truth.includes(d.package);
  const possible = rows.filter((r) => r.pkg !== d.package && raw(r) && !emitted(r));
  return {
    id: d.id,
    product,
    only: !d.checks.length && !d.structuralReason,
    apis: [...new Set(cases.map((r) => r.api))],
    n: cases.length,
    weak: [...new Set(cases.flatMap((r) => r.weak))],
    versions: [...new Set(cases.map((r) => r.version))],
    retained: cases.filter(emitted).length,
    raw: cases.filter(raw).length,
    hits: cases.filter(hit).length,
    results: cases.map((r) => (hit(r) ? "+" : emitted(r) ? "-" : "?")).join(""),
    unexpected: [...new Set(possible.map((r) => r.pkg))],
    secondary: [...new Set(cases.flatMap((r) => r.products.filter((id) => id !== product)))],
  };
});
console.log(JSON.stringify(table, null, 2));
