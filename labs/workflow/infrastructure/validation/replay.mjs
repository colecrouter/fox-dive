// Run at the repository root after building the frozen production catalogue.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { responseFields, responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import { mergePage } from "@fox-dive/engine/rules";
import * as production from "../../../../packages/technologies/dist/production.mjs";
import { entryDir } from "../../../../tools/catalog/source.mjs";
import { score, signature, summary } from "../../../../tools/evaluation/score.mjs";

const local = (name) => new URL(name, import.meta.url);
const read = (file) => JSON.parse(readFileSync(file));
const sha = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const snapshot = read(local("snapshot.json"));
assert.equal(sha("packages/technologies/dist/production.mjs"), snapshot.production);
assert.equal(sha(local("blind.json")), snapshot.corpus);
const inputs = read(local("blind.json"));
const ids = snapshot.ids;
assert.deepEqual([...new Set(inputs.map((c) => c.id))].sort(), ids);
assert.equal(new Set(inputs.map((c) => c.pattern)).size, inputs.length);

// Ignore field order, case and padding for overlap checks. Include the target
// because one layered response can have separate labels for multiple products.
function identity({ id, html, responseHeaders = {}, requests, serverTiming }) {
  const pairs = Object.entries(responseHeaders)
    .map(([k, v]) => [k.toLowerCase(), v.trim().toLowerCase()])
    .sort(([a], [b]) => a.localeCompare(b));
  return signature({
    id, html, requests, serverTiming,
    responseHeaders: pairs.length ? Object.fromEntries(pairs) : undefined,
  });
}
// Repeated field combinations are flagged separately, since different markup
// can be meaningful for some targets. Never drop a case based on a prediction.
const known = new Set();
const profiles = new Set();
const headerOnly = new Set();
function remember(item) {
  known.add(identity(item));
  if (item.responseHeaders) profiles.add(identity({ ...item, html: "" }));
}
for (const id of ids) {
  const dir = entryDir(id);
  if (!existsSync(dir + "/dom.json")) headerOnly.add(id);
  for (const item of read(dir + "/evaluation.json")) remember({ id, ...item });
  const { positive, negative } = read(dir + "/fixtures.json");
  for (const html of [...positive, ...negative])
    if (typeof html === "string") known.add(identity({ id, html }));
}
for (const file of ["../frameworks.json", "../suppressed.json", "../../optimization/blind.json"])
  for (const item of read(local(file))) remember(item);

const excluded = [];
const rows = [];
const seen = new Map();
const { plan, rules, technologies } = production;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  await page.route("**/*", (route) => route.abort());
  await page.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
  for (const input of inputs) {
    const { id, pattern, expected, html, source, responseHeaders = {} } = input;
    assert.equal(typeof html, "string");
    assert(input.rationale && source && !input.js && !input.requests && !input.serverTiming);
    const key = identity(input);
    if (known.has(key)) {
      excluded.push({ id, pattern, reason: "prior example" });
      continue;
    }
    if (seen.has(key)) {
      assert.equal(seen.get(key), expected, "contradictory duplicate " + pattern);
      excluded.push({ id, pattern, reason: "within corpus" });
      continue;
    }
    seen.set(key, expected);
    const selected = Object.entries(responseHeaders).filter(([k]) => responseFields.includes(k.toLowerCase()));
    const omitted = Object.keys(responseHeaders).filter((k) => !responseFields.includes(k.toLowerCase()));
    const markup = score({ id, pattern, expected, html, source }, production);
    const headers = selected.length ? Object.fromEntries(selected) : undefined;
    const repeatedHeaders = Boolean(headers && headerOnly.has(id) &&
      profiles.has(identity({ id, html: "", responseHeaders: headers })));
    const full = headers ? score({ ...input, responseHeaders: headers }, production) : markup;

    // Compare inert DOM parsing in Chromium with the offline evaluator.
    // No navigation, site JavaScript, request history or live headers.
    const signals = await page.evaluate(({ plan, html }) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return globalThis.collect(plan, doc, new URL("https://fixture.invalid/"), {
        getEntriesByType: () => [],
      }).page;
    }, { plan, html });
    const browserLevel = () => {
      const hits = [];
      mergePage(hits, signals, rules);
      return hits.find((h) => technologies[h.name].id === id)?.level ?? null;
    };
    const chromiumMarkup = browserLevel();
    if (headers) Object.assign(signals, responseSignals(plan, selectedHeaders(headers)));
    const chromiumFull = browserLevel();
    const { matched, level, why, other } = full;
    rows.push({
      id, pattern, expected, matched, level, markup: markup.level, why, other, omitted, repeatedHeaders,
      ...(chromiumFull !== level || chromiumMarkup !== markup.level ? { chromiumFull, chromiumMarkup } : {}),
    });
  }
} finally {
  await browser.close();
}
const markup = rows.map((r) => ({
  ...r, level: r.markup, matched: ["Probable", "Confirmed match"].includes(r.markup),
}));
const report = {
  version: production.version, corpus: snapshot.corpus, excluded,
  withHeaders: summary(rows), markupOnly: summary(markup),
  withoutRepeatedHeaders: summary(rows.filter((r) => !r.repeatedHeaders)),
  chromiumDifferences: rows.filter((r) => "chromiumFull" in r).map((r) => r.pattern),
  rows,
};
console.log(JSON.stringify(report, null, 2));
