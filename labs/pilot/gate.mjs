import { loadCatalog } from "../../tools/catalog/source.mjs";
import { digest } from "./suite.mjs";
import { createHash } from "node:crypto";
import { compile } from "../../tools/catalog/compile.mjs";
import { readFileSync } from "node:fs";
import { version } from "@fox-dive/technologies/generated";
const read = (file) => JSON.parse(readFileSync(file));
const { summary: r } = read("../generated/pilot/results.json");
const audit = read("../generated/pilot/audit.json");
const { summary: h } = read("../generated/pilot/holdout.json");
const freeze = read("freeze.json");
const { thresholds } = freeze;
const recall = h.hits / h.positives;
const precision = h.confirmed ? (h.confirmed - h.wrongConfirmed) / h.confirmed : 0;
// Illustrative Wilson bound. Related variants are correlated, so this
// cannot authorize release without an independent review.
const n = h.confirmed,
  z = 1.96;
const lower = n
  ? (precision +
      (z * z) / (2 * n) -
      z * Math.sqrt((precision * (1 - precision) + (z * z) / (4 * n)) / n)) /
    (1 + (z * z) / n)
  : 0;
const catalog = loadCatalog();

const sourceVersion = createHash("sha256")
  .update(JSON.stringify(compile(catalog.entries)))
  .digest("hex")
  .slice(0, 16);
const gates = {
  frozen:
    sourceVersion === version &&
    version === freeze.cdnReplayVersion &&
    h.version === version &&
    digest === h.digest &&
    digest === freeze.digest &&
    r.version === version &&
    audit.version === version,
  cohort: r.pilot === 50 && audit.entries === 50,
  coverage: h.covered === r.pilot,
  recall: recall >= thresholds.recall,
  precisionEvidence: lower >= thresholds.precision,
  timing: r.change < thresholds.slowdown,
  regressions:
    r.matched === r.targets && !r.unexpected.length && !r.lost.length && !audit.changes.length,
};
console.log({ recall, precision, confirmedLowerBound: lower, gates });
if (!Object.values(gates).every(Boolean)) process.exitCode = 1;
