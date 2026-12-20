import { build } from "esbuild";
import { minify } from "@swc/core";
import { parse } from "acorn";
import {
  TraceMap,
  decodedMappings,
  originalPositionFor,
} from "@jridgewell/trace-mapping";
import { packages } from "../lab/detect.mjs";
import { extractTree } from "../lab/extract.mjs";
import { resolve } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("generated/ownership", { recursive: true });
// Group every segment within a function by source package. SWC points into
// the unminified esbuild output, so follow each segment through both maps.
function attribute(code, map, parent, alias, name, seen) {
  const starts = [0];
  for (let i = 0; i < code.length; i++)
    if (code[i] === "\n") starts.push(i + 1);
  const points = [];
  for (const [line, segs] of decodedMappings(map).entries())
    for (const [col, src, l, c] of segs) {
      if (src == null) continue;
      const path = parent
        ? originalPositionFor(parent, { line: l + 1, column: c }).source
        : map.sources[src];
      const pkg = path
        ?.split("node_modules/")
        .at(-1)
        .match(/^(@[^/]+\/)?[^/]+/)?.[0];
      const owner =
        (name === "Angular" && path?.includes("/packages/core/")) ||
        pkg === alias ||
        (name === "Vue" && pkg?.startsWith("@vue/"))
          ? name
          : (pkg ?? "?");
      points.push({ offset: starts[line] + col, owner });
    }
  extractTree(
    parse(code, { ecmaVersion: "latest", sourceType: "module" }),
    true,
    (fn, h) => {
      let lo = 0,
        hi = points.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (points[mid].offset < fn.start) lo = mid + 1;
        else hi = mid;
      }
      const owners = (seen[h] ??= new Set());
      if (!points[lo] || points[lo].offset >= fn.end) owners.add("?");
      for (let i = lo; i < points.length && points[i].offset < fn.end; i++)
        owners.add(points[i].owner);
    },
  );
}
const output = {};
for (const [name, paths] of Object.entries(packages)) {
  const seen = {};
  for (const i of [0, 1, 3]) {
    if (i && !["RxJS", "Svelte", "Toolkit"].includes(name)) continue;
    const key = name.toLowerCase() + i,
      dir = resolve(i ? "scale" : ".");
    for (const p of i
      ? name === "Svelte"
        ? [key + "/internal/client", key]
        : [key]
      : paths) {
      const alias = p.match(/^(@[^/]+\/)?[^/]+/)[0];
      for (const min of [true, false]) {
        const r = await build({
          absWorkingDir: dir,
          stdin: {
            contents: `import * as ref from '${p}';globalThis.ref=ref`,
            resolveDir: dir,
          },
          bundle: true,
          write: false,
          platform: "browser",
          target: "es2022",
          minify: min,
          legalComments: "none",
          define: {
            "process.env.NODE_ENV": '"production"',
            ngDevMode: "false",
          },
          alias: i && name === "Svelte" ? { svelte: key } : {},
          sourcemap: "external",
          sourcesContent: false,
          outfile: "ref.js",
          logLevel: "silent",
        });
        const code = r.outputFiles.find((f) => f.path.endsWith(".js")).text,
          map = new TraceMap(
            r.outputFiles.find((f) => f.path.endsWith(".map")).text,
          );
        attribute(code, map, null, alias, name, seen);
        if (!min && ["RxJS", "Svelte", "Toolkit"].includes(name)) {
          const swc = await minify(code, {
            compress: true,
            mangle: true,
            ecma: 2022,
            sourceMap: true,
          });
          attribute(swc.code, new TraceMap(swc.map), map, alias, name, seen);
        }
      }
    }
  }
  output[name] = Object.fromEntries(
    Object.entries(seen).map(([h, s]) => [h, [...s].sort()]),
  );
  console.log(name, Object.keys(seen).length);
}
writeFileSync("generated/ownership/owners.json", JSON.stringify(output));
