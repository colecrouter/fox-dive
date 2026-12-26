import { level as reportLevel } from "@fox-dive/engine/legacy";
import { explain } from "@fox-dive/engine/observations";
import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import type { Evidence } from "../../packages/engine/types.mts";
import { plan, rules } from "../../packages/technologies/dist/production.mjs";

// These cases test attribution of an attempted URL. They are not positive
// examples of a working installation. The two failed CDN controls in the
// independent review retain their original labels.
const examples = [
	["Leaflet", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.9/leaflet.js", "Probable"],
	["Swiper", "https://cdnjs.cloudflare.com/ajax/libs/Swiper/5.4.9/js/swiper.min.js", "Probable"],
	["Leaflet", "https://cdn.jsdelivr.net/npm/leaflet@99.0.0/dist/leaflet.js", "Confirmed match"],
	["Swiper", "https://unpkg.com/swiper@99.0.0/swiper-bundle.min.js", "Confirmed match"],
	[
		"Google Tag Manager",
		"https://www.googletagmanager.com/gtm.js?id=GTM-EXAMPLE",
		"Confirmed match",
	],
	[
		"WPForms",
		"https://fixture.invalid/wp-content/plugins/wpforms-lite/assets/js/wpforms.js",
		"Probable",
	],
] as const;

test("an attempted script path identifies a reference independently of successful delivery", async (t) => {
	const browser = await chromium.launch();
	t.after(() => browser.close());
	const origin = "https://fixture.invalid/";
	for (const [name, url, level] of examples) {
		for (const status of [200, 404]) {
			await t.test(name + " " + new URL(url).host + " " + status, async () => {
				const page = await browser.newPage({ serviceWorkers: "block" });
				try {
					await page.route("**/*", (route) => {
						const target = route.request().url();
						if (target === origin)
							return route.fulfill({
								contentType: "text/html",
								body: "<!doctype html><title>Test</title>",
							});
						if (target !== url) return route.abort();
						return route.fulfill({
							status,
							contentType: "application/javascript",
							body: "document.title = 'Executed';",
						});
					});
					await page.goto(origin);
					const event = await page.evaluate(
						(src) =>
							new Promise<string>((resolve) => {
								const script = document.createElement("script");
								script.onload = () => resolve("load");
								script.onerror = () => resolve("error");
								script.src = src;
								document.head.append(script);
							}),
						url,
					);
					assert.equal(event, status === 200 ? "load" : "error");
					assert.equal(await page.title(), status === 200 ? "Executed" : "Test");
					await page.locator("script").evaluate((node) => node.remove());
					const timing = await page.evaluate(
						(src) =>
							performance
								.getEntriesByName(src)
								.map((entry) => (entry as PerformanceResourceTiming).responseStatus),
						url,
					);
					// Without a timing grant, cross-origin status is opaque in Chromium.
					assert.deepEqual(timing, [url.startsWith(origin) ? status : 0]);
					const hits: Evidence[] = [];
					mergePage(hits, (await page.evaluate(discover, plan)).page, rules);
					const target = hits.find((hit) => hit.name === name);
					assert(target);
					assert.equal(reportLevel(target.decision), level);
					assert.doesNotMatch(
						explain(target.observations).join(" "),
						/\b(?:loaded|delivered|executed|load was observed)\b/i,
					);
					await page.evaluate(() => performance.clearResourceTimings());
					const cleared: Evidence[] = [];
					mergePage(cleared, (await page.evaluate(discover, plan)).page, rules);
					assert(!cleared.some((hit) => hit.name === name));
				} finally {
					await page.close();
				}
			});
		}
	}
});
