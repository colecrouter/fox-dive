// Run from the repository root. Uses shipped rules and inert synthetic inputs only.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { inspect } from "@fox-dive/engine";
import { loadCatalog } from "../../../tools/catalog/source.mjs";
import { supportedEntries } from "../../../tools/catalog/lifecycle.mjs";
import { compile } from "../../../tools/catalog/compile.mjs";

const entries = supportedEntries(loadCatalog().entries);
const { plan, rules } = compile(entries);
const rows = entries.flatMap((entry) => entry.checks.map((c) => ({ ...c, id: entry.id })));
function primitive(c) {
  if (c.selector) return "DOM selector";
  if (c.runtime && c.probe) return "DOM or runtime";
  if (c.probe) return "DOM " + Object.keys(c.probe)[0];
  if (c.runtime) return c.runtime.global ? "Runtime global" : "Runtime element";
  if (c.package) return "Package asset";
  if (c.hosts)
    return (
      (c.tag === "request" ? "Request" : "Resource") +
      (c.path ? " path" : c.prefix ? " prefix" : " host")
    );
  if (c.contains) return "Asset substring";
  if (c.customPropertyPrefix) return "CSS prefix";
  if (c.serverTiming) return "Server timing";
  if (c.responseHeader)
    return c.responseHeader.present
      ? "Header presence"
      : c.responseHeader.cacheChain
        ? "Header chain"
        : "Header value";
  throw Error(c.key);
}
const count = (items, fn) => items.filter(fn).length;
const categories = Object.groupBy(rows, primitive);
console.log("# Production scoring inventory\n");
console.log(
  entries.length,
  "entries,",
  rules.length,
  "page rules,",
  rows.length,
  "check assignments,",
  new Set(rows.map((c) => c.key)).size,
  "unique keys.\n",
);
console.log("| Predicate | Checks | Weight 1 | Weight 2 | Weight 3 | Direct 3 |");
console.log("| --- | ---: | ---: | ---: | ---: | ---: |");
let mixed = 0,
  exceptions = 0;
const tier = (c) => (c.direct ? 4 : c.weight);
for (const key of [...Object.keys(categories).sort(), "Total"]) {
  const group = key === "Total" ? rows : categories[key];
  if (key !== "Total" && new Set(group.map(tier)).size > 1) mixed += group.length;
  if (key !== "Total")
    exceptions +=
      group.length -
      Math.max(...Object.values(Object.groupBy(group, tier)).map((items) => items.length));
  console.log(
    "|",
    [key, group.length, ...[1, 2, 3, 4].map((i) => count(group, (c) => tier(c) === i))].join(" | "),
    "|",
  );
}
console.log("\nChecks in mixed groups:", mixed);
console.log("Minimum overrides to preserve current tiers with one default per group:", exceptions);
console.log("\n## Subthreshold combinations\n");
console.log(
  "Minimal sets reaching three without a single weight-three check. A dash means no such set.\n",
);
console.log("| Technology | Minimal sets |");
console.log("| --- | --- |");
const combinations = [];
let targets = 0;
for (const t of entries) {
  const weak = t.checks.filter((c) => c.weight < 3);
  if (!weak.length) continue;
  const sets = [];
  // With positive integer weights a minimal set has at most three members.
  for (const [i, a] of weak.entries()) {
    for (const [j, b] of weak.entries()) {
      if (j <= i) continue;
      if (a.weight + b.weight >= 3) sets.push([a, b]);
      else for (const c of weak.slice(j + 1)) if (c.weight === 1) sets.push([a, b, c]);
    }
  }
  if (sets.length) targets++;
  combinations.push(...sets);
  console.log(
    "|",
    t.id,
    "|",
    sets.map((set) => set.map((c) => c.key).join(" + ")).join("<br>") || "—",
    "|",
  );
}
console.log("\nMinimal sets:", combinations.length, "across", targets, "technologies.");
console.log(
  "Sets using only selectors:",
  count(combinations, (set) => set.every((c) => c.selector)) + ".",
);
console.log(
  "Sets using only CSS prefixes:",
  count(combinations, (set) => set.every((c) => c.customPropertyPrefix)) + ".\n",
);
console.log("## Repetition and overlap\n");
console.log("| Input | Keys | Sum | Current level |");
console.log("| --- | --- | ---: | --- |");
function run(id, label, html, requests = []) {
  const dom = new JSDOM(html, { url: "https://fixture.invalid/" });
  const { document, location } = dom.window;
  try {
    const { page } = discover(plan, document, location, {
      getEntriesByType: (type) => (type === "resource" ? requests : []),
    });
    const name = entries.find((t) => t.id === id).name;
    const rule = rules.find((r) => r.name === name);
    const keys = Object.keys(rule.signals).filter((k) => page[k]);
    const hits = [];
    mergePage(hits, page, rules);
    const sum = keys.reduce((n, k) => n + rule.signals[k], 0);
    const level = hits.find((h) => h.name === name)?.level ?? "None";
    console.log("|", [label, keys.join(", ") || "None", sum, level].join(" | "), "|");
    return { keys, level };
  } finally {
    dom.window.close();
  }
}
for (const [id, html] of [
  ["svelte", '<div class="svelte-ab123"></div>'],
  ["element-plus", '<button class="el-button"></button>'],
  ["shopify", '<div class="shopify-section"></div>'],
]) {
  const one = run(id, id + " × 1", html);
  assert.equal(one.keys.length, 1);
  assert.deepEqual(run(id, id + " × 100", html.repeat(100)), one);
}
const css = (names) =>
  "<style>:root{" + names.map((n) => "--tw-ring-" + n + ":0;").join("") + "}</style>";
