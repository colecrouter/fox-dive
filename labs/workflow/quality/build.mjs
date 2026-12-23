// Materialize scripts separately so both catalog revisions see identical input.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { minify } from "@swc/core";
import { rolldown } from "rolldown";
import { code, es, define, owner } from "../../../tools/fingerprints/training/bundle.mts";
const out = "labs/generated/quality";
mkdirSync(out, { recursive: true });
const rows = [];
for (const line of readFileSync("labs/hundred/apis.txt", "utf8").trim().split("\n")) {
  const [pkg, train, test] = line.split(" ");
  for (const api of new Set([test, train]))
    for (const release of ["current", "older"]) {
      const cwd = resolve("labs/hundred", release);
      const version = JSON.parse(
        readFileSync(cwd + "/node_modules/" + pkg + "/package.json"),
      ).version;
      const source = code(pkg, api);
      function add(tool, js, truth) {
        const file = rows.length + ".js";
        writeFileSync(out + "/" + file, js);
        rows.push({ pkg, api, test, release, version, tool, file, truth });
      }
      const a = await es(cwd, source, true);
      add("esbuild", a.js, a.truth);
      const b = await es(cwd, source, false);
      add("SWC", (await minify(b.js, { compress: true, mangle: true, ecma: 2022 })).code, b.truth);
      const input = resolve(cwd, "quality-entry.mjs");
      const bundle = await rolldown({
        input,
        cwd,
        platform: "browser",
        transform: { define },
        plugins: [
          {
            name: "fixture",
            resolveId(id) {
              if (id === input) return input;
            },
            load(id) {
              if (id === input) return source;
            },
          },
        ],
        onLog(_, log) {
          if (log.code === "UNRESOLVED_IMPORT") throw Error(log.message);
        },
      });
      try {
        const { output } = await bundle.generate({
          format: "es",
          minify: true,
          codeSplitting: false,
        });
        const chunks = output.filter((x) => x.type === "chunk");
        if (chunks.length !== 1) throw Error("unexpected split");
        const chunk = chunks[0];
        add("Rolldown", chunk.code, [
          ...new Set(
            Object.entries(chunk.modules)
              .filter(([, v]) => v.renderedLength > 0)
              .map(([p]) => owner(p)),
          ),
        ]);
      } finally {
        await bundle.close();
      }
    }
  console.log(pkg);
}
writeFileSync(out + "/inputs.json", JSON.stringify(rows));
