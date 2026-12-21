// Run at repo root with pinned npm archives in argv[2]. Parse, never execute.
import { readFileSync as read } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join } from "node:path";
import assert from "node:assert/strict";
import { parse } from "acorn";
import { TraceMap, originalPositionFor } from "@jridgewell/trace-mapping";
import { extractTree } from "../../lab/extract.mjs";
import { engine } from "@fox-dive/parser";
import { loadCatalog } from "../../../tools/catalog/source.mjs";
const json = (file) => JSON.parse(read(file));
const base = "dist/development/";
const scan = await engine(
  read(base + "engine.wasm"),
  read(base + "catalog.bin"),
  json(base + "signals.json"),
);
const packages = new Set(
  loadCatalog()
    .entries.filter((e) => e.status === "experimental")
    .map((e) => e.package),
);
const report = [];
for (const { name, version, assets } of json("labs/hundred/corpus.json")) {
  if (!["Swagger UI", "Swagger Editor", "Redoc", "rrweb Player"].includes(name)) continue;
  const asset = (path) =>
    execFileSync("tar", ["xOzf", join(process.argv[2], version + ".tgz"), "package/" + path], {
      maxBuffer: 80e6,
    });
  for (const { file, hash } of assets) {
    const bytes = asset(file);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
    const code = bytes.toString();
    const votes = new Map();
    scan([code], (pkg, key) => {
      if (packages.has(pkg)) {
        assert(!votes.has(key) || votes.get(key) === pkg, "shared experimental key");
        votes.set(key, pkg);
      }
    });
    const raw = asset(file + ".map");
    const map = new TraceMap(JSON.parse(raw));
    const positions = new Map();
    extractTree(
      parse(code, { ecmaVersion: "latest", sourceType: "module", locations: true }),
      true,
      (fn, key) => {
        if (!votes.has(key)) return;
        const source = originalPositionFor(map, fn.loc.start).source;
        const owner = source
          ?.split("node_modules/")
          .slice(1)
          .at(-1)
          ?.match(/^(@[^/]+\/)?[^/]+/)?.[0];
        if (!positions.has(key)) positions.set(key, new Set());
        positions.get(key).add(owner ?? (source ? "unattributed source" : "unmapped"));
      },
    );
    report.push({
      name,
      version,
      hash,
      mapHash: createHash("sha256").update(raw).digest("hex"),
      votes: [...votes].map(([key, pkg]) => ({
        pkg,
        key,
        locations: [...(positions.get(key) ?? ["unlocated"])],
      })),
    });
  }
}
console.log(JSON.stringify(report, null, 2));
