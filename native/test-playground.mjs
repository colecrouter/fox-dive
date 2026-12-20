import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(
    new URL("../apps/playground/index.html", import.meta.url).href,
  );
  const results = () =>
    page.locator("pre").evaluate((el) => JSON.parse(el.textContent));
  assert((await results()).some((f) => f.id === "sveltekit"));
  await page.fill(
    "textarea",
    '<script>window.executed=true</script><meta name="generator" content="Docusaurus v3">',
  );
  await page.click("button");
  assert((await results()).some((f) => f.id === "docusaurus"));
  assert.equal(await page.evaluate(() => window.executed), undefined);
} finally {
  await browser.close();
}
