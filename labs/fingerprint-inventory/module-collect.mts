import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { copyFileSync, mkdtempSync, readFileSync as read, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { es, code } from "../../tools/fingerprints/training/bundle.mjs";
import { trace, functions } from "./trace.mts";
import { digest } from "./inventory.mts";
import { context, type Build } from "./module-plan.mts";
const { selection, stamp, folder, inventoryPath } = context(
  process.argv.includes("--axios") ? "axios" : "redux",
);
const require = createRequire(resolve("tools/fingerprints/training/package.json"));
const { TraceMap } = require("@jridgewell/trace-mapping");
const { minify } = require("@swc/core");
const [mode, query, ...extra] = process.argv.slice(2).filter((a) => a !== "--axios");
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
    const input = code(install, "*");
    const readable = await es(dir, input, false, true),
      compact = await es(dir, input, true, true);
    const sources = new Map<string, { source: string; label: string }>();
    const prefix = "node_modules/" + install + "/";
    for (const src of new Set<string>([...readable.map.sources, ...compact.map.sources])) {
      if (file.endsWith("/") ? !src.startsWith(path) : src !== path) continue;
      const source = read(join(dir, src), "utf8");
      const relative = src.slice(prefix.length);
      const label = file.endsWith("/") ? relative + "#" : "";
      sources.set(src, { source, label });
      if (query)
        for (const span of functions(source))
          if (label + span.name === query)
            excerpts.push(
              `// ${selection.package}@${version} ${relative}:${span.line} (${pkg.license})\n${source.slice(span.start, span.end)}`,
            );
    }
    assert(sources.size > 0, "No selected source files");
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
      builds.push({
        version,
        file,
        variant,
        sourceDigest: digest(
          JSON.stringify([...sources].map(([path, s]) => [path, digest(s.source)])),
        ),
        rows: trace(sources, js, map, parent),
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
