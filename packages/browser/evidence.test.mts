import type { Plan, Check, Entry } from "../technologies/types.mts";
import { test } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
import { compile } from "../../tools/catalog/compile.mts";
import { validator } from "../../tools/catalog/entry.mts";
import { replay } from "../../tools/evaluation/score.mts";
import cssSchema from "../../catalog/schemas/css.schema.json" with { type: "json" };
import resourceSchema from "../../catalog/schemas/resources.schema.json" with { type: "json" };

const empty = { selectors: {}, hosts: {}, paths: [] };
const css = [{ key: "theme", customPropertyPrefix: "--fox-", minimum: 2 }];
const requests = [
	{ key: "metric", hosts: ["metrics.example.org"], prefix: "/ping/", initiator: "fetch" },
];
function collect(
	plan: Partial<Plan>,
	html = "",
	entries: { name: string; initiatorType: string }[] = [],
	configure: (doc: Document) => void = () => {},
) {
	const { window } = new JSDOM(html, { url: "https://example.org" });
	try {
		configure(window.document);
		return discover({ ...empty, ...plan }, window.document, window.location, {
			getEntriesByType: (type) => {
				assert.equal(type, "resource");
				return entries;
			},
		});
	} finally {
		window.close();
	}
}
test("noscript fragments share one bounded raw block and never enter acquisition", () => {
	const plan = { probes: [{ key: "fallback", probe: { noscriptAll: ["<img", "/pixel?"] } }] };
	function scan(...texts: string[]) {
		return collect(plan, "", [], (doc) => {
			for (const text of texts) {
				const el = doc.createElement("noscript");
				el.textContent = text;
				doc.body.append(el);
			}
		});
	}
	const html = '<img src="/pixel?id=1">';
	const result = scan(html);
	assert.deepEqual(result.page, { fallback: true });
	assert.equal(result.scripts.length, 0);
	assert.deepEqual(scan("<img", "/pixel?").page, {});
	for (const limited of [scan(" ".repeat(8192) + html), scan(...Array(32).fill("x"), html)]) {
		assert.deepEqual(limited.page, {});
		assert.equal(limited.coverage.noscript?.truncated, true);
	}
});

test("CSS signatures count distinct declarations across nested rules, not values or overrides", () => {
	const example = "<style>:root {--fox-x: red} .a {--fox-x: blue; --Fox-y: var(--fox-z)}</style>";
	assert.equal(collect({ css }, example).page.theme, undefined);
	assert.equal(
		collect({ css }, example + "<style>@media print {p {--fox-y:red}}</style>").page.theme,
		true,
	);
});

test("Extension stylesheet lists can expose indexed entries without an iterator", () => {
	const result = collect({ css }, "<style>html {--fox-x:red;--fox-y:blue}</style>", [], (doc) => {
		const sheet = doc.styleSheets[0];
		Object.defineProperty(Object.getPrototypeOf(doc), "styleSheets", {
			value: { 0: sheet, length: 1 },
		});
		Object.defineProperty(Object.getPrototypeOf(doc), "adoptedStyleSheets", {
			value: { length: 0 },
		});
	});
	assert.equal(result.page.theme, true);
});

test("Unreadable sheets and truncated walks report incomplete coverage without suppressing other rules", () => {
	const blocked = {
		get cssRules() {
			throw new Error("SecurityError");
		},
	};
	const cyclic: { cssRules: unknown[] } = { cssRules: [] };
	cyclic.cssRules = [cyclic];
	const r = collect({ css }, "<style>html {--fox-x:red;--fox-y:blue}</style>", [], (doc) => {
		Object.defineProperty(Object.getPrototypeOf(doc), "adoptedStyleSheets", {
			value: [blocked, cyclic],
		});
	});
	assert.equal(r.page.theme, true);
	assert.deepEqual(r.coverage.css, { unreadable: 1, truncated: true });
	collect({}, "", [], (doc) =>
		Object.defineProperty(Object.getPrototypeOf(doc), "styleSheets", {
			get() {
				throw new Error("not requested");
			},
		}),
	);
});

test("Passive requests match host, path and initiator without retaining beacon URLs", () => {
	const entries = [
		"https://metrics.example.org.invalid/ping/a",
		"https://metrics.example.org/?target=/ping/a",
		"ftp://metrics.example.org/ping/a",
		"invalid",
	].map((name) => ({ name, initiatorType: "fetch" }));
	const name = "https://metrics.example.org/ping/a?secret";
	entries.push({ name, initiatorType: "img" });
	assert.equal(
		collect({ requests }, '<script src="' + name + '"></script>', entries).page.metric,
		undefined,
	);
	entries.push({ name, initiatorType: "fetch" });
	const result = collect({ requests }, "", entries);
	assert.equal(result.page.metric, true);
	assert.deepEqual(result.scripts, []);
	assert.equal(JSON.stringify(result).includes("secret"), false);
});

