import { test } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { compile } from "../../tools/catalog/compile.mts";
import { signature, score } from "../../tools/evaluation/score.mts";

const check = {
	key: "network",
	reason: "Example timing group",
	serverTiming: ["edge", "app"],
};
const example = {
	id: "example",
	name: "Example",
	layers: ["server"],
	functions: ["hosting"],
	combinations: [{ allOf: ["network", "markup"], specificity: "distinctive" }],
	checks: [
		check,
		{ key: "markup", specificity: "supporting", reason: "Example tag", selector: "x-example" },
	],
};
const compiled = compile([example]);

test("navigation timing is bounded and never reads descriptions or subresource metrics", () => {
	const { window } = new JSDOM("");
	const metric = (name: string) => ({
		name,
		get description() {
			throw Error("private");
		},
		get duration() {
			throw Error("unused");
		},
	});
	const collect = (serverTiming: unknown) =>
		discover(compiled.plan, window.document, window.location, {
			getEntriesByType: (type) =>
				type === "navigation"
					? [{ serverTiming }]
					: [{ name: "https://example.org/", serverTiming: [metric("edge"), metric("app")] }],
		});
	try {
		assert.deepEqual(collect(undefined).page, {});
		assert.deepEqual(collect([metric("edge"), metric("App")]).page, {});
		assert.deepEqual(collect([metric("edge"), metric("app"), metric("app")]).page, {
			network: true,
		});
		const long = collect([...Array(128).fill(metric("edge")), metric("app")]);
		assert(long.coverage.serverTiming?.truncated);
		assert.deepEqual(long.page, {});
	} finally {
		window.close();
	}
});

test("one weak vote for a metric group, with distinct evaluation inputs", () => {
	const row = {
		id: "example",
		pattern: "example",
		expected: true,
		source: "test",
		html: "<x-example>",
	};
	const timed = { ...row, serverTiming: ["edge", "app"] };
	assert.notEqual(signature(row), signature(timed));
	assert(!score(row, compiled).matched);
	assert(!score({ ...timed, html: "" }, compiled).matched);
	const hit = score(
		{ ...timed, requests: [{ name: "https://example.org/a.js", initiatorType: "script" }] },
		compiled,
	);
	assert.deepEqual(hit.timingSignals, []);
	assert.equal(hit.decision?.confidence, "probable");
	assert.deepEqual(hit.documentSignals, ["markup"]);
	assert.deepEqual(hit.serverTimingSignals, ["network"]);
	assert.deepEqual(compiled.technologies.Example.observability.page.network, ["serverTiming"]);
});

test("reject repeated, malformed, or overweight timing signals", () => {
	for (const patch of [
		{ specificity: "distinctive" },
		{ serverTiming: ["edge"] },
		{ serverTiming: ["edge", "edge"] },
		{ serverTiming: ["edge", "app;desc=foo"] },
	]) {
		assert.throws(
			() => compile([{ ...example, checks: [{ ...check, ...patch }] }]),
			/Server-Timing|invalid specificity/,
		);
	}
	assert.throws(
		() =>
			compile([
				{ ...example, checks: [check, { ...check, key: "other", serverTiming: ["app", "edge"] }] },
			]),
		/duplicate Server-Timing/,
	);
});

test("same-origin images share the weak asset vote and never load scripts", () => {
	const asset = {
		key: "asset",
		specificity: "supporting",
		contains: "/cdn/shop/",
		sameOriginImages: true,
		reason: "Asset",
	};
	const { plan } = compile([{ ...example, combinations: undefined, checks: [asset] }]);
	const collect = (html: string) => {
		const { window } = new JSDOM(html, { url: "https://site.example/" });
		try {
			return discover(plan, window.document, window.location, { getEntriesByType: () => [] });
		} finally {
			window.close();
		}
	};
	const image = '<img src="/cdn/shop/file.jpg">';
	assert.deepEqual(collect(image).page, { asset: true });
	assert.deepEqual(collect(image).scripts, []);
	assert.deepEqual(collect(image + '<script src="/cdn/shop/a.js"></script>').page, { asset: true });
	for (const src of [
		"//other.example/cdn/shop/a",
		"/x/cdn/shop/a",
		"/cdn/shop/",
		"/?ref=/cdn/shop/a",
		"data:image/png,/cdn/shop/a",
	])
		assert.deepEqual(collect('<img src="' + src + '">').page, {});
	const limited = collect("<img>".repeat(400) + image);
	assert(limited.coverage.images?.truncated);
	assert.deepEqual(limited.page, {});
	assert.throws(
		() => compile([{ ...example, checks: [{ ...asset, specificity: "distinctive" }] }]),
		/weak path/,
	);
});
