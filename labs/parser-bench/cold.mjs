// One fresh Node process per trial, using the same median-sized application.
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const name = process.argv[2];
if (!name) {
  const samples = [];
  const names = ["acorn", "oxc", "swc", "biome"];
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 4; j++) {
      const parser = names[(i + j) % 4];
      const child = spawnSync(process.execPath, ["cold.mjs", parser], {
        encoding: "utf8",
      });
      if (child.status !== 0) throw Error(child.stderr);
      samples.push(JSON.parse(child.stdout));
    }
  for (const parser of names)
    console.log(
      parser,
      ...["load", "total"].map(
        (k) =>
          samples
            .filter((x) => x.name === parser)
            .map((x) => x[k])
            .sort((a, b) => a - b)[4],
      ),
    );
  save("cold.json", JSON.stringify(samples, null, 2));
} else {
  const { app, tool, bytes } = JSON.parse(read("../lab/timing.json")).sort(
    (a, b) => a.bytes - b.bytes,
  )[63];
  const dir = "../generated/apps/" + app + "/" + tool + "/";
  const chunks = JSON.parse(read(dir + "ok.json")).files.map((f) =>
    read(dir + f, "utf8"),
  );
  let parse;
  const start = performance.now();
  if (name === "acorn") {
    const ac = await import("./acorn.min.mjs");
    parse = (s) => ac.parse(s, { ecmaVersion: "latest", sourceType: "module" });
  } else {
    const {
      instance: { exports: w },
    } = await WebAssembly.instantiate(read(name + ".wasm"), {});
    const ptr = w.reserve(bytes);
    const enc = new TextEncoder();
    parse = (s) => {
      const { written } = enc.encodeInto(
        s,
        new Uint8Array(w.memory.buffer, ptr, bytes),
      );
      if (w.analyze(ptr, written)) throw Error("diagnostics");
    };
  }
  const load = performance.now() - start;
  for (const c of chunks) parse(c);
  console.log(
    JSON.stringify({
      name,
      app,
      tool,
      bytes,
      load,
      total: performance.now() - start,
    }),
  );
}
