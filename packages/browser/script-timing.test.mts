import assert from "node:assert/strict";
import { test } from "vitest";
import { JSDOM } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import type { Check, Entry } from "../technologies/types.mts";
import { validator } from "../../tools/catalog/entry.mts";
import { compile } from "../../tools/catalog/compile.mts";
import { score } from "../../tools/evaluation/score.mts";
import schema from "../../catalog/schemas/resources.schema.json" with { type: "json" };

const check = {
	key: "exampleAsset",
	reason: "Example asset path.",
	specificity: "distinctive",
	contains: "/_example/static/",
	initiator: "script",
	timingSuffixes: [
		"/_example/static/chunks/webpack-{hex16}.js",
		"/_example/static/chunks/turbopack-{hash13}.js",
		"/_example/static/Loader-{hash8}.js",
		"/_example/static/_hydrate-{component}-{hash8}.js",
	],
};
const entry = (...checks: Check[]): Entry => ({
	id: "example",
	name: "Example",
	layers: ["client"],
	functions: ["framework"],
	checks,
});
const compiled = compile([entry(check)]);
const url = "https://static.example.org/shop/_example/static/chunks/webpack-70c336f9a46f13b1.js";
const script = (name: string, initiatorType = "script") => ({ name, initiatorType });

test("script timing requires explicit, bounded, namespaced filename patterns", () => {
	const validate = validator(() => schema);
	validate("resources", "example", [check]);
	assert.deepEqual(compiled.technologies.Example.observability.page.exampleAsset, [
		"resources",
		"timing",
	]);
	assert.equal(compiled.plan.requests, undefined);
	assert.equal(compiled.plan.scriptSuffixes, undefined);
	const [path] = check.timingSuffixes;
	const { initiator, timingSuffixes, ...ordinary } = check;
	const { plan } = compile([entry(ordinary)]);
	assert.equal(plan.timingSuffixes, undefined);
	for (const bad of [
		{ ...ordinary, initiator },
		{ ...ordinary, timingSuffixes },
		{ ...check, initiator: "link" },
		{ ...check, initiator: ["script", "fetch"] },
		{ ...check, sameOriginImages: true, specificity: "supporting" },
		{ ...check, scriptSuffixes: ["/_example/static/loader.js"] },
		{ ...check, timingSuffixes: [] },
		{ ...check, timingSuffixes: [path, path] },
		{
			...check,
			timingSuffixes: Array.from({ length: 9 }, (_, i) => path.replace("webpack", "app" + i)),
		},
		...[
			"/_example/runtime-{hex16}.js",
			"/_example/static/{hex16}.js",
			"/_example/static/_hydrate-{component}.js",
			path.replace("chunks/", "../"),
			path.replace("chunks/", "%2f/"),
			path.replace("chunks/", "/"),
			path.replace("webpack", ".*"),
			path.replace("webpack", "a".repeat(512)),
			path.replace("{hex16}", "release"),
			path.replace("{hex16}", "{version}"),
			path.replace("{hex16}", "{hash8}{hash8}"),
			path.replace(".js", ".css"),
			path + "?cache=1",
			path + "#chunk",
		].map((suffix) => ({ ...check, timingSuffixes: [suffix] })),
	]) {
		assert.throws(() => validate("resources", "bad", [bad]), JSON.stringify(bad));
		assert.throws(() => compile([entry(bad)]), JSON.stringify(bad));
	}
	assert.throws(() => compile([entry({ ...check, contains: "/other/" })]), /outside declared path/);
	const copied = { ...ordinary, key: "other" };
	assert.throws(() => compile([entry(copied, check)]), /duplicates/);
	const nested = { ...check, key: "nested", contains: "/shop/", timingSuffixes: ["/shop" + path] };
	assert.throws(() => compile([entry(check, nested)]), /overlapping timing suffix/);
	assert.throws(() => compile([entry(nested, check)]), /overlapping timing suffix/);
});

test("one key covers a declaration and script timings across hosts, with no implicit opt-in", () => {
	const requests = [script(url, "link"), script(url), script(url + "#again")];
	const html = '<script src="' + url + '"></script>';
	const input = {
		id: "example",
		html,
		requests,
		expected: true,
		source: "test",
		pattern: "one script",
	};
	const row = score(input, compiled);
	assert.deepEqual(row.documentSignals, [check.key]);
	assert.deepEqual(row.timingSignals, [check.key]);
	assert.deepEqual(row.signals, [check.key]);
	assert.equal(row.decision?.confidence, "probable");
	assert.equal(row.observations.length, 1);
	const normal = {
		key: check.key,
		reason: check.reason,
		contains: check.contains,
		specificity: check.specificity,
	};
	const ordinary = score(input, compile([entry(normal)]));
	assert.deepEqual(ordinary.documentSignals, [check.key]);
	assert.deepEqual(ordinary.timingSignals, []);
});

