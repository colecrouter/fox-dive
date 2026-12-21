import { build } from "esbuild";
import { minify } from "@swc/core";
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { wasm, cases } from "../pipeline/engines.mjs";
import assert from "node:assert/strict";
const extract = await wasm();
const reference = new Set(
  ["signals", "signals.swc"].flatMap(
    (n) => JSON.parse(read("generated/scale/" + n + ".json")).functions,
  ),
);
// Calibrate on the four direct signals controls only, without Solid examples.
const chosen = new Set();
for (const test of cases.filter((x) => x.app === "signals")) {
  const hits = reference.intersection(
    new Set(extract(test.chunks, true).functions),
  );
  assert(hits.size >= 12);
  for (const h of [...hits].sort().slice(0, 12)) chosen.add(h);
}
save("native/signals.json", JSON.stringify([...chosen].sort()));
const rows = [];
for (const memo of [false, true])
  for (const tool of ["esbuild", "SWC"]) {
    const pairs = [];
    for (const pkg of ["solid-js", "@solidjs/signals"]) {
      const contents = `import {createRoot,createSignal,createMemo} from '${pkg}';globalThis.out=createRoot(()=>{const [n]=createSignal(globalThis.input);return ${memo ? "createMemo(()=>n()+4)()" : "n()+4"}})`;
      const b = await build({
        stdin: { contents, resolveDir: process.cwd() },
        bundle: true,
        write: false,
        metafile: true,
        minify: tool === "esbuild",
        target: "es2022",
        legalComments: "none",
      });
      const inputs = Object.values(b.metafile.outputs)[0].inputs;
      const solidBytes = Object.entries(inputs)
        .filter(([name]) => name.includes("node_modules/solid-js/"))
        .reduce((n, [, v]) => n + v.bytesInOutput, 0);
      let js = b.outputFiles[0].text;
      if (tool === "SWC")
        js = (await minify(js, { compress: true, mangle: true, ecma: 2022 }))
          .code;
      const features = new Set(extract([js], true).functions);
      pairs.push({
        pkg,
        solidBytes,
        features,
        count: features.size,
        signals: features.intersection(chosen).size,
      });
    }
    const [a, b] = pairs;
    rows.push({
      memo,
      tool,
      solidBytesBeforeSWC: a.solidBytes,
      solidOnly: a.features.difference(b.features).size,
      directOnly: b.features.difference(a.features).size,
      shared: a.features.intersection(b.features).size,
      signalHits: [a.signals, b.signals],
    });
  }
console.table(rows);
save("native/solid.json", JSON.stringify(rows, null, 2));
