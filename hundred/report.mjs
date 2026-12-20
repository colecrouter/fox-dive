import { readFileSync as read, writeFileSync as write } from "node:fs";
const json = (f) => JSON.parse(read("hundred/" + f + ".json"));
const { summary } = json("results"),
  registry = json("registry");
const bar = (n, total) =>
  `<div>${n} / ${total}<div class="track"><div class="fill" style="width:${(100 * n) / total}%"></div></div></div>`;
const rows = [
  ["hybrid", "Full + checks"],
  ["smallHybrid", "Compact + checks"],
  ["one", "One hash"],
  ["owned", "Two hashes"],
  ["four", "Four hashes"],
]
  .map(([k, name]) => {
    const { older, mixed, external } = summary;
    return `<div class="row"><span>${name}</span>${bar(older[k].direct, 300)}${bar(mixed[k].tp, 120)}${bar(external[k].tp, 87)}<span>${external[k].fp}</span></div>`;
  })
  .join("");
const list = Object.entries(registry)
  .map(
    ([name, r]) =>
      `<div class="item"><span>${name}</span><span>${r.olderHits}/3</span><span>${r.route}</span></div>`,
  )
  .join("");
write(
  "hundred/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>100-package benchmark</title>
<style>body{font:13px/1.45 var(--font-sans,system-ui);font-variant-numeric:tabular-nums;margin:0}
.row,.item{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr .8fr;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid var(--border,#8884);text-align:right}
.row>:first-child{text-align:left}.track{background:var(--secondary,#8883);height:6px;border-radius:4px;margin-top:4px}.fill{height:6px;border-radius:4px;background:var(--chart-1,#297ca5)}.row>:nth-child(4) .fill{background:var(--chart-2,#239577)}small,.head{opacity:.8;font-size:12px}
.item{grid-template-columns:1.5fr .4fr 1.4fr;text-align:left;overflow-wrap:anywhere}.scroll{max-height:245px;overflow:auto}summary{cursor:pointer;font-weight:600;padding:8px 0}input{background:transparent;color:inherit;border:1px solid var(--border,#8886);border-radius:6px;padding:7px}
@media(max-width:500px){.row,.item,.head{gap:5px;font-size:11px}}</style>
<div class="row head"><span>Evidence rule</span><span>Older release</span><span>Mixed</span><span>External</span><span>External extras</span></div>
${rows}
<p><small>Older release counts direct imports. Mixed and external count all mapped target packages. Extras are predictions absent from the ten projects’ maps. The first two rules use two hashes or a structural check.</small></p>
<details><summary>Explore all 100 packages by older-release hits</summary><input aria-label="Filter packages" placeholder="Filter package or outcome"><div class="scroll">${list}</div></details>
<script>document.querySelector('input').oninput=function(){for(const el of document.querySelectorAll('.item'))el.style.display=el.textContent.toLowerCase().includes(this.value.toLowerCase())?'grid':'none'}</script></html>`,
);
