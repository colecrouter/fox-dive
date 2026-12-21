import { readFileSync as read, writeFileSync as write } from "node:fs";
const get = (f) => JSON.parse(read("scale/" + f + ".json"));
const { summary, rows, sizes } = get("validation"),
  results = get("results"),
  timing = get("timing").summary;
const methods = {
  base: "Original",
  expanded: "All expanded",
  tiered: "Two thresholds",
  selective: "Selective",
};
const sizesKB = [
  results.original.packed,
  results.both.packed,
  sizes.gzip,
  sizes.selectiveGzip,
].map((n) => Math.round(n / 1000));
const names = Object.keys(results.original.byName);
const groups = {
  "All releases": ["initial", "fresh"],
  "Fresh releases": ["fresh"],
  "First releases": ["initial"],
  "Prior apps": ["prior"],
};
const data = {};
for (const [label, parts] of Object.entries(groups)) {
  for (const name of ["All libraries", ...names]) {
    const selected = rows.filter(
      (r) =>
        parts.includes(r.group) &&
        (name === "All libraries" || name === r.name),
    );
    data[label + name] = Object.keys(methods).map((k) => [
      selected.filter((r) => r.truth && r[k]).length,
      selected.filter((r) => r.truth).length,
      selected.filter((r) => !r.truth && r[k]).length,
    ]);
  }
}
const summaryRows = ["original", "plusTwo", "both", "wide"]
  .map(
    (k, i) =>
      '<div class="size"><span>' +
      [
        "Original · 11",
        "Older versions · 11",
        "Versions + SWC · 11",
        "Wider catalog · 61",
      ][i] +
      "</span><span>" +
      Math.round(results[k].gzip / 1000) +
      "</span><span>" +
      timing[k].load.toFixed(1) +
      "</span><span>" +
      timing[k].ms.toFixed(1) +
      "</span></div>",
  )
  .join("");
write(
  "scale/report.html",
  `<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cross-version results</title><style>
body{margin:0;font:14px/1.45 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}
header{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}select{font:inherit;padding:5px;background:var(--card,white);color:inherit;border:1px solid var(--border,#8886);border-radius:5px}
.row,.size{display:grid;align-items:center;gap:9px;min-height:33px;border-bottom:1px solid var(--border,#8884);text-align:right}
.row{grid-template-columns:1.2fr 1.9fr .7fr .8fr}.size{grid-template-columns:1.65fr .75fr .85fr .85fr}
span:first-child{text-align:left}b{display:block;margin:14px 0 5px}aside{display:flex;align-items:center;gap:6px}em{flex:1;background:var(--secondary,#8882);border-radius:3px;overflow:hidden}i{display:block;height:12px;background:var(--chart-1,#267a81)}
small{font-size:12px;display:block;margin:7px 0} @media(max-width:480px){.size,.row{font-size:12px;gap:5px}.row{grid-template-columns:1.25fr 1.25fr .7fr .75fr}}
</style><header><select aria-label="Dataset" id="set">${Object.keys(groups)
    .map((g) => "<option>" + g + "</option>")
    .join(
      "",
    )}</select><select aria-label="Library" id="lib">${["All libraries", ...names].map((g) => "<option>" + g + "</option>").join("")}</select></header>
<div class="row"><span>Hash policy</span><span>Detected</span><span>False hits</span><span>kB gzip</span></div><main></main>
<small>Function fingerprints only. Sizes cover all 11 targets. False hits count unexpected labels in the selected builds.</small>
<b>Full JSON database · Oxc/WASM</b>
<div class="size"><span>Catalog · libraries</span><span>kB gzip</span><span>Load ms</span><span>Scan ms</span></div>${summaryRows}
<small>Database load and warm scan are separate. Scans include parsing, matching and returning evidence on 16 prior builds.</small>
<script>const data=${JSON.stringify(data)},names=${JSON.stringify(Object.values(methods))},sizes=${JSON.stringify(sizesKB)},set=document.querySelector('#set'),lib=document.querySelector('#lib')
function show(){document.querySelector('main').innerHTML=data[set.value+lib.value].map(([n,d,fp],i)=>'<div class="row"><span>'+names[i]+'</span><aside><em><i style="width:'+(d?100*n/d:0)+'%"></i></em>'+n+'/'+d+'</aside><span>'+fp+'</span><span>'+sizes[i]+'</span></div>').join('')}set.onchange=lib.onchange=show;show()</script></html>`,
);
