// Offline training aid. Only read local, trusted CSS distributions.
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

export async function candidates(page, positives, controls) {
  assert(
    positives.length >= 2 && controls.length,
    "Use multiple releases and at least one control.",
  );
  async function extract(file) {
    const css = readFileSync(file, "utf8");
    const keys = await page.evaluate((text) => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(text);
      const found = new Set();
      function walk(rules) {
        for (const rule of rules) {
          const selector = rule.selectorText;
          if (
            selector &&
            selector.length <= 128 &&
            /^\.[a-zA-Z_][a-zA-Z0-9_-]*(?: ?\.[a-zA-Z_][a-zA-Z0-9_-]*)*$/.test(selector)
          ) {
            for (const property of rule.style) {
              if (property.length > 64 || !/^[a-z][a-z0-9-]*$/.test(property)) continue;
              const value = rule.style.getPropertyValue(property).trim();
              if (value && value.length <= 128 && !/url\(/i.test(value))
                found.add(JSON.stringify({ selector, property, value }));
            }
          }
          if (rule.cssRules) walk(rule.cssRules);
        }
      }
      walk(sheet.cssRules);
      return [...found];
    }, css);
    assert(keys.length, "No eligible patterns in " + file);
    return new Set(keys);
  }
  const shared = await extract(positives[0]);
  for (const file of positives.slice(1)) {
    const current = await extract(file);
    for (const key of shared) if (!current.has(key)) shared.delete(key);
  }
  const stable = shared.size;
  for (const file of controls) {
    const negative = await extract(file);
    for (const key of shared) if (negative.has(key)) shared.delete(key);
  }
  return {
    stable,
    removed: stable - shared.size,
    patterns: [...shared].sort().map((s) => JSON.parse(s)),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2);
  const split = files.indexOf("--controls");
  assert(split >= 2, "Usage: candidates.mjs first.css second.css --controls other.css");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ offline: true });
    console.log(
      JSON.stringify(
        await candidates(page, files.slice(0, split), files.slice(split + 1)),
        null,
        2,
      ),
    );
  } finally {
    await browser.close();
  }
}
