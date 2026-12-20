import { readFileSync as read, writeFileSync as save } from "node:fs";
const { summary } = JSON.parse(read("catalog/results.json")),
  hold = JSON.parse(read("catalog/holdout.json"));
const count = (k) => hold.filter((r) => r[k].includes(r.id)).length;
const data = [
  [
    "Mapped dependencies found",
    87,
    summary.external.before.tp,
    summary.external.hits.tp,
  ],
  [
    "Unmatched exact labels",
    null,
    summary.external.before.fp,
    summary.external.hits.fp,
  ],
  [
    "Older release imports",
    300,
    summary.older.before.direct,
    summary.older.hits.direct,
  ],
  ["Third release imports", 100, count("before"), count("after")],
];
save(
  "catalog/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Catalog evaluation</title><style>
body{margin:0;font:13px/1.45 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}
.row{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border,#8884)}
.row>div{text-align:right}.track{height:7px;border-radius:3px;background:var(--secondary,#8883);margin-top:4px}i{display:block;height:7px;border-radius:3px;background:var(--chart-1,#5981bd)}.row>div:last-child i{background:var(--chart-2,#199a84)}
small{opacity:.78;display:block;margin-top:10px}</style>
<div class="row"><b>Exact package results</b><div>Previous</div><div>Revised</div></div>
${data.map(([label, n, ...counts]) => `<div class="row"><span>${label}</span>${counts.map((c) => `<div>${c}${n ? " / " + n : ""}<div class="track"><i style="width:${(100 * c) / (n || 20)}%"></i></div></div>`).join("")}</div>`).join("")}
<small>The first two rows use the same ten external projects that informed tuning. Fewer unmatched labels is better. The last row uses a separate release per package and Terser. Family and runtime labels are excluded.</small></html>`,
);
