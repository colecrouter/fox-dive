import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium, type Browser } from "playwright";
import { markupEvidence } from "../../tools/evaluation/markup.mts";
import { plan } from "@fox-dive/technologies/generated";
import { assertDetection, detectorFixtures } from "../../tools/catalog/fixtures.mts";

const { markup: fixtures } = detectorFixtures();
assert(fixtures.length, "No HTML fixtures were loaded");

let browser: Browser;
let signals: Record<string, boolean>[];

before(async () => {
	browser = await chromium.launch();
	const results = await markupEvidence(
		browser,
		plan,
		fixtures.map((f) => f.example),
		"https://example.org/",
	);
	signals = results.map((result) => result.page);
	assert.equal(signals.length, fixtures.length);
});

after(async () => browser?.close());

for (const [index, input] of fixtures.entries()) {
	test(input.label, () => assertDetection(input, signals[index]));
}

test("inert replay isolates documents and never executes fixture scripts", async () => {
	const results = await markupEvidence(
		browser,
		{ ...plan, selectors: { marker: "main", executed: "aside" } },
		["<main></main><script>document.body.innerHTML='<aside></aside>'</script>", "<div></div>"],
	);
	assert.equal(results[0].page.marker, true);
	assert.equal(results[0].page.executed, undefined);
	assert.equal(results[1].page.marker, undefined);
});

test("custom URLs and active CSS stay isolated from synthetic timing observations", async () => {
	const [active, next, blank] = await markupEvidence(
		browser,
		{
			selectors: { target: ":target", executed: "aside" },
			hosts: {},
			paths: [],
			css: [{ key: "theme", customPropertyPrefix: "--fox-", minimum: 2 }],
			serverTiming: [{ key: "metric", names: ["edge"] }],
			requests: [
				{ key: "request", hosts: ["metrics.example.org"], prefix: "/ping/", initiator: "fetch" },
			],
		},
		[
			{
				html: '<style>:root{--fox-a:red;--fox-b:red}</style><main id="app"></main><script>document.body.innerHTML="<aside></aside>"</script>',
				documentUrl: "https://example.org/#app",
				serverTiming: ["edge"],
				requests: [{ name: "https://metrics.example.org/ping/a", initiatorType: "fetch" }],
			},
			{ html: '<div id="next"></div>', documentUrl: "https://example.org/#next" },
			"",
		],
	);
	assert.deepEqual(active.documentSignals.sort(), ["target", "theme"]);
	assert.deepEqual(active.timingSignals, ["request"]);
	assert.equal(active.page.metric, true);
	assert.deepEqual(next.page, { target: true });
	assert.deepEqual(blank.page, {});
});
