// Run after implementation is frozen. Do not use the holdout to choose rules.
import { execFileSync } from "node:child_process";
import {
  readFileSync,
  cpSync,
  rmSync,
  mkdtempSync,
  readdirSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
// Replay the original trial with its frozen entries even after the CDN migration.
const snapshot = mkdtempSync(join(tmpdir(), "fox-pre-cdn-"));
process.on("exit", () => rmSync(snapshot, { recursive: true, force: true }));
cpSync("catalog", snapshot, { recursive: true });
for (const id of readdirSync("labs/workflow/pre-cdn")) {
  const dir = join(snapshot, "technologies", id[0], id);
  rmSync(dir, { recursive: true, force: true });
  cpSync("labs/workflow/pre-cdn/" + id, dir, { recursive: true });
}
import assert from "node:assert/strict";
import { summary } from "../../tools/evaluation/score.mts";
const json = (p) => JSON.parse(readFileSync(p));
const run = (split) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ["tools/evaluation/index.mts", "trial", "--split", split, "--json"],
      { encoding: "utf8", env: { ...process.env, FOX_CATALOG: snapshot } },
    ),
  );
const before = json("labs/workflow/before.json");
const dev = run("development"),
  after = run("baseline"),
  fresh = run("holdout");
const freeze = json("labs/workflow/freeze.json");
assert.equal(fresh.version, freeze.version);
assert.equal(fresh.assets, freeze.assets);
assert.equal(fresh.corpus, freeze.holdout);
assert.equal(before.corpus, after.corpus);
assert.equal(dev.version, fresh.version);
assert.equal(after.version, fresh.version);
assert.equal(after.assets, fresh.assets);
const known = new Set([...dev.rows, ...after.rows].map((r) => r.signature));
const keep = fresh.rows.filter((r) => !known.has(r.signature));
const coverage = json("labs/workflow/cohort.json").filter((id) =>
  [true, false].every(
    (expected) =>
      new Set(
        keep
          .filter((r) => r.id === id && r.expected === expected)
          .map((r) => r.pattern),
      ).size >= 3,
  ),
);
const { thresholds } = json("labs/pilot/freeze.json");
const s = summary(keep);
const regression = before.rows.filter(
  (r, i) =>
    r.expected === r.matched &&
    after.rows[i].expected !== after.rows[i].matched,
);
const gates = {
  coverage: coverage.length === 12,
  recall: s.recall >= thresholds.recall,
  precision: s.lower95 >= thresholds.precision,
  baselineRegression: !regression.length,
};
const clean = (r) => ({
  version: r.version,
  assets: r.assets,
  corpus: r.corpus,
  summary: r.summary,
  rows: r.rows.map(
    ({ id, pattern, expected, level, issue, other, environment }) => ({
      id,
      pattern,
      expected,
      level,
      issue,
      other,
      environment,
    }),
  ),
});
console.log(
  JSON.stringify(
    {
      gates,
      thresholds,
      coverage,
      excluded: fresh.rows.length - keep.length,
      baselineReplay: clean(after),
      holdout: clean({ ...fresh, rows: keep, summary: s }),
    },
    null,
    2,
  ),
);
if (!Object.values(gates).every(Boolean)) process.exitCode = 1;
