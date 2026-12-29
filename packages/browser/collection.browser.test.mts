import { assert, test } from "vitest";
import type { Plan } from "../technologies/types.mts";
import { discover } from "./discover.mts";
import { runtime } from "./runtime.mts";
const empty = { selectors: {}, hosts: {}, paths: [] };
const css = [{ key: "theme", customPropertyPrefix: "--fox-", minimum: 2 }];
function frameFor(html: string) {
	const frame = document.createElement("iframe");
	document.body.append(frame);
	frame.contentDocument!.body.innerHTML = html;
	return { window: frame.contentWindow as Window & typeof globalThis, frame };
}
function collect(
	plan: Partial<Plan>,
	html: string,
	entries: PerformanceEntry[] = [],
	configure?: (doc: Document) => void,
) {
	if (!configure && !plan.css)
		return discover(
			{ ...empty, ...plan },
			new DOMParser().parseFromString(html, "text/html"),
			new URL("https://fixture.invalid/"),
			{ getEntriesByType: () => entries },
		);
	const { window, frame } = frameFor(html);
	try {
		configure?.(window.document);
		return discover({ ...empty, ...plan }, window.document, new URL("https://fixture.invalid/"), {
			getEntriesByType: () => entries,
		});
	} finally {
		frame.remove();
	}
}
test("comments, strings and regex literals do not declare a library, even alongside other code", () => {
	const probes = [
		{ key: "call", probe: { inlineAny: ["Demo.start("] } },
		{ key: "config", probe: { inlineAll: ["apiKey", "//demo.invalid/"] } },
		{ key: "pair", probe: { inlineAll: ["Demo.start(", "Demo.render("] } },
	];
	const scan = (body: string) => collect({ probes }, "<script>" + body + "</script>");
	for (const source of [
		"// Demo.start()\nalert(1)",
		"/* Demo.start() */ function test(){}",
		"<!-- Demo.start()\nconsole.log(1)",
		'const body = "Demo.start()"',
		'const docs = "Demo.start() "+1',
		'const body = "before \\"Demo.start()\\""',
		"const example = `Demo.start()`",
		'const example = `before ${"Demo.start()"} after Demo.start()`',
		"function example(){return /Demo.start()/}",
		"const re = /[/\"']Demo.start()/",
		'const text="apiKey: //demo.invalid/"',
		'const apiKey = 3 /* "//demo.invalid/" */',
	]) {
		const result = scan(source);
		assert.deepEqual(result.page, {}, source);
		assert.strictEqual(result.scripts[0].code, source);
	}
	for (const source of [
		"function later() { Demo.start() }",
		"/* Demo.start() */ Demo.start()",
		"// Docs\u2028Demo.start()",
		"const quote = /[/\"']/; Demo.start()",
		"const ratio = hits / total; Demo.start()",
		"const message = `name ${`nested ${Demo.start()}`}`",
		"Demo.start() /* Demo.render() */",
	])
		assert.deepEqual(scan(source).page, { call: true }, source);
	assert.deepEqual(scan("Demo.start();Demo.render()").page, { call: true, pair: true });
	assert.deepEqual(scan('const config = {"apiKey": "//demo.invalid/"}').page, { config: true });
	assert.deepEqual(scan('const apiKey="//demo.invalid/"').page, { config: true });
});

test("nested comment pairs preserve fragment boundaries without bridging unrelated parents", () => {
	const probes = [
		{
			key: "boundary",
			probe: {
				comment: { start: "demo:start:", end: "demo:end", paired: true, nestedSiblings: true },
			},
		},
	];
	const open = "<!--demo:start:counter-->",
		end = "<!--demo:end-->";
	const scan = (html: string) => collect({ probes }, html);
	for (const html of [
		open + "<button>+</button>" + end,
		"<main><section>" + open + "<p>hello</p>" + end + "</section></main>",
		'<form name="createTreeWalker"></form><article>' + open + end + "</article>",
	])
		assert.deepEqual(scan(html).page, { boundary: true }, html);
	for (const html of [
		"<head>" + open + "</head><body>" + end,
		"<article>" + open + "</article><aside>" + end + "</aside>",
		"<main>" + end + open + "</main>",
		"<section>" + open + "<div>" + end + "</div></section>",
		"<pre><code>" + open + end + "</code></pre>",
		"<template>" + open + end + "</template>",
		"<article><!--demo:start:-->" + end + "</article>",
		"<main><!--demo:start:" + "x".repeat(1025) + "-->" + end + "</main>",
	])
		assert.deepEqual(scan(html).page, {}, html);
	const late = scan("<main>" + "<i></i>".repeat(4096) + open + end + "</main>");
	assert.deepEqual(late.page, {});
	assert.strictEqual(late.coverage.comments?.truncated, true);
});

