import assert from "node:assert/strict";
import { test } from "node:test";
import { nextAssignments, validateBatch } from "../tools/catalog/batch.mts";

const entry = {
	id: "example-widget",
	product: "Example Widget",
	scope: "Browser widget v3",
	kind: "new",
	author: "author",
	artworkOwner: "artwork",
	reviewer: "reviewer",
	evaluator: "evaluator",
	coordinator: "coordinator",
};
const holdout = { manifest: "private/holdout.json", baselineRevision: "base" };
const artwork = { disposition: "omit", evidence: "Publisher terms unavailable" };
const draft = {
	directory: "dist/research/example-widget",
	revision: "first",
	developmentFreeze: "dist/research/freeze.json",
	comparison: "dist/research/comparison.json",
	fixtures: "dist/research/fixtures.log",
};
const review = { revision: draft.revision, outcome: "pass", report: "review.md" };
const evaluation = { revision: draft.revision, outcome: "pass", report: "evaluation.json" };
const ready = { ...entry, holdout, artwork, draft, review, evaluation };
const batch = (...entries: unknown[]) => ({ version: 1, entries });

test("routes assignments with only the material each worker needs", () => {
	const [art, freeze] = nextAssignments(batch(entry));
	assert.equal(art.task, "resolve-artwork");
	assert.deepEqual(freeze, {
		id: entry.id,
		product: entry.product,
		scope: entry.scope,
		task: "freeze-holdout",
		owner: entry.evaluator,
	});
	assert.deepEqual(nextAssignments(batch({ ...entry, artwork, holdout })), [
		{
			id: entry.id,
			product: entry.product,
			scope: entry.scope,
			task: "author",
			owner: entry.author,
			kind: "new",
		},
	]);
	assert.equal(nextAssignments(batch({ ...entry, artwork, holdout, draft }))[0].task, "review");
	const [score] = nextAssignments(batch({ ...entry, artwork, holdout, draft, review }));
	assert.deepEqual(score, {
		id: entry.id,
		product: entry.product,
		scope: entry.scope,
		task: "evaluate",
		owner: entry.evaluator,
		holdout,
		draft: { directory: draft.directory, revision: draft.revision },
	});
	assert.equal(nextAssignments(batch(ready))[0].task, "decide");
	assert.deepEqual(
		nextAssignments(
			batch({
				...ready,
				decision: { outcome: "ship", reason: "Accepted" },
			}),
		),
		[],
	);
});

test("rejects malformed, premature and stale handoffs", () => {
	assert.throws(() => validateBatch(batch(entry, entry)), /duplicate assignment/);
	assert.throws(() => validateBatch(batch({ ...entry, reviewer: entry.author })), /must differ/);
	assert.throws(() => validateBatch(batch({ ...entry, scope: " " })), /scope/);
	assert.throws(() => validateBatch(batch({ ...entry, holdotu: holdout })), /holdotu/);
	assert.throws(() => validateBatch(batch({ ...entry, draft })), /freeze independent inputs/);
	assert.throws(
		() => validateBatch(batch({ ...ready, artwork: undefined })),
		/artwork disposition/,
	);
	assert.throws(
		() => validateBatch(batch({ ...ready, draft: { ...draft, revision: "second" } })),
		/review must name/,
	);
	assert.throws(
		() => validateBatch(batch({ ...ready, review: undefined })),
		/complete independent review/,
	);
	assert.throws(
		() =>
			validateBatch(
				batch({
					...ready,
					evaluation: { ...evaluation, outcome: "revise" },
					decision: { outcome: "ship", reason: "Premature integration" },
				}),
			),
		/passing independent evaluation/,
	);
	assert.equal(
		nextAssignments(
			batch({
				...ready,
				review: { ...review, outcome: "revise" },
				evaluation: undefined,
			}),
		)[0].task,
		"decide",
	);
});
