import { readFileSync, writeFileSync } from "node:fs";
const { summary, sizes } = JSON.parse(readFileSync("resilience/results.json"));
const names = {
  full: "Previous",
  stable: "Stable only",
  balanced: "Union",
  greedy: "Compact",
};
writeFileSync(
  "resilience/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fingerprint selection</title>
<style>
body{margin:0;font:14px/1.45 var(--font-sans,system-ui);color:var(--foreground,inherit);font-variant-numeric:tabular-nums}
.row{display:grid;grid-template-columns:1fr 2fr 1fr 1fr 1fr;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border,#8885);text-align:right}
.row>*:first-child,.row>*:nth-child(2){text-align:left}
small,.head{font-size:12px;opacity:.8}
.track{background:var(--secondary,#8882);height:8px;border-radius:3px;margin-top:4px}
.bar{background:var(--chart-1,#258b9a);height:8px;border-radius:3px}
label{display:block;margin:6px 0}input{vertical-align:middle}
@media(max-width:490px){body{font-size:12px}.head{font-size:11px}.row{gap:4px;grid-template-columns:1.15fr 1.6fr 1fr 1fr 1fr}}
</style>
<label><input type="checkbox" checked id="scope"> Include the Zustand binding check</label>
<div class="row head"><span>Selection</span><span>Database<br>gzip bytes</span><span>Release<br>hits / 33</span><span>External<br>hits / 8</span><span>False hits<br>/ 102</span></div>
${Object.entries(names)
  .map(
    ([k, label]) =>
      `<div class="row"><b>${label}</b><div>${sizes[k].toLocaleString("en-US")}<div class="track"><div class="bar" style="width:${(100 * sizes[k]) / sizes.full}%"></div></div></div>${[
        "fresh.tp",
        "external.tp",
        "external.fp",
      ]
        .map((field) => {
          const [g, f] = field.split(".");
          return `<span data-off="${summary[g][k][f]}" data-on="${summary[g][k + "Scope"][f]}">${summary[g][k + "Scope"][f]}</span>`;
        })
        .join("")}</div>`,
  )
  .join("")}
<p><small>Release tests reuse 11 examples across three toolchains. The external set covers 10 projects and 11 target libraries. Database sizes exclude the analysis engine.</small></p>
<script>document.querySelector('input').onchange=function(){for(const cell of document.querySelectorAll('[data-on]'))cell.textContent=this.checked?cell.dataset.on:cell.dataset.off}</script></html>`,
);
