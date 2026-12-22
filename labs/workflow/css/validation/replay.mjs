import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { plan, rules, technologies } from "../../../../packages/technologies/dist/production.mjs";

const file = (name) => readFileSync(new URL(name, import.meta.url));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const snapshot = JSON.parse(file("snapshot.json"));
for (const [path, digest] of Object.entries(snapshot.files))
  assert.equal(hash(readFileSync(path)), digest, path);
const manifest = process.argv[3] ? readFileSync(process.argv[3]) : file("cases.json");
const lock = JSON.parse(process.argv[4] ? readFileSync(process.argv[4]) : file("inputs.json"));
assert.equal(hash(manifest), lock.manifest);
const cases = JSON.parse(manifest);
assert.equal(cases.length, lock.inputs.length);
const rows = [];
const browser = await chromium.launch();
const context = await browser.newContext({ serviceWorkers: "block" });
const url = "https://fixture.invalid/";
try {
  for (const [index, sample] of cases.entries()) {
    const { source, sha256, excluded } = lock.inputs[index];
    assert.equal(source, sample.package + "@" + sample.version + "/" + sample.file);
    if (excluded) continue;
    const css = readFileSync(join(process.argv[2], sha256 + ".css"));
    assert.equal(hash(css), sha256);
    const page = await context.newPage();
    try {
      await page.route("**/*", (route) => {
        const target = route.request().url();
        if (target === url)
          return route.fulfill({
            contentType: "text/html",
            body: '<!doctype html><link rel="stylesheet" href="/app.css"><main></main>',
          });
        if (target === url + "app.css")
          return route.fulfill({ contentType: "text/css", body: css });
        return route.abort();
      });
      await page.goto(url);
      await page.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
      const data = await page.evaluate((p) => {
        const { cssPatterns, ...old } = p;
        const before = globalThis.collect(old);
        const after = globalThis.collect(p);
        const only = globalThis.collect({ selectors: {}, hosts: {}, paths: [], cssPatterns });
        const overlap = new Set();
        function walk(list) {
          for (const rule of list) {
            const selector = rule.selectorText;
            if (selector && Object.hasOwn(cssPatterns, selector))
              for (const c of cssPatterns[selector])
                if (rule.style.getPropertyValue(c.property).trim() === c.value)
                  overlap.add(c.key + " " + selector);
            if (rule.cssRules) walk(rule.cssRules);
          }
        }
        if (!after.coverage.css.unreadable) walk(document.styleSheets[0].cssRules);
        return {
          before: before.page,
          after: after.page,
          only: only.page,
          coverage: after.coverage.css,
          patterns: [...overlap].sort(),
        };
      }, plan);
      function findings(signals) {
        const hits = [];
        mergePage(hits, signals, rules);
        return hits.map((h) => [technologies[h.name].id, h.level]);
      }
      rows.push({
        source,
        kind: sample.kind,
        expected: sample.expected,
        coverage: data.coverage,
        patterns: data.patterns,
        before: findings(data.before),
        after: findings(data.after),
        only: findings(data.only),
      });
    } finally {
      await page.close();
    }
  }
  const modes = {};
  for (const mode of ["before", "after", "only"]) {
    const counts = {};
    for (const row of rows) {
      const key = [row.expected ?? "negative", row.kind].join(" ");
      const c = (counts[key] ??= { cases: 0, hits: 0, unexpected: 0 });
      c.cases++;
      const found = row[mode]
        .filter(
          ([id, level]) =>
            ["bootstrap", "element-plus"].includes(id) &&
            ["Probable", "Confirmed match"].includes(level),
        )
        .map(([id]) => id);
      if (found.includes(row.expected)) c.hits++;
      if (found.some((id) => id !== row.expected)) c.unexpected++;
    }
    modes[mode] = counts;
  }
  console.log(JSON.stringify({ chromium: browser.version(), modes, rows }, null, 2));
} finally {
  await browser.close();
}
