// Bound the migration by shipping keys. Never promote unreviewed observations.
import { readFileSync as read } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import assert from "node:assert/strict";
import { engine } from "@fox-dive/parser";
import { registerHooks } from "node:module";
import { unpack } from "./scan.mts";
import { definitions, names } from "../../tools/fingerprints/source.mjs";
import { owner } from "../../tools/fingerprints/training/bundle.mjs";
import { digest, wasm, pack } from "./inventory.mts";
import type { Row } from "./module-plan.mts";
const [dir, quality = "labs/generated/quality"] = process.argv
  .slice(2)
  .filter((v) => v !== "--development");
const development = process.argv.includes("--development");
// Apply the same metadata selection as the production extension.
if (!development)
  registerHooks({
    resolve(specifier, context, next) {
      if (["@fox-dive/technologies", "@fox-dive/technologies/generated"].includes(specifier))
        return {
          shortCircuit: true,
          url: new URL("../../packages/technologies/dist/production.mjs", import.meta.url).href,
        };
      return next(specifier, context);
    },
  });
const { inspect } = await import("@fox-dive/engine");
const keep = new Set(["react-redux", "d3-shape", "clsx", "fast-deep-equal"]);
const db = read(development ? "dist/development/catalog.bin" : "dist/extension/db.bin");
if (!development) assert(db.equals(read("dist/assets/catalog.bin")));
assert(wasm.equals(read("dist/extension/engine.wasm")));
const scan = await engine(
  wasm,
  db,
  JSON.parse(
    read(development ? "dist/development/signals.json" : "dist/extension/signals.json", "utf8"),
  ),
);
const records = new Map<string, string[]>();
for (let i = 0; i < db.length;) {
  const end = db.indexOf(0, i);
  assert(end > i);
  const name = db.toString("utf8", i, end);
  i = end + 1;
  const keys: string[] = [];
  for (const mask of [3, 1, 2]) {
    const n = db.readUInt32LE(i);
    i += 4;
    assert(!n || mask === 1);
    for (let j = 0; j < n; j++, i += 12) keys.push(db.toString("hex", i, i + 12));
  }
  records.set(name, keys);
}
const groups = new Map<string, Map<string, number>>();
let builds = 0,
  controls = 0,
  observations = 0,
  inventoryBytes = 0;
const unsupported: string[] = [];
function load(id: string) {
  const bytes = read(join(dir, id + ".gz"));
  inventoryBytes += bytes.length;
  const data = JSON.parse(gunzipSync(bytes).toString());
  assert.equal(data.id, id);
  builds += data.builds.length;
  controls += data.controls.length;
  for (const b of data.builds) observations += b.rows.length;
  unsupported.push(...data.errors);
  return data;
}
load("_background");
const packages = definitions.map((d) => {
  const data = load(d.id);
  const labelRows = names(d)
    .filter((name) => records.has(name))
    .map((name) => {
      const keys = records.get(name)!;
      assert(keys);
      const traced = new Map<string, string>();

      const candidates = new Map<string, Set<string>>();
      const reasons = new Map<string, string>();
      const allowed = new Set(keys);
      const runtime = name.startsWith("runtime:");
      const expected = runtime ? name.slice(8) : d.package;
      for (const b of data.builds) {
        // Siblings establish family membership but are not selectable references.
        if (b.role === "sibling" || (runtime && b.role !== "primary")) continue;
        for (const r of b.rows as Row[]) {
          if (!allowed.has(r.key)) continue;
          if (r.reason) {
            reasons.set(r.key, r.reason);
            continue;
          }
          const path = r.paths[0];
          const label = owner(path);
          if (label !== expected && !(b.role === "alternate" && label === b.entry.split("/")[0])) {
            reasons.set(r.key, "different owner");
            continue;
          }
          if (!candidates.has(r.key)) candidates.set(r.key, new Set());
          candidates.get(r.key)!.add(r.name!);
        }
      }
      const dropped: Record<string, number> = {};
      for (const key of keys) {
        const matches = candidates.get(key);
        if (!reasons.has(key) && matches?.size === 1) traced.set(key, [...matches][0]);
        else {
          const reason = reasons.get(key) ?? (matches ? "ambiguous" : "missing");
          dropped[reason] = (dropped[reason] ?? 0) + 1;
        }
      }
      const count = new Set(traced.values()).size;
      const bytes = pack(traced, name);
      const decoded = unpack(bytes);
      assert.equal(decoded.groups.size, traced.size);
      assert.equal(new Set(decoded.groups.values()).size, count);
      groups.set(name, decoded.groups);
      return {
        name,
        keys: keys.length,
        kept: traced.size,
        groups: count,
        dropped,
        bytes: bytes.length,
      };
    });
  return {
    id: d.id,
    package: d.package,
    bytes: read(join(dir, d.id + ".gz")).length,
    labels: labelRows,
  };
});
assert.equal(groups.size, records.size);
const labels = packages.flatMap((p) => p.labels);
const totals = { keys: 0, kept: 0, groups: 0, bytes: db.length, repacked: 0, staged: 0 };
const reasons: Record<string, number> = {};
for (const l of labels) {
  totals.keys += l.keys;
  totals.kept += l.kept;
  totals.groups += l.groups;
  totals.repacked += l.bytes;
  totals.staged += keep.has(l.name) ? Buffer.byteLength(l.name) + 13 + 12 * l.keys : l.bytes;
  for (const [reason, n] of Object.entries(l.dropped)) reasons[reason] = (reasons[reason] ?? 0) + n;
}
const inputs = read(join(quality, "inputs.json"));
const cases = JSON.parse(inputs.toString());
assert.equal(new Set(cases.map((r) => r.pkg)).size, definitions.length);
const target = new Map(definitions.map((d) => [d.package, d.id]));
type Vote = [string, string, number];
const results = [];
const rawLosses: Record<string, number> = {};
const scriptDigests = [];

