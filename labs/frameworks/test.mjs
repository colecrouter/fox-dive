import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildSync } from "esbuild";
import { JSDOM } from "jsdom";
import { snapshot as snapshotPage } from "../../packages/testing/index.mjs";
import { plan } from "@fox-dive/technologies/generated";
import { runtime } from "../extension/src/runtime.mjs";
import { mergePage } from "../extension/src/rules.mjs";
import { inspect } from "../extension/src/detect.mjs";
function scan(html) {
  const { window: w } = new JSDOM(html, { url: "https://example.org/" });
  const { page } = snapshotPage(w);
  w.close();
  return inspect(null, [], page)
    .map((f) => f.name)
    .sort((a, b) => a.localeCompare(b));
}
for (const [path, expected] of [
  ["next/out", ["Next.js", "React"]],
  ["nuxt/.output/public", ["Nuxt", "Vue"]],
  ["astro/dist", ["Astro"]],
]) {
  test(path + " production HTML alone", () =>
    assert.deepEqual(
      scan(readFileSync("frameworks/apps/" + path + "/index.html", "utf8")),
      expected,
    ),
  );
}
function bundle(contents, options = {}) {
  return buildSync({
    stdin: { contents, resolveDir: process.cwd() },
    bundle: true,
    write: false,
    minify: true,
    define: { "process.env.NODE_ENV": '"production"', ngDevMode: "false" },
    ...options,
  }).outputFiles[0].text;
}
test("Solid server renderer", () => {
  const js = bundle(
    `import {renderToString,ssrElement,generateHydrationScript} from 'solid-js/web';module.exports=generateHydrationScript()+renderToString(()=>ssrElement('main',{},'ok',true))`,
    { alias: { "solid-js": "solid1" }, platform: "node" },
  );
  const mod = {};
  Function("module", js)(mod);
  assert.deepEqual(scan(mod.exports), ["Solid"]);
});
for (const [name, key, contents] of [
  ["jQuery", "jqueryGlobal", `import $ from "jquery"; window.jQuery=$;`],
  [
    "React",
    "reactMount",
    `import {createElement} from 'react';import {createRoot} from 'react-dom/client';createRoot(document.querySelector('#app')).render(createElement('b',null,'ok'))`,
  ],
  [
    "Vue",
    "vueMount",
    `import {createApp,h} from 'vue';createApp({render:()=>h('b','ok')}).mount('#app')`,
  ],
  [
    "Angular",
    "angularContext",
    `import '@angular/compiler';import {Component} from '@angular/core';import {bootstrapApplication} from '@angular/platform-browser';class App{};Component({selector:'app-root', standalone:true,template:'<b>test</b>'})(App);globalThis.ready=bootstrapApplication(App)`,
  ],
]) {
  test(name + " mounted app", async () => {
    const { window: w } = new JSDOM(
      '<div id="app"></div><app-root></app-root>',
      { runScripts: "outside-only", pretendToBeVisual: true },
    );
    try {
      w.eval(bundle(contents));
      await w.ready;
      const result = w.eval("(" + runtime.toString() + ")")(plan.runtime);
      assert.equal(result[key], true);
      assert.ok(
        scan(w.document.documentElement.outerHTML).includes(name) ||
          inspect(null, [], result).some((f) => f.name === name),
      );
    } finally {
      w.close();
    }
  });
}
test("lookalikes and isolated evidence", () => {
  for (const html of [
    '<div id="__next" data-hk></div><div id="__nuxt"></div>',
    '<script src="/_nuxt/one.js"></script><script src="/_nuxt/two.js"></script>',
    '<script src="https://cdn.shopify.com.invalid/a"></script><section class="shopify-section">',
    '<script src="https://invalid.test/?u=www.paypal.com/sdk/js"></script>',
    '<form action="/cart/add">',
    '<section class="shopify-section"><form action="/cart/address"><script src="https://www.paypal.com/sdk/json"></script>',
    '<section class="shopify-section"><form action="https://other.invalid/cart/add">',
    '<p>self.__next_f.push</p><div id="__next"></div>',
  ])
    assert.deepEqual(scan(html), []);
});
test("controlled storefront", () => {
  const hosts = [
    "cdn.shopify.com/a",
    "cdn.judge.me/a",
    "www.paypal.com/sdk/js",
    "www.clarity.ms/tag/x",
    "static.klaviyo.com/a",
    "cdn.sweettooth.io/a",
    "cdn1.affirm.com/a",
    "cdnjs.cloudflare.com/a",
  ];
  assert.deepEqual(
    scan(
      hosts.map((h) => '<script src="https://' + h + '"></script>').join("") +
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css"><meta property="og:title"><section class="shopify-section"><form action="/cart/add"><img fetchpriority="high">',
    ),
    [
      "Affirm",
      "Cart Functionality",
      "cdnjs",
      "Google Font API",
      "Judge.me",
      "Klaviyo",
      "Microsoft Clarity",
      "Open Graph",
      "PayPal",
      "Priority Hints",
      "Shopify",
      "Smile",
    ],
  );
});
test("merge preserves bundle evidence and allows coexisting frameworks", () => {
  const findings = [
    { name: "React", level: "Confirmed match", files: [1], why: ["bundle"] },
  ];
  mergePage(findings, { nextData: true, reactMount: true, vueApp: true });
  assert.equal(findings.length, 3);
  assert.equal(findings[0].level, "Confirmed match");
  assert.equal(findings[0].why.length, 3);
  assert.deepEqual(findings[0].files, [1]);
});
test("prerequisites and exclusions", () => {
  const found = [];
  mergePage(found, { a: true }, [
    { name: "A", signals: { a: "distinctive" }, requires: ["Z"] },
    { name: "Z", signals: { a: "distinctive" } },
    { name: "B", signals: { a: "supporting" }, review: true, excludes: ["Z"] },
  ]);
  assert.deepEqual(
    found.map((x) => x.name),
    ["Z", "A"],
  );
});
test("generator, paired Qwik attributes and alternate Solid hydration key", () => {
  assert.deepEqual(scan('<meta name="generator" content="Docusaurus v3.10">'), [
    "Docusaurus",
    "React",
  ]);
  assert.deepEqual(scan('<main q:container="paused" q:version="1.2">'), [
    "Qwik",
  ]);
  assert.deepEqual(
    scan("<html _hk=000><script>window._$HY={completed:new Set()}</script>"),
    ["Solid"],
  );
  for (const html of [
    "<main _hk=000>",
    '<main q:container="paused"><div q:version="1">',
    '<meta name="description" content="Docusaurus v3">',
  ])
    assert.deepEqual(scan(html), []);
});
test("legacy React internal instance prefix requires the delimiter", () => {
  const { window: w } = new JSDOM("<main></main>", {
    runScripts: "outside-only",
  });
  try {
    const el = w.document.querySelector("main");
    const probe = () => w.eval("(" + runtime.toString() + ")")(plan.runtime);
    el.__reactInternalInstanceCount = 1;
    assert.equal(probe().reactMount, undefined);
    el.__reactInternalInstance$test = {};
    assert.equal(probe().reactMount, true);
  } finally {
    w.close();
  }
});
test("Solid delegation needs a paired handler even on a long page", () => {
  const { window: w } = new JSDOM(
    "<div></div>".repeat(1000) + '<button id="app"></button>',
    { runScripts: "outside-only" },
  );
  try {
    const probe = () =>
      inspect(null, [], w.eval("(" + runtime.toString() + ")")(plan.runtime));
    w.document._$DX_DELEGATE = new Set();
    assert.deepEqual(probe(), []);
    w.document.querySelector("button").$$click = () => {};
    assert.equal(probe()[0].level, "Probable");
    assert.equal(probe()[0].id, "solid");
    delete w.document._$DX_DELEGATE;
    assert.deepEqual(probe(), []);
  } finally {
    w.close();
  }
});