assert.equal(
  run("tailwindcss", "One CSS property × 100", css(Array(100).fill("a"))).keys.length,
  0,
);
assert.equal(
  run("tailwindcss", "Four different CSS properties", css(["a", "b", "c", "d"])).keys.length,
  1,
);
const src = "https://www.googletagmanager.com/gtm.js";
const script = '<script src="' + src + '"></script>';
const tag = run("google-tag-manager", "GTM tag", script);
const both = run("google-tag-manager", "Same tag and request", script, [
  { name: src, initiatorType: "script" },
]);
assert.equal(both.keys.length, 2);
assert.equal(tag.level, both.level);
assert.deepEqual(
  run(
    "element-plus",
    "One nested input",
    '<div class="el-input"><div class="el-input__wrapper"><input class="el-input__inner"></div></div>',
  ),
  { keys: ["elementplusPage1", "elementplusInput"], level: "Probable" },
);
const cart = '<form action="/cart"></form>';
const asset = '<script src="https://cdn.shopify.com/cdn/shop/example.js"></script>';
assert.equal(run("shopify", "Cart form alone", cart).level, "None");
assert.equal(run("shopify", "One URL matching host and path", asset).level, "None");
assert.equal(run("shopify", "Cart and the same URL", cart + asset).level, "Probable");
// Exercise the real matching threshold with controlled parser votes.
function fingerprints(hashes) {
  return inspect(
    ([code], vote) => {
      vote("RxJS", code, 3);
      return { shapes: [] };
    },
    hashes.map((code) => ({ code })),
  );
}
assert.equal(fingerprints(Array(100).fill("a")).length, 0);
assert.equal(fingerprints(["a", "b"])[0].level, "Confirmed match");
console.log(
  "\nControlled parser votes for RxJS: one hash across 100 files gave no match. Two distinct base hashes gave a confirmed match. Both masks included the expanded tier.",
);
console.log("\n## Assignments by technology\n");
console.log("D = direct. F = fingerprint. S = structural.\n");
console.log("| ID | JS | Check keys and weights |");
console.log("| --- | --- | --- |");
for (const t of entries)
  console.log(
    "|",
    [
      t.id,
      t.javascript.map((j) => j[0].toUpperCase()).join(" "),
      t.checks.map((c) => c.key + " " + c.weight + (c.direct ? "D" : "")).join(", "),
    ].join(" | "),
    "|",
  );
