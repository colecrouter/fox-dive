import { chromium } from "playwright";
import { resolve } from "node:path";
import { build } from "esbuild";
import {
  readFileSync as read,
  writeFileSync as save,
  copyFileSync as copy,
  mkdirSync,
} from "node:fs";
import assert from "node:assert/strict";
const dir = resolve("generated/bench-extension") + "/";
mkdirSync(dir, { recursive: true });
const json = (p) => JSON.parse(read(p)),
  write = (p, v) => save(dir + p, JSON.stringify(v));
write("manifest.json", {
  manifest_version: 3,
  name: "Local fingerprint benchmark",
  version: "1.0",
  background: { service_worker: "worker.js" },
  content_security_policy: {
    extension_pages: "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'",
  },
});
save(
  dir + "bench.html",
  "<!doctype html><title>Offline fingerprint benchmark</title>",
);
await build({
  entryPoints: ["native/worker.mjs"],
  outfile: dir + "worker.js",
  bundle: true,
  platform: "browser",
  minify: true,
});
copy("native/engine.wasm", dir + "native.wasm");
copy("resilience/candidates.wasm", dir + "legacy.wasm");
copy("ownership/reselected.bin", dir + "db.bin");
copy("native/signals.json", dir + "signals.json");
const samples = [];
function add(id, chunks) {
  write(samples.length + ".json", chunks);
  samples.push({
    id,
    bytes: chunks.reduce((s, c) => s + Buffer.byteLength(c), 0),
    chunks: chunks.length,
    runs: { legacy: [], native: [] },
  });
}
for (const id of ["toolkit4-SWC", "solid0-esbuild", "rxjs5-SWC"])
  add(id, [read("generated/scale/" + id + ".js", "utf8")]);
for (const r of json("ownership/corpus.json").filter(
  (x) =>
    x.kind === "published" ||
    x.id.startsWith("@apollo/") ||
    x.id.startsWith("@uploadthing/"),
))
  add(r.id, [read("generated/ownership/" + r.hash + ".js", "utf8")]);
for (const r of json("resilience/corpus.json").filter((x) =>
  ["Scalar", "slash-admin", "tela", "GraphiQL"].includes(x.name),
))
  add(
    r.name,
    r.assets.map((x) =>
      read("generated/oss/verified/" + x.hash + ".js", "utf8"),
    ),
  );
const context = await chromium.launchPersistentContext("", {
  channel: "chromium",
  headless: true,
  args: ["--disable-extensions-except=" + dir, "--load-extension=" + dir],
});
try {
  const worker =
    context.serviceWorkers()[0] ??
    (await context.waitForEvent("serviceworker", { timeout: 10000 }));
  const page = await context.newPage();
  await page.goto(new URL("bench.html", worker.url()).href);
  const truth = json("native/results.json"),
    old = json("ownership/results.json").rows;
  for (let round = 0; round < 6; round++)
    for (const [i, s] of samples.entries()) {
      for (const mode of round % 2
        ? ["native", "legacy"]
        : ["legacy", "native"]) {
        const t = await page.evaluate(
          async (req) => {
            const start = performance.now();
            const result = await chrome.runtime.sendMessage(req);
            return { ...result, wall: performance.now() - start };
          },
          { i, mode },
        );
        if (t.error) throw Error(t.stack);
        const expected =
          mode === "native"
            ? truth.find((x) => x.id === s.id).hits
            : old
                .filter((x) => x.id === s.id && x.reselectedAll)
                .map((x) => x.name)
                .sort();
        assert.deepEqual(t.hits, expected, s.id);
        assert.equal(t.signals, truth.find((x) => x.id === s.id).signals);
        if (mode === "native")
          assert.equal(
            t.solidReview,
            truth.find((x) => x.id === s.id).solidReview,
          );
        s.runs[mode].push(t);
      }
    }
  for (const s of samples) {
    for (const mode of ["legacy", "native"]) {
      const runs = s.runs[mode].slice(1);
      s[mode] = Object.fromEntries(
        ["ms", "total", "wall", "read", "parseMs"].map((k) => [
          k,
          runs.map((r) => r[k]).sort((a, b) => a - b)[2],
        ]),
      );
    }
    console.log(s.id, s.legacy.ms, s.native.ms, s.native.wall);
  }
  save(
    "native/browser.json",
    JSON.stringify({ version: context.browser().version(), samples }, null, 2),
  );
} finally {
  await context.close();
}
