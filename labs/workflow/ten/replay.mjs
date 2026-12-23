// From the repository root. Only run with reviewed local application recipes.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compile } from "../../../tools/catalog/compile.mts";
import { loadCatalog } from "../../../tools/catalog/source.mts";
import assert from "node:assert/strict";
import { engine } from "@fox-dive/parser";
import { inspect } from "@fox-dive/engine";
import { prepare, render } from "../../../tools/evaluation/render.node.mts";
import { digest, summary } from "../../../tools/evaluation/score.mts";
const dir = fileURLToPath(new URL(".", import.meta.url));
const ids = JSON.parse(readFileSync(dir + "ids.json"));
const catalog = loadCatalog(process.env.FOX_CATALOG);
const compiled = compile(catalog.entries);
const full = process.argv.includes("--full");
const read = (file) => readFileSync("dist/assets/" + file);
const scan = full
  ? await engine(read("engine.wasm"), read("catalog.bin"), JSON.parse(read("signals.json")))
  : null;
if (full) assert(!process.env.FOX_CATALOG, "Full replay uses the current generated catalog");
const rows = [];
for (const id of ids) {
  const cases = await render([id], compiled, dir + "independent/" + id);
  if (full) {
    const recipes = JSON.parse(readFileSync(dir + "independent/" + id + "/browser.json"));
    for (const [i, row] of cases.entries()) {
      const { js, assets } = await prepare(recipes[i]);
      const files = js ? [{ code: assets.get(js)[1] }] : [];
      const hits = inspect(scan, files, Object.fromEntries(row.signals.map((key) => [key, true])));
      assert(!files[0]?.error);
      const target = hits.find((h) => h.id === id);
      row.level = target?.level ?? null;
      row.matched = ["Probable", "Confirmed match"].includes(row.level);
      row.issue = row.matched === row.expected ? null : row.matched ? "collision" : "unmatched";
      row.other = hits.filter((h) => h !== target).map((h) => h.name);
    }
  }
  rows.push(...cases);
}
console.log(
  JSON.stringify(
    {
      full,
      version: digest(compiled).slice(0, 16),
      browser: rows[0].browser,
      summary: summary(rows),
      rows: rows.map(({ id, pattern, expected, signature, level, other, issue, source }) => ({
        id,
        pattern,
        expected,
        signature,
        level,
        other,
        issue,
        source,
      })),
    },
    null,
    2,
  ),
);
