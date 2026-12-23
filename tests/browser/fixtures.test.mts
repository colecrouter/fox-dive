import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium, type Browser } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { plan } from "@fox-dive/technologies/generated";
import { assertDetection, detectorFixtures } from "../../tools/catalog/fixtures.mts";

const { markup: fixtures } = detectorFixtures();
assert(fixtures.length, "No HTML fixtures were loaded");

let browser: Browser;
let signals: Record<string, boolean>[];

before(async () => {
	browser = await chromium.launch();
	const page = await browser.newPage({ serviceWorkers: "block" });

	// Preserve the origin used for relative URLs in the original fixtures.
	// No fixture may navigate the page, run its scripts or fetch an asset.
	const origin = "https://example.org/";
	await page.route("**/*", (route) =>
		route.request().isNavigationRequest() && route.request().url() === origin
			? route.fulfill({ contentType: "text/html", body: "<!doctype html>" })
			: route.abort(),
	);
	await page.goto(origin);
	await page.addScriptTag({ content: "globalThis.discover=" + discover.toString() });

	// One round trip for the suite, one inert document per case. Always pass
	// an empty timing buffer so cases cannot observe each other's resources.
	signals = await page.evaluate(
		({ html, plan }) => {
			const collect = (globalThis as typeof globalThis & { discover: typeof discover }).discover;
			const parser = new DOMParser();
			return html.map(
				(source) =>
					collect(plan, parser.parseFromString(source, "text/html"), location, {
						getEntriesByType: () => [],
					}).page,
			);
		},
		{ html: fixtures.map((f) => f.example), plan },
	);
	assert.equal(signals.length, fixtures.length);
});

after(async () => browser?.close());

for (const [index, input] of fixtures.entries()) {
	test(input.label, () => assertDetection(input, signals[index]));
}
