// Run at the repository root after building the current production catalogue.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { presenceFields, responseFields, responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import { mergePage } from "@fox-dive/engine/rules";
import * as production from "../../../../packages/technologies/dist/production.mjs";
import { score, summary } from "../../../../tools/evaluation/score.mts";

const local = (name) => new URL(name, import.meta.url);
const read = (file) => JSON.parse(readFileSync(file));
const inputs = read(local("blind.json"));

// Keep the original exclusions even when development examples now overlap.
const old = new Map(read(local("results.json")).rows.map((row) => [row.pattern, row]));
const allowed = new Set([...responseFields, ...presenceFields]);
const rows = [];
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
    if (!old.has(pattern)) continue;
    const baseline = old.get(pattern);
    assert.equal(id, baseline.id);
    assert.equal(expected, baseline.expected);
    const selected = Object.entries(responseHeaders).filter(([name]) => allowed.has(name.toLowerCase()));
    const headers = selected.length ? Object.fromEntries(selected) : undefined;
    const full = score({ ...input, responseHeaders: headers }, production);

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
    if (headers) Object.assign(signals, responseSignals(plan, selectedHeaders(headers)));
    assert.equal(browserLevel(), full.level, pattern);
    rows.push(full);
  }
} finally {
  await browser.close();
}
assert.equal(new Set(rows.map((row) => row.pattern)).size, old.size);
console.log(summary(rows));
for (const row of rows) {
  const before = old.get(row.pattern);
  if (row.level !== before.level) console.log(row.pattern, before.level, "->", row.level);
}
