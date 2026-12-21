import { readFileSync as read, writeFileSync as write } from "node:fs";
import { parse } from "acorn";
import { full, simple } from "acorn-walk";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { originalPositionFor, TraceMap } from "@jridgewell/trace-mapping";
import { wasm } from "../pipeline/engines.mjs";
const db = JSON.parse(read("generated/scale/original.db")),
  w = await wasm();
const out = [];
for (const app of JSON.parse(read("resilience/corpus.json")).filter((x) =>
  ["Redoc", "slash-admin"].includes(x.name),
))
  for (const asset of app.assets) {
    const src = read("generated/oss/verified/" + asset.hash + ".js", "utf8");
    const hits = new Set(w([src], true).functions).intersection(
      new Set(db.Svelte.functions),
    );
    if (!hits.size) continue;
    const map = new TraceMap(
      JSON.parse(
        app.name === "Redoc"
          ? execFileSync(
              "tar",
              [
                "xOzf",
                "generated/oss/redoc-2.1.5.tgz",
                "package/" + asset.file + ".map",
              ],
              { maxBuffer: 10e6 },
            )
          : read(
              "generated/oss/slash-admin/dist/assets/" + asset.file + ".map",
            ),
      ),
    );
    function visit(f) {
      const tokens = [];
      full(f.body, (n) =>
        tokens.push([
          n.type,
          n.type === "Literal"
            ? n.value
            : n.type === "MemberExpression" && !n.computed
              ? n.property.name
              : (n.operator ?? ""),
        ]),
      );
      if (tokens.length < 24) return;
      const hash = createHash("sha256")
        .update(
          JSON.stringify(tokens, (_, v) =>
            typeof v === "bigint" ? String(v) : v,
          ),
        )
        .digest("hex")
        .slice(0, 24);
      if (hits.delete(hash))
        out.push({
          app: app.name,
          file: asset.file,
          source: originalPositionFor(map, f.loc.start).source,
          offset: f.start,
          hash,
          nodes: tokens.length,
          props: tokens
            .filter((t) => t[0] === "MemberExpression" && t[1])
            .map((t) => t[1]),
        });
    }
    simple(
      parse(src, {
        sourceType: "module",
        ecmaVersion: "latest",
        locations: true,
      }),
      {
        FunctionDeclaration: visit,
        ArrowFunctionExpression: visit,
        FunctionExpression: visit,
      },
    );
  }
console.log(out);
write("resilience/collisions.json", JSON.stringify(out, null, 2));