test("Catalog checks compile to browser evidence with distinct resource and CSS signals", () => {
	const checks = [...css, { ...requests[0], tag: "request" }].map((rule) => ({
		...rule,
		specificity: "distinctive",
		reason: "Example evidence",
	}));
	const { plan } = compile([
		{ id: "example", layers: ["client"], functions: ["ui"], name: "Example", checks },
	]);
	const result = collect(plan, "<style>body { --fox-a:red; --fox-b:blue }</style>", [
		{ name: "https://metrics.example.org/ping/a", initiatorType: "fetch" },
	]);
	assert.equal(result.page.metric, true);
	assert.equal(result.page.theme, true);
});

test("Probe parameters select evidence without relying on technology names", () => {
	const probes = Object.entries({
		prefix: { attributePrefixes: ["data-x-", "data-y-"] },
		token: { classPrefix: "widget-", min: 3, max: 4, digit: true },
		both: { inlineAll: ["one", "two"] },
		either: { inlineAny: ["one", "two"] },
		cart: { cartForm: true },
	}).map(([key, probe]) => ({ key, probe }));
	assert.deepEqual(
		collect(
			{ probes },
			'<form action="/en-CA/cart/add.js" data-y-id class="other widget-a0bc"></form><script>one two</script>',
		).page,
		{ prefix: true, token: true, both: true, either: true, cart: true },
	);
	assert.deepEqual(
		collect(
			{ probes },
			'<form action="https://other.example.org/cart" class="widget-abc xwidget-a1b widget-a1bcd widget-a1"></form><script>one</script><script>two</script>',
		).page,
		{ either: true },
	);
	assert.deepEqual(
		collect(
			{},
			'<div data-astro-cid-123 class="svelte-abcde1"></div><form action="/cart"></form><script>self.__next_f.push()</script>',
		).page,
		{},
	);
});

test("Runtime checks return only planned own bindings without invoking getters", () => {
	const { window } = new JSDOM("<main></main>", { runScripts: "outside-only" });
	try {
		let called = false;
		Object.defineProperty(window, "marker", {
			get() {
				called = true;
				return () => {};
			},
		});
		const el = window.document.querySelector("main");
		assert(el);
		Object.assign(el, { widget$abc: true, onFoo: () => {} });
		const checks = Object.entries({
			exists: { global: "marker" },
			typed: { global: "marker", type: "function" },
			mount: { elementPrefixes: ["widget$"] },
			paired: { element: ["onFoo"], requiresDocument: "delegate" },
		}).map(([key, runtime]) => ({ key, runtime }));
		const probe = window.eval("(" + runtime.toString() + ")") as typeof runtime;
		assert.deepEqual({ ...probe(checks) }, { exists: true, mount: true });
		Object.assign(window.document, { delegate: true });
		assert.equal(probe(checks).paired, true);
		assert.equal(called, false);
	} finally {
		window.close();
	}
});

