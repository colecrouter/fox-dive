import assert from "node:assert/strict";
import { existsSync, readFileSync as read } from "node:fs";
import { createHash } from "node:crypto";
import * as production from "../../../packages/technologies/dist/production.mjs";
import { score, signature, summary } from "../../../tools/evaluation/score.mts";
import { entryDir } from "../../../tools/catalog/source.mts";
const bytes = read(new URL("./blind.json", import.meta.url));
const hash = createHash("sha256").update(bytes).digest("hex");
assert.equal(hash, "b8c8932709477e8f4582e3b8df0576ee1d0ba84960e48ebab1da48e7a1ac2a41");
const cases = JSON.parse(bytes);
const known = new Set();
const load = (path) => JSON.parse(read(path));
for (const id of new Set(cases.map((c) => c.id))) {
  const dir = entryDir(id);
  if (existsSync(dir + "/evaluation.json"))
    for (const row of load(dir + "/evaluation.json"))
      if (row.html !== undefined) known.add(signature({ ...row, id }));
  const { positive, negative } = load(dir + "/fixtures.json");
  for (const html of [...positive, ...negative])
    if (typeof html === "string") known.add(signature({ id, html }));
}
for (const group of ["services", "libraries", "ui"])
  for (const { id, positive, negative } of load("labs/pilot/blind/" + group + ".json"))
    for (const html of [...positive, ...negative]) known.add(signature({ id, html }));
const skipped = [],
  rows = [];
for (const input of cases) {
  const key = signature(input);
  if (known.has(key)) {
    skipped.push(input.pattern);
    continue;
  }
  known.add(key);
  const { id, pattern, expected, matched, level, other, issue } = score(input, production);
  rows.push({ id, pattern, expected, matched, level, other, issue });
}
console.log(
  JSON.stringify(
    { version: production.version, hash, skipped, summary: summary(rows), rows },
    null,
    2,
  ),
);
