import assert from "node:assert/strict";
import { test } from "vitest";
import { readFileSync } from "node:fs";
import { checkBudget } from "./comparison/collector.mts";
import { headers, summarize, timing } from "./comparison/summary.mts";
import infrastructure from "../tools/evaluation/deployments/benchmark/headers.json" with { type: "json" };

const pages = JSON.parse(readFileSync("tools/evaluation/deployments/benchmark/pages.json", "utf8"));

test("timing uses midpoint median and nearest-rank p95", () => {
	assert.deepEqual(timing(Array.from({ length: 20 }, (_, i) => 20 - i)), {
		median: 10.5,
		p95: 19,
		max: 20,
	});
	assert.throws(() => timing([]));
	assert.throws(() => timing([1, NaN]));
});

test("collector budgets allow the limits and report latency overruns independently", () => {
	const row = { name: "test", medianMs: 5, median: 5, p95: 10 };
	assert.deepEqual(checkBudget([row]), []);
	assert.deepEqual(checkBudget([{ ...row, median: 6 }]), ["test median"]);
	assert.deepEqual(checkBudget([{ ...row, p95: 11 }]), ["test p95"]);
	assert.deepEqual(checkBudget([{ ...row, median: 6, p95: 11 }]), ["test median", "test p95"]);
});

test("controlled reload preserves ordinary hits without activating negative controls", () => {
	assert.equal(pages.chromium, infrastructure.chromium);
	const [plain, deep] = headers(infrastructure.rows);
	assert.deepEqual([plain.hits, deep.hits], [4, 30]);
	assert.equal(
		Object.values(deep.gains).reduce((a, b) => a + b, 0),
		26,
	);
	assert.deepEqual(deep.lost, []);
	for (const report of [plain, deep]) {
		assert.equal(report.positives, 51);
		assert.equal(report.controls, 51);
		assert.equal(report.falsePositives, 0);
	}
	assert.throws(() => headers(infrastructure.rows.slice(1)));
});

test("repeat scans count interrupted labels separately and reconcile every candidate script", () => {
	const [cold, warm, reload] = summarize(pages.rows);
	for (const row of [cold, warm, reload]) {
		assert.equal(row.completed + row.interrupted.length, 28);
		assert.equal(row.controls + row.positives + row.missingLabels, 60);
		assert.equal(
			row.candidates - row.analyzed,
			Object.values(row.reasons).reduce((a, b) => a + b, 0),
		);
	}
	assert.deepEqual(reload.interrupted, ["weather-app3", "weather-app3"]);
	assert.equal(reload.missingLabels, 12);
	assert.throws(() => summarize(pages.rows.slice(1)));
	const invalid = structuredClone(pages.rows);
	invalid[0].warm.analyzed++;
	assert.throws(() => summarize(invalid));
});
