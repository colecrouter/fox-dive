import { readFileSync as read, writeFileSync as save } from "node:fs";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";
import { chdir } from "node:process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
chdir(fileURLToPath(new URL(".", import.meta.url)));
const cases = JSON.parse(read("../lab/timing.json")).map(({ app, tool }) => {
  const dir = "../generated/apps/" + app + "/" + tool + "/";
  return {
    app,
    tool,
    chunks: JSON.parse(read(dir + "ok.json")).files.map((f) =>
      read(dir + f, "utf8"),
    ),
  };
});
const max = Math.max(
  ...cases.flatMap((x) => x.chunks.map((s) => Buffer.byteLength(s))),
);
await build({
  stdin: { contents: 'export {parse} from "acorn"', resolveDir: process.cwd() },
  bundle: true,
  minify: true,
  format: "esm",
  legalComments: "none",
  outfile: "acorn.min.mjs",
});
const encoder = new TextEncoder();
const backends = {};
const summary = {};
const selected = process.argv.slice(2);
for (const name of selected.length
  ? selected
  : ["acorn", "oxc", "swc", "biome"]) {
  const acorn = name === "acorn";
  const file = acorn ? "acorn.min.mjs" : name + ".wasm";
  const bytes = read(file);
  summary[name] = {
    bytes: bytes.length,
    gzip: gzipSync(bytes, { level: 9 }).length,
  };
  if (acorn) {
    const { parse } = await import("./acorn.min.mjs");
    backends[name] = (src) => {
      parse(src, { ecmaVersion: "latest", sourceType: "module" });
      return 0;
    };
  } else {
    const {
      instance: { exports: w },
    } = await WebAssembly.instantiate(bytes, {});
    const ptr = w.reserve(max);
    backends[name] = (src) => {
      const { written, read } = encoder.encodeInto(
        src,
        new Uint8Array(w.memory.buffer, ptr, max),
      );
      assert.equal(read, src.length);
      return w.analyze(ptr, written);
    };
  }
}
const names = Object.keys(backends);
const samples = [];
const q = (a, p) => a.toSorted((a, b) => a - b)[Math.ceil(a.length * p) - 1];
for (let round = -1; round < 3; round++) {
  for (const [i, c] of cases.entries()) {
    for (let j = 0; j < names.length; j++) {
      const name = names[(i + j + round + 1) % names.length],
        parse = backends[name];
      const start = performance.now();
      let errors = 0;
      for (const src of c.chunks) errors += parse(src);
      const ms = performance.now() - start;
      if (round >= 0) samples.push({ name, round, i, ms, errors });
      if (errors && round === -1)
        console.warn("diagnostics", name, c.app, c.tool, errors);
    }
  }
  console.log("pass", round);
}
for (const name of names) {
  const runs = samples.filter((r) => r.name === name);
  const times = cases.map((_, i) =>
    q(
      runs.filter((r) => r.i === i).map((r) => r.ms),
      0.5,
    ),
  );
  Object.assign(summary[name], {
    median: q(times, 0.5),
    p95: q(times, 0.95),
    total: times.reduce((a, b) => a + b, 0),
    diagnostics: runs
      .filter((r) => r.round === 0)
      .reduce((a, r) => a + r.errors, 0),
  });
}
console.table(summary);
if (!selected.length)
  save(
    "results.json",
    JSON.stringify(
      {
        node: process.version,
        summary,
        cases: cases.map(({ app, tool }) => ({ app, tool })),
        samples,
      },
      null,
      2,
    ),
  );
