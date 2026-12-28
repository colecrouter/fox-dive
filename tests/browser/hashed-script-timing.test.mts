import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { acquisitionPlan } from "../../tools/catalog/plan.mts";
import { entryDir, loadEntry } from "../../tools/catalog/source.mts";

// Original local stubs isolate the browser's actual initiators and URL handling.
// The filenames come from the two release experiments in the catalogue notes.
test("removed framework scripts leave bounded evidence in Chromium", async (t) => {
	const plan = acquisitionPlan(["next-js", "mochi"].map((id) => loadEntry(entryDir(id))));
	const browser = await chromium.launch();
	t.after(() => browser.close());
	const origin = "https://fixture.invalid/";
	const chunks = "https://assets.example.org:8443/shop/_next/static/chunks/";
	const webpack = chunks + "webpack-6eb9c7257a9f9693.js";
	const loader = origin + "_mochi/client/HydratableIsland-45101jbb.js";
	const component = origin + "_mochi/client/_hydrate-Counter_4fkbxto5vwlj-4n5kpwcx.js";
	const page = await browser.newPage({ serviceWorkers: "block" });
	await page.route("**/*", (route) =>
		route.request().url() === origin
			? route.fulfill({
					contentType: "text/html",
					body:
						'<!doctype html><title>Timing</title><link rel="modulepreload" href="' +
						loader +
						'?parser">',
				})
			: route.fulfill({
					contentType: "application/javascript",
					headers: { "Access-Control-Allow-Origin": "*" },
					body: "document.title = 'Executed'",
				}),
	);
	await page.goto(origin);
	await page.waitForFunction(
		(url) => performance.getEntriesByName(url).length > 0,
		loader + "?parser",
		{ timeout: 5000 },
	);
	await page.locator("link").evaluate((el) => el.remove());
	assert.equal(await page.title(), "Timing");
	const initiator = (src: string) =>
		page.evaluate(
			(url) => (performance.getEntriesByName(url)[0] as PerformanceResourceTiming).initiatorType,
			src,
		);
	assert.notEqual(await initiator(loader + "?parser"), "script");
	assert.deepEqual((await page.evaluate(discover, plan)).page, {});

	// Chromium can expose a dynamically inserted modulepreload as "script".
	// Once removed, the entry then looks identical to a real module request.
	const dynamic = loader + "?dynamic";
	await page.evaluate(
		(src) =>
			new Promise<void>((resolve, reject) => {
				const link = document.createElement("link");
				link.rel = "modulepreload";
				link.href = src;
				link.onload = () => {
					link.remove();
					resolve();
				};
				link.onerror = () => reject(new Error("Local module preload unavailable"));
				document.head.append(link);
			}),
		dynamic,
	);
	assert.equal(await page.title(), "Timing");
	assert.deepEqual(
		(await page.evaluate(discover, plan)).page,
		(await initiator(dynamic)) === "script" ? { mochiLoader: true } : {},
	);
	await page.evaluate(() => performance.clearResourceTimings());
	const controls = [
		["preload", webpack + "?hint"],
		["fetch", component + "?example"],
		["script", chunks + "custom.js"],
		["script", chunks + "custom-b8da77d6acf47f6c.js"],
		["script", chunks + "turbopack-demo.js"],
		["script", origin + "redirect.js?asset=" + webpack],
		["script", origin + "redirect.js#" + webpack],
		["credentials", webpack.replace("https://", "https://demo:synthetic@")],
	];
	const positives = [
		["script", webpack + "?deployment=2"],
		["script", chunks + "main-app-c518ff48d1e250a6.js"],
		["module", loader],
		["module", component],
	];
	const observe = async (cases: string[][]) => {
		const entries = await page.evaluate(async (cases) => {
			for (const [type, url] of cases) {
				if (type === "fetch") {
					await (await fetch(url)).text();
					continue;
				}
				const node =
					type === "preload" ? document.createElement("link") : document.createElement("script");
				if (node instanceof HTMLLinkElement) {
					node.rel = type;
					node.as = "script";
					node.href = url;
				} else {
					if (type === "module") node.type = "module";
					node.src = url;
				}
				await new Promise<void>((resolve, reject) => {
					node.onload = () => resolve();
					// Chromium can record a blocked credentialed URL as a script request.
					node.onerror = () =>
						type === "credentials" ? resolve() : reject(new Error("Local asset unavailable"));
					document.head.append(node);
				});
				node.remove();
			}
			return performance.getEntriesByType("resource").map((entry) => ({
				name: entry.name,
				initiator: (entry as PerformanceResourceTiming).initiatorType,
			}));
		}, cases);
		assert.equal(await page.locator("script,link").count(), 0);
		for (const [type, name] of cases) {
			const observed = entries.find((entry) => entry.name === name);
			assert(observed, name);
			assert.equal(observed.initiator === "script", !["preload", "fetch"].includes(type), name);
		}
		return (await page.evaluate(discover, plan)).page;
	};
	assert.deepEqual(await observe(controls), {});
	assert.deepEqual(await observe([["script", chunks + "turbopack-2gptgisz0st6n.js"]]), {
		nextAssets: true,
	});
	await page.evaluate(() => performance.clearResourceTimings());
	assert.deepEqual(await observe(positives), {
		nextAssets: true,
		mochiLoader: true,
		mochiHydration: true,
	});
	await page.evaluate(() => performance.clearResourceTimings());
	assert.deepEqual((await page.evaluate(discover, plan)).page, {});
});