test("CDN declarations share evidence across markup and timing and respect npm boundaries", () => {
	const check = {
		key: "cdnDemo",
		specificity: "supporting",
		reason: "Demo package",
		package: "@studio/demo",
		distributions: ["unpkg", "jsdelivr"],
		assets: ["script", "stylesheet"],
	};
	const make = (c: Check) =>
		compile([{ name: "Demo", id: "demo", layers: ["client"], functions: ["ui"], checks: [c] }])
			.plan;
	const plan = make(check);
	const url = "https://cdn.jsdelivr.net/npm/@studio/demo@2.1.0-beta.2/dist/main.mjs?v=1#demo";
	assert.deepEqual(
		collect(plan, '<script type="module" src="' + url + '"></script>', [
			{ name: url, initiatorType: "script" },
		]).page,
		{ cdnDemo: true },
	);
	assert(
		collect(plan, '<link rel="stylesheet" href="https://unpkg.com/@studio/demo/theme.css">').page
			.cdnDemo,
	);
	assert(collect(plan, "", [{ name: url, initiatorType: "script" }]).page.cdnDemo);
	const restricted = make({ ...check, files: ["dist/main.mjs", "theme.css"] });
	for (const attrs of ['rel="preload" as="script"', 'rel="modulepreload"']) {
		const result = collect(restricted, "<link " + attrs + ' href="' + url + '">');
		assert.deepEqual(result.page, { cdnDemo: true });
		assert.equal(result.scripts.length, 0);
	}
	for (const as of ["", "style", "image", "fetch"])
		assert.deepEqual(
			collect(restricted, '<link rel="preload" as="' + as + '" href="' + url + '">').page,
			{},
		);
	const root = "https://cdn.jsdelivr.net/npm/@studio/demo";
	for (const name of [
		root,
		root + "@latest/+esm",
		root + "@^2.1.0/dist/main.mjs",
		root + "@%5E2.1.0/dist/main.mjs",
		root + "@2.x.x/dist/main.mjs/+esm",
		"https://unpkg.com/@studio/demo@2.1.x?module",
		root + "@2.x/dist/main.mjs",
	]) {
		assert(
			collect(restricted, '<script type="module" src="' + name + '"></script>').page.cdnDemo,
			name,
		);
		assert(collect(restricted, "", [{ name, initiatorType: "script" }]).page.cdnDemo, name);
		assert(!collect(restricted, "", [{ name, initiatorType: "link" }]).page.cdnDemo, name);
	}
	for (const name of [
		root + "/",
		root + "@2.x.3",
		root + "@^latest",
		root + "@%5E2%2Fdist/main.mjs",
		root + "@^2.1.0/other.js",
		root + "@npm:other",
		root + "/demo.js/+esm",
		root + "/theme.css/+esm",
		"https://unpkg.com/@studio/demo/+esm",
		"https://unpkg.com/@studio/demo@1?meta",
	]) {
		assert(!collect(restricted, "", [{ name, initiatorType: "script" }]).page.cdnDemo, name);
	}
	for (const bad of [
		url.replace("demo@", "demo-lib@"),
		url.replace("demo@", "demo@@"),
		url.replace("2.1.0-beta.2", "2..4"),
		url.replace(".net/", ".net.bad/"),
		url.replace("/npm/", "/gh/"),
		url.replace("main.mjs", "main.js.map"),
		url.replace("main.mjs", "theme.css"),
		url.replace("dist/", "dist%2F"),
		"https://unpkg.com/other?asset=" + url,
	]) {
		assert(!collect(plan, '<script src="' + bad + '"></script>').page.cdnDemo, bad);
	}
	assert(
		!collect(plan, '<script type="text/plain" src="' + url + '"></script>', [
			{ name: url, initiatorType: "fetch" },
		]).page.cdnDemo,
	);
	assert(
		!collect(make({ ...check, files: ["other.js", "other.css"] }), "", [
			{ name: url, initiatorType: "script" },
		]).page.cdnDemo,
	);
	assert.throws(() => make({ ...check, distributions: ["other"] }));
	assert.throws(() => make({ ...check, files: ["other.js"] }), /no matching files/);
});

test("publisher stylesheets share a signal with link timing only", () => {
	const make = (initiator: string) =>
		compile([
			{
				id: "theme",
				name: "Theme",
				layers: ["client"],
				functions: ["ui"],
				checks: [
					{
						key: "style",
						reason: "Publisher stylesheet",
						specificity: "distinctive",
						hosts: ["cdn.example.org"],
						path: "/v{version}/theme.css",
						tag: "stylesheet",
						initiator,
					},
				],
			},
		]);
	const { plan, technologies } = make("link");
	assert.deepEqual(technologies.Theme.observability.page.style, ["resources", "timing"]);
	const name = "https://cdn.example.org/v1.2.3/theme.css?v=2";
	const html = '<link rel="stylesheet" href="' + name + '">';
	const timing = [{ name, initiatorType: "link" }];
	for (const result of [
		collect(plan, html),
		collect(plan, "", timing),
		collect(plan, html, timing),
		collect(plan, `<link rel="preload" as="style" href="${name}">`),
		collect(plan, `<style>@import url("${name}");</style>`, timing),
		collect(plan, `<style>@import "${name}";</style>`),
		collect(plan, '<style>@import "theme.css";</style>', [], (doc) => {
			Object.defineProperty(doc.styleSheets[0], "href", {
				value: "https://cdn.example.org/v1.2.3/main.css",
			});
		}),
	])
		assert.deepEqual(result.page, { style: true });
	assert.deepEqual(collect(plan, "", [{ name, initiatorType: "script" }]).page, {});
	assert.deepEqual(collect(plan, html.replace("theme.css", "theme.css.map")).page, {});
	assert.deepEqual(
		collect(plan, `<style>/* @import "${name}"; */ p {background:url("${name}")}</style>`).page,
		{},
	);
	assert.deepEqual(
		collect(plan, `<style>@import "${name.replace("https://", "https://user@")}";</style>`).page,
		{},
	);
	assert.throws(() => make("script"), /invalid timing initiator/);
});

