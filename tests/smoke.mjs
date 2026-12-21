import { discover } from "@fox-dive/browser/discover";
import { plan, rules, technologies } from "@fox-dive/technologies/generated";
import { toolbar } from "./toolbar.mjs";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { render } from "../tools/evaluation/render.mjs";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
// Exercise the development runner without installing any pilot dependencies.
const draft = mkdtempSync(resolve(tmpdir(), "fox-render-"));
try {
	writeFileSync(
		resolve(draft, "browser.json"),
		JSON.stringify([
			{
				pattern: "dynamic generator",
				html: `<button onclick="this.after(this.nextElementSibling.content)">Mount</button><template><meta name="generator" content="Docusaurus v3"></template>`,
				click: "button",
				ready: "meta",
				expected: true,
			},
		]),
	);
	const [row] = await render(["docusaurus"], { plan, rules, technologies }, draft);
	assert(row.matched);
	assert(row.documentSignals.length);
} finally {
	rmSync(draft, { recursive: true, force: true });
}
const browser = await chromium.launch();
try {
	// Chromium records the request even after a dynamic loader removes its tag.
	// Intercept locally so no external package is fetched or executed.
	const timing = await browser.newPage();
	await timing.route("**/*", (r) =>
		r.fulfill({ contentType: "application/javascript", body: "void 0;" }),
	);
	const script = await timing.addScriptTag({
		url: "https://unpkg.com/element-plus@2.9.7/dist/index.full.min.js",
	});
	await script.evaluate((el) => el.remove());
	await timing.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	assert.equal(await timing.locator("script[src]").count(), 0);
	assert.equal(
		await timing.evaluate(
			(config) => globalThis.collect(config).page.elementplusDistribution,
			plan,
		),
		true,
	);
	await timing.close();
	const nested = await browser.newPage();
	await nested.route("**/*", (route) =>
		route.request().isNavigationRequest()
			? route.fulfill({
					contentType: "text/html",
					body: '<section class="shopify-section"></section><script src="/shop.js"></script>',
				})
			: route.fulfill({
					headers: { "Server-Timing": "pageType, servedBy, _y, _s, _cmp" },
					contentType: "application/javascript",
					body: "void 0;",
				}),
	);
	await nested.goto("https://example.invalid/");
	await nested.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	const isolated = await nested.evaluate(
		(config) => ({
			observed: performance.getEntriesByName("https://example.invalid/shop.js")[0].serverTiming
				.length,
			signals: globalThis.collect(config).page,
		}),
		plan,
	);
	assert.equal(isolated.observed, 5);
	assert(isolated.signals.shopifySection);
	assert(!isolated.signals.shopifyTiming);
	await nested.close();
	const page = await browser.newPage();
	await page.goto(new URL("../dist/playground/index.html", import.meta.url).href);
	const results = () => page.locator("pre").evaluate((el) => JSON.parse(el.textContent));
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

const cli = JSON.parse(
	execFileSync(process.execPath, ["dist/cli/index.mjs", "tests/example.html"]),
);
assert(cli.findings.some((f) => f.id === "sveltekit" && f.level === "Confirmed match"));
assert.equal(cli.scripts.length, 1);
const server = createServer((req, res) => {
	res.setHeader("Content-Type", "text/html");
	res.setHeader("Server-Timing", 'pageType;desc="private-value", servedBy, _y, _s, _cmp');
	res.end(
		'<section class="shopify-section"></section><meta name="generator" content="SvelteKit"><script>window.example=1</script>',
	);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
try {
	const base = "http://127.0.0.1:" + server.address().port;
	for (const name of ["extension", "extension-compact"]) {
		const dir = resolve("dist", name);
		const context = await chromium.launchPersistentContext("", {
			channel: "chromium",
			headless: true,
			args: [
				"--enable-unsafe-extension-debugging",
				"--disable-extensions-except=" + dir,
				"--load-extension=" + dir,
			],
		});
		try {
			const page = context.pages()[0];
			await page.goto(base);
			const open = await toolbar(context, page, base);
			const popup = await open();
			const report = await popup.report();
			assert.match(report, /SvelteKit\nConfirmed match/);
			assert.match(report, /1 of 1 scripts/);
			assert.match(report, /Shopify\nProbable/);
			assert.doesNotMatch(report, /private-value/);
			console.log(name + " toolbar passed");
		} finally {
			await context.close();
		}
	}
} finally {
	server.close();
}
