import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { plan } from "@fox-dive/technologies/generated";

const island = "<!--frsh:island:counter:0:--><p>Counter</p><!--/frsh:island-->";
const duplicates = ["body", "head", "documentElement", "firstChild", "childNodes", "doctype"]
	.map((name) => ('<form name="' + name + '"></form>').repeat(2))
	.join("");
const comments = {
	selectors: {},
	hosts: {},
	paths: [],
	probes: plan.probes?.filter(({ probe }) => probe.comment),
};
const cases = [
	{
		html: '<body><form name="body"></form><main>' + island + "</main>",
		page: { freshIsland: true },
	},
	{ html: island + duplicates, page: { freshIsland: true } },
	{
		html:
			"<!doctype html><head><!--Begin Jekyll SEO tag v2--><!--End Jekyll SEO tag--></head>" +
			"<body>" +
			duplicates +
			"<main>" +
			island +
			"</main>",
		page: { jekyllComment: true, freshIsland: true },
	},
	{ html: "<pre>" + island + "</pre>" + duplicates, page: {} },
];

test("named forms cannot replace the document roots in offline comment scans", () => {
	for (const input of cases) {
		const { window } = new JSDOM(input.html, { runScripts: "outside-only" });
		try {
			const collect = window.eval("(" + discover.toString() + ")") as typeof discover;
			const result = collect(comments, window.document, window.location, {
				getEntriesByType: () => [],
			});
			assert.deepEqual({ ...result.page }, input.page, input.html);
		} finally {
			window.close();
		}
	}
});

test("rendered comment scans use the document roots despite matching form names", async (t) => {
	const browser = await chromium.launch();
	t.after(() => browser.close());
	const page = await browser.newPage({ serviceWorkers: "block" });
	for (const input of cases) {
		await page.setContent(input.html);
		assert.deepEqual((await page.evaluate(discover, comments)).page, input.page, input.html);
	}
});

test("form names do not interrupt isolated collection or main-world runtime sampling", async (t) => {
	const browser = await chromium.launch();
	t.after(() => browser.close());
	const page = await browser.newPage({ serviceWorkers: "block" });
	await page.setContent(
		'<!doctype html><base href="https://fixture.invalid/"><form class="svelte-abc1234" name="getElementsByTagName"><input name="classList">' +
			'<input name="closest"><input name="getAttributeNames"><!--invoice--><!--frsh:island:counter:0:--><!--/frsh:island--></form>' +
			'<div class="jdgm-widget jdgm-preview-badge" data-id="abc"></div><form name="querySelector"></form>' +
			'<svg><script src="/first.js"></script></svg><math><script>mixpanel.init("key")</script>' +
			'<script type="importmap">{"imports":{"ripple":"https://unpkg.com/ripple@0.6.1/src/runtime/index-client.js"}}</script></math>',
	);
	await page.evaluate(() => Object.assign(document.body, { probeMarker: true }) && true);
	const runtimeResult = await page.evaluate(runtime, [
		{ key: "probe", runtime: { element: ["probeMarker"] } },
	]);
	assert.deepEqual(runtimeResult, { probe: true });
	const cdp = await page.context().newCDPSession(page);
	const { frameTree } = await cdp.send("Page.getFrameTree");
	const { executionContextId } = await cdp.send("Page.createIsolatedWorld", {
		frameId: frameTree.frame.id,
		worldName: "collector",
	});
	const { result, exceptionDetails } = await cdp.send("Runtime.evaluate", {
		contextId: executionContextId,
		expression: "(" + discover.toString() + ")(" + JSON.stringify(plan) + ")",
		returnByValue: true,
	});
	assert.equal(exceptionDetails, undefined, exceptionDetails?.exception?.description);
	assert.equal(result.value.page.judgeWidget, true);
	assert.equal(result.value.page.freshIsland, true);
	assert.equal(result.value.page.mixpanelInlineInit, undefined);
	assert.equal(result.value.page.rippleRuntimeMap, undefined);
	assert.deepEqual(result.value.scripts, []);
});
