import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { digest, explain, ids, load, pack, root, wasm } from "./inventory.mts";

export const folder = join(root, "modules");
export const selection = JSON.parse(read(join(folder, "selection.json"), "utf8"));
assert.equal(selection.package, "redux");
export const inventoryPath = join(folder, "observations.bin");
export type Row = {
  key: string;
  offset: number;
  boundaryMatch?: boolean;
  paths: string[];
  name?: string;
  line?: number;
  reason?: string;
};
export type Build = {
  version: string;
  file: string;
  variant: string;
  sourceDigest: string;
  rows: Row[];
};
export function stamp() {
  const inputs = ["package.json", "package-lock.json"]
    .map((f) => join(folder, f))
    .concat(
      join(root, "module-collect.mts"),
      ...["bundle.mjs", "extract.mjs", "package-lock.json"].map(
        (f) => "tools/fingerprints/training/" + f,
      ),
    );
  return digest(
    JSON.stringify([
      selection.package,
      selection.license,
      selection.modules,
      digest(wasm),
      ...inputs.map((f) => digest(read(f))),
    ]),
  );
}
export function loadModules(): Build[] {
  const data = JSON.parse(gunzipSync(read(inventoryPath)).toString());
  assert.equal(data.stamp, stamp(), "Stale module observations");
  assert.deepEqual(
    data.builds.map((b: Build) => [b.version, b.file, b.variant]),
    selection.modules.flatMap((m: Build) =>
      ["readable", "min", "swc"].map((v) => [m.version, m.file, v]),
    ),
  );
  return data.builds;
}
export function modulePlan(builds: Build[], exclude: Record<string, string> = selection.exclude) {
  const all = ids.map((id) => load(id));
  const grouped = new Map<string, Row[]>();
  for (const b of builds)
    for (const row of b.rows) {
      if (!grouped.has(row.key)) grouped.set(row.key, []);
      grouped.get(row.key)!.push(row);
    }
  const votes = new Map<string, string>(),
    rejected = new Map<string, string>();
  for (const [key, rows] of grouped) {
    const names = new Set(rows.map((r) => r.name));
    const name = rows[0].name;
    const reason = rows.find((r) => r.reason)?.reason;
    if (reason) rejected.set(key, reason);
    else if (!name || names.size !== 1) rejected.set(key, "ambiguous source");
    else if (explain(all, key).owners.some((o) => o !== "redux"))
      rejected.set(key, "conflicting ownership");
    else if (Object.hasOwn(exclude, name)) rejected.set(key, "excluded");
    else votes.set(key, name);
  }
  for (const [name, reason] of Object.entries(exclude)) {
    assert(
      builds.some((b) => b.rows.some((r) => r.name === name)),
      "Unknown exclusion " + name,
    );
    assert(typeof reason === "string" && reason.trim(), "Missing exclusion reason");
  }
  return { votes, rejected };
}
if (import.meta.main) {
  const builds = loadModules();
  const { votes, rejected } = modulePlan(builds);
  const query = process.argv[2];
  if (query) {
    for (const b of builds)
      for (const row of b.rows)
        if (row.key === query || row.name === query)
          console.log(b.version, b.file, b.variant, row, rejected.get(row.key) ?? "accepted");
  } else {
    console.log({
      keys: votes.size,
      bytes: pack(votes).length,
      rejected: Object.fromEntries(
        Object.entries(Object.groupBy([...rejected.values()], (r) => r)).map(([reason, rows]) => [
          reason,
          rows!.length,
        ]),
      ),
    });
    for (const name of new Set(votes.values()))
      console.log(name, [...votes.values()].filter((n) => n === name).length);
  }
}
