import { reference, detect, merge, packages } from "./detect.mjs";
import { extract } from "./extract.mjs";
import { apps } from "./apps.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const db = await reference();
const rows = [];
const tools = ["esbuild", "SWC", "Vite", "webpack"];
for (const [id, ...src] of apps)
  for (const tool of tools) {
    const dir = "generated/apps/" + id + "/" + tool + "/";
    const { files, packages: modules } = JSON.parse(
      readFileSync(dir + "ok.json"),
    );
    const inputs = files.map((f) =>
      extract(readFileSync(dir + f, "utf8"), true),
    );
    const entry = detect(inputs[files.indexOf("main.mjs")], db);
    const truth = Object.entries(packages)
      .filter(
        ([name, list]) =>
          (name === "Query" &&
            src.join(" ").includes("'@tanstack/react-query'")) ||
          (name === "Zustand" && src.join(" ").includes("'zustand'")) ||
          list.some(
            (p) =>
              src.join(" ").includes("'" + p + "'") ||
              src.join(" ").includes("'" + p + "/"),
          ),
      )
      .map(([n]) => n);
    const mapped = Object.entries(packages)
      .filter(
        ([name, list]) =>
          list.some((p) =>
            modules.includes(p.split("/")[0] === "zustand" ? "zustand" : p),
          ) ||
          (name === "Vue" && modules.includes("@vue/runtime-dom")),
      )
      .map(([n]) => n);
    if (truth.includes("Angular") && !mapped.includes("Angular")) {
      const angularSource = files.some((f) =>
        JSON.parse(readFileSync(dir + f + ".map")).sources.some((x) =>
          x.includes("/bin/packages/core/"),
        ),
      );
      assert(angularSource);
      mapped.push("Angular");
    }
    assert.deepEqual(
      truth.sort(),
      mapped.sort(),
      id + " " + tool + " " + truth + " vs " + mapped,
    );
    for (const [i, r] of detect(merge(inputs), db).entries()) {
      rows.push({
        id,
        tool,
        chunks: files.length,
        truth: truth.includes(r.name),
        entry: entry[i].high,
        ...r,
      });
    }
  }
const stats = (subset, m) => ({
  tp: subset.filter((x) => x.truth && x[m]).length,
  n: subset.filter((x) => x.truth).length,
  fp: subset.filter((x) => !x.truth && x[m]).length,
  neg: subset.filter((x) => !x.truth).length,
});
const groups = [
  "All",
  "First 20",
  "Holdout",
  ...tools,
  ...Object.keys(packages),
];
const summary = Object.fromEntries(
  groups.map((g) => {
    const sub = rows.filter(
      (r) =>
        g === "All" ||
        (g === "First 20" && apps.findIndex((a) => a[0] === r.id) < 20) ||
        (g === "Holdout" && apps.findIndex((a) => a[0] === r.id) >= 20) ||
        r.tool === g ||
        r.name === g,
    );
    return [
      g,
      Object.fromEntries(
        ["entry", "rule", "automatic", "initial", "high"].map((m) => [
          m,
          stats(sub, m),
        ]),
      ),
    ];
  }),
);
console.log(summary.All);
for (const name in packages)
  console.log(
    name,
    ...["rule", "automatic", "high"].map((m) => {
      const a = summary[name][m];
      return a.tp + "/" + a.n + " fp=" + a.fp;
    }),
  );
for (const r of rows)
  if ((r.truth && !r.high) || (!r.truth && r.high))
    console.log(r.id, r.tool, r.name, r.truth, "rule", r.rule, r.s, r.p, r.f);
assert.equal(
  rows.length,
  apps.length * tools.length * Object.keys(packages).length,
);
writeFileSync("lab/results.json", JSON.stringify(rows, null, 2));
writeFileSync("lab/summary.json", JSON.stringify(summary, null, 2));
