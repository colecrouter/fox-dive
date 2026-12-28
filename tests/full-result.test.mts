import { test } from "node:test";
import assert from "node:assert/strict";
import { displayName } from "../apps/extension/display-name.mts";
import { completeScan, scoreFullResults } from "./validation/full-result.mts";

const finding = {
	id: "other",
	name: "Other",
	scope: "technology",
	confidence: "Confirmed",
	why: ["script declaration"],
};
const row = {
	id: "app",
	pattern: "embedded",
	variant: "v2",
	phase: "markup",
	source: "rendered v2 template",
	expected: true,
	findings: [finding, { ...finding, why: ["second reason"] }],
};

test("omitted labels stay unknown and every occurrence retains its provenance", () => {
	const score = scoreFullResults([
		row,
		{
			...row,
			phase: "mounted",
			expected: false,
			labels: [
				{ id: "other", expected: "absent", source: "verified alternative" },
				{ id: "third", expected: "unknown", source: "ownership pending" },
			],
		},
	]);
	assert.deepEqual(score.counts, { hit: 0, miss: 1, collision: 1, clear: 1, unknown: 2 });
	assert.equal(score.findings, 4);
	assert.equal(score.targets.miss, 1);
	assert.equal(score.secondary.collision, 1);
	assert.equal(score.secondary.unknown, 2);
	assert.deepEqual(score.outcomes[1].evidence, row.findings);
	assert.equal(score.outcomes[1].outcome, "unknown");
	assert.equal(score.outcomes[3].source, "verified alternative");
	assert.equal(score.outcomes[3].phase, "mounted");
});

test("weak or non-product findings remain visible without promotion", () => {
	const score = scoreFullResults(
		["Possible", "Observed", "Confirmed", "Likely", "Confirmed"].map((confidence, i) => ({
			...row,
			pattern: String(i),
			findings: [{ ...finding, id: "app", confidence, scope: i === 4 ? "family" : "technology" }],
		})),
	);
	assert.equal(score.findings, 5);
	assert.deepEqual(score.counts, { hit: 2, miss: 3, collision: 0, clear: 0, unknown: 0 });
});

test("ambiguous labels, duplicate observations and missing proof fail closed", () => {
	assert.throws(() => scoreFullResults([row, row]), /Duplicate observation/);
	assert.throws(
		() =>
			scoreFullResults([
				{ ...row, labels: [{ id: "app", expected: "unknown", source: "pending" }] },
			]),
		/Duplicate label/,
	);
	assert.throws(() => scoreFullResults([{ ...row, source: " " }]), /provenance/);
	assert.throws(
		() => scoreFullResults([{ ...row, findings: [{ ...finding, why: [] }] }]),
		/reasons/,
	);
});

test("parent package names preserve popup capitalization", () => {
	for (const name of ["Lit", "Redux"])
		assert.equal(displayName(name, { package: name.toLowerCase() }, true), name);
	assert.equal(displayName("D3", { package: "d3-array", label: "D3 modules" }, true), "d3-array");
});
test("failed acquisitions are outside scoring denominators", () => {
	const scan = {
		analyzed: 1,
		candidates: 1,
		overflow: 0,
		failures: [],
		partialCSS: false,
		runtimeUnavailable: false,
		runtimeSampled: false,
	};
	const ok = { scan, httpErrors: [], failedRequests: [], consoleErrors: [] };
	assert(completeScan(ok));
	for (const field of ["httpErrors", "failedRequests", "consoleErrors"])
		assert(!completeScan({ ...ok, [field]: ["error"] }));
	for (const patch of [
		{ runtimeUnavailable: true },
		{ runtimeSampled: true },
		{ partialCSS: true },
		{ overflow: 1 },
		{ analyzed: 0 },
	])
		assert(!completeScan({ ...ok, scan: { ...scan, ...patch } }));
});