test("the longest expanded pattern still fits at the end of a long deployment path", () => {
	const template = "/_example/static/_hydrate-{component}-{hash8}.js";
	const suffix = template.replace("_hydrate", "a".repeat(512 - template.length) + "_hydrate");
	assert.equal(suffix.length, 512);
	const name =
		"https://cdn.example/" +
		"x".repeat(7500) +
		suffix.replace("{component}", "M".repeat(64) + "_3mhgedxresml3").replace("{hash8}", "est3hmf2");
	const result = score(
		{
			id: "example",
			html: "",
			requests: [script(name)],
			expected: true,
			source: "test",
			pattern: "long suffix",
		},
		compile([entry({ ...check, timingSuffixes: [suffix] })]),
	);
	assert.deepEqual(result.timingSignals, [check.key]);
});

test("serialized timing reads only eligible absolute script paths and leaves acquisition intact", () => {
	const { window } = new JSDOM("", { url: "https://fixture.invalid/", runScripts: "outside-only" });
	try {
		const inject = window.eval("(" + discover.toString() + ")") as typeof discover;
		const plan = JSON.parse(JSON.stringify(compiled.plan));
		const run = (...entries: ReturnType<typeof script>[]) =>
			inject(plan, window.document, window.location, {
				getEntriesByType: (type) => (type === "resource" ? entries : []),
			});
		const loader = "http://localhost:8080/_example/static/Loader-04k3xs9h.js";
		const turbo = url.replace("webpack-70c336f9a46f13b1", "turbopack-2gptgisz0st6n");
		const component =
			"https://static.example/_example/static/_hydrate-Menu_3mhgedxresml3-est3hmf2.js";
		for (const name of [
			url,
			turbo,
			turbo.replace("2gptgisz0st6n", "1f_l5j6-vubir"),
			loader,
			component,
			url.replace("70c336f9a46f13b1", "a7b8c9d0e123456f"),
			url + "?v=2#fragment",
			url + "?" + "x".repeat(8191 - url.length),
		]) {
			const observed = run(script(name));
			assert.deepEqual({ ...observed.page }, { exampleAsset: true }, name);
			assert.equal(observed.scripts.length, 1);
			assert.equal(observed.scripts[0].url, name.split("#")[0]);
		}
		for (const name of [
			"/_example/static/chunks/webpack-70c336f9a46f13b1.js",
			"https://example.org/script.js?redirect=" + url,
			"https://example.org/script.js#" + url,
			url.replace("https:", "ftp:"),
			url.replace("https://", "https:////"),
			url.replace("https://", "https://user:pw@"),
			url.replace("static.example.org", "[invalid]"),
			url.replace("/chunks/", "\\chunks/"),
			url.replace("/chunks/", "/chu\nnks/"),
			url.replace("/chunks/", "%2Fchunks/"),
			url.replace("/chunks/", "/Chunks/"),
			url.replace("/chunks/", "/chunks/subdir/"),
			url.replace("/_example/", "/not_example/"),
			url.replace(/webpack-.+/, "custom.js"),
			url.replace("webpack", "custom"),
			url.replace("70c3", "70C3"),
			url.replace("70c3", "70g3"),
			url.replace("70c3", "70c"),
			url.replace("70c3", "70c33"),
			url + ".map",
			url + "/",
			url + "?" + "x".repeat(8192 - url.length),
			turbo.replace("2gp", "agp"),
			turbo.replace("2gp", "2gP"),
			turbo.replace("2gp", "2g."),
			turbo.replace("2gp", "2g"),
			turbo.replace("2gp", "2gpt"),
			loader.replace("04k3xs9h", "sample"),
			loader.replace("04k3xs9h", "04K3xs9h"),
			component.replace("_3mhgedxresml3", ""),
			component.replace("_3mhgedxresml3", "_abc"),
			component.replace("Menu", "Menu/Other"),
			component.replace("Menu", "M".repeat(65)),
		])
			assert.deepEqual({ ...run(script(name)).page }, {}, name);
		for (const initiator of ["link", "fetch", "img", "other", "xmlhttprequest", "Script", ""]) {
			const observed = run(script(url, initiator));
			assert.deepEqual({ ...observed.page }, {}, initiator);
			assert.equal(observed.scripts.length, 0);
		}
		const repeat = run(script(url, "link"), script(url), script(url + "#again"));
		assert.deepEqual({ ...repeat.page }, { exampleAsset: true });
		assert.equal(repeat.scripts.length, 1);
		const full = run(
			...Array.from({ length: 300 }, (_, i) => script("https://example.org/" + i + ".js")),
			script(url),
		);
		assert.deepEqual({ ...full.page }, { exampleAsset: true });
		assert.equal(full.overflow, 1);
		assert.equal(full.scripts.length, 300);
	} finally {
		window.close();
	}
});
