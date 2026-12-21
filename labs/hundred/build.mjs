import { minify } from "@swc/core";
import { rolldown } from "rolldown";
import {
  readFileSync as read,
  writeFileSync as save,
  existsSync,
  mkdirSync,
} from "node:fs";
import { resolve } from "node:path";
import { TraceMap } from "@jridgewell/trace-mapping";
import { owner, reference, define, code, es } from "./reference.mjs";
import { engine } from "../native/engine.mjs";
import { wasm } from "../pipeline/engines.mjs";
mkdirSync("generated/hundred", { recursive: true });
const extract = await wasm();
const check = await engine(
  read("native/engine.wasm"),
  read("ownership/reselected.bin"),
  [],
);
const api = read("hundred/apis.txt", "utf8")
  .trim()
  .split("\n")
  .map((s) => s.split(" "));
const pkgs = api.map((a) => a[0]);
async function roll(dir, contents) {
  const file = dir + "/entry.mjs";
  save(file, contents);
  const b = await rolldown({
    input: file,
    cwd: dir,
    platform: "browser",
    transform: { define },
    onLog(level, l) {
      if (l.code === "UNRESOLVED_IMPORT") throw Error(l.message);
    },
  });
  try {
    const { output } = await b.generate({
      format: "es",
      minify: true,
      codeSplitting: false,
    });
    const chunks = output.filter((o) => o.type === "chunk");
    if (chunks.length !== 1) throw Error("split");
    return {
      js: chunks[0].code,
      truth: [
        ...new Set(
          Object.entries(chunks[0].modules)
            .filter(([, v]) => v.renderedLength > 0)
            .map(([f]) => owner(f))
            .filter((p) => pkgs.includes(p)),
        ),
      ],
    };
  } finally {
    await b.close();
  }
}
for (const [p, a, b] of api) {
  const file = "generated/hundred/" + p.replace("/", "_") + ".json";
  if (
    existsSync(file) &&
    !process.argv.includes(p) &&
    !process.argv.includes("--all")
  ) {
    const prior = JSON.parse(read(file));
    if (
      prior.a === a &&
      prior.b === b &&
      !prior.errors.length &&
      ["current", "older"].every(
        (d, i) =>
          JSON.parse(
            read("hundred/" + d + "/node_modules/" + p + "/package.json"),
          ).version === prior.versions[i],
      )
    )
      continue;
  }
  const data = { p, a, b, versions: [], samples: [], errors: [] },
    refs = {};
  async function attempt(key, fn) {
    try {
      await fn();
    } catch (e) {
      data.errors.push([key, e.message.slice(0, 260)]);
      console.log("ERROR", p, key, e.message.slice(0, 200));
    }
  }
  function add(group, tool, { js, truth }) {
    const hashes = extract([js], true).functions,
      shapes = check([js]).shapes;
    data.samples.push({
      group,
      tool,
      truth,
      hashes,
      shapes,
      bytes: Buffer.byteLength(js),
    });
  }
  for (const cohort of ["current", "older"]) {
    const dir = resolve("hundred/" + cohort);
    data.versions.push(
      JSON.parse(read(dir + "/node_modules/" + p + "/package.json")).version,
    );
    if (cohort === "current")
      await attempt("ref", async () => {
        for (const min of [true, false]) {
          const { js, map } = await es(dir, code(p, "*"), min, true);
          reference(js, map, null, refs);
          if (!min) {
            const r = await minify(js, {
              compress: true,
              mangle: true,
              ecma: 2022,
              sourceMap: true,
            });
            reference(r.code, new TraceMap(r.map), map, refs);
          }
        }
      });
    for (const group of cohort === "current"
      ? ["train", "current"]
      : ["older"]) {
      const input = code(p, group === "train" ? a : b);
      await attempt(group + "-es", async () =>
        add(group, "esbuild", await es(dir, input, true)),
      );
      await attempt(group + "-swc", async () => {
        const r = await es(dir, input, false);
        r.js = (
          await minify(r.js, { compress: true, mangle: true, ecma: 2022 })
        ).code;
        add(group, "SWC", r);
      });
      if (group !== "train")
        await attempt(group + "-roll", async () =>
          add(group, "Rolldown", await roll(dir, input)),
        );
    }
  }
  data.refs = Object.fromEntries(
    Object.entries(refs).map(([h, s]) => [h, [...s]]),
  );
  save(file, JSON.stringify(data));
  console.log("done", p, data.samples.length, Object.keys(refs).length);
}
// Ten multi-package entries, interleaving unrelated packages.
const mixed = [];
for (let i = 0; i < 10; i++) {
  const subset = api.filter((_, j) => j % 10 === i);
  const source = subset
    .map(
      ([p, , k], j) =>
        `import {${k} as x${j}} from '${p}';globalThis.demo${j}=x${j}`,
    )
    .join("\n");
  const { js, truth } = await es(resolve("hundred/older"), source, true);
  save("generated/hundred/mix" + i + ".js", js);
  mixed.push({
    p: "mix" + i,
    imports: subset.map((x) => x[0]),
    truth,
    hashes: extract([js], true).functions,
    shapes: check([js]).shapes,
    bytes: Buffer.byteLength(js),
    group: "mixed",
    tool: "esbuild",
  });
}
save("generated/hundred/mixed.json", JSON.stringify(mixed));
