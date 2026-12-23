import assert from "node:assert/strict";
import test from "node:test";
import { context, loadModules, modulePlan } from "./module-plan.mts";
import { pack } from "./inventory.mts";
const builds = loadModules();
const { votes, rejected } = modulePlan(builds);
test("accepted module keys have one attributable function and source location", () => {
  assert(votes.size > 0);
  for (const b of builds)
    for (const r of b.rows) {
      if (!votes.has(r.key)) continue;
      assert.equal(r.name, votes.get(r.key));
      assert(r.line && r.line > 0);
      assert.equal(r.paths.length, 1);
      assert(r.paths[0].endsWith("/" + b.file));
    }
  assert.deepEqual(pack(votes), pack(modulePlan([...builds].reverse()).votes));
});
test("exclude one function across versions and variants without recollection", () => {
  const name = "createStore.dispatch";
  const filtered = modulePlan(builds, { [name]: "test exclusion" });
  const targets = [...votes].filter(([, n]) => n === name);
  assert(targets.length > 1);
  assert.deepEqual(filtered.votes, new Map([...votes].filter(([, n]) => n !== name)));
  for (const [key] of targets) assert.equal(filtered.rejected.get(key), "excluded");
  assert.throws(() => modulePlan(builds, { typo: "test" }), /Unknown exclusion/);
  assert.throws(() => modulePlan(builds, { [name]: " " }), /Missing exclusion reason/);
});
test("conflicting attribution, dependencies and unmapped functions abstain", () => {
  assert([...rejected.values()].includes("outside module"));
  assert.equal(rejected.get("6598299cc819994783d97fa9"), "ambiguous source");
  assert.equal(rejected.get("3b31b5ca2bc5ce46df310dd1"), "no enclosing function");
  const copy = structuredClone(builds);
  const key = [...votes.keys()][0];
  copy[0].rows.push({
    key,
    offset: 0,
    paths: ["node_modules/other/file.js"],
    reason: "outside module",
  });
  assert(!modulePlan(copy).votes.has(key));
});
test("both SWC releases map the enclosing combineReducers function by its boundaries", () => {
  const swc = builds.filter((b) => b.variant === "swc");
  assert.equal(swc.length, 2);
  for (const b of swc)
    assert(b.rows.some((r) => r.boundaryMatch && votes.get(r.key) === "combineReducers"));
});

test("Axios selection keeps file-qualified functions across three builds", () => {
  const axios = context("axios");
  const refs = axios.loadModules();
  const { votes } = axios.modulePlan(refs);
  const files = new Set<string>();
  for (const b of refs)
    for (const row of b.rows) {
      if (!votes.has(row.key)) continue;
      const path = row.paths[0].slice("node_modules/axios/".length);
      assert(path.startsWith("lib/") && row.name?.startsWith(path + "#") && row.line);
      files.add(path);
    }
  assert.equal(files.size, 40);
  const name = "lib/core/AxiosHeaders.js#parseParameters";
  assert([...votes.values()].includes(name));
  const filtered = axios.modulePlan(refs, { [name]: "review" });
  assert.deepEqual(filtered.votes, new Map([...votes].filter(([, n]) => n !== name)));
});
test("a rejected observation in another inventory can block a candidate", () => {
  const axios = context("axios");
  const refs = axios.loadModules();
  const key = [...rejected.keys()][0];
  refs[0].rows.push({
    key,
    name: "lib/fake.js#test",
    paths: ["node_modules/axios/lib/fake.js"],
    offset: 0,
  });
  assert.equal(axios.modulePlan(refs).rejected.get(key), "conflicting ownership");
});
