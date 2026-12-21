// Run from the repo root after building. An optional index path supports before/after checks.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { engine } from "@fox-dive/parser";
import assert from "node:assert/strict";
import * as detector from "@fox-dive/engine";
const training = resolve("tools/fingerprints/training");
const { build } = createRequire(training + "/package.json")("esbuild");
const scan = await engine(
  readFileSync("dist/assets/engine.wasm"),
  readFileSync(process.argv[2] ?? "dist/assets/catalog.bin"),
  JSON.parse(readFileSync("dist/assets/signals.json")),
);
const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url)));
for (const [pkg, { exports: names, include, exclude }] of Object.entries(cases)) {
  const result = await build({
    stdin: {
      contents: "export {" + names + '} from "' + pkg + '"',
      resolveDir: pkg === "alpinejs" ? resolve("labs/pilot") : training + "/current",
    },
    bundle: true,
    minify: true,
    format: "esm",
    write: false,
    legalComments: "none",
    metafile: true,
  });
  const files = [{ code: result.outputFiles[0].text }];
  const findings = detector.inspect(scan, files);
  if (files[0].error) throw Error(files[0].error);
  const display = detector.products(findings);
  if (!process.argv[2]) {
    for (const name of include)
      assert.equal(
        display.filter((f) => f.name === name).length,
        1,
        pkg + " missing or duplicate " + name,
      );
    for (const name of exclude)
      assert(!display.some((f) => f.name === name), pkg + " unexpectedly reported " + name);
  }
  console.log(
    pkg,
    JSON.stringify(findings.map((f) => f.name)),
    JSON.stringify(display.map((f) => f.name)),
  );
}
