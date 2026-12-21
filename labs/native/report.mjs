import { readFileSync, writeFileSync } from "node:fs";
const { samples } = JSON.parse(readFileSync("native/browser.json"));
const names = [
  "Toolkit 1.8.6",
  "Solid 2.0",
  "RxJS 6.4",
  "Apollo Client",
  "UploadThing",
  "Effect language service",
  "GraphiQL",
  "Scalar",
  "Slash Admin",
  "Tela",
];
const chart = samples
  .map(({ native, legacy, bytes }, i) => ({
    name: names[i],
    kb: Math.round(bytes / 1000),
    old: legacy.ms,
    now: native.ms,
    wall: native.wall,
  }))
  .sort((a, b) => a.kb - b.kb);
const max = Math.max(...chart.flatMap((x) => [x.old, x.now]));
writeFileSync(
  "native/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Manifest V3 extension timing</title>
<style>body{margin:0;font:13px/1.35 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}
.row{display:grid;grid-template-columns:1.4fr .65fr 2fr .65fr .65fr .65fr;align-items:center;gap:9px;border-bottom:1px solid var(--border,#8885);padding:8px 0;text-align:right}
.row span:first-child{text-align:left}.head,small{font-size:12px;opacity:.8}
i{height:7px;display:block;margin:3px 0;border-radius:2px;min-width:1px}
.old{background:var(--chart-1,#4a88cc)}.now{background:var(--chart-2,#389774)}
b{height:9px;width:9px;display:inline-block;border-radius:2px;margin-right:4px}
@media(max-width:500px){.row{font-size:11px;gap:4px;grid-template-columns:1.3fr .7fr 1fr .62fr .62fr .62fr}.head{font-size:10px}}
</style>
<div class="row head"><span>Bundle</span><span>JS kB</span><span>Scan time (ms)</span><span><b class="old"></b>Prior</span><span><b class="now"></b>Oxc</span><span>Oxc total</span></div>
${chart.map((r) => `<div class="row"><span>${r.name}</span><span>${r.kb.toLocaleString("en-US")}</span><div><i class="old" style="width:${(100 * r.old) / max}%"></i><i class="now" style="width:${(100 * r.now) / max}%"></i></div><span>${r.old.toFixed(1)}</span><span>${r.now.toFixed(1)}</span><span>${r.wall.toFixed(1)}</span></div>`).join("")}
<p><small>Median of five warm runs in a Chromium extension worker. Both engines use Oxc for fingerprints. The prior engine uses JavaScript for structural checks. Oxc total includes messages and local fixture loading.</small></p></html>`,
);
