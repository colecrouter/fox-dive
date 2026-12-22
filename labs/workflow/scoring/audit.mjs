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
  if (c.cssPatterns) return "CSS fingerprint";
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
const levels = ["supporting", "distinctive", "identifying"];
const byName = new Map(rules.map((rule) => [rule.name, rule]));
const byId = new Map(entries.map((t) => [t.id, byName.get(t.name)]));
const tier = (c) => byId.get(c.id).signals[c.key];
console.log("| Predicate | Checks | Supporting | Distinctive | Identifying |");
console.log("| --- | ---: | ---: | ---: | ---: |");
for (const key of [...Object.keys(categories).sort(), "Total"]) {
  const group = key === "Total" ? rows : categories[key];
  console.log(
    "|",
    [key, group.length, ...levels.map((level) => count(group, (c) => tier(c) === level))].join(
      " | ",
    ),
    "|",
  );
}
console.log("\n## Explicit combinations\n");
console.log("| Technology | All required keys | Specificity |");
console.log("| --- | --- | --- |");
for (const t of entries)
  for (const combo of t.combinations ?? [])
    console.log("|", t.id, "|", combo.allOf.join(" + "), "|", combo.specificity, "|");
console.log("");
console.log("## Repetition and overlap\n");
console.log("| Input | Keys | Current level |");
console.log("| --- | --- | --- |");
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
    const level = hits.find((h) => h.name === name)?.level ?? "None";
    console.log("|", [label, keys.join(", ") || "None", level].join(" | "), "|");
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
assert.equal(run("shopify", "Cart and the same URL", cart + asset).level, "None");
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
console.log("F = fingerprint. S = structural.\n");
console.log("| ID | JS | Check keys and specificity |");
console.log("| --- | --- | --- |");
for (const t of entries)
  console.log(
    "|",
    [
      t.id,
      t.javascript.map((j) => j[0].toUpperCase()).join(" "),
      t.checks.map((c) => c.key + " " + byId.get(t.id).signals[c.key]).join(", "),
    ].join(" | "),
    "|",
  );
