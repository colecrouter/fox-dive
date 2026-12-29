import assert from "node:assert/strict";
import { test } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";
import { Script } from "node:vm";
import { discover } from "@fox-dive/browser/discover";

import { acquisitionPlan } from "../../tools/catalog/plan.mts";
import { loadCatalog, entryDir } from "../../tools/catalog/source.mts";
import type { Plan, Check } from "../technologies/types.mts";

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

const demo = (checks: Check[]) =>
	acquisitionPlan([{ id: "demo", name: "Demo", checks, layers: ["client"], functions: ["ui"] }]);
const review = { reason: "Example", specificity: "distinctive" };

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
