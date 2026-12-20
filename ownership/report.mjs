import { readFileSync, writeFileSync } from "node:fs";
const { summary, stats } = JSON.parse(readFileSync("ownership/results.json"));
const prior = JSON.parse(readFileSync("resilience/results.json")).sizes;
const policies = [
  ["fullZ", "Original full", prior.full],
  ["fullOwnedZ", "Full, owned", stats.full.gzip],
  ["greedyZ", "Original compact", prior.greedy],
  ["greedyOwnedZ", "Filter compact", stats.greedy.gzip],
  ["reselectedZ", "Select after filtering", stats.reselected.gzip],
  ["reselectedAll", "Add structural checks", stats.reselected.gzip],
];
function row([key, label, size]) {
  const count = (groups, metric = "tp") =>
    groups.reduce((a, g) => a + summary[g][key][metric], 0);
  const hits = count(["local", "published"]);
  const releases = count(["training", "fresh"]);
  const fp = count(["local", "published", "external"], "fp");
  const bar = (n, total) =>
    `<div>${n} / ${total}<div class="track"><div class="bar" style="width:${(100 * n) / total}%"></div></div></div>`;
  return `<div class="row"><span>${label}</span><span>${size.toLocaleString("en-US")}</span>${bar(releases, 132)}${bar(hits, 9)}<span>${fp}</span></div>`;
}
writeFileSync(
  "ownership/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Library detection and ownership</title>
<style>
body{margin:0;font:14px/1.4 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}
.row{display:grid;grid-template-columns:1.65fr .85fr 1fr 1fr .7fr;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--border,#aaa6);text-align:right}
.row>:first-child{text-align:left}
.row:last-of-type{font-weight:650}
.head,small{font-size:12px;opacity:.8}
.track{height:6px;border-radius:2px;background:var(--secondary,#aaa5);margin-top:4px}
.bar{height:6px;border-radius:2px;background:var(--chart-1,#24759c)}
.row>:nth-child(4) .bar{background:var(--chart-2,#128759)}
@media(max-width:510px){.row{gap:6px;font-size:11px;grid-template-columns:1.5fr .95fr 1.1fr .95fr .7fr}.head{font-size:10px}}
</style>
<div class="row head"><span>Fingerprint policy</span><span>Gzip<br>bytes</span><span>Release<br>builds</span><span>New<br>positives</span><span>False<br>hits</span></div>
${policies.map(row).join("")}
<p><small>New positives cover four RxJS and five Effect consumers. False hits cover 258 negative decisions across the original external projects and new samples. All rows include the Zustand check. Database sizes exclude the engine.</small></p></html>`,
);
