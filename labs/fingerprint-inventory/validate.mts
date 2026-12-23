import { baseline } from "./baseline.mts";
// Keep the reviewed selections fixed. No case in this matrix contributes a vote.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, copyFileSync, readFileSync as read, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { engine } from "../../packages/parser/index.mjs";
import { es, code } from "../../tools/fingerprints/training/bundle.mjs";
import { ids, load, plan, pack, root, wasm, hashes } from "./inventory.mts";
import { scanner } from "./scan.mts";
const require = createRequire(resolve("tools/fingerprints/training/package.json"));
const { minify } = require("@swc/core");
const { decodedMappings, TraceMap, originalPositionFor } = require("@jridgewell/trace-mapping");
import { loadModules, modulePlan } from "./module-plan.mts";
const moduleVotes = modulePlan(loadModules()).votes;
const scanModules = await scanner(pack(moduleVotes));
const inventories = ids.map((id) => load(id));
const trial = await scanner(pack(plan(inventories)));
const redux = inventories.find((x) => x.id === "redux")!;
// Restrict the existing detector to keys seen in the locked 5.0.1 builds.
// These diagnostics never promote an unapproved observation.
const esKeys = new Set(redux.bundles.slice(1).flatMap((b) => b.rows.map((r) => r[0])));
const fullKeys = new Set(esKeys);

