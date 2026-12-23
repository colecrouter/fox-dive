import assert from "node:assert/strict";
import test from "node:test";
import { gzipSync } from "node:zlib";
import { engine } from "../../packages/parser/index.mts";
import { scanner } from "./scan.mts";
import { pack, compile, explain, hashes, ids, load, plan, selections, wasm } from "./inventory.mts";

const all = ids.map((id) => load(id));
const shared = "52946eccc7e01e0ef02d12fc";
const sources = selections();
const votes = plan(all);
test("unselected Angular/Svelte conflict survives selection and owner remapping", () => {
  const { owners, evidence } = explain(all, shared);
  assert.deepEqual(owners, ["@angular/core", "svelte"]);
  assert.equal(evidence.length, 3);
  assert(evidence.every((e) => e.entry.endsWith(" readable")));
  assert(!votes.has(shared));
  assert.deepEqual(explain(all, shared, new Map([["svelte", "@angular/core"]])).owners, [
    "@angular/core",
  ]);
  assert.deepEqual(explain(all, shared).owners, owners);
});
test("new observation alone disqualifies an existing transformed selection", () => {
  const copy = structuredClone(all);
  const key = [...votes].find(([h, k]) => h !== k)![0];
  const b = copy[0].bundles[0];
  b.rows.push([key, 0, [b.paths.push("node_modules/other/index.js") - 1]]);
  assert.throws(() => plan(copy), /Ambiguous ownership/);
  b.rows.pop();
  b.runtimeOnly.push(key);
  assert.throws(() => plan(copy), /Ambiguous ownership/);
});
test("incomplete or stale data and untraceable source fail closed", () => {
  assert.throws(() => plan(all.slice(1)), /Missing inventory/);
  assert.throws(
    () => load("angular", gzipSync(JSON.stringify({ ...all[0], stamp: "old" }))),
    /Stale/,
  );
  assert.throws(() => plan(all, [sources[0].replace("5.0.1", "6.0.0")]), /provenance/);
  assert.throws(() => plan(all, [sources[0] + "// extra"]), /Source absent/);
  assert.throws(() => plan(all, [sources[0], sources[0]]), /Too few/);
});
test("two source votes survive all three builds, naive source-only votes do not", async () => {
  const db = compile(new Set(votes.keys()));
  const scan = await engine(wasm, db, []);
  assert.deepEqual(scan(sources).hits, ["redux"]);
  assert.deepEqual(scan([sources[0], sources[0]]).hits, []);
  assert.deepEqual(db, compile(new Set(plan(all, [...sources].reverse()).keys())));
  const counts = all[2].bundles.map((b) => {
    const keys = new Set(b.rows.map((r) => r[0]));
    return [
      sources.filter((s) => keys.has(hashes(s)[0])).length,
      new Set([...keys].map((k) => votes.get(k)).filter(Boolean)).size,
    ];
  });
  assert.deepEqual(counts, [
    [2, 2],
    [1, 2],
    [0, 2],
  ]);
  assert.equal(votes.size, 5);
  assert.equal(db.length, 78);
});

test("two variants of a single source function can fool the existing threshold", async () => {
  const bytes = pack(votes);
  assert.equal(bytes.length, 83);
  const scan = await scanner(bytes);
  assert.deepEqual(scan(sources), { legacy: true, votes: 2, matched: true });
  const key = hashes(sources[1])[0];
  const synthetic = new Map(votes);
  synthetic.set(key, hashes(sources[0])[0]);
  assert.deepEqual((await scanner(pack(synthetic)))(sources), {
    legacy: true,
    votes: 1,
    matched: false,
  });
});

test("Toolkit ships Redux functions without acquiring their ownership", () => {
  const toolkit = all.find((x) => x.id === "toolkit")!;
  for (const b of toolkit.bundles) {
    const keys = new Set(b.rows.map((r) => r[0]).filter((h) => votes.has(h)));
    assert.equal(keys.size, 2);
    for (const key of keys) {
      const { owners, evidence } = explain(all, key);
      assert.deepEqual(owners, ["redux"]);
      assert(evidence.some((e) => e.id === "toolkit" && e.entry === b.entry));
    }
  }
});

test("packed group IDs preserve the 256 boundary without wrapping", async () => {
  const { unpack } = await import("./scan.mts");
  for (const n of [255, 256, 257, 2714]) {
    const votes = new Map<string, string>();
    for (let i = 0; i < n; i++) votes.set(i.toString(16).padStart(24, "0"), "group" + i);
    const key = "f".repeat(24);
    votes.set(key, "group0");
    const bytes = pack(votes, "wide");
    const { groups, db } = unpack(bytes);
    assert.equal(bytes.length - db.length, (n + 1) * (n > 256 ? 2 : 1));
    assert.equal(new Set(groups.values()).size, n);
    assert.equal(groups.get(key), groups.get("0".repeat(24)));
    assert.throws(() => unpack(bytes.subarray(0, -1)));
  }
});
