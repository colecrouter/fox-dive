import test from "node:test";
import assert from "node:assert/strict";
import { products } from "@fox-dive/engine";
import { compile } from "../tools/catalog/compile.mts";
const hit = (id, name, level = "Confirmed match", file = 0) => ({
	id,
	name,
	level,
	kind: "technology",
	files: [file],
	why: ["example"],
});
test("adapters and cores share a product without inventing package evidence", () => {
	const adapter = hit("tanstack-react-query", "@tanstack/react-query", "Probable", 1);
	const core = hit("tanstack-query", "Query");
	const [only] = products([adapter]);
	assert.equal(only.name, "TanStack Query");
	assert.deepEqual(
		only.evidence.map((e) => e.id),
		[adapter.id],
	);
	const both = products([adapter, core]);
	assert.equal(both.length, 1);
	assert.equal(both[0].level, "Confirmed match");
	assert.deepEqual(both[0].files, [1, 0]);
	assert.equal(adapter.level, "Probable");
	assert.equal(products([adapter, { ...core, level: "Probable" }])[0].level, "Probable");
});
test("only explicitly attributed runtime evidence can support product findings", () => {
	const runtime = (name) => hit("npm:" + name, name, "Runtime only");
	const [bug] = products([runtime("@bugsnag/browser")]);
	assert(bug.layers.includes("integration"));
	assert.equal(bug.name, "Bugsnag");
	assert.equal(bug.level, "Probable");
	assert.equal(bug.evidence[0].level, "Runtime only");
	assert.equal(products([runtime("motion-utils")])[0].level, "Runtime only");
	assert.equal(products([runtime("motion-utils"), runtime("motion-dom")])[0].level, "Probable");
	assert.equal(products([runtime("@bugsnag/core")])[0].name, "@bugsnag/core");
});
test("product roots are explicit, resolvable and one level deep", () => {
	const entry = (id, product) => ({
		id,
		name: id,
		componentOf: product,
		layers: ["client"],
		functions: ["ui"],
		package: id,
		checks: [],
	});
	assert.throws(() => compile([entry("a", "z")]), /product root/);
	assert.throws(() => compile([entry("a", "b"), entry("b", "a")]), /product root/);
	assert.throws(() => compile([entry("a", "b"), entry("b", "c"), entry("c")]), /product root/);
});

test("a page-only product does not assert npm ownership", () => {
	const [result] = products([{ ...hit("vue", "Vue"), files: [] }]);
	assert.equal(result.evidence[0].package, undefined);
	assert.deepEqual(result.why, ["example"]);
});

test("Redux integrations retain evidence under one product and keep React separate", () => {
	const items = products([
		hit("redux", "redux"),
		hit("redux-toolkit", "Toolkit"),
		hit("react-redux", "react-redux"),
		hit("redux-thunk", "redux-thunk"),
		hit("react", "React"),
	]);
	assert.deepEqual(
		items.map((i) => i.name),
		["React", "Redux"],
	);
	assert(items[1].why.some((reason) => reason.includes("Redux Toolkit")));
	assert.deepEqual(
		items[1].evidence.map((e) => e.package),
		["redux", "@reduxjs/toolkit", "react-redux", "redux-thunk"],
	);
});
test("a single module never fabricates an umbrella package or renderer", () => {
	for (const [id, name, label] of [
		["lit-html", "lit-html", "Lit"],
		["d3-color", "d3-color", "D3 modules"],
		["preact-signals-core", "@preact/signals-core", "Preact Signals"],
		["react-redux", "react-redux", "Redux"],
	]) {
		const matches = products([hit(id, name)]);
		assert.equal(matches.length, 1);
		assert.equal(matches[0].name, label);
		assert.deepEqual(
			matches[0].evidence.map((e) => e.package),
			[name],
		);
	}
});

