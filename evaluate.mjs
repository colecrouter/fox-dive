import { extract } from "./lab/extract.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync("generated/" + name, "utf8");
const { fixtures, tools, holdoutStart } = JSON.parse(read("manifest.json"));
const targets = ["rxjs", "effect", "jquery"];
const features = ["strings", "properties", "functions"];
// Derive signatures from full current releases only. Remove evidence shared
// with another reference package or with the TypeScript helper library.
const refs = {};
for (const p of [...targets, "tslib"]) {
  const a = extract(read(p + "-false.js")),
    b = extract(read(p + "-true.js"));
  refs[p] = Object.fromEntries(features.map((k) => [k, a[k].union(b[k])]));
}
const db = {};
for (const p of targets) {
  db[p] = {};
  for (const k of features) {
    let unique = refs[p][k];
    for (const other in refs)
      if (other !== p) unique = unique.difference(refs[other][k]);
    db[p][k] = unique;
  }
}
const rows = [];
for (const { id, truth } of fixtures)
  for (const tool of tools) {
    const code = read(id + "-" + tool + ".js"),
      obs = extract(code);
    for (const p of targets) {
      const hits = Object.fromEntries(
        features.map((k) => [k, [...obs[k].intersection(db[p][k])]]),
      );
      const [s, a, f] = features.map((k) => hits[k].length);
      const curated = {
        rxjs:
          obs.strings.has("UnsubscriptionError") &&
          obs.properties.has("unsubscribe") &&
          obs.properties.has("_finalizers"),
        effect:
          [...obs.strings].filter((x) => /^~?effect\//.test(x)).length >= 2,
        jquery:
          obs.properties.has("jquery") &&
          obs.properties.has("ajaxSettings") &&
          obs.properties.has("addBack"),
      }[p];
      const revised =
        p === "jquery"
          ? obs.properties.has("jquery") &&
            obs.properties.has("addBack") &&
            obs.strings.has("jQuery requires a window with a document")
          : curated;
      const votes = {
        curated,
        revised,
        name: code.toLowerCase().includes(p),
        strings: s >= 3,
        properties: a >= 5,
        functions: f >= 2,
        combined: [s >= 3, a >= 5, f >= 2].filter(Boolean).length >= 2,
      };
      rows.push({
        id,
        tool,
        p,
        truth: truth.includes(p),
        bytes: Buffer.byteLength(code),
        s,
        a,
        f,
        votes,
        evidence: Object.fromEntries(
          features.map((k) => [k, hits[k].slice(0, 8)]),
        ),
      });
    }
  }
writeFileSync("results.json", JSON.stringify(rows, null, 2));
export function score(data, method) {
  const n = data.filter((r) => r.truth).length,
    tp = data.filter((r) => r.truth && r.votes[method]).length,
    fp = data.filter((r) => !r.truth && r.votes[method]).length;
  return { tp, n, fp, neg: data.length - n };
}
for (const m in rows[0].votes)
  console.log(
    m,
    score(rows, m),
    targets.map(
      (p) =>
        score(
          rows.filter((r) => r.p === p),
          m,
        ).tp,
    ),
  );
for (const r of rows)
  if (r.truth || r.votes.combined)
    console.log(
      r.id,
      r.tool,
      r.p,
      r.s,
      r.a,
      r.f,
      r.votes.combined ? "Y" : "-",
      r.truth ? "" : "FALSE",
    );
const labels = {
  name: "Package name",
  strings: "Strings",
  properties: "Property names",
  functions: "Function structure",
  combined: "Two of three",
  curated: "Curated",
  revised: "Revised jQuery*",
};
const splits = {
  All: rows,
  ...Object.fromEntries(
    tools.map((t) => [t, rows.filter((r) => r.tool === t)]),
  ),
  ...Object.fromEntries(targets.map((p) => [p, rows.filter((r) => r.p === p)])),
  Later: rows.filter((r) =>
    fixtures.slice(holdoutStart).some((x) => x.id === r.id),
  ),
};
const stats = Object.fromEntries(
  Object.entries(splits).map(([group, data]) => [
    group,
    Object.keys(labels).map((m) => ({ label: labels[m], ...score(data, m) })),
  ]),
);
writeFileSync("summary.json", JSON.stringify(stats, null, 2));
writeFileSync(
  "report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bundle detection</title>
<style>
body{margin:0;font:14px/1.45 var(--font-sans,system-ui);color:var(--foreground,inherit)}
header,.row{display:grid;grid-template-columns: minmax(112px,1.2fr) 2fr minmax(70px,1fr);align-items:center;gap:10px}
header{font-weight:600;margin-bottom:8px}select{background:var(--card,white);color:inherit;border:1px solid var(--border,#aaa);border-radius:6px;padding:5px;font:inherit;width:100%}
.row{min-height:36px;font-variant-numeric:tabular-nums;border-bottom:1px solid var(--border,#8884)}
.bar{display:flex;align-items:center;gap:8px}
.track{flex:1;background:var(--secondary,#8882);border-radius:3px;overflow:hidden}
i{display:block;height:12px;background:var(--chart-1,#258473)}
small{display:block;margin-top:10px;font-size:12px}
</style><header><select aria-label="Filter results" id="filter"></select><span>Detected</span><span>False alarms</span></header><main></main>
<small>* Revised after testing jQuery Slim. Later includes the additional fixtures. SWC minified esbuild output. Each count represents one library in one build.</small>
<script>
const data=${JSON.stringify(stats)}, menu=document.querySelector('select')
for(const key in data)menu.add(new Option(key,key))
function draw(){document.querySelector('main').innerHTML=data[menu.value].map(({label,tp,n,fp,neg})=>'<div class="row"><span>'+label+'</span><div class="bar"><div class="track"><i style="width:'+100*tp/n+'%"></i></div>'+tp+'/'+n+'</div><span>'+fp+'/'+neg+'</span></div>').join('')}
menu.onchange=draw;draw()
</script></html>`,
);
