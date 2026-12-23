import { execFileSync } from "node:child_process";
import { mkdtempSync, copyFileSync, readFileSync as read, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { es, code } from "../../tools/fingerprints/training/bundle.mjs";
import { extractTree } from "../../tools/fingerprints/training/extract.mjs";
import {
  digest,
  file,
  hashes,
  ids,
  recipes,
  root,
  stamp,
  type Bundle,
  type Id,
  type Observation,
} from "./inventory.mts";
const require = createRequire(resolve("tools/fingerprints/training/package.json"));
const { parse } = require("acorn");
const { decodedMappings } = require("@jridgewell/trace-mapping");

export function observe(entry: string, js: string, map?: unknown, original?: string): Bundle {
  const paths: string[] = map
    ? (map as { sources: string[] }).sources
    : ["node_modules/redux/dist/redux.mjs"];
  const points: [number, number, number][] = [];
  const spans: { start: number; end: number; body: string }[] = [];
  const lines = [0];
  if (original) {
    for (let i = 0; i < original.length; i++) if (original[i] === "\n") lines.push(i + 1);
    for (const fn of parse(original, { ecmaVersion: "latest", sourceType: "module" }).body) {
      if (fn.type === "FunctionDeclaration")
        spans.push({
          start: fn.start,
          end: fn.end,
          body: digest(original.slice(fn.start, fn.end)),
        });
    }
  }
  if (map) {
    const starts = [0];
    for (let i = 0; i < js.length; i++) if (js[i] === "\n") starts.push(i + 1);
    for (const [line, segments] of decodedMappings(map).entries())
      for (const [col, src, l, c] of segments)
        if (src != null) points.push([starts[line] + col, src, lines[l] + c]);
  }
  const rows: Observation[] = [];
  const runtime = new Set(hashes(js)),
    extractorOnly = new Set<string>(),
    seen = new Set<string>();
  extractTree(
    parse(js, { ecmaVersion: "latest", sourceType: "module" }),
    (fn: { start: number; end: number }, key: string) => {
      seen.add(key);
      if (!runtime.has(key)) extractorOnly.add(key);
      if (!map) {
        rows.push([key, fn.start, [0], digest(js.slice(fn.start, fn.end))]);
        return;
      }
      let lo = 0,
        hi = points.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (points[mid][0] < fn.start) lo = mid + 1;
        else hi = mid;
      }
      const sources = new Set<number>();
      let min = Infinity,
        max = -Infinity;
      for (let i = lo; i < points.length && points[i][0] < fn.end; i++) {
        const [, idx, pos] = points[i];
        sources.add(idx);
        min = Math.min(min, pos);
        max = Math.max(max, pos);
      }
      const row: Observation = [key, fn.start, [...sources]];
      if (
        sources.size === 1 &&
        paths[row[2][0]] === "node_modules/redux/dist/redux.mjs" &&
        min < max
      ) {
        const span = spans.find((s) => s.start <= min && max < s.end);
        if (span) row.push(span.body);
      }
      rows.push(row);
    },
  );
  return {
    entry,
    content: digest(js),
    paths,
    rows,
    runtimeOnly: [...runtime].filter((k) => !seen.has(k)).sort(),
    extractorOnly: [...extractorOnly].sort(),
  };
}
export async function collect(id: Id, replay?: (label: string, js: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "fox-inventory-"));
  try {
    for (const f of ["package.json", "package-lock.json"])
      copyFileSync(join(root, id, f), join(dir, f));
    execFileSync(
      "npm",
      [
        "ci",
        "--ignore-scripts",
        "--legacy-peer-deps",
        "--no-audit",
        "--no-fund",
        "--prefer-offline",
      ],
      { cwd: dir },
    );
    const bundles: Bundle[] = [];
    for (const entry of recipes[id]) {
      let original: string | undefined;
      if (id === "redux") {
        assert.deepEqual(
          read(join(dir, "node_modules/redux/LICENSE.md")),
          read(join(root, id, "LICENSE.md")),
        );
        original = read(join(dir, "node_modules/redux/dist/redux.mjs"), "utf8");
        bundles.push(observe(entry, original));
        replay?.(entry, original);
      }
      for (const min of [false, true]) {
        const { js, map } = await es(dir, code(entry, "*"), min, true);
        replay?.(entry + (min ? " min" : " readable"), js);
        bundles.push(observe(entry + (min ? " min" : " readable"), js, map, original));
      }
    }
    return gzipSync(JSON.stringify({ id, stamp: stamp(id), bundles }), { level: 9 });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
if (import.meta.main) {
  const args = process.argv.slice(2);
  const targets = args.filter((x) => x !== "--check") as Id[];
  for (const id of targets.length ? targets : ids) {
    assert(ids.includes(id));
    const bytes = await collect(id);
    if (args.includes("--check"))
      assert(digest(bytes) === digest(read(file(id))), "Inventory changed for " + id);
    else writeFileSync(file(id), bytes);
    console.log(id, bytes.length);
  }
}
