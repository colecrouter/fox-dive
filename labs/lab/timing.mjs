// Run from the project root after npm run apps. Time only in-memory analysis.
import { readFileSync as read, writeFileSync } from "node:fs";
import { reference, merge, detect } from "./detect.mjs";
import { parse } from "acorn";
import { extractTree } from "./extract.mjs";
import assert from "node:assert/strict";
const db = await reference();
const rows = JSON.parse(read("lab/results.json"));
const samples = [];
for (const r of rows.filter((x) => x.name === "RxJS")) {
  const dir = "generated/apps/" + r.id + "/" + r.tool + "/";
  const code = JSON.parse(read(dir + "ok.json")).files.map((f) =>
    read(dir + f, "utf8"),
  );
  const start = performance.now();
  let parsing = 0;
  const parts = code.map((c) => {
    const before = performance.now();
    const tree = parse(c, { ecmaVersion: "latest", sourceType: "module" });
    parsing += performance.now() - before;
    return extractTree(tree, true);
  });
  const middle = performance.now();
  const matches = detect(merge(parts), db);
  const end = performance.now();
  const expected = rows.filter((x) => x.id === r.id && x.tool === r.tool);
  assert.deepEqual(
    matches.map((x) => x.automatic),
    expected.map((x) => x.automatic),
  );
  samples.push({
    app: r.id,
    tool: r.tool,
    bytes: code.reduce((s, c) => s + Buffer.byteLength(c), 0),
    parsing,
    walkAndHash: middle - start - parsing,
    match: end - middle,
    total: end - start,
  });
}
const percentile = (k, p) =>
  samples.map((r) => r[k]).sort((a, b) => a - b)[
    Math.ceil(samples.length * p) - 1
  ];
for (const key of ["bytes", "parsing", "walkAndHash", "match", "total"])
  console.log(
    key,
    [0.5, 0.95, 1].map((p) => percentile(key, p)),
  );
console.log(samples.toSorted((a, b) => b.total - a.total).slice(0, 4));
writeFileSync("lab/timing.json", JSON.stringify(samples, null, 2));
