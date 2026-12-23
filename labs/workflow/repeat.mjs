// Compare a small second batch without promoting it into production.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { loadCatalog, loadEntry } from "../../tools/catalog/source.mts";
import { compile } from "../../tools/catalog/compile.mts";
import {
  score,
  summary,
  digest,
  signature,
} from "../../tools/evaluation/score.mts";
const dir = "labs/workflow/";
const read = (p) => JSON.parse(readFileSync(dir + p));
const { entries } = loadCatalog();
const ids = ["bootstrap", "element-plus", "maplibre-gl-js"];
const original = entries.map((d) =>
  ids.includes(d.id) ? loadEntry(dir + "pre-cdn/" + d.id) : d,
);
const candidate = entries.map((d) =>
  ids.includes(d.id) ? loadEntry(dir + "drafts/" + d.id) : d,
);
const rows = read("repeat.json");
const previous = new Set(
  [...read("baseline.json"), ...read("holdout.json")].map(signature),
);
for (const id of ids) {
  const { positive, negative } = read("drafts/" + id + "/fixtures.json");
  for (const html of [...positive, ...negative])
    previous.add(signature({ id, html }));
  for (const r of read("drafts/" + id + "/evaluation.json"))
    previous.add(signature({ ...r, id }));
}
assert.equal(new Set(rows.map(signature)).size, rows.length);
const kept = rows.filter((r) => !previous.has(signature(r)));
function run(input) {
  const c = compile(input);
  const results = kept.map((r) => score(r, c));
  return {
    version: digest(c),
    summary: summary(results),
    byId: Object.fromEntries(
      ids.map((id) => [id, summary(results.filter((r) => r.id === id))]),
    ),
    rows: results.map(
      ({ id, pattern, expected, environment, level, issue, other }) => ({
        id,
        pattern,
        expected,
        environment,
        level,
        issue,
        other,
      }),
    ),
  };
}
console.log(
  JSON.stringify(
    {
      corpus: digest(rows),
      excluded: rows.length - kept.length,
      original: run(original),
      draft: run(candidate),
      draftWithoutTiming: run(
        candidate.map((d) =>
          ids.includes(d.id)
            ? { ...d, checks: d.checks.filter((c) => c.tag !== "request") }
            : d,
        ),
      ),
      cdnOnly: run(entries),
    },
    null,
    2,
  ),
);
