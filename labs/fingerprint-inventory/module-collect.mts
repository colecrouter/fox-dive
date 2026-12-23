import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { copyFileSync, mkdtempSync, readFileSync as read, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { es, code } from "../../tools/fingerprints/training/bundle.mjs";
import { extractTree } from "../../tools/fingerprints/training/extract.mjs";
import { hashes, digest } from "./inventory.mts";
import { selection, stamp, folder, inventoryPath, type Build, type Row } from "./module-plan.mts";
const require = createRequire(resolve("tools/fingerprints/training/package.json"));
const { parse } = require("acorn"),
  { fullAncestor } = require("acorn-walk");
const { decodedMappings, TraceMap, originalPositionFor } = require("@jridgewell/trace-mapping");
const { minify } = require("@swc/core");
const tree = (js: string) =>
  parse(js, { sourceType: "module", ecmaVersion: "latest", locations: true });
function lines(js: string) {
  const offsets = [0];
  for (let i = 0; i < js.length; i++) if (js[i] === "\n") offsets.push(i + 1);
  return offsets;
}
type Fn = {
  type: string;
  start: number;
  end: number;
  id?: { name: string };
  key?: { name: string };
  computed?: boolean;
  method?: boolean;
  loc: { start: { line: number } };
};
function functions(source: string) {
  const spans: { start: number; end: number; line: number; name: string }[] = [];
  const isFn = (n: Fn) =>
    ["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"].includes(n.type);
  fullAncestor(tree(source), (node: Fn, _: unknown, ancestors: Fn[]) => {
    if (!isFn(node)) return;
    const name = ancestors
      .filter(isFn)
      .map((n) => {
        const parent = ancestors[ancestors.indexOf(n) - 1];
        const method =
          parent?.type === "Property" && !parent.computed ? parent.key?.name : undefined;
        return n.id?.name ?? method ?? "<anonymous>";
      })
      .join(".");
    // Acorn starts a shorthand method at '(', while maps can point at its property name.
    const parent = ancestors.at(-2);
    const start = parent?.type === "Property" && parent.method ? parent.start : node.start;
    spans.push({ start, end: node.end, line: node.loc.start.line, name });
  });
  return spans.sort((a, b) => a.end - a.start - (b.end - b.start));
}
function trace(
  source: string,
  path: string,
  js: string,
  map: InstanceType<typeof TraceMap>,
  parent?: InstanceType<typeof TraceMap>,
): Row[] {
  const spans = functions(source),
    original = lines(source),
    generated = lines(js);
  const points: { offset: number; path: string; pos: number }[] = [];
  for (const [line, segments] of decodedMappings(map).entries()) {
    for (const [col, src, l, c] of segments) {
      if (src == null) continue;
      const p = parent
        ? originalPositionFor(parent, { line: l + 1, column: c })
        : { source: map.sources[src], line: l + 1, column: c };
      points.push({
        offset: generated[line] + col,
        path: p.source ?? "?",
        pos: original[p.line - 1] + p.column,
      });
    }
  }
  const runtime = new Set(hashes(js)),
    seen = new Set<string>(),
    rows: Row[] = [];
  extractTree(tree(js), (fn: Fn, key: string) => {
    seen.add(key);
    const mapped = points.filter((p) => p.offset >= fn.start && p.offset < fn.end);
    const paths = [...new Set(mapped.map((p) => p.path))];
    const row: Row = { key, offset: fn.start, paths };
    if (!runtime.has(key)) row.reason = "extractor only";
    else if (paths.length !== 1 || paths[0] !== path) row.reason = "outside module";
    else {
      const positions = mapped.map((p) => p.pos);
      const min = Math.min(...positions),
        max = Math.max(...positions);
      // SWC can inline another same-module helper. Accept that attribution
      // only when both generated boundaries map to exact source boundaries.
      const enclosing = spans.find((s) => s.start <= min && max < s.end);
      const first = mapped[0],
        last = mapped.at(-1)!;
      const anchored =
        first.offset === fn.start && last.offset === fn.end - 1
          ? spans.find((s) => s.start === first.pos && s.end - 1 === last.pos)
          : undefined;
      const span = anchored ?? enclosing;
      if (anchored && anchored !== enclosing) row.boundaryMatch = true;
      if (!span || min === max) row.reason = "no enclosing function";
      else {
        row.name = span.name;
        row.line = span.line;
      }
    }
    rows.push(row);
  });
  for (const key of runtime)
    if (!seen.has(key)) rows.push({ key, offset: -1, paths: [], reason: "runtime only" });
  return rows;
}
const [mode, query, ...extra] = process.argv.slice(2);
assert(
  !extra.length && (mode === "--source" ? query : !query && (!mode || mode === "--check")),
  "Expected --check or --source FUNCTION",
);
const excerpts: string[] = [];
const dir = mkdtempSync(join(tmpdir(), "fox-modules-"));
try {
  for (const f of ["package.json", "package-lock.json"])
    copyFileSync(join(folder, f), join(dir, f));
  execFileSync(
    "npm",
    ["ci", "--ignore-scripts", "--legacy-peer-deps", "--no-audit", "--no-fund", "--prefer-offline"],
    { cwd: dir },
  );
  const builds: Build[] = [];
  for (const { install, version, file } of selection.modules) {
    const path = "node_modules/" + install + "/" + file;
    const pkg = JSON.parse(read(join(dir, "node_modules", install, "package.json"), "utf8"));
    assert.deepEqual(
      [pkg.name, pkg.version, pkg.license],
      [selection.package, version, selection.license],
    );
    const source = read(join(dir, path), "utf8");
    if (query) {
      for (const span of functions(source))
        if (span.name === query)
          excerpts.push(
            `// ${selection.package}@${version} ${file}:${span.line} (${pkg.license})\n${source.slice(span.start, span.end)}`,
          );
    }
    const input = code(install, "*");
    const readable = await es(dir, input, false, true),
      compact = await es(dir, input, true, true);
    const swc = await minify(readable.js, {
      compress: true,
      mangle: true,
      ecma: 2022,
      sourceMap: true,
    });
    for (const [variant, js, map, parent] of [
      ["readable", readable.js, readable.map],
      ["min", compact.js, compact.map],
      ["swc", swc.code, new TraceMap(swc.map), readable.map],
    ] as const) {
      assert((parent ?? map).sources.includes(path));
      builds.push({
        version,
        file,
        variant,
        sourceDigest: digest(source),
        rows: trace(source, path, js, map, parent),
      });
    }
  }
  const bytes = gzipSync(JSON.stringify({ stamp: stamp(), builds }), { level: 9 });
  if (mode) assert(bytes.equals(read(inventoryPath)), "Module inventory changed");
  else writeFileSync(inventoryPath, bytes);
  if (query) {
    assert(excerpts.length, "Unknown function " + query);
    console.log(excerpts.join("\n\n"));
  } else console.log("Module inventory bytes", bytes.length);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
