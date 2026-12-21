import { readFileSync as read, writeFileSync as save } from "node:fs";
import assert from "node:assert/strict";
import { engine } from "../native/engine.mjs";
const { rows } = JSON.parse(read("hundred/results.json"));
const wasm = read("native/engine.wasm"),
  signals = JSON.parse(read("native/signals.json"));
const samples = rows
  .filter((r) => r.group === "mixed")
  .map((r) => ({ ...r, js: read("generated/hundred/" + r.p + ".js", "utf8") }));
const configs = {
  baseline: "ownership/reselected.bin",
  compact: "hundred/compact.bin",
  owned: "hundred/owned.bin",
};
const results = {};
const med = (a) => a.toSorted((a, b) => a - b)[Math.floor(a.length / 2)];
for (const [key, file] of Object.entries(configs)) {
  const db = read(file),
    load = [],
    times = [],
    per = [];
  let scan;
  for (let i = 0; i < 6; i++) {
    const start = performance.now();
    scan = await engine(wasm, db, signals);
    if (i) load.push(performance.now() - start);
  }
  for (const sample of samples) {
    const runs = [];
    for (let i = 0; i < 6; i++) {
      const t = scan([sample.js]);
      if (i) runs.push(t.ms);
      if (key !== "baseline") {
        const names = t.hits.map(
          (n) =>
            ({
              RxJS: "rxjs",
              Effect: "effect",
              Toolkit: "@reduxjs/toolkit",
              Zustand: "zustand",
            })[n] ?? n,
        );
        assert.deepEqual(
          [...new Set(names)].sort(),
          sample.hits[key === "owned" ? "hybrid" : "smallHybrid"].sort(),
        );
      }
    }
    times.push(med(runs));
    per.push({
      id: sample.p,
      bytes: Buffer.byteLength(sample.js),
      ms: med(runs),
    });
  }
  results[key] = { load: med(load), scan: med(times), per };
  console.log(key, med(load), med(times));
}
save("hundred/timing.json", JSON.stringify(results, null, 2));
