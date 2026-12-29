import { test } from "vitest";
import assert from "node:assert/strict";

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

test("same-origin image plans require a weak asset vote", () => {
	const asset = {
		key: "asset",
		specificity: "supporting",
		contains: "/cdn/shop/",
		sameOriginImages: true,
		reason: "Asset",
	};
	const { plan } = compile([{ ...example, combinations: undefined, checks: [asset] }]);
	assert.deepEqual(plan.imagePaths, [{ key: "asset", prefix: asset.contains }]);
	assert.throws(
		() => compile([{ ...example, checks: [{ ...asset, specificity: "distinctive" }] }]),
		/weak path/,
	);
});
