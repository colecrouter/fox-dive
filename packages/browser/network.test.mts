import { responseSignals } from "./headers.mts";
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

test("only a complete provider timing signature can qualify on its own", () => {
	for (const [id, names] of [
		["cloudflare", ["cfEdge", "cfCacheStatus", "cfOrigin"]],
		["amazon-cloudfront", ["cdn-rid", "cdn-downstream-fbl", "cdn-pop"]],
	] as const) {
		const timing = (owner: string, serverTiming: string[]) =>
			compile([
				{ ...example, id: owner, combinations: undefined, checks: [{ ...check, serverTiming }] },
			]).rules[0].signals.network;
		assert.equal(timing(id, [...names]), "distinctive");
		assert.equal(timing("other", [...names]), "supporting");
		assert.equal(timing(id, names.slice(0, 2)), "supporting");
		assert.equal(timing(id, ["cdn-pop", "edge", "origin"]), "supporting");
	}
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

test("navigation protocols are exact and independent of resource and metric names", () => {
	const row = {
		id: "example",
		pattern: "navigation",
		source: "synthetic",
		expected: true,
		html: "",
	};
	const detector = (navigationProtocol: string) =>
		compile([
			{
				...example,
				combinations: undefined,
				checks: [{ key: "protocol", reason: "Navigation", navigationProtocol }],
			},
		]);
	for (const navigationProtocol of ["http/1.0", "http/1.1", "h2", "h3"]) {
		const config = detector(navigationProtocol);
		const positive = { ...row, navigationProtocol };
		assert.notEqual(signature(row), signature(positive));
		const hit = score(positive, config);
		assert.equal(hit.decision?.confidence, "probable");
		assert.deepEqual(hit.timingSignals, ["protocol"]);
		assert.deepEqual(hit.documentSignals, []);
		const resource = {
			name: "https://cdn.example/a.js",
			initiatorType: "script",
			nextHopProtocol: navigationProtocol,
		};
		for (const other of [
			undefined,
			"",
			"h3-29",
			"H2",
			"http/2",
			navigationProtocol === "h3" ? "h2" : "h3",
		])
			assert(
				!score(
					{
						...row,
						navigationProtocol: other,
						requests: [resource],
						serverTiming: [navigationProtocol],
					},
					config,
				).matched,
			);
	}
	assert.throws(() => detector("h3-29"), /invalid navigation protocol/);
});

test("only a single document coding counts", () => {
	for (const equals of ["br", "gzip", "zstd"]) {
		const plan = { responseHeaders: [{ key: "coding", name: "content-encoding", equals }] };
		const field = { name: "Content-Encoding", value: " " + equals.toUpperCase() + " " };
		assert.deepEqual(responseSignals(plan, [field]), { coding: true });
		for (const headers of [
			[field, field],
			[{ ...field, value: equals + ", gzip" }],
			[{ ...field, name: "Accept-Encoding" }],
			[{ ...field, name: "Alt-Svc", value: 'h3=":443"' }],
		])
			assert.deepEqual(responseSignals(plan, headers), {});
	}
});