test("CSS fingerprints require distinct exact selector and declaration pairs", () => {
	const cssPatterns = ["a", "b", "c", "d"].map((key) => ({
		selector: ".demo-" + key,
		property: "color",
		value: "var(--demo-" + key + ")",
	}));
	const check = {
		key: "theme",
		specificity: "distinctive",
		reason: "Theme patterns",
		minimum: 3,
		cssPatterns,
	};
	const make = (...checks: Check[]) =>
		compile([{ id: "demo", name: "Demo", layers: ["client"], functions: ["ui"], checks }]);
	const { plan, technologies } = make(check);
	assert.deepEqual(technologies.Demo.observability.page.theme, ["css"]);
	const [a, b, c] = cssPatterns.map((p) => p.selector + " { color: " + p.value + "; }");
	const scan = (css: string) => collect(plan, "<style>" + css + "</style>").page;
	assert.deepEqual(scan(a.repeat(100) + b), {});
	assert.deepEqual(scan(a + b + c.replace("--demo-c", "--other")), {});
	assert.deepEqual(scan(a + b + c.replace("color", "background")), {});
	assert.deepEqual(scan(a + b + c.replace(".demo-c", ".demo-copy")), {});
	assert.deepEqual(scan(a + b + "@media print {" + c + "}"), { theme: true });
	assert.deepEqual(scan(a), {});
	const validate = validator(() => cssSchema);
	for (const [specificity, confidence] of [
		["distinctive", "probable"],
		["identifying", "confirmed"],
	]) {
		const candidate = { ...check, specificity };
		validate("css", "example css", [candidate]);
		const { rules } = make(candidate);
		assert.equal(replay(scan(a + b + c), rules)[0].decision.confidence, confidence);
		assert.deepEqual(replay(scan(a.repeat(5) + b), rules), []);
	}
	assert.throws(() =>
		validate("css", "example css", [{ ...check, specificity: "identifying", minimum: 2 }]),
	);
	const split = collect(plan, "<style>" + a + b + "</style><style>" + a + "</style>", [], (doc) => {
		const blocked = {
			get cssRules() {
				throw Error("blocked");
			},
		};
		const sheet = {
			cssRules: [{ selectorText: ".demo-c", style: { getPropertyValue: () => "var(--demo-c)" } }],
		};
		Object.defineProperty(Object.getPrototypeOf(doc), "adoptedStyleSheets", {
			value: [blocked, sheet],
		});
	});
	assert.equal(split.coverage.css?.unreadable, 1);
	assert.deepEqual(split.page, { theme: true });
	for (const patch of [
		{ minimum: 2 },
		{ minimum: 5 },
		{ minimum: undefined },
		{ specificity: "invalid" },
		{ customPropertyPrefix: "--demo" },
		{ cssPatterns: [...cssPatterns, cssPatterns[0]] },
		{ cssPatterns: [...cssPatterns, { ...cssPatterns[0], selector: "*" }] },
	])
		assert.throws(() => make({ ...check, ...patch }));
	assert.throws(() => make(check, { ...check, key: "same" }), /duplicate CSS/);
});

test("numbered request hosts and paths require exact label and segment boundaries", () => {
	const rule = {
		key: "receipt",
		reason: "Example",
		specificity: "distinctive",
		tag: "request",
		hosts: ["t{digits}.events.example.org"],
		path: "/api/{digits}/submit/",
		initiator: ["fetch", "xmlhttprequest", "beacon"],
	};
	const build = (check: Check) =>
		compile([{ id: "demo", name: "Demo", layers: ["client"], functions: ["ui"], checks: [check] }])
			.plan;
	const plan = build(rule);
	const base = "https://t123.events.example.org/api/456/submit/";
	for (const initiatorType of rule.initiator) {
		const result = collect(plan, "", [{ name: base + "?secret", initiatorType }]);
		assert.deepEqual(result.page, { receipt: true });
		assert.deepEqual(result.scripts, []);
		assert(!JSON.stringify(result).includes("secret"));
	}
	for (const name of [
		base.replace("t123", "t"),
		base.replace("t123", "t{digits}"),
		base.replace("t123", "a.t123"),
		base.replace(".org", ".org.invalid"),
		base.replace("456", ""),
		base.replace("456", "4x"),
		base.replace("456", "%34"),
		base + "extra",
		base.replace("https://", "https://user@"),
		base.replace(".org", ".org:8080"),
		base.replace("456", "4/5"),
	])
		assert.deepEqual(collect(plan, "", [{ name, initiatorType: "fetch" }]).page, {}, name);
	assert.deepEqual(collect(plan, "", [{ name: base, initiatorType: "img" }]).page, {});
	for (const change of [
		{ hosts: ["*.example.org"] },
		{ hosts: ["{any}.example.org"] },
		{ path: "/{id}" },
		{ initiator: [] },
		{ initiator: ["fetch", "fetch"] },
	])
		assert.throws(() => build({ ...rule, ...change }));
});