test("an inert component path can only satisfy an explicit metadata probe", () => {
	const plan = {
		...empty,
		selectors: { executable: "script[src]" },
		paths: [{ key: "asset", contains: "/ui/" }],
		probes: [
			{ key: "component", probe: { componentScript: { type: "demo", extension: ".demo" } } },
		],
	};
	const scan = (src: string, type = "demo") =>
		collect(plan, '<script type="' + type + '" src="' + src + '"></script>');
	const result = scan("/ui/button.demo?v=1");
	assert.deepEqual(result.scripts, []);
	assert.deepEqual(result.page, { component: true });
	for (const src of [
		"",
		"/ui/.demo",
		"/ui/main.js?file=button.demo",
		"/ui/main#/button.demo",
		"data:,component.demo",
		"https://user:secret@host/widget.demo",
		"\\ui\\button.demo",
	]) {
		assert.deepEqual(scan(src).page, {}, src);
		assert.deepEqual(scan(src).scripts, []);
	}
	assert.deepEqual(scan("/ui/button.demo", "text/plain").page, {});
	assert.deepEqual(scan("/ui/button.demo", "module").page, { asset: true, executable: true });
});

test("foreign script elements neither declare HTML evidence nor queue a fictitious URL", () => {
	const scriptPlan = {
		selectors: { declared: "script[data-app]" },
		probes: [
			{ key: "demo", probe: { inlineAny: ["Demo.start("] } },
			{ key: "component", probe: { componentScript: { type: "demo", extension: ".demo" } } },
		],
	};
	const foreign =
		'<svg><script src="/file.js"></script><script type="demo" src="/test.demo"></script></svg>' +
		"<math><script data-app>Demo.start()</script></math>";
	const result = collect(scriptPlan, foreign);
	assert.deepEqual(result.scripts, []);
	assert.deepEqual(result.page, {});
	const html = collect(scriptPlan, foreign + "<script data-app>Demo.start()</script>");
	assert.deepEqual(html.page, { declared: true, demo: true });
	assert.strictEqual(html.scripts.length, 1);
});

test("runtime inspects mid-page nonenumerable own names, late samples and mounts without getters", () => {
	const { window, frame } = frameFor("<body>" + "<i></i>".repeat(5000));
	try {
		const probe = window.eval("(" + runtime.toString() + ")") as typeof runtime;
		const nodes = window.document.querySelectorAll("i");
		let called = false;
		Object.defineProperty(nodes[1000], "marker", {
			get() {
				called = true;
			},
		});
		Object.assign(nodes[1100], { $bound123: true });
		Object.assign(nodes[4999], { atEnd: true });
		nodes[3987].id = "root";
		Object.assign(nodes[3987], { mount: true });
		const checks = ["marker", "atEnd", "mount", "id"].map((key) => ({
			key,
			runtime: { element: [key] },
		}));
		assert.deepEqual(
			{ ...probe([...checks, { key: "prefix", runtime: { elementPrefixes: ["$bound"] } }]) },
			{ marker: true, atEnd: true, mount: true, prefix: true },
		);
		assert.strictEqual(called, false);
	} finally {
		frame.remove();
	}
});

test("the bounded script queue and inline size budget expose different losses", () => {
	const probes = [{ key: "demo", probe: { inlineAny: ["Demo.start("] } }];
	const boot = "<script>Demo.start()</script>";
	const saturated = collect({ probes }, "<script>0</script>".repeat(300) + boot);
	assert.deepEqual(saturated.coverage.scripts, { overflow: 1, oversizedInline: 0 });
	assert.deepEqual(saturated.page, {});
	const full = "<script>/*" + " ".repeat(2 * 1024 * 1024 - 4) + "*/</script>";
	const large = collect({ probes }, full + boot);
	assert.deepEqual(large.coverage.scripts, { overflow: 0, oversizedInline: 1 });
	assert.strictEqual(large.scripts[1].error, "Inline size limit");
	assert.deepEqual(large.page, {});
	assert.deepEqual(collect({ probes }, boot + full).page, { demo: true });
});

