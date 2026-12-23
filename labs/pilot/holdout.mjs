import { entryDir } from "../../tools/catalog/source.mts";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { digest, suites } from "./suite.mjs";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { inspect } from "@fox-dive/engine";
import {
  plan,
  version,
  rules,
  technologies,
} from "@fox-dive/technologies/generated";
const json = (file) => JSON.parse(readFileSync(file));
const freeze = json("freeze.json");
assert.equal(
  version,
  freeze.cdnReplayVersion,
  "Review a new replay version before reusing these cases",
);
const pilot = rules
  .map((r) => technologies[r.name])
  .map((d) => d.id)
  .filter((id) => !json("baseline.json").includes(id))
  .sort();
assert.deepEqual(suites.map((s) => s.id).sort(), pilot);
assert.equal(digest, freeze.digest);
const rows = [];
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.route("**/*", (r) => r.abort());
  // Only the collector is executable. Pass markup as data into an inert document.
  await page.addScriptTag({
    content: "globalThis.collect=" + discover.toString(),
  });
  await page.evaluate((input) => {
    globalThis.plan = input;
  }, plan);
  for (const { id, source, positive, negative } of suites) {
    assert(
      [source].flat().length &&
        [source].flat().every((s) => /^https?:\/\//.test(s)),
      id + " needs provenance",
    );
    assert(
      positive.length >= freeze.requiredPatterns && negative.length >= 1,
      id + " needs distinct examples",
    );
    const fixtures = json(entryDir(id) + "/fixtures.json");
    const known = new Set(
      [...fixtures.positive, ...fixtures.negative]
        .filter((x) => typeof x === "string")
        .map((s) => s.trim()),
    );
    const seen = new Set();
    for (const [expected, examples] of [
      [true, positive],
      [false, negative],
    ]) {
      for (const [index, html] of examples.entries()) {
        assert(
          typeof html === "string" && html.trim() && !seen.has(html.trim()),
          id + " duplicate or empty case",
        );
        seen.add(html.trim());
        const { signals, hasScript } = await page.evaluate((s) => {
          const doc = new DOMParser().parseFromString(s, "text/html");
          const base = doc.createElement("base");
          base.href = "https://fixture.invalid/";
          doc.head.prepend(base);
          const signals = collect(plan, doc, new URL(base.href), {
            getEntriesByType: () => [],
          }).page;
          return { signals, hasScript: doc.scripts.length > 0 };
        }, html);
        const findings = inspect(null, [], signals);
        const finding = findings.find((f) => f.id === id);
        const matched = ["Confirmed match", "Probable"].includes(
          finding?.level,
        );
        rows.push({
          id,
          expected,
          index,
          matched,
          hasScript,
          other: findings
            .filter((f) => pilot.includes(f.id) && f.id !== id)
            .map((f) => f.id),
          level: finding?.level ?? null,
          duplicate: known.has(html.trim()),
        });
      }
    }
  }
} finally {
  await browser.close();
}
const scored = rows.filter((r) => !r.duplicate);
const positives = scored.filter((r) => r.expected);
const hits = positives.filter((r) => r.matched);
const confirmed = scored.filter((r) => r.level === "Confirmed match");
const coverage = pilot.filter(
  (id) =>
    positives.filter((r) => r.id === id).length >= freeze.requiredPatterns &&
    scored.some((r) => r.id === id && !r.expected),
);
const summary = {
  version,
  digest,
  technologies: pilot.length,
  covered: coverage.length,
  excluded: rows.length - scored.length,
  positives: positives.length,
  hits: hits.length,
  negatives: scored.length - positives.length,
  confirmed: confirmed.length,
  wrongConfirmed: confirmed.filter((r) => !r.expected).length,
  falsePositives: scored.filter((r) => !r.expected && r.matched).length,
  missed: pilot.filter((id) =>
    positives.some((r) => r.id === id && !r.matched),
  ),
  incomplete: pilot.filter((id) => !coverage.includes(id)),
};
console.log(summary);
writeFileSync(
  "../generated/pilot/holdout.json",
  JSON.stringify({ summary, rows }, null, 2) + "\n",
);
