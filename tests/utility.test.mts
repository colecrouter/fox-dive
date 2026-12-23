import assert from "node:assert/strict";
import test from "node:test";
import { subset, type policies } from "../tools/fingerprints/subset.mts";

test("fingerprint experiments preserve record order, local aliases and original votes", () => {
	const rows = [
		{
			name: "jszip",
			votes: new Map([
				["a", "shim"],
				["b", "own"],
				["c", "shim"],
			]),
		},
		{ name: "other", votes: new Map([["d", "shim"]]) },
	];
	const original = structuredClone(rows);

	function keys(policy: (typeof policies)[number]) {
		return subset(policy, rows, new Set(["c"]), new Set(["shim"])).map((row) => [
			...row.votes.keys(),
		]);
	}

	assert.deepEqual(keys("one-key"), [["a", "b"], ["d"]]);
	assert.deepEqual(keys("observed-groups"), [["a", "c"], []]);
	assert.deepEqual(keys("observed-keys"), [["c"], []]);
	assert.deepEqual(keys("shim"), [["b"], ["d"]]);
	assert.deepEqual(keys("none"), [[], []]);
	assert.deepEqual(keys("full"), [["a", "b", "c"], ["d"]]);
	assert.deepEqual(rows, original);
});
