import { technology } from "@fox-dive/engine/decision";
const sharedRuntime = {
	scope: "runtime",
	confidence: "confirmed",
	disposition: "reported",
} as const;
import { explain } from "@fox-dive/engine/observations";
import { test } from "vitest";
import assert from "node:assert/strict";
import { products } from "@fox-dive/engine";
import { compile } from "../../tools/catalog/compile.mts";
import { hit } from "../../tests/fixtures.mts";

test("adapters and cores share a product without inventing package evidence", () => {
	const adapter = hit("tanstack-react-query", "@tanstack/react-query", technology("probable"), 1);
	const core = hit("tanstack-query", "Query");
	const [only] = products([adapter]);
	assert.equal(only.name, "TanStack Query");
	assert.deepEqual(
		only.evidence.map((e) => e.id),
		[adapter.id],
	);
	const both = products([adapter, core]);
	assert.equal(both.length, 1);
	assert.equal(both[0].decision.confidence, "confirmed");
	assert.deepEqual(both[0].files, [1, 0]);
	assert.equal(adapter.decision.confidence, "probable");
	assert.equal(
		products([adapter, { ...core, decision: adapter.decision }])[0].decision.confidence,
		"probable",
	);
});

test("only explicitly attributed runtime evidence can support product findings", () => {
	const runtime = (name: string) => hit("npm:" + name, name, sharedRuntime);
	assert.equal(products([runtime("@bugsnag/browser")])[0].decision.scope, "runtime");
	assert.equal(products([runtime("motion-utils")])[0].decision.scope, "runtime");
	assert.equal(
		products([runtime("motion-utils"), runtime("motion-dom")])[0].decision.confidence,
		"probable",
	);
	assert.equal(products([runtime("@bugsnag/core")])[0].name, "@bugsnag/core");
});

test("product roots are explicit, resolvable and one level deep", () => {
	const entry = (id: string, product?: string) => ({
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
	assert.deepEqual(explain(result.observations), ["example"]);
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
	assert(explain(items[1].observations).some((reason) => reason.includes("Redux Toolkit")));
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

import { popupRows, popupSections } from "../../apps/extension/ui/results.mts";

test("popup keeps separate package identities and sorts libraries after the main results", () => {
	const findings = [
		hit("redux-toolkit", "Toolkit", technology("probable")),
		hit("react-redux", "react-redux"),
		hit("vercel", "Vercel", technology("probable")),
		hit("react", "React"),
		hit("d3-array", "d3-array"),
		hit("tanstack-react-query", "@tanstack/react-query"),
		hit("tanstack-query", "Query"),
		hit("npm:motion-utils", "motion-utils", sharedRuntime),
	];
	assert.deepEqual(
		popupRows(findings).map(({ name, finding }) => [
			name,
			finding.decision.scope === "technology"
				? finding.decision.confidence
				: finding.decision.scope,
		]),
		[
			["React", "confirmed"],
			["Vercel", "probable"],
			["@tanstack/query-core", "confirmed"],
			["@tanstack/react-query", "confirmed"],
			["d3-array", "confirmed"],
			["motion-utils", "runtime"],
			["React Redux", "confirmed"],
			["Redux Toolkit", "probable"],
		],
	);
});

test("popup exposes every component independently without a parent match", () => {
	for (const [name, entry] of Object.entries(technologies)) {
		if (!entry.relationships.componentOf) continue;
		const rows = popupRows([hit(entry.id, name)]);
		assert.equal(rows.length, 1);
		assert.equal(rows[0].name, entry.label ?? name);
		assert.equal(rows[0].info?.id, entry.id);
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

test("a runtime mapping changes the product decision only, in either component order", () => {
	const first = hit("npm:motion-utils", "motion-utils", sharedRuntime);
	const second = hit("npm:motion-dom", "motion-dom", sharedRuntime);
	for (const pair of [
		[first, second],
		[second, first],
	]) {
		const [product] = products(pair);
		assert.deepEqual(product.decision, {
			scope: "technology",
			confidence: "probable",
			disposition: "reported",
		});
		assert(
			product.evidence.every(
				(e) => e.decision.scope === "runtime" && e.decision.confidence === "confirmed",
			),
		);
		assert(!("level" in product));
	}
});
