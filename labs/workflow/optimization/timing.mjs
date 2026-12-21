import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { entryDir } from "../../../tools/catalog/source.mjs";
import { plan, rules, technologies } from "../../../packages/technologies/dist/production.mjs";
const browser = await chromium.launch();
try {
  for (const id of "wix mathjax mapbox-gl-js paypal microsoft-clarity umami fathom mixpanel google-font-api react vue jquery".split(
    " ",
  )) {
    const cases = JSON.parse(readFileSync(entryDir(id) + "/evaluation.json"));
    const { name: url, initiatorType } = cases.find((c) => c.expected && c.requests?.length)
      .requests[0];
    const page = await browser.newPage();
    await page.route("**/*", (route) =>
      route.fulfill({
        contentType: {
          document: "text/html",
          script: "application/javascript",
          stylesheet: "text/css",
        }[route.request().resourceType()],
        body: route.request().isNavigationRequest() ? "<!doctype html><body>" : "/* inert */",
      }),
    );
    await page.goto("https://example.invalid/");
    const tag = await (initiatorType === "link"
      ? page.addStyleTag({ url })
      : page.addScriptTag({ url }));
    await tag.evaluate((el) => el.remove());
    await page.waitForFunction((url) => performance.getEntriesByName(url).length, url, {
      timeout: 3000,
    });
    await page.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
    const signals = await page.evaluate((plan) => globalThis.collect(plan).page, plan);
    const hits = [];
    mergePage(hits, signals, rules);
    assert(
      hits.some((hit) => technologies[hit.name].id === id),
      id,
    );
    console.log(id, signals);
    await page.close();
  }
} finally {
  await browser.close();
}
