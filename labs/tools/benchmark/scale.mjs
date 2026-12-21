import { compile } from "../../../tools/catalog/compile.mjs";
import { mergePage } from "../../../packages/engine/rules.mjs";
import { engine } from "../../../packages/parser/index.mjs";
import { snapshot } from "../../../packages/testing/index.mjs";
import { JSDOM } from "jsdom";
import { readFileSync as read, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const entries = Array.from({ length: 10000 }, (_, i) => ({
  name: "Test " + i,
  id: "test-" + i,
  layers: ["client"],
  functions: ["utilities"],
  checks: [
    {
      key: "test" + i,
      weight: 3,
      direct: true,
      reason: "Benchmark " + i,
      ...(i % 10 === 0
        ? { selector: "[data-test-" + i + "]" }
        : i % 10 === 1
          ? { contains: "/test-" + i + "/" }
          : { hosts: ["cdn" + i + ".example.org"], tag: "script" }),
    },
  ],
}));
const { plan, rules } = compile(entries);
const { window } = new JSDOM(
  "<main data-test-0>" +
    "<div></div>".repeat(1000) +
    Array.from(
      { length: 100 },
      (_, i) => '<script src="https://cdn' + i + '.example.org/test-1/x.js"></script>',
    ).join(""),
);
const timings = [];
for (let i = 0; i < 12; i++) {
  const start = performance.now();
  const { page } = snapshot(window, structuredClone(plan));
  const hits = [];
  mergePage(hits, page, rules);
  assert.equal(hits.length, 82);
  timings.push(performance.now() - start);
}
window.close();
const parts = [];
for (const { id } of entries) {
  const count = Buffer.alloc(4);
  count.writeUInt32LE(100);
  parts.push(
    Buffer.from(id + "\0"),
    count,
    Buffer.from(createHash("shake256", { outputLength: 1200 }).update(id).digest()),
    Buffer.alloc(8),
  );
}
const db = Buffer.concat([read("catalog/catalog.bin"), ...parts]);
const wasm = read("native/engine.wasm");
const start = performance.now();
const scan = await engine(wasm, db, []);
const initMs = performance.now() - start;
const input = read("generated/scale/rxjs5-SWC.js", "utf8");
const parsed = Array.from({ length: 15 }, () => scan([input]).ms);
const report = {
  rules: entries.length,
  planBytes: JSON.stringify(plan).length,
  pageMs: timings,
  additionalFingerprints: 1000000,
  dbBytes: db.length,
  initMs,
  rss: process.memoryUsage().rss,
  scriptBytes: Buffer.byteLength(input),
  scanMs: parsed,
};
console.log(report);
writeFileSync("tools/benchmark/scale.json", JSON.stringify(report, null, 2));

// Build an isolated stress extension. Production artifacts stay untouched.
const { build } = await import("esbuild");
const { mkdirSync, copyFileSync } = await import("node:fs");
const dir = "generated/stress-extension";
mkdirSync(dir, { recursive: true });
for (const file of [
  "engine.wasm",
  "signals.json",
  "manifest.json",
  "popup.css",
  "popup.html",
  "icon16.png",
  "icon32.png",
  "icon48.png",
  "icon128.png",
])
  copyFileSync("../dist/extension/" + file, dir + "/" + file);
writeFileSync(dir + "/db.bin", db);
const base = await import("../../../packages/technologies/dist/catalog.mjs");
const data = {
  plan: {
    selectors: { ...base.plan.selectors, ...plan.selectors },
    hosts: { ...base.plan.hosts, ...plan.hosts },
    paths: [...base.plan.paths, ...plan.paths],
  },
  rules: [...base.rules, ...rules],
  version: "stress",
  technologies: {
    ...base.technologies,
    ...Object.fromEntries(
      entries.map(({ name, id, layers, functions }) => [name, { id, layers, functions }]),
    ),
  },
};
await build({
  entryPoints: ["../apps/extension/popup.mjs", "../apps/extension/worker.mjs"],
  format: "esm",
  bundle: true,
  outdir: dir,
  outExtension: { ".js": ".mjs" },
  plugins: [
    {
      name: "stress",
      setup(b) {
        b.onLoad({ filter: /technologies\/dist\/catalog\.mjs$/ }, () => ({
          contents: Object.entries(data)
            .map(([k, v]) => "export const " + k + "=" + JSON.stringify(v))
            .join(";"),
        }));
      },
    },
  ],
});