test("named form controls cannot mask attribute, comment or form collection", () => {
	const probes = [
		{
			key: "pair",
			probe: { comment: { start: "start:", end: "end", paired: true, nestedSiblings: true } },
		},
		{ key: "cssClass", probe: { classPrefix: "svelte-", min: 7, max: 9 } },
		{ key: "prefix", probe: { attributePrefixes: ["data-widget-"] } },
		{
			key: "form",
			probe: { postForm: { domain: "form.test", path: "/signup", field: "address" } },
		},
	];
	const html =
		'<form class="svelte-abc1234" method="post" action="https://form.test/signup" data-widget-form="demo"><input name="classList">' +
		'<input name="getAttribute"><input name="closest"><input name="getAttributeNames"><input name="querySelector">' +
		'<input type="email" name="address"><!--unrelated--><!--start:counter--><!--end--></form>';
	assert.deepEqual(collect({ probes }, html).page, {
		pair: true,
		prefix: true,
		form: true,
		cssClass: true,
	});
});

test("CSS signatures count distinct declarations across nested rules, not values or overrides", () => {
	const example = "<style>:root {--fox-x: red} .a {--fox-x: blue; --Fox-y: var(--fox-z)}</style>";
	assert.strictEqual(collect({ css }, example).page.theme, undefined);
	assert.strictEqual(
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
	assert.strictEqual(result.page.theme, true);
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
	assert.strictEqual(r.page.theme, true);
	assert.deepEqual(r.coverage.css, { unreadable: 1, truncated: true });
	collect({}, "", [], (doc) =>
		Object.defineProperty(Object.getPrototypeOf(doc), "styleSheets", {
			get() {
				throw new Error("not requested");
			},
		}),
	);
});

test("Runtime checks return only planned own bindings without invoking getters", () => {
	const { window, frame } = frameFor("<main></main>");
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
		assert.strictEqual(probe(checks).paired, true);
		assert.strictEqual(called, false);
	} finally {
		frame.remove();
	}
});
test("navigation timing is bounded and never reads descriptions or subresource metrics", () => {
	const { window, frame } = frameFor("");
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
		discover(
			{ ...empty, serverTiming: [{ key: "network", names: ["edge", "app"] }] },
			window.document,
			window.location,
			{
				getEntriesByType: (type) =>
					type === "navigation"
						? [{ serverTiming }]
						: [{ name: "https://example.org/", serverTiming: [metric("edge"), metric("app")] }],
			},
		);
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
		frame.remove();
	}
});

test("same-origin images share the weak asset vote and never load scripts", () => {
	const collect = (html: string) =>
		discover(
			{
				...empty,
				paths: [{ key: "asset", contains: "/cdn/shop/" }],
				imagePaths: [{ key: "asset", prefix: "/cdn/shop/" }],
			},
			new DOMParser().parseFromString(html, "text/html"),
			location,
			{ getEntriesByType: () => [] },
		);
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
});

test("the main document protocol is independent of assets and advertised alternatives", () => {
	const plan = {
		...empty,
		navigationProtocols: [
			{ key: "http2", protocol: "h2" },
			{ key: "http3", protocol: "h3" },
		],
	};
	const doc = new DOMParser().parseFromString(
		'<meta http-equiv="Alt-Svc" content="h3=:443">',
		"text/html",
	);
	const read = (navigation: unknown[]) =>
		discover(plan, doc, location, {
			getEntriesByType: (type) =>
				type === "navigation"
					? navigation
					: [
							{
								name: "https://cdn.example/site.js",
								initiatorType: "script",
								nextHopProtocol: "h3",
							},
						],
		}).page;
	assert.deepEqual(read([{ nextHopProtocol: "h2" }]), { http2: true });
	assert.deepEqual(read([{ nextHopProtocol: "h3" }]), { http3: true });
	assert.deepEqual(read([]), {});
	assert.deepEqual(read([{ nextHopProtocol: "" }]), {});
});
