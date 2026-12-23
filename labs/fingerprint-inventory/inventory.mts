import { readFileSync as read, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { join } from "node:path";

export const root = import.meta.dirname;
export const recipes = {
  angular: ["@angular/core"],
  svelte: ["svelte", "svelte/internal/client"],
  redux: ["redux"],
  toolkit: ["@reduxjs/toolkit"],
} as const;
export type Id = keyof typeof recipes;
export const ids = Object.keys(recipes) as Id[];
export const digest = (bytes: string | Buffer) => createHash("sha256").update(bytes).digest("hex");
export const wasm = read("dist/assets/engine.wasm");
const { instance } = await WebAssembly.instantiate(wasm);
const w = instance.exports as unknown as {
  memory: WebAssembly.Memory;
  reset(): void;
  reserve(n: number): number;
  chunk(n: number): number;
  hashes(): number;
  output(): number;
};
export function hashes(js: string): string[] {
  const bytes = Buffer.from(js);
  w.reset();
  const ptr = w.reserve(bytes.length);
  new Uint8Array(w.memory.buffer, ptr, bytes.length).set(bytes);
  assert.equal(w.chunk(bytes.length), 0, "Oxc parse failed");
  const len = w.hashes();
  return JSON.parse(Buffer.from(w.memory.buffer, w.output(), len).toString());
}

export type Observation = [key: string, offset: number, sources: number[], bodyDigest?: string];
export type Bundle = {
  entry: string;
  content: string;
  paths: string[];
  rows: Observation[];
  runtimeOnly: string[];
  extractorOnly: string[];
};
export type Inventory = { id: Id; stamp: string; bundles: Bundle[] };
export const file = (id: Id) => join(root, id, "observations.bin");
export function stamp(id: Id) {
  const inputs = [
    join(root, "collect.mts"),
    join(root, id, "package.json"),
    join(root, id, "package-lock.json"),
    ...["bundle.mts", "extract.mts", "package-lock.json"].map(
      (f) => "tools/fingerprints/training/" + f,
    ),
  ];
  return digest(
    JSON.stringify([1, recipes[id], digest(wasm), ...inputs.map((f) => digest(read(f)))]),
  );
}
export function load(id: Id, bytes = read(file(id))): Inventory {
  const data = JSON.parse(gunzipSync(bytes).toString());
  assert(data.id === id && data.stamp === stamp(id), "Stale inventory for " + id);
  assert.deepEqual(
    data.bundles.map((b: Bundle) => b.entry),
    [
      ...(id === "redux" ? ["redux"] : []),
      ...recipes[id].flatMap((p) => [p + " readable", p + " min"]),
    ],
  );
  return data;
}
export function explain(all: Inventory[], key: string, aliases: Map<string, string> = new Map()) {
  const owners = new Set<string>();
  const evidence = [];
  for (const { id, bundles } of all)
    for (const b of bundles) {
      if (b.runtimeOnly.includes(key) || b.extractorOnly.includes(key)) {
        owners.add("?");
        evidence.push({ id, entry: b.entry, reason: "parser disagreement" });
      }
      for (const [hash, offset, indices] of b.rows) {
        if (hash !== key) continue;
        const paths = indices.map((i) => b.paths[i]);
        if (!paths.length) owners.add("?");
        for (const path of paths) {
          const pkg = path
            .split("node_modules/")
            .at(-1)
            ?.match(/^(@[^/]+\/)?[^/]+/)?.[0];
          owners.add(path.includes("node_modules/") && pkg ? (aliases.get(pkg) ?? pkg) : "?");
        }
        evidence.push({ id, entry: b.entry, offset, paths });
      }
    }
  return { owners: [...owners].sort(), evidence };
}
export function selections() {
  return readdirSync(join(root, "redux"))
    .filter((f) => f.endsWith(".js"))
    .sort()
    .map((f) => read(join(root, "redux", f), "utf8"));
}
export function plan(all: Inventory[], sources = selections()) {
  assert.deepEqual(all.map((x) => x.id).sort(), ids.slice().sort(), "Missing inventory");
  const votes = new Map<string, string>();
  const bundles = all.find((x) => x.id === "redux")!.bundles;
  for (const source of sources) {
    const body = source.slice(source.indexOf("*/\n") + 3).trimEnd();
    assert(
      source.startsWith(
        "/**\n * @package redux\n * @version 5.0.1\n * @source https://unpkg.com/redux@5.0.1/dist/redux.mjs\n * @license MIT (see LICENSE.md)\n */\n",
      ),
      "Invalid provenance",
    );
    const result = hashes(source);
    assert.equal(result.length, 1, "Expected one fingerprint per selection");
    const [key] = result;
    assert(
      all
        .find((x) => x.id === "redux")!
        .bundles[0].rows.some(([hash, , , d]) => hash === key && d === digest(body)),
      "Source absent from locked release",
    );
    for (const b of bundles) {
      const matches = b.rows.filter((r) => r[3] === digest(body));
      assert.equal(matches.length, 1, "Expected one mapped function in " + b.entry);
      const variant = matches[0][0];
      assert.deepEqual(
        explain(all, variant).owners,
        ["redux"],
        "Ambiguous ownership for " + variant,
      );
      assert(!votes.has(variant) || votes.get(variant) === key, "Overlapping selections");
      votes.set(variant, key);
    }
  }
  assert(new Set(votes.values()).size >= 2, "Too few distinct votes");
  return votes;
}
export function compile(keys: Set<string>, name = "redux") {
  const counts = Buffer.alloc(8);
  counts.writeUInt32LE(keys.size, 4);
  return Buffer.concat([
    Buffer.from(name + "\0"),
    counts,
    Buffer.from([...keys].sort().join(""), "hex"),
    Buffer.alloc(4),
  ]);
}
// One package, base votes only. Keep variant IDs aligned with the sorted keys.
export function pack(votes: Map<string, string>, name = "redux") {
  const families = [...new Set(votes.values())].sort();
  assert(families.length <= 65536);
  const width = families.length > 256 ? 2 : 1;
  const ids = new Map(families.map((name, i) => [name, i]));
  const bytes = Buffer.alloc(width * votes.size);
  for (const [i, key] of [...votes.keys()].sort().entries())
    bytes.writeUIntLE(ids.get(votes.get(key)!)!, i * width, width);
  return Buffer.concat([compile(new Set(votes.keys()), name), bytes]);
}
if (import.meta.main) {
  const all = ids.map((id) => load(id));
  const key = process.argv[2];
  if (key) console.log(JSON.stringify(explain(all, key), null, 2));
  else
    console.log({
      selected: selections().map((s) => hashes(s)[0]),
      bytes: pack(plan(all)).length,
      variants: Object.fromEntries(plan(all)),
      inventory: all.map(({ id, bundles }) => ({
        id,
        rows: bundles.reduce((n, b) => n + b.rows.length, 0),
        disagreements: bundles.reduce(
          (n, b) => n + b.runtimeOnly.length + b.extractorOnly.length,
          0,
        ),
      })),
    });
}
