import { technology, review, observed } from "@fox-dive/engine/decision";
import { emptyScan, type Scanner, hit } from "../../tests/fixtures.mts";
import { popupRows } from "../../apps/extension/ui/results.mts";
import { test } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { snapshot } from "@fox-dive/testing";
import { inspect } from "@fox-dive/engine";
import { mergePage } from "@fox-dive/engine/rules";
import { compile } from "../../tools/catalog/compile.mts";

function matches(page: Record<string, boolean>, rules?: Parameters<typeof mergePage>[2]) {
	const hits: Parameters<typeof mergePage>[0] = [];
	mergePage(hits, page, rules);
	return hits.map(({ name, decision }) => [name, decision.confidence]);
}

test("styles supplying classes and repeated generic elements do not identify Element Plus", () => {
	const scan = (html: string) => {
		const { window } = new JSDOM(html);
		try {
			return matches(snapshot(window).page);
		} finally {
			window.close();
		}
	};
	assert.deepEqual(
		scan("<style>.el-input > .el-input__wrapper > input.el-input__inner {color:red}</style>"),
		[],
	);
	assert.deepEqual(scan('<div class="el-input"></div>'.repeat(100)), []);
	assert.deepEqual(
		scan(
			'<div class="el-input"><div class="el-input__wrapper"><input class="el-input__inner"></div></div>',
		),
		[["Element Plus", "probable"]],
	);
	assert.deepEqual(
		matches({ elementplusInput: true }),
		matches({ elementplusInput: true, elementplusPage1: true }),
	);
});

test("one Shopify URL never supplies two independent clues", () => {
	const url = { shopifyCDN: true, shopifyAssets: true };
	assert.deepEqual(matches({ ...url, shopifyCart: true }), []);
	assert.deepEqual(matches({ ...url, shopifyTiming: true }), []);
	// Possible cannot satisfy the cart observation's prerequisite.
	assert.deepEqual(matches({ ...url, shopifyCart: true, shopifyTiming: true }), [
		["Shopify", "possible"],
	]);
});

const example = {
	id: "example",
	name: "Example",
	layers: ["client"],
	functions: ["ui"],
	checks: ["a", "b", "c", "d"].map((key) => ({
		key,
		selector: "." + key,
		reason: key,
		specificity: "supporting",
	})),
};
const pair = { allOf: ["a", "b"], specificity: "distinctive" };

test("distinctive evidence can only join a combination that raises confidence", () => {
	const build = (single: string, group: string) =>
		compile([
			{
				...example,
				checks: example.checks.map((c) => (c.key === "a" ? { ...c, specificity: single } : c)),
				combinations: [{ ...pair, specificity: group }],
			},
		]).rules;
	const rules = build("distinctive", "identifying");
	assert.deepEqual(matches({ a: true }, rules), [["Example", "probable"]]);
	assert.deepEqual(matches({ b: true }, rules), []);
	assert.deepEqual(matches({ a: true, b: true }, rules), [["Example", "confirmed"]]);
	for (const strength of ["supporting", "distinctive"])
		assert.throws(() => build("distinctive", strength), /invalid combination/);
	assert.throws(() => build("identifying", "identifying"), /invalid combination/);
});

test("only named combinations qualify, strongest wins regardless of order", () => {
	const possible = { allOf: ["b", "c"], specificity: "supporting" };
	const identifying = { allOf: ["a", "c"], specificity: "identifying" };
	for (const combinations of [
		[pair, possible, identifying],
		[identifying, possible, pair],
	]) {
		const { rules } = compile([{ ...example, combinations }]);
		const check = (keys: string) =>
			matches(Object.fromEntries(Array.from(keys, (k) => [k, true])), rules);
		assert.deepEqual(check("ad"), []);
		assert.deepEqual(check("bc"), [["Example", "possible"]]);
		assert.deepEqual(check("ab"), [["Example", "probable"]]);
		assert.deepEqual(check("abcd"), [["Example", "confirmed"]]);
	}
	assert.deepEqual(matches({ a: true, b: true, c: true, d: true }, compile([example]).rules), []);
});

test("reject ambiguous scoring declarations and legacy weights", () => {
	for (const allOf of [["a"], ["a", "a"], ["a", "unknown"], ["b", "a"]])
		assert.throws(
			() => compile([{ ...example, combinations: [pair, { ...pair, allOf }] }]),
			/combination/,
		);
	for (const patch of [{ specificity: "certain" }, { weight: 1 }, { direct: true }]) {
		assert.throws(() => compile([{ ...example, checks: [{ ...example.checks[0], ...patch }] }]));
	}
	assert.throws(
		() => compile([{ ...example, combinations: [{ ...pair, specificity: "certain" }] }]),
		/combination/,
	);
});

