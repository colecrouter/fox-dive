import { build } from "esbuild";
import { readFileSync as read } from "node:fs";
import { parse } from "acorn";
import { extractTree } from "../lab/extract.mjs";
import {
  TraceMap,
  decodedMappings,
  originalPositionFor,
} from "@jridgewell/trace-mapping";
const pkgs = Object.keys(
  JSON.parse(read("hundred/current/package.json")).dependencies,
);
const owner = (path) => {
  if (!path?.includes("node_modules/")) return "?";
  const p = path
    .split("node_modules/")
    .at(-1)
    .match(/^(@[^/]+\/)?[^/]+/)?.[0];
  return p?.startsWith("@vue/") ? "vue" : (p ?? "?");
};
function reference(js, map, parent, refs) {
  const starts = [0],
    points = [];
  for (let i = 0; i < js.length; i++) if (js[i] === "\n") starts.push(i + 1);
  for (const [line, segs] of decodedMappings(map).entries())
    for (const [col, src, l, c] of segs) {
      if (src == null) continue;
      const path = parent
        ? originalPositionFor(parent, { line: l + 1, column: c }).source
        : map.sources[src];
      if (path) points.push([starts[line] + col, owner(path)]);
    }
  extractTree(
    parse(js, { ecmaVersion: "latest", sourceType: "module" }),
    true,
    (fn, h) => {
      let lo = 0,
        hi = points.length;
      while (lo < hi) {
        let mid = (lo + hi) >> 1;
        if (points[mid][0] < fn.start) lo = mid + 1;
        else hi = mid;
      }
      const owners = (refs[h] ??= new Set());
      for (let i = lo; i < points.length && points[i][0] < fn.end; i++)
        owners.add(points[i][1]);
    },
  );
}
const define = { "process.env.NODE_ENV": '"production"', ngDevMode: "false" };
const code = (p, k) =>
  `import ${k === "*" ? "* as x" : "{" + k + " as x}"} from '${p}';globalThis.demo=x`;
const plugins = [
  {
    name: "direct-sources",
    setup(b) {
      b.onLoad({ filter: /\.[cm]?js$/ }, ({ path }) => {
        const s = read(path, "utf8");
        if (s.includes("sourceMappingURL="))
          return { contents: s.replace(/\/\/[#@] sourceMappingURL=.*$/gm, "") };
      });
    },
  },
];
async function es(dir, contents, min, ref = false) {
  const r = await build({
    absWorkingDir: dir,
    stdin: { contents, resolveDir: dir },
    plugins,
    bundle: true,
    write: false,
    outfile: "out.js",
    target: "es2022",
    minify: min,
    legalComments: "none",
    define,
    metafile: true,
    sourcemap: ref ? "external" : false,
    sourcesContent: false,
    logLevel: "silent",
  });
  const inputs = Object.entries(r.metafile.outputs["out.js"].inputs)
    .filter(([, v]) => v.bytesInOutput > 0)
    .map(([f]) => owner(f));
  return {
    js: r.outputFiles.at(-1).text,
    truth: [...new Set(inputs.filter((p) => pkgs.includes(p)))],
    map: ref ? new TraceMap(r.outputFiles[0].text) : null,
  };
}

export { owner, reference, define, code, es };
