import { readFileSync, writeFileSync } from "node:fs";
const { summary } = JSON.parse(
  readFileSync(new URL("results.json", import.meta.url)),
);
const cold = JSON.parse(readFileSync(new URL("cold.json", import.meta.url)));
const values = Object.entries(summary).map(([name, s]) => [
  name,
  s.gzip / 1000,
  s.median,
  cold
    .filter((x) => x.name === name)
    .map((x) => x.total)
    .sort((a, b) => a - b)[4],
]);
const rows = values
  .map(
    ([name, ...v]) =>
      "<b>" +
      { acorn: "Acorn", oxc: "Oxc", swc: "SWC", biome: "Biome" }[name] +
      "</b>" +
      v
        .map(
          (val, i) =>
            '<div><i style="width:' +
            (100 * val) / Math.max(...values.map((x) => x[i + 1])) +
            '%"></i><span>' +
            val.toFixed(i ? 1 : 0) +
            "</span></div>",
        )
        .join(""),
  )
  .join("");
writeFileSync(
  new URL("report.html", import.meta.url),
  `<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Parser benchmark</title><style>body{margin:0;font:14px/1.5 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}main{display:grid;grid-template-columns:auto repeat(3,1fr);gap:12px;align-items:center}div{display:grid;align-items:center;text-align:right}i,span{grid-area:1/1}i{height:23px;background:var(--chart-1,#287dac);opacity:.28;border-radius:3px}span{padding-right:6px}strong{text-align:right;font-size:13px}small{display:block;margin-top:12px}</style><main><b>Parser</b><strong>Gzip kB</strong><strong>Warm ms</strong><strong>First use ms</strong>${rows}</main><small>Lower is better. Warm medians span 128 builds. First use includes module loading and parsing one 391 kB build in nine fresh Node processes per parser.</small></html>`,
);