test("popup hides review hints and keeps implementation observations separate", () => {
	const levels = [
		technology("confirmed"),
		technology("probable"),
		technology("possible"),
		review,
		observed,
	];
	const rows = popupRows(levels.map((level, i) => hit(String(i), String(i), level)));
	assert.deepEqual(
		rows.map((r) => r.confidence),
		["Confirmed", "Likely", "Possible", "Observed"],
	);
});

test("popup preserves match strength for shared code and independent runtimes", () => {
	const scan: Scanner = (_, vote) => {
		for (const name of [
			"family:Lodash",
			"runtime:motion-utils",
			"@solidjs/signals",
			"core-js",
			"family:core-js",
		])
			for (let i = 0; i < 8; i++) vote!(name, String(i), 1);
		return { ...emptyScan, shapes: ["runtime:motion-dom"] };
	};
	const hits = inspect(scan, [{ code: "" }]);
	const display = (items: typeof hits) =>
		popupRows(items).map(({ name, confidence }) => [name, confidence]);
	assert.deepEqual(display(hits), [
		["@solidjs/signals", "Confirmed"],
		["core-js", "Confirmed"],
		["Lodash", "Confirmed"],
		["motion-dom", "Likely"],
		["motion-utils", "Confirmed"],
	]);
	const family = hits.find((f) => f.id === "family:core-js");
	assert(family);
	assert.equal(family.decision.scope, "family");
	assert.deepEqual(display([family]), [["core-js", "Confirmed"]]);
});

test("qualifying combinations and ancillary page evidence survive the merge", () => {
	const { rules } = compile([{ ...example, combinations: [pair] }]);
	const hits: Parameters<typeof mergePage>[0] = [];
	mergePage(hits, { a: true, b: true, d: true }, rules);
	assert.deepEqual(hits[0].decision, {
		scope: "technology",
		confidence: "probable",
		disposition: "reported",
	});
	assert.deepEqual(
		hits[0].observations.filter((o) => o.type === "combination"),
		[{ type: "combination", ...pair }],
	);
	assert.deepEqual(
		hits[0].observations.filter((o) => o.type === "page").map((o) => o.key),
		["a", "b", "d"],
	);
});

test("strong shared code cannot activate a dependent page rule", () => {
	const hits: Parameters<typeof mergePage>[0] = [
		{
			name: "shared",
			decision: { scope: "runtime", confidence: "confirmed", disposition: "reported" },
			observations: [],
			files: [0],
		},
	];
	mergePage(hits, { child: true }, [
		{
			name: "Child",
			signals: { child: "identifying" },
			requires: ["shared"],
			reasons: { child: "child marker" },
		},
	]);
	assert.deepEqual(
		hits.map((h) => h.name),
		["shared"],
	);
});

test("direct confidence upgrades preserve implications and their provenance", () => {
	const hits: Parameters<typeof mergePage>[0] = [];
	mergePage(hits, { child: true, parent: true }, [
		{
			name: "Child",
			signals: { child: "identifying" },
			implies: ["Parent"],
			reasons: { child: "child marker" },
		},
		{ name: "Parent", signals: { parent: "identifying" }, reasons: { parent: "parent marker" } },
	]);
	const parent = hits.find((h) => h.name === "Parent")!;
	assert.equal(parent.decision.confidence, "confirmed");
	assert.deepEqual(
		parent.observations.map((o) => o.type),
		["implied", "page"],
	);
});

test("retained editor bindings suggest presence and editable surfaces confirm it", () => {
	for (const [name, binding, surface] of [
		["CKEditor", "ckeditorEditableInstance", "ckeditorEditableSurface"],
		["ProseMirror", "prosemirrorViewDesc", "prosemirrorEditorSurface"],
	]) {
		assert.deepEqual(matches({ [surface]: true }), []);
		assert.deepEqual(matches({ [binding]: true }), [[name, "probable"]]);
		assert.deepEqual(matches({ [binding]: true, [surface]: true }), [[name, "confirmed"]]);
	}
});

test("MediaWiki confidence follows typed page data regardless of script placement", () => {
	const fields = { mediawikiArticleId: true, mediawikiModuleState: true };
	assert.deepEqual(matches(fields), []);
	const page = { mediawikiPageName: true };
	assert.deepEqual(matches({ ...page, mediawikiArticleId: true }), [["MediaWiki", "probable"]]);
	assert.deepEqual(matches({ ...page, mediawikiModuleState: true }), [["MediaWiki", "probable"]]);
	assert.deepEqual(matches({ ...page, ...fields }), [["MediaWiki", "confirmed"]]);
});

test("UnoCSS Wind4 with a tw- variable prefix can emit all three Tailwind groups", () => {
	assert.deepEqual(matches({ tailwindRings: true, tailwindSpacing: true, tailwindInset: true }), [
		["Tailwind CSS", "probable"],
	]);
});
