import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";
process.chdir(dirname(fileURLToPath(import.meta.url)));
const cases = [],
  audit = [];
const digest = (x) => createHash("sha256").update(x).digest("hex");
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const lock = json("package-lock.json").packages;
function owner(path) {
  let dir = dirname(path);
  while (dir !== "." && !lock[dir]) dir = dirname(dir);
  assert.ok(dir !== ".", path);
  const { name, version } = json(join(dir, "package.json"));
  assert.equal(lock[dir].version, version);
  assert.ok(lock[dir].integrity);
  return { name, version };
}
function group(pkg, positives, negatives) {
  for (const expected of [true, false]) {
    for (const [index, [source, expression, style = "min"]] of (expected
      ? positives
      : negatives
    ).entries()) {
      const id = "blind-" + String(cases.length + 1).padStart(2, "0");
      const input =
        (style === "cjs"
          ? "const m=require(" + JSON.stringify(source) + ");"
          : "import * as m from " + JSON.stringify(source) + ";") +
        "globalThis.widget=" +
        expression +
        ";";
      const args = [
        "--bundle",
        "--platform=browser",
        "--target=es2020",
        "--legal-comments=none",
        '--define:process.env.NODE_ENV="production"',
        "--metafile=meta.json",
        "--outfile=bundle.js",
        "--log-level=error",
        style === "esm" ? "--format=esm" : "--format=iife",
      ];
      args.push(...(style === "esm" ? ["--minify-whitespace", "--minify-syntax"] : ["--minify"]));
      execFileSync(
        "./node_modules/@esbuild/" + process.platform + "-" + process.arch + "/bin/esbuild",
        args,
        { input },
      );
      const js = readFileSync("bundle.js", "utf8");
      const output = json("meta.json").outputs["bundle.js"];
      assert.equal(output.imports.length, 0);
      const retained = Object.entries(output.inputs)
        .filter(([path, x]) => path !== "<stdin>" && x.bytesInOutput > 0)
        .map(([path, { bytesInOutput }]) => ({
          path,
          ...owner(path),
          bytesInOutput,
          sha256: digest(readFileSync(path)),
        }));
      assert.ok(retained.length);
      const direct = source.split("/")[0];
      assert.ok(
        retained.some((x) => x.path.startsWith("node_modules/" + direct + "/")),
        input,
      );
      assert.equal(
        retained.some((x) => x.name === pkg),
        expected,
        input,
      );
      assert.ok(!cases.some((c) => c.js === js));
      audit.push({ id, input, args, sha256: digest(js), retained });
      cases.push({ id, pkg, expected, js });
    }
  }
}
group(
  "react-redux",
  [
    ["react-redux", "()=>m.useSelector(s=>s.cart.total)"],
    ["react-redux", "m.Provider", "esm"],
    ["rr-old", "m.connect(s=>({title:s.title}))"],
    ["react-redux", "m.useDispatch", "cjs"],
  ],
  [
    ["redux", 'm.createStore((s=0,a)=>a.type==="add"?s+1:s)'],
    ["zustand", 'm.create(()=>({title:"Shop"}))'],
    ["use-sync-external-store/shim/with-selector", "m.useSyncExternalStoreWithSelector", "cjs"],
    ["react", "m.createContext(null)", "esm"],
  ],
);
group(
  "d3-shape",
  [
    ["d3-shape", "m.line().curve(m.curveMonotoneX)"],
    ["d3-shape", "m.arc().innerRadius(10).outerRadius(80)", "esm"],
    ["shape-old", 'm.stack().keys(["east","west"])'],
    ["d3-shape", "m.symbol().type(m.symbolStar)", "cjs"],
  ],
  [
    ["d3-path", "pts=>{let p=m.path();for(let [x,y] of pts)p.lineTo(x,y);return String(p)}"],
    ["d3-hierarchy", "m.tree().size([300,200])"],
    ["d3-scale", "m.scaleLinear().range([0,300])", "esm"],
    ["d3-interpolate", 'm.interpolateString("M0,0","M10,20")'],
  ],
);
group(
  "clsx",
  [
    ["clsx", 'active=>m.clsx("row",{active})'],
    ["clsx/lite", '(a,b)=>m.default("btn",a,b)', "esm"],
    ["cx-old", 'flags=>m.default(["nav",flags])'],
    ["clsx", '(s,b)=>m(s,b&&"bold")', "cjs"],
  ],
  [
    ["classnames", 'active=>m.default("row",{active})'],
    ["classcat", 'flags=>m.default(["nav",flags])'],
    ["tailwind-merge", '(a,b)=>m.twJoin("btn",a,b)', "esm"],
    ["classnames/dedupe", '(s,b)=>m(s,b&&"bold")', "cjs"],
  ],
);
group(
  "fast-deep-equal",
  [
    ["fast-deep-equal", "(a,b)=>m.default(a.props,b.props)"],
    ["fast-deep-equal/es6", "m.default", "esm"],
    ["fde-old", "(x,y)=>!m(x,y)", "cjs"],
    ["fast-deep-equal/react", "m.default"],
  ],
  [
    ["dequal", "m.dequal"],
    ["react-fast-compare", "m.default"],
    ["lodash.isequal", "m", "cjs"],
    ["dequal/lite", "(x,y)=>!m.dequal(x,y)", "esm"],
  ],
);
for (const name of ["meta.json", "bundle.js"]) unlinkSync(name);
for (const [name, rows] of [
  ["cases", cases],
  ["audit", audit],
])
  writeFileSync(name + ".json", JSON.stringify(rows, null, 2) + "\n");
