import { readFileSync, writeFileSync } from "node:fs";
const { summary } = JSON.parse(
  readFileSync(new URL("timings.json", import.meta.url)),
);
const metrics = [
  ["median", "Warm median"],
  ["p95", "Warm p95"],
  ["cold", "First scan"],
];
const scale = Math.max(
  ...metrics.flatMap(([k]) => Object.values(summary).map((s) => s[k])),
);
const rows = metrics
  .map(
    ([key, title]) =>
      "<section><b>" +
      title +
      "</b>" +
      Object.entries(summary)
        .map(
          ([name, s], i) =>
            "<div><span>" +
            name +
            '</span><aside><i style="width:' +
            (100 * s[key]) / scale +
            "%;background:var(--chart-" +
            (i + 1) +
            ')"></i></aside><strong>' +
            s[key].toFixed(1) +
            " ms</strong></div>",
        )
        .join("") +
      "</section>",
  )
  .join("");
writeFileSync(
  new URL("report.html", import.meta.url),
  `<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Full detector performance</title>
<style>body{margin:0;font:14px/1.5 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}section{margin:0 0 14px}div{display:grid;align-items:center;grid-template-columns:48px 1fr 70px;gap:8px;margin-top:3px}strong{text-align:right;font-weight:500}i{height:13px;display:block;border-radius:3px}small{display:block}</style>${rows}<small>Warm timings cover 128 builds. First scan includes database setup and WASM loading for one 391 kB build in nine fresh Node processes per engine. JavaScript modules and input scripts were already loaded.</small></html>`,
);
