import { loadCatalog, entryDir } from "../../tools/catalog/source.mjs";
import { version } from "@fox-dive/technologies/generated";
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { JSDOM, VirtualConsole } from "jsdom";
import { snapshot } from "@fox-dive/testing";
import { compile } from "../../tools/catalog/compile.mjs";
import { mergePage } from "@fox-dive/engine/rules";
import assert from "node:assert/strict";
const read = (p) => readFileSync(p, "utf8"),
  json = (p) => JSON.parse(read(p));
const baseline = json("baseline.json");
const catalog = loadCatalog();
// The historical page subset omits optional integration targets such as Preact.
const entries = catalog.entries
  .filter((d) => d.checks.length)
  .map(({ integratesWith, ...entry }) => entry);
const current = compile(entries),
  previous = compile(entries.filter((d) => baseline.includes(d.id)));
const pilot = entries.filter((d) => !baseline.includes(d.id));
const stats = {
  version,
  layers: {},
  entries: pilot.length,
  fixtures: 0,
  icons: [],
  overlap: [],
  changes: [],
  sites: [],
};
for (const d of pilot) {
  const notes = read(entryDir(d.id) + "/notes.md");
  assert(
    d.name && d.description && d.website?.startsWith("https://") && notes.includes("https://"),
    d.id,
  );
  for (const layer of d.layers) stats.layers[layer] = (stats.layers[layer] ?? 0) + 1;
  if (!/favicon|icon candidate/i.test(notes)) stats.icons.push(d.id);
}
function hits(doc, config) {
  const signals = typeof doc === "string" ? JSON.parse(doc) : snapshot(doc, config.plan).page;
  const found = [];
  mergePage(found, signals, config.rules);
  return found;
}
function compare(html, url, key) {
  const dom =
    typeof html === "string"
      ? new JSDOM(html, { url, virtualConsole: new VirtualConsole() })
      : null;
  try {
    const data = dom?.window ?? JSON.stringify(html);
    const before = hits(data, previous),
      after = hits(data, current);
    for (const f of before)
      if (!after.some((g) => g.name === f.name && g.level === f.level))
        stats.changes.push([key, f.name]);
    return after.filter((f) => pilot.some((d) => d.name === f.name)).map((f) => f.name);
  } finally {
    dom?.window.close();
  }
}
for (const d of entries) {
  const samples = json(entryDir(d.id) + "/fixtures.json");
  for (const [kind, examples] of Object.entries(samples))
    for (const html of examples) {
      const found = compare(html, "https://test.invalid", d.id);
      if (!baseline.includes(d.id)) stats.fixtures++;
      for (const name of found) if (d.name !== name) stats.overlap.push([d.id, kind, name]);
    }
}
// Archived site snapshots are optional. Never assume an unlabelled widget is a false positive.
const dir = "../generated/site-sample/";
if (existsSync(dir)) {
  const files = new Map();
  for (const file of readdirSync(dir).filter(
    (f) => f.endsWith(".meta") && read(dir + f).includes("text/html"),
  )) {
    const body = read(dir + file.slice(0, -5));
    files.set(createHash("sha256").update(body).digest("hex"), file.slice(0, -5));
  }
  for (const group of ["sample", "applications"])
    for (const site of json("../frameworks/" + group + "-results.json")) {
      if (files.has(site.hash))
        stats.sites.push({
          repo: site.repo,
          added: compare(read(dir + files.get(site.hash)), site.url, site.repo),
        });
    }
}
console.log(
  stats.layers,
  stats.fixtures,
  "overlap",
  stats.overlap,
  "regressions",
  stats.changes,
  "missing icon refs",
  stats.icons,
  stats.sites.length,
  stats.sites.filter((x) => x.added.length),
);
writeFileSync("../generated/pilot/audit.json", JSON.stringify(stats, null, 2) + "\n");