test("only opted-in hosts join timing and still reserve their request signatures", () => {
	const build = (...checks: Check[]) =>
		compile([{ id: "demo", name: "Demo", layers: ["client"], functions: ["ui"], checks }]).plan;
	const hosts = ["a.example.org", "b.example.org"];
	const asset = { key: "asset", hosts, path: "/asset.js" };
	const script = { ...asset, reason: "Example", specificity: "distinctive", tag: "script" };
	const timed = { ...script, initiator: "script" };
	const plan = build(timed);
	const declared = build(script);
	const legacy = { ...declared, requests: [{ ...asset, initiator: "script" }] };
	assert.equal(plan.requests, undefined);
	for (const host of hosts) {
		assert.equal(plan.hosts[host][0].initiator, "script");
		const name = "https://" + host + asset.path;
		const timing = [{ name, initiatorType: "script" }];
		assert.deepEqual(collect(declared, "", timing).page, {});
		assert.deepEqual(collect(plan, "", timing).page, { asset: true });
		assert.deepEqual(collect(plan, "", timing), collect(legacy, "", timing));
		assert.deepEqual(collect(plan, "", [{ name, initiatorType: "link" }]).page, {});
		const port = [{ name: "https://" + host + ":8443/asset.js", initiatorType: "script" }];
		assert.deepEqual(collect(plan, "", port).page, {});
	}
	const request = { ...timed, key: "other", tag: "request", hosts: [hosts[1]] };
	assert.throws(() => build(timed, request), /duplicates/);
	assert.throws(() => build(request, timed), /duplicates/);
	const mixed = build(timed, { ...request, initiator: ["fetch", "beacon"] });
	const name = "https://b.example.org/asset.js";
	const entries = ["script", "beacon"].map((initiatorType) => ({ name, initiatorType }));
	assert.deepEqual(collect(mixed, "", entries).page, { asset: true, other: true });
});

test("a versioned or keyed script can be declared and observed under one signal", () => {
	for (const [pattern, path] of [
		["/v{digits}/app.js", "/v7/app.js"],
		["/v{version}/app.js", "/v7.1.0/app.js"],
		["/{version}/bundle.", "/1.2.3/bundle.min.js"],
		["/{hex32}.min.js", "/" + "a".repeat(32) + ".min.js"],
	]) {
		const filter = pattern.endsWith(".") ? { prefix: pattern } : { path: pattern };
		const { plan } = compile([
			{
				id: "demo",
				name: "Demo",
				layers: ["client"],
				functions: ["ui"],
				checks: [
					{
						key: "asset",
						reason: "Example",
						specificity: "distinctive",
						tag: "script",
						initiator: "script",
						hosts: ["cdn.example.org"],
						...filter,
					},
				],
			},
		]);
		const name = "https://cdn.example.org" + path;
		const html = '<script src="' + name + '"></script>';
		const timing = [{ name, initiatorType: "script" }];
		for (const result of [
			collect(plan, html),
			collect(plan, "", timing),
			collect(plan, html, timing),
			collect(plan, `<link rel="preload" as="script" href="${name}">`),
		])
			assert.deepEqual(result.page, { asset: true });
		assert.deepEqual(collect(plan, html.replace(path, "/wrong" + path)).page, {});
		if (path.startsWith("/v")) {
			for (const invalid of [
				path.replace("v", ""),
				path.replace("v", "V"),
				path + ".map",
				path.replace("7", ""),
			])
				assert.deepEqual(collect(plan, html.replace(path, invalid)).page, {});
		}
	}
});

test("script references and exact hosts respect the same declaration and URL boundaries", () => {
	const origin = "https://cdn.example.org";
	const path = "/vendor/plugin/main.js";
	const host = {
		key: "hostScript",
		hosts: ["cdn.example.org"],
		specificity: "distinctive",
		reason: "Library script",
		tag: "script",
		initiator: "script",
		path,
	};
	const { plan } = compile([
		scriptSuffixEntry(host, {
			key: "localScript",
			scriptSuffixes: [path],
			specificity: "distinctive",
			reason: "Local copy",
		}),
	]);
	const name = origin + path;
	const markup = (url: string, attrs = "") => "<script " + attrs + ' src="' + url + '"></script>';
	const both = { hostScript: true, localScript: true };
	assert.deepEqual(collect(plan, markup(name)).page, both);
	assert.deepEqual(collect(plan, '<base href="' + origin + '/">' + markup(path)).page, both);
	for (const attrs of [
		'language="JavaScript1.2"',
		'language="JScript"',
		'type="text/livescript"',
		'type="text/javascript1.5"',
		'type="application/x-ecmascript"',
		'type="MODULE" nomodule',
		'type="" language="VBScript"',
		'for="window" event="onload()"',
	]) {
		const result = collect(plan, markup(name, attrs) + "<script " + attrs + ">run()</script>");
		assert.deepEqual(result.page, both, attrs);
		assert.deepEqual(
			result.scripts.map((script) => script.url ?? script.code),
			[name, "run()"],
			attrs,
		);
	}
	for (const attrs of [
		'type="text/plain"',
		'type="   "',
		'type="module "',
		'type="application/javascript1.5"',
		'language="javascript1.6"',
		'type="text/javascript; charset=utf-8"',
		'type="application/ld+json"',
		"nomodule",
		'language="vbscript"',
		'for="widget" event="onclick"',
	]) {
		assert.deepEqual(collect(plan, markup(name, attrs)).page, {}, attrs);
		assert.deepEqual(
			collect(plan, markup(name, attrs), [{ name, initiatorType: "script" }]).page,
			both,
		);
	}
	for (const [url, expected] of [
		[origin + ":443" + path, both],
		[origin + ":8080" + path, { localScript: true }],
		[name.replace("https://", "https://account@"), {}],
	] as const) {
		assert.deepEqual(collect(plan, markup(url)).page, expected);
		assert.deepEqual(collect(plan, "", [{ name: url, initiatorType: "script" }]).page, expected);
	}
});

