import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { digest, explain, ids, load, pack, root, wasm } from "./inventory.mts";

export type Row = {
  key: string;
  offset: number;
  boundaryMatch?: boolean;
  exportOf?: string;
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
type Target = "redux" | "axios";
export function context(target: Target) {
  const folder = join(root, target === "redux" ? "modules" : target);
  const selection = JSON.parse(read(join(folder, "selection.json"), "utf8"));
  assert.equal(selection.package, target);
  const inventoryPath = join(folder, "observations.bin");
  function stamp() {
    const inputs = ["package.json", "package-lock.json"]
      .map((f) => join(folder, f))
      .concat(
        join(root, "module-collect.mts"),
        join(root, "trace.mts"),
        ...["bundle.mts", "extract.mts", "package-lock.json"].map(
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
  function loadModules(): Build[] {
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
  function modulePlan(builds: Build[], exclude: Record<string, string> = selection.exclude) {
    const other = context(target === "redux" ? "axios" : "redux").loadModules();
    const foreign = new Set(other.flatMap((b) => b.rows.map((r) => r.key)));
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
      else if (foreign.has(key) || explain(all, key).owners.some((o) => o !== target))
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
  return { folder, selection, inventoryPath, stamp, loadModules, modulePlan };
}
export const { loadModules, modulePlan } = context("redux");
if (import.meta.main) {
  const target = process.argv.includes("--axios") ? "axios" : "redux";
  const { loadModules, modulePlan } = context(target);
  const builds = loadModules();
  const { votes, rejected } = modulePlan(builds);
  const query = process.argv.slice(2).find((a) => a !== "--axios");
  if (query) {
    for (const b of builds)
      for (const row of b.rows)
        if (row.key === query || row.name === query)
          console.log(b.version, b.file, b.variant, row, rejected.get(row.key) ?? "accepted");
  } else {
    console.log({
      keys: votes.size,
      bytes: pack(votes, target).length,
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
