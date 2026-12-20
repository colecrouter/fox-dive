import { execFileSync } from "node:child_process";
import {
  readFileSync as read,
  readdirSync,
  mkdirSync,
  writeFileSync as save,
  existsSync,
} from "node:fs";
import { decode } from "@jridgewell/sourcemap-codec";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const root = "generated/oss/";
const releases = {
  GraphiQL: ["graphiql-3.8.3", "graphiql.min.js"],
  "Swagger UI": ["swagger-ui-dist-5.36.0", "swagger-ui-bundle.js"],
  "Swagger Editor": ["swagger-editor-dist-4.14.8", "swagger-editor-bundle.js"],
  Redoc: ["redoc-2.1.5", "bundles/redoc.standalone.js"],
  Scalar: ["scalar-api-reference-1.89.0", "dist/browser/standalone.js"],
  "rrweb Player": ["rrweb-player-2.4.0", "dist/rrweb-player.umd.min.cjs"],
  "TanStack Query Devtools": ["tanstack-query-devtools-5.108.9", "build/"],
};
const pkgs = {
  rxjs: "RxJS",
  "@vue/runtime-core": "Vue",
  "@vue/runtime-dom": "Vue",
  "solid-js": "Solid",
  mobx: "MobX",
  zustand: "Zustand",
  "@reduxjs/toolkit": "Toolkit",
  "@tanstack/query-core": "Query",
  jquery: "jQuery",
  svelte: "Svelte",
  "@angular/core": "Angular",
  effect: "Effect",
};
const expanded = process.argv.includes("--hundred");
if (expanded) {
  for (const name of Object.keys(pkgs)) delete pkgs[name];
  for (const name of Object.keys(
    JSON.parse(read("hundred/current/package.json")).dependencies,
  ))
    pkgs[name] = name;
}
const corpus = [];
function add(name, version, files, get) {
  const sources = {},
    assets = [];
  for (const file of files) {
    const js = get(file),
      map = JSON.parse(get(file + ".map"));
    const used = new Set();
    for (const line of decode(map.mappings))
      for (const segment of line) if (segment.length > 1) used.add(segment[1]);
    for (const index of used) {
      const s = map.sources[index].replaceAll("\\", "/");
      const pkg = s
        .split("node_modules/")
        .at(-1)
        .match(/^(@[^/]+\/)?[^/]+/)?.[0];
      if (expanded && pkg?.startsWith("@vue/") && s.includes("node_modules/"))
        sources.vue ??= s;
      if (s.includes("node_modules/") && Object.hasOwn(pkgs, pkg))
        sources[pkgs[pkg]] ??= s;
    }
    const hash = createHash("sha256").update(js).digest("hex");
    save(root + "verified/" + hash + ".js", js);
    assets.push({ file, hash, bytes: js.length, mapped: used.size });
  }
  assert(assets.length);
  corpus.push({ name, version, assets, sources });
  console.log(
    name,
    assets.length,
    assets.reduce((s, x) => s + x.bytes, 0),
    Object.keys(sources),
  );
}
mkdirSync(root + "verified", { recursive: true });
for (const [name, [release, entry]] of Object.entries(releases)) {
  const tar = root + release + ".tgz";
  const list = execFileSync("tar", ["tzf", tar], { encoding: "utf8" })
    .split("\n")
    .map((x) => x.slice(8));
  const files = entry.endsWith("/")
    ? list.filter(
        (x) =>
          x.startsWith(entry) && x.endsWith(".js") && list.includes(x + ".map"),
      )
    : [entry];
  add(name, release, files, (f) =>
    execFileSync("tar", ["xOzf", tar, "package/" + f], {
      maxBuffer: 64 * 1024 * 1024,
    }),
  );
}
for (const n of ["playground-macos", "slash-admin", "tela"]) {
  const path = root + n + "/dist/assets/";
  const files = readdirSync(path)
    .filter((x) => x.endsWith(".js"))
    .sort();
  add(n, read(root + n + ".sha", "utf8").trim(), files, (f) => read(path + f));
}
save(
  expanded ? "hundred/corpus.json" : "resilience/corpus.json",
  JSON.stringify(corpus, null, 2),
);
