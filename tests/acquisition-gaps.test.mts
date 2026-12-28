import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";
import { Script } from "node:vm";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { acquisitionPlan } from "../tools/catalog/plan.mts";
import { loadCatalog, entryDir } from "../tools/catalog/source.mts";
import type { Plan, Check } from "../packages/technologies/types.mts";

const empty = { selectors: {}, hosts: {}, paths: [] };
function collect(input: Partial<Plan>, html: string) {
	const { window } = new JSDOM(html, { url: "https://fixture.invalid/" });
	try {
		return discover({ ...empty, ...input }, window.document, window.location, {
			getEntriesByType: () => [],
		});
	} finally {
		window.close();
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
		assert.equal(result.scripts[0].code, source);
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

test("replay each working isolated inline example as a comment, string and inert data block", () => {
	const { entries } = loadCatalog();
	const file = (p: string) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : []);
	const cases = ["observations", "services", "libraries", "ui"].flatMap((f) =>
		file("tools/evaluation/fixtures/development/" + f + ".json"),
	);
	const exercised = new Set<string>();
	const { window } = new JSDOM("", { url: "https://fixture.invalid/" });
	try {
		for (const { id, checks } of entries) {
			const probes = checks.flatMap(({ key, probe }) =>
				probe?.inlineAll || probe?.inlineAny ? [{ key, probe }] : [],
			);
			if (!probes.length) continue;
			const dir = entryDir(id);
			const positives = [
				...file(dir + "/fixtures.json").positive,
				...[...file(dir + "/evaluation.json"), ...cases.filter((c) => c.id === id)]
					.filter((c) => c.expected)
					.map((c) => c.html),
			];
			const plan = { ...empty, probes };
			const doc = window.document;
			const isolated = (body: string, inert = false) => {
				const script = doc.createElement("script");
				if (inert) script.type = "text/plain";
				script.text = body;
				doc.body.replaceChildren(script);
				return discover(plan, doc, window.location, { getEntriesByType: () => [] }).page;
			};
			for (const html of positives) {
				if (typeof html !== "string" || !html.includes("<script")) continue;
				doc.body.innerHTML = html;
				for (const el of doc.querySelectorAll(
					'script:not([src]):not([type]),script[type="text/javascript"]:not([src])',
				)) {
					const body = el.textContent;
					if (!body || body.includes("*/")) continue;
					try {
						new Script(body);
					} catch {
						continue;
					}
					if (!Object.keys(isolated(body)).length) continue;
					exercised.add(id);
					assert.deepEqual(isolated("/*" + body + "*/"), {}, id + " in block comment");
					assert.deepEqual(isolated(JSON.stringify(body)), {}, id + " in quoted documentation");
					assert.deepEqual(isolated(body, true), {}, id + " in data block");
				}
			}
		}
	} finally {
		window.close();
	}
	assert.ok(exercised.size >= 32, "lost isolated inline examples: " + [...exercised].join(", "));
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
	assert.equal(late.coverage.comments?.truncated, true);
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

const demo = (checks: Check[]) =>
	acquisitionPlan([{ id: "demo", name: "Demo", checks, layers: ["client"], functions: ["ui"] }]);
const review = { reason: "Example", specificity: "distinctive" };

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
	assert.equal(html.scripts.length, 1);
});

test("a restricted import map has to target the entry's exact versioned runtime", () => {
	const script = {
		...review,
		key: "client",
		hosts: ["unpkg.com"],
		tag: "script",
		path: "/demo@{version}/dist/client.js",
	};
	const probe = { ...review, key: "map", probe: { importMap: "demo", importScripts: ["client"] } };
	const plan = demo([probe, script]);
	const scan = (target: string, spec = "demo") =>
		collect(
			plan,
			'<script type="importmap">' + JSON.stringify({ imports: { [spec]: target } }) + "</script>",
		);
	const source = "https://unpkg.com/demo@3.2.1/dist/client.js";
	const foreignMap =
		'<svg><script type="importmap">{"imports":{"demo":"' + source + '"}}</script></svg>';
	assert.deepEqual(collect(plan, foreignMap).page, {});
	assert.deepEqual(scan(source).page, { map: true });
	assert.deepEqual(scan(source).scripts, []);
	assert.deepEqual(scan(source, "alias").page, {});
	for (const url of [
		"https://unpkg.com/demo",
		"https://unpkg.com/demo@0.1.2",
		source + "?meta",
		source + "/extra",
		source.replace("3.2.1", "latest"),
		source.replace("unpkg.com", "unpkg.com.invalid"),
		source.replace("https", "http"),
		source.replace("unpkg.com", "user@unpkg.com"),
	])
		assert.deepEqual(scan(url).page, {}, url);
	assert.throws(() => demo([probe]), /exact versioned/);
	assert.throws(
		() => demo([probe, { ...script, path: "/demo@{version}/examples/{digits}.js" }]),
		/exact versioned/,
	);
	assert.throws(
		() => demo([probe, { ...script, path: "/other@{version}/dist/client.js" }]),
		/exact versioned/,
	);
	assert.throws(() => demo([probe, { ...script, hosts: ["any.invalid"] }]), /exact versioned/);
});

test("scoped import maps are opt-in, bounded and require the same reviewed file", () => {
	const client = {
		...review,
		key: "client",
		hosts: ["unpkg.com"],
		tag: "script",
		path: "/demo@{version}/dist/client.js",
	};
	const binding = { importMap: "demo", importScripts: ["client"] };
	const plan = demo([
		client,
		{ ...review, key: "globalMap", probe: binding },
		{ ...review, key: "scopedMap", probe: { ...binding, importScopes: true } },
	]);
	const runtime = "https://unpkg.com/demo@3.2.1/dist/client.js";
	const scan = (scopes: object, extra = {}) =>
		collect(plan, '<script type="importmap">' + JSON.stringify({ ...extra, scopes }) + "</script>");
	const matches = { "./app/": { demo: runtime } };
	assert.deepEqual(scan(matches).page, { scopedMap: true });
	assert.deepEqual(scan(matches).scripts, []);
	assert.deepEqual(scan(matches, { imports: { demo: "https://unpkg.com/other" } }).page, {
		scopedMap: true,
	});
	assert.deepEqual(scan({}, { imports: { demo: runtime } }).page, {
		scopedMap: true,
		globalMap: true,
	});
	assert.deepEqual(scan(matches, { imports: [] }).page, {});
	for (const invalid of [
		{ "/app/": { alias: runtime } },
		{ "/app/": { demo: "https://unpkg.com/demo@3.2.1" } },
		{ "https://[": { demo: runtime } },
		{ "https://user@host/": { demo: runtime } },
		{ "javascript:void(0)": { demo: runtime } },
	])
		assert.deepEqual(scan(invalid).page, {});
	const earlier = Object.fromEntries(
		Array.from({ length: 64 }, (_, i) => ["/module-" + i + "/", {}]),
	);
	const clipped = scan({ ...earlier, ...matches });
	assert.deepEqual(clipped.page, {});
	assert.equal(clipped.coverage.importMaps?.truncated, true);
	assert.throws(
		() =>
			demo([{ ...review, key: "incomplete", probe: { importMap: "demo", importScopes: true } }]),
		/scoped imports require/,
	);
});

test("shared CDN plans do not leak provider-specific files or packages", () => {
	const check = {
		...review,
		key: "both",
		package: "shared",
		assets: ["script"],
		distributions: ["unpkg", "jsdelivr"],
		files: ["index.js"],
	};
	const plan = JSON.parse(
		JSON.stringify(
			demo([
				check,
				{ ...check, key: "single", package: "only", distributions: ["unpkg"] },
				{ ...check, key: "first", package: "split", distributions: ["unpkg"] },
				{
					...check,
					key: "second",
					package: "split",
					distributions: ["jsdelivr"],
					files: ["client.js"],
				},
			]),
		),
	);
	assert.deepEqual(Object.keys(plan.sharedPackages), ["shared"]);
	const script = (url: string) => collect(plan, '<script src="https://' + url + '"></script>').page;
	for (const host of ["unpkg.com/", "cdn.jsdelivr.net/npm/"]) {
		assert.deepEqual(script(host + "shared/index.js"), { both: true });
		assert.deepEqual(script(host + "shared/other.js"), {});
	}
	assert.deepEqual(script("unpkg.com/only/index.js"), { single: true });
	assert.deepEqual(script("cdn.jsdelivr.net/npm/only/index.js"), {});
	assert.deepEqual(script("unpkg.com/split/index.js"), { first: true });
	assert.deepEqual(script("cdn.jsdelivr.net/npm/split/client.js"), { second: true });
	assert.deepEqual(script("cdn.jsdelivr.net/npm/split/index.js"), {});
});

test("runtime inspects mid-page nonenumerable own names, late samples and mounts without getters", () => {
	const { window } = new JSDOM("<body>" + "<i></i>".repeat(5000), { runScripts: "outside-only" });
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
		assert.equal(called, false);
	} finally {
		window.close();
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
	assert.equal(large.scripts[1].error, "Inline size limit");
	assert.deepEqual(large.page, {});
	assert.deepEqual(collect({ probes }, boot + full).page, { demo: true });
});

test("an import map cannot borrow another entry's version restrictions", () => {
	const checks = [
		{
			...review,
			key: "client",
			hosts: ["unpkg.com"],
			tag: "script",
			path: "/demo@{version}/dist/client.js",
		},
		{ ...review, key: "map", probe: { importMap: "demo", importScripts: ["client"] } },
	];
	const owner = { id: "owner", name: "Example", layers: ["client"], functions: ["ui"], checks };
	const other = { ...owner, id: "other", name: "Other", checks: checks.slice(1) };
	for (const entries of [
		[owner, other],
		[other, owner],
	])
		assert.throws(() => acquisitionPlan(entries), /exact versioned/);
	const plan = demo(checks);
	const scan = (target: string, extra: object = {}) =>
		collect(
			plan,
			'<base href="https://unpkg.com/"><script type="importmap">' +
				JSON.stringify({ imports: { demo: target }, ...extra }) +
				"</script>",
		).page;
	const target = "demo@3.2.1/dist/client.js";
	assert.deepEqual(scan(target), {});
	assert.deepEqual(scan("./" + target), { map: true });
	assert.deepEqual(scan("/" + target, { scopes: { "./app/": {} } }), { map: true });
	for (const invalid of [
		{ integrity: null },
		{ scopes: 42 },
		{ scopes: [] },
		{ scopes: { "./app/": null } },
	])
		assert.deepEqual(scan("/" + target, invalid), {});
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

test("component scripts use their compiler's source and inline conventions", () => {
	const plan = acquisitionPlan(loadCatalog().entries.filter((d) => d.id === "riot"));
	for (const html of [
		'<script type="RIOT" src="/item.riot"></script>',
		'<script type="RiOt" src="" data-src="/item.riot"></script>',
		'<script type="riot" data-src="/item.riot"></script>',
		'<script type="RIOT/TAG">\n<demo-widget>Hello</demo-widget></script>',
	]) {
		const r = collect(plan, html);
		assert.equal(Object.keys(r.page).length, 1, html);
		assert.deepEqual(r.scripts, []);
	}
	for (const html of [
		'<script type="riot" data-src=""></script>',
		'<script type="riot" src="/app.js" data-src="/item.riot"></script>',
		'<script type="riot/tag">  </script>',
		'<script type="riot/tag">example</script>',
		'<script type="riot" src="https://user:test@demo.invalid/widget.riot"></script>',
	])
		assert.deepEqual(collect(plan, html).page, {}, html);
});

test("a blank or unexpanded product identifier does not establish a widget", () => {
	const plan = acquisitionPlan(loadCatalog().entries.filter((d) => d.id === "judge-me"));
	const scan = (value: string) =>
		collect(plan, '<div class="jdgm-widget jdgm-preview-badge" data-id="' + value + '"></div>')
			.page;
	for (const id of ["", "   ", "\t", "\n", "\f", "{{ product.id }}", "{{id}}"])
		assert.deepEqual(scan(id), {}, JSON.stringify(id));
	assert.deepEqual(scan("123"), { judgeWidget: true });
});

test("paired markers can require a name, an index and a key slot", () => {
	const comment = {
		start: "demo:island:",
		end: "/demo:island",
		paired: true,
		nestedSiblings: true,
		payload: "name:index:key" as const,
	};
	const probes = [{ key: "island", probe: { comment } }];
	const scan = (fields: string) =>
		collect(
			{ probes },
			"<main><!--demo:island:" + fields + "--><p>Ready</p><!--/demo:island--></main>",
		).page;
	for (const payload of ["counter:0:", "Cart_2:123:product123", "Übung:1:cart:a"])
		assert.deepEqual(scan(payload), { island: true });
	for (const payload of [
		":NaN:",
		":0:",
		" :0:",
		"Demo:NaN:",
		"Demo:-1:",
		"Demo:0",
		"Demo",
		"Demo::",
	])
		assert.deepEqual(scan(payload), {}, payload);
	assert.throws(
		() =>
			demo([
				{ ...review, key: "example", probe: { comment: { ...comment, nestedSiblings: false } } },
			]),
		/invalid sibling payload/,
	);
});
