import { emptyScan } from "./fixtures.mts";
import { technology } from "@fox-dive/engine/decision";
import test from "node:test";
import assert from "node:assert/strict";
import { score, summary, signature } from "../tools/evaluation/score.mts";
import { compile } from "../tools/catalog/compile.mts";
const config = compile([
	{
		id: "example",
		name: "Example",
		layers: ["client"],
		functions: ["ui"],
		review: true,
		checks: [
			{ key: "appRoot", selector: "main", reason: "root", specificity: "supporting" },
			{
				key: "requestExample",
				hosts: ["example.org"],
				tag: "request",
				path: "/sdk",
				reason: "sdk",
				specificity: "identifying",
			},
		],
	},
]);
const row = {
	id: "example",
	pattern: "load",
	source: "synthetic",
	html: "<main></main>",
	expected: true,
};
const requests = [{ name: "https://example.org/sdk", initiatorType: "script" }];

test("separate weak evidence, strong matches and collisions", () => {
	const weak = score(row, config);
	const hit = score({ ...row, requests }, config);
	const collision = score({ ...row, requests, expected: false }, config);
	assert.equal(weak.issue, "weak evidence");
	assert.equal(hit.decision?.confidence, "confirmed");
	assert.equal(collision.issue, "collision");
	const s = summary([weak, hit, collision]);
	assert.equal(s.recall, 0.5);
	assert.equal(s.falsePositives, 1);
	assert.equal(s.wrongConfirmed, 1);
	assert(s.lower95 !== null && s.lower95 < 0.5);
	assert.equal(summary([]).lower95, null);
});

test("a renamed pattern does not change the example identity", () => {
	assert.equal(signature(row), signature({ ...row, pattern: "different", expected: false }));
	assert.notEqual(signature(row), signature({ ...row, requests }));
	assert.throws(() => score({ ...row, js: "void 0" }, config));
	// @ts-expect-error Exercise runtime rejection of a non-boolean label.
	assert.throws(() => score({ ...row, expected: 1 }, config));
});

import { globSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { plan, rules, technologies, layers, functions } from "@fox-dive/technologies/generated";

test("catalog evaluation examples preserve labeled page behavior", () => {
	for (const file of globSync("catalog/technologies/*/*/evaluation.json")) {
		const id = basename(dirname(file));
		for (const input of JSON.parse(readFileSync(file, "utf8"))) {
			if (input.bundle) continue; // The optional trainer has its own dependency tree.
			const row = score({ ...input, id }, { plan, rules, technologies, layers, functions });
			assert.equal(row.matched, row.expected, id + " " + row.pattern);
		}
	}
});

import { matrix, freeze, compare } from "../tools/evaluation/research.mts";

test("a firing check can overlap controls without a target match", () => {
	const a = score(row, config),
		b = score({ ...row, requests, expected: false }, config);
	const m = matrix(
		{
			id: "example",
			name: "Example",
			layers: ["client"],
			functions: ["ui"],
			checks: [
				{ selector: "main", key: "appRoot", reason: "root" },
				{ hosts: ["example.org"], tag: "request", key: "requestExample", reason: "request" },
			],
		},
		[a, b],
		{ css: { status: "unavailable", reason: "No CSS" } },
	);
	assert.equal(m.dom.positive, 1);
	assert.equal(m.dom.controls, 1);
	assert.equal(m.timing.controls, 1);
	assert.equal(m.resources.controls, 0);
	assert.equal(m.css.status, "unavailable");
	assert.equal(m.runtime.status, "untested");
});

test("fixed outcomes include control regressions and exclude added cases", () => {
	const ids = ["example"];
	const a = score(row, config),
		b = score({ ...row, requests, expected: false }, config);
	const baseline = freeze(ids, {
		version: "test",
		rows: [a, { ...b, matched: false, decision: null }],
	});
	const extra = score({ ...row, html: "<article/>" }, config);
	const current = [b, extra, { ...a, matched: true, decision: technology("probable") }];
	assert.throws(() => compare(ids, { ...baseline, format: 1 }, current), /Unsupported snapshot/);
	const result = compare(ids, baseline, current);
	assert.deepEqual(
		result.changes.map((x) => x.outcome),
		["recovered", "regression"],
	);
	assert.equal(result.fixed.falsePositives, 1);
	assert.equal(result.added.positives, 1);
	assert.equal(result.newFailures.length, 1);
	assert.throws(() => compare(ids, baseline, [b, extra]), /Missing/);
	assert.throws(() => compare(ids, baseline, [a, { ...b, expected: true }]), /Relabeled/);
	assert.throws(() => compare(ids, { ...baseline, rows: [] }, current), /edited/);
});

test("bundle diagnostics distinguish an abstention from no votes without promoting it", () => {
	const input = { ...row, html: undefined, js: "example()" };
	const absent = score(input, config, () => emptyScan);
	const partial = score(input, config, (_, vote) => {
		vote!("Example", "variant", 1, 0);
		vote!("runtime:dependency", "first", 1);
		vote!("runtime:dependency", "second", 1);
		return emptyScan;
	});
	assert.deepEqual(absent.qualifications, []);
	assert.equal(partial.matched, false);
	assert.equal(partial.issue, absent.issue);
	assert.equal(partial.signature, absent.signature);
	assert.equal(partial.targetName, "Example");
	assert.deepEqual(partial.qualifications?.[0].base, { matched: 1, required: 2 });
	assert.deepEqual(partial.decisions, [
		{
			name: "dependency",
			scope: "runtime",
			confidence: "confirmed",
			disposition: "reported",
		},
	]);
});

import { analyzeScript, outcome } from "../tools/evaluation/score.mts";
import { renderedEvidence } from "../tools/evaluation/observe.mts";

test("one rendered case can recover from JavaScript without leaking evidence into page views", () => {
	const initial = score(row, config);
	let scans = 0;
	const script = analyzeScript("example()", (_, vote) => {
		scans++;
		for (const name of ["Example", "Companion"]) {
			vote!(name, "first", 1);
			vote!(name, "second", 1);
		}
		return emptyScan;
	});
	const channels = { document: { appRoot: true }, timing: {}, serverTiming: {}, runtime: {} };
	const { views, hits, without } = renderedEvidence(
		"Example",
		config.rules,
		initial,
		channels,
		script,
	);
	assert.equal(scans, 1);
	assert.equal(views.page.matched, false);
	assert.equal(views.javascript?.matched, true);
	assert.deepEqual(
		views.javascript?.observations.map((o) => o.type),
		["fingerprint"],
	);
	const combined = outcome("Example", hits);
	assert.deepEqual(
		combined.observations.map((o) => o.type),
		["fingerprint", "page"],
	);
	assert(combined.decisions.some((d) => d.name === "Companion"));
	assert.equal(without[0].matched, true);
	const evaluated = { ...initial, ...combined, views, environment: "chromium" };
	const entry = {
		id: "example",
		name: "Example",
		layers: ["client"],
		functions: ["ui"],
		checks: [],
	};
	assert.equal(matrix(entry, [evaluated]).javascript.positive, 1);
	const pageOnly = { ...evaluated, views: { ...views, javascript: views.page } };
	assert.equal(matrix(entry, [pageOnly]).javascript.positive, 0);
	assert.equal(
		matrix(entry, [pageOnly], { javascript: { status: "untested" } }).javascript.status,
		"scanned",
	);
	assert.equal(
		matrix(entry, [{ ...evaluated, views: { ...views, javascript: null } }]).javascript.status,
		"untested",
	);
	assert.equal(summary([evaluated]).positives, 1);
});

test("shared keys count once, initial markup stays diagnostic and a missing bundle stays distinct", () => {
	const initial = score({ ...row, requests }, config);
	const shared = { requestExample: true };
	const channels = { document: shared, timing: shared, runtime: {}, serverTiming: {} };
	const { views, without, hits } = renderedEvidence(
		"Example",
		config.rules,
		initial,
		channels,
		null,
	);
	assert(views.document.matched && views.timing.matched);
	assert.equal(views.javascript, null);
	assert.equal(hits[0].observations.length, 1);
	assert.deepEqual(without, [{ key: "requestExample", matched: false, decision: null }]);
	const partial = analyzeScript("example()", (_, vote) => {
		vote!("Example", "first", 1);
		return emptyScan;
	});
	const missing = renderedEvidence(
		"Example",
		config.rules,
		initial,
		{ ...channels, document: {}, timing: {} },
		partial,
	);
	assert(missing.views.initial.matched);
	assert.equal(missing.views.javascript?.matched, false);
	assert.deepEqual(missing.hits, []);
});

test("combined replay resolves page prerequisites against script findings and measures redundant keys", () => {
	const initial = score(row, config);
	const script = analyzeScript("dependency()", (_, vote) => {
		vote!("Dependency", "first", 1);
		vote!("Dependency", "second", 1);
		return emptyScan;
	});
	const rules = [
		{
			name: "Example",
			requires: ["Dependency"],
			signals: { marker: "identifying", binding: "distinctive" },
			reasons: { marker: "markup", binding: "API" },
		},
	];
	const channels = {
		document: { marker: true },
		timing: {},
		serverTiming: {},
		runtime: { binding: true },
	};
	const { views, hits, without } = renderedEvidence("Example", rules, initial, channels, script);
	assert.equal(views.page.matched, false);
	assert.equal(views.javascript?.matched, false);
	assert.equal(outcome("Example", hits).decision?.confidence, "confirmed");
	assert.deepEqual(
		without.map((o) => [o.key, o.matched, o.decision?.confidence]),
		[
			["marker", true, "probable"],
			["binding", true, "confirmed"],
		],
	);
});