test("long timing queries do not suppress passive host observations", () => {
	const name = "https://metrics.example.org/ping/submit?data=" + "x".repeat(9000);
	const result = collect({ requests }, "", [{ name, initiatorType: "fetch" }]);
	assert.deepEqual(result.page, { metric: true });
	assert.deepEqual(result.scripts, []);
});

test("DOM selectors skip inactive external scripts and keep non-executable data blocks", () => {
	const selectors = {
		loader: 'script[src$="/loader.js"]',
		embedded: 'script[type="application/json"][data-config]',
	};
	const data = '<script type="application/json" data-config>{}</script>';
	const active = '<script src="/loader.js"></script>';
	for (const inert of [
		'<script type="text/plain" src="/loader.js"></script>',
		'<script nomodule src="/loader.js"></script>',
		'<script src="data:text/plain,/loader.js"></script>',
		'<script src="https://user@cdn.test/loader.js"></script>',
	]) {
		assert.deepEqual(collect({ selectors }, inert + data).page, { embedded: true });
		assert.deepEqual(collect({ selectors }, inert + active).page, { loader: true });
	}
});

const scriptSuffixCheck = {
	key: "pluginScript",
	specificity: "distinctive",
	reason: "Example plugin script path",
	scriptSuffixes: [
		"/wp-content/plugins/example/assets/js/frontend.min.js",
		"/Example/ui/client.mjs",
	],
};

function scriptSuffixEntry(...checks: Check[]): Entry {
	return { id: "example", name: "Example", layers: ["client"], functions: ["ui"], checks };
}

test("script suffix rules accept bounded literal lists and require exclusive ownership", () => {
	const validate = validator(() => resourceSchema);
	const { scriptSuffixes } = scriptSuffixCheck;
	for (const specificity of ["distinctive", "supporting"]) {
		const check = { ...scriptSuffixCheck, specificity };
		validate("resources", "example resources", [check]);
		const { plan, technologies } = compile([scriptSuffixEntry(check)]);
		assert.deepEqual(Object.keys(plan.scriptSuffixes!), ["frontend.min.js", "client.mjs"]);
		assert.deepEqual(technologies.Example.observability.page.pluginScript, ["resources", "timing"]);
		assert.equal(plan.requests, undefined);
		assert.equal(plan.cdns, undefined);
	}
	for (const patch of [
		{ specificity: "identifying" },
		{ hosts: ["example.org"] },
		{ tag: "script" },
		{ initiator: "script" },
		{ prefix: "/Example/" },
		{ path: scriptSuffixes[0] },
		{ package: "example" },
		{ selector: "script" },
		{ sameOriginImages: true },
		{ contains: "/Example/" },
		{ scriptSuffixes: [] },
		{ scriptSuffixes: [scriptSuffixes[0], scriptSuffixes[0]] },
		{ scriptSuffixes: Array.from({ length: 17 }, (_, i) => `/example/dist/${i}.js`) },
		...[
			"frontend.min.js",
			"/assets/frontend.min.js",
			"/namespace//frontend.min.js",
			"/namespace/../frontend.min.js",
			"/namespace/./frontend.min.js",
			"/namespace/%2e/frontend.min.js",
			"/namespace/{version}/frontend.min.js",
			"/namespace/[^/]+/frontend.min.js",
			scriptSuffixes[0] + "?v=1",
			scriptSuffixes[0] + "#version",
			scriptSuffixes[0] + "/",
			scriptSuffixes[0] + "\n",
			scriptSuffixes[0].replace("js", "\\js"),
			scriptSuffixes[0].replace(".js", ".css"),
			"/example/" + "a".repeat(512) + "/client.js",
		].map((suffix) => ({ scriptSuffixes: [suffix] })),
	]) {
		const check = { ...scriptSuffixCheck, ...patch };
		const description = JSON.stringify(patch);
		assert.throws(() => validate("resources", "example resources", [check]), description);
		assert.throws(() => compile([scriptSuffixEntry(check)]), description);
	}
	const first = scriptSuffixEntry(scriptSuffixCheck);
	for (const suffix of [scriptSuffixes[0], "/prefix" + scriptSuffixes[0]]) {
		const second = {
			...scriptSuffixEntry({ ...scriptSuffixCheck, key: "otherScript", scriptSuffixes: [suffix] }),
			id: "other",
			name: "Other",
		};
		assert.throws(() => compile([first, second]), /overlapping script suffix/);
		assert.throws(() => compile([second, first]), /overlapping script suffix/);
	}
	assert.doesNotThrow(() =>
		compile([
			scriptSuffixEntry(scriptSuffixCheck, {
				...scriptSuffixCheck,
				key: "otherScript",
				scriptSuffixes: ["/OtherExample/ui/client.mjs"],
			}),
		]),
	);
});

