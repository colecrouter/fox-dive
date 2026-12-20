import { cases, js, wasm } from "./engines.mjs";
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { spawnSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
const q = (v, p = 0.5) =>
  v.toSorted((a, b) => a - b)[Math.ceil(v.length * p) - 1];
const startCase = cases.toSorted((a, b) => a.bytes - b.bytes)[63];
const names = ["Acorn", "Oxc"];
if (process.argv[2]) {
  const name = process.argv[2];
  const start = performance.now();
  const engine = name === "Acorn" ? js() : await wasm();
  const init = performance.now() - start;
  const output = engine(startCase.chunks);
  console.log(
    JSON.stringify({
      name,
      init,
      total: performance.now() - start,
      count: output.length,
    }),
  );
} else {
  const cold = [];
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 2; j++) {
      const name = names[(i + j) % 2];
      const proc = spawnSync(
        process.execPath,
        [fileURLToPath(import.meta.url), name],
        { encoding: "utf8" },
      );
      if (proc.status) throw Error(proc.stderr);
      cold.push(JSON.parse(proc.stdout));
    }
  console.log("cold complete");
  const engines = [js(), await wasm()];
  const samples = [];
  for (let pass = -1; pass < 3; pass++) {
    for (const [i, { chunks }] of cases.entries())
      for (let j = 0; j < 2; j++) {
        const idx = (i + j + pass + 1) % 2;
        const start = performance.now();
        const hits = engines[idx](chunks);
        const elapsed = performance.now() - start;
        if (hits.length !== 11) throw Error("incomplete results");
        if (pass >= 0) samples.push({ i, pass, name: names[idx], elapsed });
      }
    console.log("pass", pass);
  }
  const summary = {};
  for (const name of names) {
    const times = cases.map((_, i) =>
      q(
        samples
          .filter((s) => s.name === name && s.i === i)
          .map((s) => s.elapsed),
      ),
    );
    const fresh = cold.filter((s) => s.name === name);
    summary[name] = {
      median: q(times),
      p95: q(times, 0.95),
      max: q(times, 1),
      sum: times.reduce((a, b) => a + b),
      cold: q(fresh.map((x) => x.total)),
      init: q(fresh.map((x) => x.init)),
    };
  }
  const sizes = Object.fromEntries(
    ["engine.wasm", "db.json"].map((n) => {
      const buf = read(new URL(n, import.meta.url));
      return [n, { raw: buf.length, gzip: gzipSync(buf, { level: 9 }).length }];
    }),
  );
  const result = {
    summary,
    sizes,
    node: process.version,
    cases: cases.map(({ chunks, ...meta }) => meta),
    cold,
    samples,
  };
  save(
    new URL("timings.json", import.meta.url),
    JSON.stringify(result, null, 2),
  );
  console.log(summary, sizes);
}
