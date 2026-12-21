import { readFileSync as read, writeFileSync as save } from "node:fs";
import { execFileSync } from "node:child_process";
import { parse } from "acorn";
import { extractTree } from "../lab/extract.mjs";
import { TraceMap, originalPositionFor } from "@jridgewell/trace-mapping";
const json = (f) => JSON.parse(read(f));
const { rows } = json("hundred/results.json"),
  out = [];
const db = read("hundred/owned.bin"),
  index = new Map();
for (let pos = 0; pos < db.length;) {
  const end = db.indexOf(0, pos),
    name = db.toString("utf8", pos, end);
  pos = end + 5;
  const count = db.readUInt32LE(pos);
  pos += 4;
  for (let i = 0; i < count; i++) {
    index.set(db.toString("hex", pos, pos + 12), name);
    pos += 12;
  }
  pos += 4;
}
for (const { name, version, assets } of json("hundred/corpus.json")) {
  const row = rows.find((r) => r.group === "external" && r.p === name);
  const conflicts = row.hits.hybrid.filter((n) => !row.truth.includes(n));
  if (!conflicts.length) continue;
  const counts = Object.fromEntries(conflicts.map((n) => [n, {}]));
  for (const { file, hash } of assets) {
    const code = read("generated/oss/verified/" + hash + ".js", "utf8");
    let map;
    extractTree(
      parse(code, {
        ecmaVersion: "latest",
        sourceType: "module",
        locations: true,
      }),
      true,
      (fn, h) => {
        const n = index.get(h);
        if (!conflicts.includes(n)) return;
        map ??= new TraceMap(
          JSON.parse(
            version.length === 40
              ? read("generated/oss/" + name + "/dist/assets/" + file + ".map")
              : execFileSync(
                  "tar",
                  [
                    "xOzf",
                    "generated/oss/" + version + ".tgz",
                    "package/" + file + ".map",
                  ],
                  { maxBuffer: 80e6 },
                ),
          ),
        );
        const source =
          originalPositionFor(map, fn.loc.start).source ?? "unknown";
        const key = source.includes("node_modules/")
          ? source
              .split("node_modules/")
              .at(-1)
              .match(/^(@[^/]+\/)?[^/]+/)?.[0]
          : source;
        counts[n][key] = (counts[n][key] ?? 0) + 1;
      },
    );
  }
  console.log(name, counts);
  out.push({ name, counts });
}
save("hundred/audit.json", JSON.stringify(out, null, 2));