assert(wasm.equals(read("dist/extension/engine.wasm")));
const shipped = await engine(
  wasm,
  read("dist/extension/db.bin"),
  JSON.parse(read("dist/extension/signals.json", "utf8")),
);
const production = await engine(
  wasm,
  baseline(),
  JSON.parse(read("dist/extension/signals.json", "utf8")),
);
const cases = [
  ...["redux", "redux-patch", "redux-v4"].flatMap((pkg) =>
    ["*", "createStore", "combineReducers", "bindActionCreators", "compose"].map((name) => [
      pkg,
      name,
    ]),
  ),
  ...["*", "configureStore", "createSlice", "createAction", "createSelector"].map((name) => [
    "@reduxjs/toolkit",
    name,
  ]),
  ...["immer", "reselect", "mobx", "zustand/vanilla"].map((pkg) => [pkg, "*"]),
];
// Count retained code from mapped output, including aliased installs. Ignore
// mere imports in the input graph when tree shaking discarded all their code.
function retained(map: InstanceType<typeof TraceMap>, parent?: InstanceType<typeof TraceMap>) {
  const used = new Set<string>();
  for (const line of decodedMappings(map))
    for (const [, src, l, c] of line)
      if (src != null)
        used.add(
          parent
            ? originalPositionFor(parent, { line: l + 1, column: c }).source
            : map.sources[src],
        );
  return [...used].some((i) => /(^|\/)node_modules\/redux(?:-patch|-v4)?\//.test(i));
}
const dir = mkdtempSync(join(tmpdir(), "fox-matrix-"));
const rows = [];
const catalog = new Set(
  read("catalog/technologies/r/redux/javascript/fingerprints.txt", "utf8").match(
    /^[a-f0-9]{24}$/gm,
  ),
);
const seen = new Set<string>(),
  contributing = new Set<string>(),
  decisive = new Set<string>(),
  controls = new Set<string>();
console.log(
  "Columns: readable, minified, SWC. Each shows mapped Redux (+/-), shipping hit (Y/N), snippet/module votes.",
);
try {
  for (const f of ["package.json", "package-lock.json"])
    copyFileSync(join(root, "validation", f), join(dir, f));
  execFileSync(
    "npm",
    ["ci", "--ignore-scripts", "--legacy-peer-deps", "--no-audit", "--no-fund", "--prefer-offline"],
    { cwd: dir },
  );
  const ref = await es(dir, code("redux", "*"), false);
  const transformed = await minify(ref.js, { compress: true, mangle: true, ecma: 2022 });
  for (const h of hashes(transformed.code)) fullKeys.add(h);
  const composeChunks: string[] = [];
  for (const [pkg, name] of cases) {
    const input = code(pkg, name);
    const readable = await es(dir, input, false, true);
    const compact = await es(dir, input, true, true);
    const swc = await minify(readable.js, {
      compress: true,
      mangle: true,
      ecma: 2022,
      sourceMap: true,
    });
    const scores = [];
    for (const [build, js, map] of [
      ["readable", readable.js, readable.map],
      ["min", compact.js, compact.map],
      ["swc", swc.code, new TraceMap(swc.map)],
    ] as const) {
      const present = retained(map, build === "swc" ? readable.map : undefined);
      if (pkg.startsWith("redux")) assert(present, pkg + " " + name + " " + build);
      if (pkg !== "@reduxjs/toolkit" && !pkg.startsWith("redux")) assert(!present);
      const evidence = new Map<string, number>();
      const old = production([js], (owner: string, h: string, mask: number) => {
        if (owner === "redux") evidence.set(h, mask);
      }).hits.includes("redux");
      function passes(keys: Set<string>) {
        const masks = [...evidence].filter(([h]) => keys.has(h)).map(([, m]) => m);
        return masks.filter((m) => m & 1).length >= 2 || masks.filter((m) => m & 2).length >= 8;
      }
      const active = new Set(evidence.keys());
      assert.equal(passes(active), old);
      for (const h of evidence.keys()) {
        assert(catalog.has(h), "Rebuild the extension before comparing keys");
        if (!present) {
          controls.add(h);
          continue;
        }
        seen.add(h);
        if (!old) continue;
        contributing.add(h);
        active.delete(h);
        if (!passes(active)) decisive.add(h);
        active.add(h);
      }
      const esOnly = passes(esKeys),
        withSwc = passes(fullKeys);
      const result = trial([js]);
      if (name === "compose") composeChunks.push(js);
      const modules = scanModules([js]);
      assert.equal(shipped([js]).hits.includes("redux"), old, pkg + " " + name + " " + build);
      rows.push({ modules, pkg, name, build, present, old, passes, esOnly, withSwc, ...result });
      scores.push((present ? "+" : "-") + (old ? "Y" : "N") + result.votes + "/" + modules.votes);
    }
    console.log(pkg, name, scores.join(" "));
  }
  assert.equal(composeChunks.length, 9);
  const composeVotes = [];
  assert(
    !shipped(composeChunks, (name, key) => {
      if (name === "redux") composeVotes.push(key);
    }).hits.includes("redux"),
  );
  assert.equal(composeVotes.length, 1);
  assert.deepEqual(scanModules(composeChunks), { legacy: true, votes: 1, matched: false });
  console.log("Nine compose builds give one module vote");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log({
  catalog: catalog.size,
  selectedKeys: moduleVotes.size,
  selectedOutsideCatalog: [...moduleVotes.keys()].filter((h) => !catalog.has(h)).length,
  seen: seen.size,
  inMatches: contributing.size,
  individuallyDecisive: decisive.size,
  matchesWithOnlyDecisiveKeys: rows.filter((r) => r.present && r.passes(decisive)).length,
  controlKeys: controls.size,
});
if (process.argv.includes("--keys")) {
  for (const h of catalog)
    console.log(h, {
      seen: seen.has(h),
      inMatches: contributing.has(h),
      decisive: decisive.has(h),
      control: controls.has(h),
    });
}
for (const present of [true, false]) {
  const group = rows.filter((r) => r.present === present);
  console.log({
    present,
    total: group.length,
    shipping: group.filter((r) => r.old).length,
    esOnly: group.filter((r) => r.esOnly).length,
    withSwc: group.filter((r) => r.withSwc).length,
    trial: group.filter((r) => r.matched).length,
    modules: group.filter((r) => r.modules.matched).length,
    moduleVotesOnControls: group.filter((r) => !r.present && r.modules.votes).length,
    lost: group.filter((r) => r.old && !r.modules.matched).length,
    gained: group.filter((r) => !r.old && r.modules.matched).length,
  });
}
console.log(
  "Shipping matches outside the full 5.0.1 reference builds",
  rows.filter((r) => r.old && !r.withSwc).map((r) => [r.pkg, r.name, r.build]),
);
assert(
  rows.every((r) => r.present || (!r.matched && !r.modules.matched)),
  "Unexpected control activation",
);
if (process.argv.includes("--require-parity")) {
  assert(
    rows.every((r) => !r.present || !r.old || r.modules.matched),
    "Module selection loses shipping detections",
  );
}
