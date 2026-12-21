import { definitions } from "./definitions.mjs";
import { es, code } from "../hundred/reference.mjs";
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { resolve } from "node:path";
import { engine } from "../native/engine.mjs";
import { minify } from "terser";
const before = JSON.parse(read("hundred/registry.json")),
  versions = JSON.parse(read("catalog/holdout/package.json")).dependencies;
const scans = {};
for (const [k, path] of Object.entries({
  before: "hundred/owned.bin",
  after: "catalog/catalog.bin",
}))
  scans[k] = await engine(read("native/engine.wasm"), read(path), []);
const rows = [];
for (const { id, test } of definitions) {
  const row = { id, version: versions[id] };
  rows.push(row);
  try {
    if (before[id].versions.includes(row.version))
      throw Error("no new release");
    const { js, truth } = await es(
      resolve("catalog/holdout"),
      code(id, test),
      false,
    );
    const result = await minify(js, {
      ecma: 2022,
      compress: true,
      mangle: true,
    });
    row.truth = truth;
    for (const [k, scan] of Object.entries(scans)) {
      const { hits } = scan([result.code]);
      row[k] = [
        ...new Set(
          hits.map((n) => definitions.find((d) => d.shape === n)?.id ?? n),
        ),
      ];
    }
  } catch (e) {
    row.error = e.message.slice(0, 200);
    console.log(id, row.error);
  }
}
save("catalog/holdout.json", JSON.stringify(rows, null, 2));
const ok = rows.filter((x) => !x.error);
for (const key of Object.keys(scans))
  console.log(
    key,
    ok.length,
    ok.filter((r) => r[key].includes(r.id)).length,
    ok.flatMap((r) =>
      r[key].filter(
        (n) =>
          !n.startsWith("family:") &&
          !n.startsWith("runtime:") &&
          !r.truth.includes(n),
      ),
    ),
  );
