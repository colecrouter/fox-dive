import { readFileSync } from "node:fs";
import { inspect } from "../extension/src/detect.mjs";
const read = (name) =>
  JSON.parse(readFileSync(new URL(name + ".json", import.meta.url)));
const rendered = read("rendered");
const solid = read("../tools/benchmark/solid");
for (const group of ["applications-results", "sample-results"]) {
  const rows = read(group);
  const counts = {
    total: rows.length,
    initial: 0,
    static: 0,
    withRendered: 0,
    retested: 0,
    latest: 0,
  };
  for (const site of rows) {
    if (site.error) throw Error(site.repo + " " + site.error);
    const row = rendered.find((r) => r.repo === site.repo);
    if (!row && group === "applications-results") throw Error(site.repo);
    const has = (runtime) =>
      row &&
      inspect(null, [], {
        ...Object.fromEntries(row.signals.map((k) => [k, true])),
        ...runtime,
      }).some(
        (f) =>
          f.name === site.name &&
          ["Confirmed match", "Probable"].includes(f.level),
      );
    const hit = site.combined[site.name] || has(row?.runtime);
    const retested = hit || has(row?.retestedRuntime);
    if (site.markup[site.name]) counts.initial++;
    if (site.combined[site.name]) counts.static++;
    if (hit) counts.withRendered++;
    if (retested) counts.retested++;
    if (retested || has(solid.find((s) => s.url === row?.url)?.runtime))
      counts.latest++;
    else console.log("Unresolved", site.repo);
  }
  console.log(group, counts);
}
