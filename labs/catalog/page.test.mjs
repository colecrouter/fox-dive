import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { readFileSync as read, readdirSync } from "node:fs";
import { engine } from "../native/engine.mjs";
import { inspect } from "../extension/src/detect.mjs";
import { snapshot as snapshotPage } from "../../packages/testing/index.mts";
const scan = await engine(read("native/engine.wasm"), new Uint8Array(), []);
function page(html) {
  const dom = new JSDOM(html, { url: "https://example.org/" });
  const { window } = dom;
  const snapshot = snapshotPage(window);
  dom.window.close();
  return inspect(scan, [], snapshot.page).map((f) => [f.name, f.level]);
}
test("pre-rendered Kit without JS", () =>
  assert.deepEqual(page(read("catalog/kit/build/index.html", "utf8")), [
    ["SvelteKit", "Confirmed match"],
    ["Svelte", "Probable"],
  ]));
test("isolated clues and lookalikes", () => {
  for (const html of [
    '<main class="svelte-card">',
    "<body data-sveltekit-preload-data>",
    '<link rel="modulepreload" href="/_app/immutable/">',
    '<a href="/_app/immutable/entry/app.js">Example</a>',
    '<body data-sveltekit-preload-data><script src="/file.js?x=/_app/immutable/entry/"></script>',
  ])
    assert.deepEqual(page(html), []);
  assert.deepEqual(page('<p class="title svelte-1uha8ag">'), [
    ["Svelte", "Review"],
  ]);
});
test("effect signals without a fingerprint database", () => {
  const files = readdirSync("generated/scale").filter((f) =>
    /^(svelte|rxjs|effect|solid|vue|zustand|angular|query|toolkit|mobx|jquery)\d-.*\.js$/.test(
      f,
    ),
  );
  assert.equal(files.length, 132);
  for (const file of files)
    assert.equal(
      scan([read("generated/scale/" + file, "utf8")]).svelteEffects,
      file.startsWith("svelte"),
      file,
    );
  assert.equal(
    scan(['const effects="effect_update_depth_exceeded"; console.log(effects)'])
      .svelteEffects,
    false,
  );
});

test("standalone Kit path, including base paths and CDNs", () => {
  for (const url of [
    "./_app/immutable/entry/app.js",
    "https://cdn.example.org/site/_app/immutable/a.css",
  ]) {
    assert.deepEqual(page('<link rel="modulepreload" href="' + url + '">'), [
      ["SvelteKit", "Confirmed match"],
      ["Svelte", "Probable"],
    ]);
  }
});
for (const sample of JSON.parse(read("frameworks/oss.json", "utf8"))) {
  test("repository-backed HTML " + sample.url, () => {
    const results = page(sample.html);
    const framework = {
      "@sveltejs/kit": "SvelteKit",
      next: "Next.js",
      vitepress: "VitePress",
    }[sample.dependency];
    assert.deepEqual(results[0], [framework, "Confirmed match"]);
    assert.equal(
      results.some(([name]) => name === "SvelteKit"),
      sample.kitAsset,
    );
  });
}
test("observations stay separate from stack findings", () => {
  const findings = inspect(null, [], {
    openGraph: true,
    priority: true,
    shopifyMeta: true,
    shopifyCart: true,
  });
  assert.deepEqual(
    findings.filter((f) => f.kind === "technology").map((f) => f.name),
    ["Shopify"],
  );
  assert.deepEqual(
    findings
      .filter((f) => f.kind === "implementation" && f.level === "Observed")
      .map((f) => f.name),
    ["Cart Functionality", "Open Graph", "Priority Hints"],
  );
});
