import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as catalog from "@fox-dive/technologies/generated";
import { score } from "../tools/evaluation/score.mts";

// Ground truth is positive. These bodies contain no evidence after header suppression.
const path = new URL("../labs/workflow/infrastructure/suppressed.json", import.meta.url);
for (const input of JSON.parse(readFileSync(path))) {
	test(`plain response with suppressed ${input.id} declaration stays unattributed`, () => {
		const row = score(input, catalog);
		assert.equal(row.expected, true);
		assert.equal(row.level, null);
		assert.deepEqual(row.other, []);
	});
}

const frameworks = new URL("../labs/workflow/infrastructure/frameworks.json", import.meta.url);
for (const input of JSON.parse(readFileSync(frameworks))) {
	test(`${input.id} stays unattributed on ambiguous markup — ${input.pattern}`, () => {
		const row = score(input, catalog);
		assert.equal(row.expected, true);
		assert.equal(row.level, null);
		assert.deepEqual(row.other, []);
	});
}
