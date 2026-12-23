import assert from "node:assert/strict";
import test from "node:test";
import { loadModules, modulePlan } from "./module-plan.mts";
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