for (const r of cases) {
  const votes: Vote[] = [];
  const script = read(join(quality, r.file), "utf8");
  scriptDigests.push(digest(script));
  const result = scan([script], (...v: Vote) => votes.push(v));
  const byName = new Map<string, Set<string>>();
  for (const [name, key] of votes)
    if (groups.has(name)) {
      if (!byName.has(name)) byName.set(name, new Set());
      byName.get(name)!.add(key);
    }
  for (const [name, keys] of byName) {
    const retained = new Set(
      [...keys].map((key) => groups.get(name)!.get(key)).filter((id) => id !== undefined),
    );
    if (keys.size >= 2 && retained.size < 2) rawLosses[name] = (rawLosses[name] ?? 0) + 1;
  }
  function replay(mode: "shipping" | "filter" | "group" | "fallback" | "staged") {
    const findings = inspect(
      (_, cb) => {
        for (const [name, key, mask] of votes) {
          const mapping = mode === "staged" && keep.has(name) ? undefined : groups.get(name);
          const group = mapping?.get(key);
          if (
            mapping &&
            group === undefined &&
            (mode === "filter" || mode === "group" || mode === "staged")
          )
            continue;
          cb(
            name,
            group !== undefined && mode !== "shipping" && mode !== "filter" ? String(group) : key,
            mask,
          );
        }
        return result;
      },
      [{}],
    );
    return findings.filter((f) => ["Confirmed match", "Probable"].includes(f.level));
  }
  const id = target.get(r.pkg);
  assert(id);
  const baseline = replay("shipping");
  const level = (findings) => findings.find((f) => f.id === id)?.level ?? null;
  const grouped = replay("group");
  const staged = replay("staged");
  const signature = (hits) => hits.map((f) => [f.id, f.level]).sort();
  const stagedChanged = JSON.stringify(signature(staged)) !== JSON.stringify(signature(baseline));
  results.push({
    id,
    pkg: r.pkg,
    stagedChanged,
    release: r.release,
    tool: r.tool,
    api: r.api,
    retained: r.truth.includes(r.pkg),
    shipping: level(baseline),
    filter: level(replay("filter")),
    group: level(grouped),
    fallback: level(replay("fallback")),
    lost: baseline.filter((f) => !grouped.some((g) => g.id === f.id)).map((f) => f.id),
    added: grouped.filter((f) => !baseline.some((g) => g.id === f.id)).map((f) => f.id),
  });
}
function summary(rows: typeof results) {
  const lost = rows.filter((r) => r.shipping && !r.group);
  return {
    cases: rows.length,
    stagedChanged: rows.filter((r) => r.stagedChanged).length,
    retained: rows.filter((r) => r.retained).length,
    shipping: rows.filter((r) => r.shipping).length,
    filter: rows.filter((r) => r.filter).length,
    group: rows.filter((r) => r.group).length,
    fallback: rows.filter((r) => r.fallback).length,
    lost: lost.length,
    affected: [...new Set(lost.map((r) => r.id))],
    demoted: rows.filter((r) => r.shipping === "Confirmed match" && r.group === "Probable").length,
    allLost: rows.flatMap((r) => r.lost).length,
    allAdded: rows.flatMap((r) => r.added).length,
  };
}
for (const p of packages) Object.assign(p, summary(results.filter((r) => r.id === p.id)));
console.log(
  JSON.stringify(
    {
      db: digest(db),
      inputs: digest(inputs),
      scripts: digest(JSON.stringify(scriptDigests)),
      rawLosses,
      builds,
      controls,
      observations,
      inventoryBytes,
      unsupported,
      totals,
      reasons,
      wide: labels.filter((l) => l.groups > 256).map((l) => [l.name, l.groups]),
      overall: summary(results),
      scoped: summary(results.filter((r) => records.has(r.pkg))),
      byRelease: Object.fromEntries(
        ["older", "current"].map((release) => [
          release,
          summary(results.filter((r) => r.release === release)),
        ]),
      ),
      packages,
      changes: results.filter((r) => r.shipping !== r.group || r.lost.length || r.added.length),
    },
    null,
    2,
  ),
);