test("script suffixes use executable declarations and script timing on arbitrary HTTP origins", () => {
	const { plan } = compile([scriptSuffixEntry(scriptSuffixCheck)]);
	const [classic, module] = scriptSuffixCheck.scriptSuffixes;
	const declared = '<script src="/nested' + classic + '"></script>';
	const loaded = "http://vanity.test:8000/static" + module;
	const timing = { name: loaded, initiatorType: "script" };
	for (const result of [
		collect(plan, declared),
		collect(plan, declared.replace(classic, classic + "?ver=1#release")),
		collect(plan, '<script src="\n  ' + classic + '\n"></script>'),
		collect(plan, declared.replace(classic, classic + "?dir=a\\b")),
		collect(plan, '<script type="module" src="' + loaded + '"></script>'),
		collect(plan, "", [timing]),
		collect(plan, "", [{ ...timing, name: loaded + "?ver=1#release" }]),
		collect(plan, declared, [timing]),
	])
		assert.deepEqual(result.page, { pluginScript: true });

	const name = "https://vanity.test/deploy" + classic;
	for (const url of [
		"https://vanity.test/assets/js/frontend.min.js",
		name.replace("/wp-content", "/xwp-content"),
		name.replace("/example/", "/Example/"),
		name.replace("/assets/", "%2Fassets/"),
		name.replace(".js", ".js.map"),
		name + "/",
		"https://vanity.test/script.js?redirect=" + classic,
		"https://vanity.test/script.js#" + classic,
		name.replace("https:", "ftp:"),
		name.replace("https://", "https://user:password@"),
		name.replace("vanity.test", "[bad-host]"),
		name.replace("/wp-content", "/" + "a".repeat(8192) + "/wp-content"),
		name.replace("/assets/", "\\assets/"),
		name.replace("/assets/", "/as\nsets/"),
	]) {
		assert.deepEqual(collect(plan, '<script src="' + url + '"></script>').page, {}, url);
		assert.deepEqual(collect(plan, "", [{ ...timing, name: url }]).page, {}, url);
	}
	assert.deepEqual(collect(plan, "", [{ ...timing, name: classic }]).page, {});
	assert.deepEqual(
		collect(plan, "", [{ ...timing, name: "https:////vanity.test" + classic }]).page,
		{},
	);
	for (const tag of [
		'<script type="application/ld+json" src="URL"></script>',
		'<script type="module;x" src="URL"></script>',
		'<script language="vbscript" src="URL"></script>',
		'<script for="button" event="onclick" src="URL"></script>',
		'<script nomodule src="URL"></script>',
		'<link rel="modulepreload" href="URL">',
		'<link rel="preload" as="script" href="URL">',
		'<link rel="stylesheet" href="URL">',
		'<img src="URL">',
	])
		assert.deepEqual(collect(plan, tag.replace("URL", name)).page, {}, tag);
	for (const initiatorType of ["img", "fetch", "xmlhttprequest", "link"])
		assert.deepEqual(collect(plan, "", [{ name, initiatorType }]).page, {}, initiatorType);
});

test("serialized script suffix evidence survives preload and script timing in either order", () => {
	const { plan } = compile([scriptSuffixEntry(scriptSuffixCheck)]);
	const data = JSON.parse(JSON.stringify(plan)) as Plan;
	const url = "https://vanity.test" + scriptSuffixCheck.scriptSuffixes[0];
	const preload = { name: url, initiatorType: "link" };
	const script = { name: url, initiatorType: "script" };
	const { window } = new JSDOM('<link rel="modulepreload" href="' + url + '">', {
		runScripts: "outside-only",
		url: "https://example.org",
	});
	try {
		const inject = window.eval("(" + discover.toString() + ")") as typeof discover;
		const run = (entries: (typeof script)[]) =>
			inject(data, window.document, window.location, { getEntriesByType: () => entries });
		assert.deepEqual({ ...run([preload]).page }, {});
		for (const entries of [
			[preload, script, script],
			[script, preload],
		]) {
			const result = run(entries);
			assert.deepEqual({ ...result.page }, { pluginScript: true });
			assert.deepEqual(
				Array.from(result.scripts, (item) => item.url),
				[url],
			);
		}
		const declaration = window.document.createElement("script");
		declaration.src = url;
		window.document.body.append(declaration);
		assert.deepEqual({ ...run([]).page }, { pluginScript: true });
		assert.deepEqual(
			Array.from(run([preload, script]).scripts, (item) => item.url),
			[url],
		);
	} finally {
		window.close();
	}
});

