import assert from "node:assert/strict";
import test from "node:test";
import { digest, draw, routes, type Judgment } from "../tools/evaluation/deployments/cohort.mts";
import sample from "../tools/evaluation/deployments/sample.json" with { type: "json" };
import development from "../tools/evaluation/deployments/development.json" with { type: "json" };
import blind from "../tools/evaluation/deployments/blind.json" with { type: "json" };
import receipt from "../tools/evaluation/deployments/freeze.json" with { type: "json" };
import pool from "../tools/evaluation/deployments/pool.json" with { type: "json" };

test("deployment draw retains failures in their original splits", () => {
	const rows = Object.entries(sample);
	assert.deepEqual(
		rows.map(([key, { repo, split }]) => ({ key, repo, split })),
		draw(),
	);
	assert.equal(rows.length, 24);
	assert.equal(rows.filter(([, row]) => "reason" in row).length, 10);
	for (const [key, row] of rows) {
		assert.equal("reason" in row, !("source" in row), key);
		if ("reason" in row) assert(row.reason.trim(), key);
		else {
			assert(Number.isSafeInteger(row.deployment) && Number.isSafeInteger(row.status), key);
			assert.match(row.repo, /^[\w.-]+\/[\w.-]+$/);
		}
	}
});

for (const split of ["development", "blind"] as const) {
	test(split + " judgments cover exactly the pinned routes", () => {
		const judgments: Record<string, Judgment> = split === "blind" ? blind : development;
		assert.deepEqual(
			Object.keys(judgments).sort(),
			routes(split)
				.map((row) => row.key)
				.sort(),
		);
		for (const [key, { evidence, assets, labels }] of Object.entries(judgments)) {
			assert(evidence.trim(), key);
			if (Object.keys(labels).length) assert(assets.length, key);
			for (const [id, value] of Object.entries(labels)) {
				assert.match(id, /^[a-z0-9-]+$/);
				assert.equal(typeof value, "boolean", key);
			}
			assert.equal(new Set(assets.map((asset) => asset.src)).size, assets.length, key);
			for (const asset of assets) {
				assert(asset.src, key);
				assert.match(asset.sha256, /^[a-f0-9]{64}$/);
			}
		}
	});
}

test("frozen deployment inputs and labels stay fixed across predictions", () => {
	for (const [name, data] of Object.entries({ pool, sample, development, blind })) {
		assert.equal(digest(JSON.stringify(data)), receipt[name as keyof typeof receipt], name);
	}
});
