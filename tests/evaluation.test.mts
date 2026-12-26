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
