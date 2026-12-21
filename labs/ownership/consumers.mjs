import { build } from "esbuild";
import { resolve } from "node:path";
import {
  readFileSync as read,
  writeFileSync as save,
  mkdirSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { decode } from "@jridgewell/sourcemap-codec";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const dir = resolve("ownership/consumers"),
  out = "generated/ownership/";
mkdirSync(out, { recursive: true });
const packages = JSON.parse(read(dir + "/package.json")).dependencies;
const rows = [];
function add(id, kind, js, evidence) {
  const hash = createHash("sha256").update(js).digest("hex");
  save(out + hash + ".js", js);
  rows.push({ id, kind, hash, bytes: Buffer.byteLength(js), evidence });
  console.log(id, kind, Buffer.byteLength(js), Object.keys(evidence));
}
for (const pkg of [
  "@apollo/client",
  "@stomp/rx-stomp",
  "observable-hooks",
  "redux-observable",
  "@uploadthing/shared",
  "@effect-atom/atom",
  "@typed/fx",
  "@effect/schema",
  "clsx",
  "immer",
  "redux",
  "tslib",
  "reselect",
  "@solidjs/signals",
]) {
  const r = await build({
    absWorkingDir: dir,
    stdin: {
      contents: `import * as api from '${pkg}';globalThis.api=api`,
      resolveDir: dir,
    },
    bundle: true,
    platform: "browser",
    target: "es2022",
    minify: true,
    write: false,
    metafile: true,
    legalComments: "none",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  const evidence = {};
  for (const [file, { bytesInOutput: bytes }] of Object.entries(
    Object.values(r.metafile.outputs)[0].inputs,
  )) {
    const match = file.match(/^(.*node_modules\/(rxjs|effect))\//);
    if (!match || !bytes) continue;
    const name = match[2] === "rxjs" ? "RxJS" : "Effect";
    const version = JSON.parse(
      read(resolve(dir, match[1], "package.json")),
    ).version;
    const versions = (evidence[name] ??= {});
    versions[version] = (versions[version] ?? 0) + bytes;
  }
  const version =
    packages[pkg] ??
    JSON.parse(read("node_modules/" + pkg + "/package.json")).version;
  add(pkg + "@" + version, "local", r.outputFiles[0].text, evidence);
}
function member(file, path) {
  return execFileSync("tar", ["xOzf", out + file + ".tgz", "package/" + path], {
    maxBuffer: 32 * 1024 * 1024,
  });
}
const release = "effect-language-service-0.87.5";
const map = JSON.parse(member(release, "index.js.map"));
const used = new Set();
for (const segs of decode(map.mappings))
  for (const [, idx] of segs) if (idx != null) used.add(map.sources[idx]);
const source = [...used].find((s) => s.includes("node_modules/effect/"));
assert(source);
add(release, "published", member(release, "index.js"), { Effect: source });
// No map in this archive. Keep the observation unscored.
add(
  "polkadot-api-17.0.2",
  "unscored",
  member("polkadot-api-17.0.2", "bundle-polkadot-api.js"),
  {},
);
save("ownership/corpus.json", JSON.stringify(rows, null, 2));
