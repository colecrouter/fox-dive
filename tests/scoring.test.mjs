import { popupRows } from "../apps/extension/results.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { snapshot } from "@fox-dive/testing";
import { mergePage } from "@fox-dive/engine/rules";
import { compile } from "../tools/catalog/compile.mjs";

function matches(page, rules) {
	const hits = [];
	mergePage(hits, page, rules);
	return hits.map(({ name, level }) => [name, level]);
}

test("styles supplying classes and repeated generic elements do not identify Element Plus", () => {
	const scan = (html) => {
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
		[["Element Plus", "Probable"]],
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
		["Shopify", "Possible"],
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
test("only named combinations qualify, strongest wins regardless of order", () => {
	const possible = { allOf: ["b", "c"], specificity: "supporting" };
	const identifying = { allOf: ["a", "c"], specificity: "identifying" };
	for (const combinations of [
		[pair, possible, identifying],
		[identifying, possible, pair],
	]) {
		const { rules } = compile([{ ...example, combinations }]);
		const check = (keys) => matches(Object.fromEntries([...keys].map((k) => [k, true])), rules);
		assert.deepEqual(check("ad"), []);
		assert.deepEqual(check("bc"), [["Example", "Possible"]]);
		assert.deepEqual(check("ab"), [["Example", "Probable"]]);
		assert.deepEqual(check("abcd"), [["Example", "Confirmed match"]]);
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

test("popup hides review hints and distinguishes scope from confidence", () => {
	const levels = [
		"Confirmed match",
		"Probable",
		"Possible",
		"Review",
		"Runtime only",
		"Family only",
		"Observed",
	];
	const rows = popupRows(levels.map((level, i) => ({ level, name: String(i), id: String(i) })));
	assert.deepEqual(
		rows.map((r) => r.confidence),
		["Highly likely", "Likely", "Possible", "Runtime only", "Family only", "Observed"],
	);
});
