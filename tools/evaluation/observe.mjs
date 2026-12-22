// Browser-side observations stay independent of the Node and Effect runtimes.
import assert from "node:assert/strict";
import { snapshot } from "./runtime-diff.mjs";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { mergePage } from "@fox-dive/engine/rules";
import { digest, finding } from "./score.mjs";
const origin = "https://fixture.invalid/";
export async function observe(browser, page, recipe, compiled, diff, prepared) {
	const { plan, rules, technologies } = compiled;
	const { assets, css, js, source } = prepared;
	const errors = [];
	page.on("pageerror", (e) => errors.push(e.message));
	await page.route("**/*", (route) => {
		const asset = assets.get(route.request().url());
		const headers =
			route.request().url() === origin && recipe.serverTiming
				? { "Server-Timing": recipe.serverTiming.join(", ") }
				: undefined;
		return asset
			? route.fulfill({ headers, contentType: asset[0], body: asset[1] })
			: route.abort();
	});
	await page.goto(origin);
	if (css) {
		const link = await page.addStyleTag({ url: css });
		if (recipe.stylesheet.remove) await link.evaluate((e) => e.remove());
	}
	const before = diff ? await page.evaluateHandle(snapshot, diff) : null;
	if (js) await page.addScriptTag({ url: js });
	if (recipe.click) await page.locator(recipe.click).click({ timeout: 4000 });
	await page.locator(recipe.ready).first().waitFor({ state: "attached", timeout: 5000 });
	assert.deepEqual(errors, [], recipe.pattern + " failed");
	const runtimeDiff = before ? await page.evaluate(snapshot, { ...diff, before }) : undefined;
	const timings = await page.evaluate(() =>
		performance
			.getEntriesByType("resource")
			.map(({ name, initiatorType }) => ({ name, initiatorType })),
	);
	const loaded = timings.filter((t) => assets.has(t.name));
	if (css)
		assert(
			loaded.some((t) => t.name === css),
			"stylesheet timing unavailable",
		);
	const runtimeSignals = await page.evaluate(runtime, plan.runtime ?? []);
	// Separate the live document and resource buffer so one shared CDN key
	// can be attributed to either or both without double-scoring it.
	const collector = await page.addScriptTag({
		content: "globalThis.collectEvidence=" + discover.toString(),
	});
	await collector.evaluate((el) => el.remove());
	const { documentSignals, timingSignals, serverTimingSignals, coverage } = await page.evaluate(
		({ plan, loaded }) => {
			const doc = collectEvidence(plan, document, location, {
				getEntriesByType: (type) =>
					type === "navigation" ? performance.getEntriesByType(type) : [],
			});
			const serverTimingSignals = {};
			for (const { key } of plan.serverTiming ?? [])
				if (doc.page[key]) {
					serverTimingSignals[key] = true;
					delete doc.page[key];
				}
			const timing = collectEvidence(plan, document.implementation.createHTMLDocument(), location, {
				getEntriesByType: (type) => (type === "resource" ? loaded : []),
			});
			return {
				serverTimingSignals,
				documentSignals: doc.page,
				timingSignals: timing.page,
				coverage: doc.coverage,
			};
		},
		{ plan, loaded },
	);
	const signals = {
		...documentSignals,
		...timingSignals,
		...serverTimingSignals,
		...runtimeSignals,
	};
	const hits = [];
	mergePage(hits, signals, rules);
	const name = Object.keys(technologies).find((k) => technologies[k].id === recipe.id);
	const { pattern, expected, id } = recipe;
	const signature = digest([
		id,
		source,
		assets.get(origin)[1],
		js && assets.get(js)[1],
		css,
		css && assets.get(css)[1],
		recipe.click,
		recipe.ready,
		recipe.stylesheet?.remove,
		...(recipe.serverTiming ? [recipe.serverTiming] : []),
	]);
	return finding(
		{
			id,
			pattern,
			expected,
			source,
			environment: "chromium",
			browser: browser.version(),
			runtimeDiff,
			markup: await page.locator("body").evaluate((el) => el.innerHTML.slice(0, 2048)),
			signature,
			timings: loaded,
			documentSignals: Object.keys(documentSignals),
			timingSignals: Object.keys(timingSignals),
			serverTimingSignals: Object.keys(serverTimingSignals),
			runtimeSignals: Object.keys(runtimeSignals),
		},
		name,
		hits,
		signals,
		coverage,
		null,
	);
}