test("script suffix votes remain independent of script acquisition caps", () => {
	const { plan } = compile([scriptSuffixEntry(scriptSuffixCheck)]);
	const names = Array.from({ length: 299 }, (_, i) => `https://vanity.test/${i}.js`);
	const capped = "https://vanity.test" + scriptSuffixCheck.scriptSuffixes[0];
	const declared = "https://vanity.test/declared.js";
	const entries = [declared + "#second", ...names, capped, capped].map((name) => ({
		name,
		initiatorType: "script",
	}));
	const result = collect(plan, '<script src="' + declared + '#first"></script>', entries);
	assert.deepEqual(
		result.scripts.map((item) => item.url),
		[declared, ...names],
	);
	assert.deepEqual(result.page, { pluginScript: true });
	assert.equal(result.overflow, 1);
});

test("document hosting requires one label on the page itself", () => {
	function build(domain: string) {
		return compile([
			{
				id: "demo",
				name: "Demo",
				layers: ["infrastructure"],
				functions: ["hosting"],
				checks: [
					{
						key: "hosted",
						reason: "Provider domain",
						specificity: "distinctive",
						documentSubdomain: domain,
					},
				],
			},
		]).plan;
	}
	assert.throws(() => build("example..org"));
	const plan = build("example.org");
	for (const [url, expected] of [
		["https://team-2.example.org/app", true],
		["https://example.org/", false],
		["https://team.example.org.invalid/", false],
		["https://a.b.example.org/", false],
		["https://name.example.org:8080/", false],
		["https://-bad.example.org/", false],
		["https://other.test/", false],
	] as const) {
		const { window: w } = new JSDOM(
			'<base href="https://team.example.org/"><script src="app.js"></script>',
			{ url },
		);
		try {
			for (const doc of [w.document, w.document.implementation.createHTMLDocument()]) {
				const { page } = discover(plan, doc, w.location, { getEntriesByType: () => [] });
				assert.equal(!!page.hosted, expected && doc === w.document, url);
			}
		} finally {
			w.close();
		}
	}
});

test("script queries require all parameters on one URL and emit a single boolean", () => {
	const check = {
		...scriptSuffixCheck,
		scriptSuffixes: ["/load.php"],
		scriptQuery: { modules: "startup", only: "scripts" },
	};
	const validate = validator(() => resourceSchema);
	validate("resources", "endpoint", [check]);
	const plan = JSON.parse(JSON.stringify(compile([scriptSuffixEntry(check)]).plan));
	const url = "https://cdn.example.org/sub/load.php?only=scripts&lang=en&modules=start%75p";
	const script = { name: url, initiatorType: "script" };
	const html = '<script src="/load.php?modules=startup&amp;only=scripts"></script>';
	for (const result of [
		collect(plan, html),
		collect(plan, "", [script]),
		collect(plan, html, [script]),
	])
		assert.deepEqual(result.page, { pluginScript: true });
	for (const name of [
		url.split("?")[0],
		url.replace("load.php", "preload.php"),
		url.replace("scripts", "styles"),
		url.replace("modules", "other"),
		url.replace("modules", "#modules"),
		url + "x",
		url + "&modules=startup",
		url + "&only=styles",
		url.replace("modules", "Modules"),
	])
		assert.deepEqual(collect(plan, "", [{ ...script, name }]).page, {}, name);
	assert.deepEqual(
		collect(plan, '<script src="/load.php?modules=startup"></script>', [
			{ ...script, name: "https://example.org/load.php?only=scripts" },
		]).page,
		{},
	);
	for (const initiatorType of ["fetch", "link", "img"])
		assert.deepEqual(collect(plan, "", [{ ...script, initiatorType }]).page, {});
	for (const bad of [
		{ ...scriptSuffixCheck, scriptSuffixes: ["/load.php"] },
		{ ...check, scriptSuffixes: ["/../load.php"] },
		{
			key: "bad",
			reason: "test",
			specificity: "distinctive",
			selector: "body",
			scriptQuery: check.scriptQuery,
		},
		...[
			{},
			{ "bad key": "startup" },
			{ only: "" },
			{ only: "a&b" },
			{ a: "a", b: "b", c: "c", d: "d", e: "e" },
		].map((scriptQuery) => ({ ...check, scriptQuery })),
	]) {
		assert.throws(() => validate("resources", "endpoint", [bad]));
		assert.throws(() => compile([scriptSuffixEntry(bad as Check)]));
	}
});