import { inspect } from "@fox-dive/engine";
import { technologies, layers, functions } from "@fox-dive/technologies";
test("layers support lookup and compatibility never implies a finding", () => {
	const hits = inspect(null, [], { astroIsland: true });
	assert.equal(hits.length, 1);
	const [astro] = hits;
	assert.deepEqual(astro.layers, ["server", "build"]);
	assert.deepEqual(astro.functions, ["framework", "ssg"]);
	assert(astro.relationships.integratesWith.includes("react"));
	assert.deepEqual(astro.signals, [{ key: "astroIsland", channels: ["dom"] }]);
	assert(layers.includes("document") && functions.includes("markdown"));
	assert.deepEqual(technologies["markdown-it"].observability.javascript, ["fingerprint"]);
	assert.deepEqual(technologies.Sentry.observability.page.sentryBrowserModule, [
		"resources",
		"timing",
	]);
});
test("every catalog relationship points to a known ID and every page signal has a channel", () => {
	const ids = new Set(Object.values(technologies).map((t) => t.id));
	for (const t of Object.values(technologies)) {
		for (const target of Object.values(t.relationships).flat())
			assert(ids.has(target) && target !== t.id);
		for (const channels of Object.values(t.observability.page)) assert(channels.length);
	}
	const [kit] = Object.values(technologies).filter((t) => t.id === "sveltekit");
	assert.deepEqual(kit.relationships.implies, ["svelte"]);
	assert.deepEqual(technologies["Cart Functionality"].relationships.requires, ["shopify"]);
	assert.deepEqual(technologies.Toolkit.relationships.componentOf, ["redux"]);
});

import { popupRows, popupSections } from "../apps/extension/results.mts";

test("popup keeps separate package identities and sorts libraries after the main results", () => {
	const findings = [
		hit("redux-toolkit", "Toolkit", "Probable"),
		hit("react-redux", "react-redux"),
		hit("vercel", "Vercel", "Probable"),
		hit("react", "React"),
		hit("d3-array", "d3-array"),
		hit("tanstack-react-query", "@tanstack/react-query"),
		hit("tanstack-query", "Query"),
		hit("npm:motion-utils", "motion-utils", "Runtime only"),
	];
	assert.deepEqual(
		popupRows(findings).map(({ name, finding }) => [name, finding.level]),
		[
			["React", "Confirmed match"],
			["Vercel", "Probable"],
			["@tanstack/query-core", "Confirmed match"],
			["@tanstack/react-query", "Confirmed match"],
			["d3-array", "Confirmed match"],
			["motion-utils", "Runtime only"],
			["React Redux", "Confirmed match"],
			["Redux Toolkit", "Probable"],
		],
	);
});

test("popup exposes every component independently without a parent match", () => {
	for (const [name, entry] of Object.entries(technologies)) {
		if (!entry.relationships.componentOf) continue;
		const rows = popupRows([hit(entry.id, name)]);
		assert.equal(rows.length, 1);
		assert.equal(rows[0].name, entry.label ?? name);
		assert.equal(rows[0].info.id, entry.id);
		assert.equal(rows[0].library, true);
	}
});

test("popup sections use the first layer once, omit empty sections and keep libraries last", () => {
	const rows = popupRows(
		["redux-toolkit", "astro", "react", "react-redux", "shopify", "angular"].map((id) =>
			hit(id, id),
		),
	);
	assert.deepEqual(
		popupSections(rows).map(({ id, rows }) => [id, rows.map((row) => row.finding.id)]),
		[
			["client", ["angular", "react"]],
			["server", ["astro"]],
			["content", ["shopify"]],
			["library", ["react-redux", "redux-toolkit"]],
		],
	);
	assert.deepEqual(popupSections([]), []);
});

test("every catalogued identity has a popup section", () => {
	const rows = popupRows(Object.entries(technologies).map(([name, entry]) => hit(entry.id, name)));
	const displayed = popupSections(rows).flatMap((section) => section.rows);
	assert.deepEqual(new Set(displayed), new Set(rows));
	assert.equal(displayed.length, rows.length);
});
