import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "vitest";

const dir = "tools/evaluation/deployments/comparison";
const score = (left: string, right: string, ...additional: string[]) =>
	execFileSync(process.execPath, ["tests/comparison/score.mts", dir, left, right, ...additional], {
		encoding: "utf8",
		stdio: "pipe",
	});

// These check historical arithmetic only. Running the suite never opens a
// browser, requests a live page or measures the current detector's accuracy.
test("paired popup replay preserves the development and blind denominators", () => {
	const rows = score(dir + "/fox.json", dir + "/wappalyzer.json")
		.trim()
		.split("\n")
		.map((line) => JSON.parse(line));
	assert.equal(rows.length, 4);
	for (const row of rows) {
		assert.equal(row.positives, 6);
		assert.equal(row.controls, row.split === "development" ? 6 : 12);
		assert.equal(row.hits, row.split === "development" ? 6 : 4);
		assert.equal(row.falsePositives, 0);
	}
});

test("a comparison cannot score the same tool against itself", () => {
	assert.throws(
		() => score(dir + "/fox.json", dir + "/fox.json"),
		/Expected two different extensions/,
	);
});

test("module replay requires the extra resources and reports the original misses separately", () => {
	const left = dir + "/modules/fox.json",
		right = dir + "/modules/wappalyzer.json";
	assert.throws(() => score(left, right), /Replay cache mismatch/);
	const rows = score(left, right, dir + "/modules/extra.json")
		.trim()
		.split("\n")
		.map((line) => JSON.parse(line));
	assert.deepEqual(
		rows.map((r) => r.hits),
		[6, 4, 6, 4],
	);
	assert(rows.every((r) => r.falsePositives === 0));
});
