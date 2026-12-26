import { Schema } from "effect";
import { basename } from "node:path";

const Text = Schema.String.check(Schema.isPattern(/\S/));
const Id = Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/));
const Batch = Schema.Struct({
	version: Schema.Literal(1),
	entries: Schema.Array(
		Schema.Struct({
			id: Id,
			product: Text,
			scope: Text,
			kind: Schema.Literals(["new", "coverage"]),
			author: Text,
			artworkOwner: Text,
			reviewer: Text,
			evaluator: Text,
			coordinator: Text,
			holdout: Schema.optional(Schema.Struct({ manifest: Text, baselineRevision: Text })),
			draft: Schema.optional(
				Schema.Struct({
					directory: Text,
					revision: Text,
					developmentFreeze: Text,
					comparison: Text,
					fixtures: Text,
				}),
			),
			artwork: Schema.optional(
				Schema.Struct({
					disposition: Schema.Literals(["retain", "include", "omit"]),
					evidence: Text,
				}),
			),
			review: Schema.optional(
				Schema.Struct({
					revision: Text,
					outcome: Schema.Literals(["pass", "revise"]),
					report: Text,
				}),
			),
			evaluation: Schema.optional(
				Schema.Struct({
					revision: Text,
					outcome: Schema.Literals(["pass", "revise"]),
					report: Text,
				}),
			),
			decision: Schema.optional(
				Schema.Struct({ outcome: Schema.Literals(["ship", "research", "decline"]), reason: Text }),
			),
		}),
	).check(Schema.isMinLength(1)),
});

export function validateBatch(input: unknown) {
	const batch = Schema.decodeUnknownSync(Batch, { onExcessProperty: "error" })(input);
	const ids = new Set<string>();
	for (const entry of batch.entries) {
		const {
			id,
			author,
			evaluator,
			reviewer,
			holdout,
			artwork,
			draft,
			review,
			evaluation,
			decision,
		} = entry;
		const require = (condition: unknown, message: string) => {
			if (!condition) throw new Error(`${id}: ${message}`);
		};

		require(!ids.has(id), "duplicate assignment");
		ids.add(id);
		require(new Set([author, reviewer, evaluator]).size ===
			3, "author, reviewer and evaluator must differ");
		if (draft) {
			require(holdout, "freeze independent inputs before recording a draft");
			require(basename(draft.directory) === id, "draft directory must end in the entry ID");
		}
		if (review) {
			require(draft?.revision === review.revision, "review must name the current draft revision");
			require(artwork, "record artwork disposition before review");
		}
		if (evaluation) {
			require(draft?.revision ===
				evaluation.revision, "evaluation must name the current draft revision");
			require(review?.outcome === "pass", "complete independent review before scoring");
		}
		if (decision?.outcome === "ship") {
			require(evaluation?.outcome === "pass", "shipping requires a passing independent evaluation");
		}
	}
	return batch;
}

/** Send each worker only their assignment. Keep the shared record with the coordinator. */
export function nextAssignments(input: unknown) {
	return validateBatch(input).entries.flatMap((entry) => {
		const {
			id,
			product,
			scope,
			kind,
			author,
			artworkOwner,
			reviewer,
			evaluator,
			coordinator,
			holdout,
			draft,
			artwork,
			review,
			evaluation,
			decision,
		} = entry;
		const target = { id, product, scope };
		if (decision) return [];
		const assignments = [];
		if (!artwork)
			assignments.push({ ...target, task: "resolve-artwork", owner: artworkOwner } as const);
		if (!holdout) {
			assignments.push({ ...target, task: "freeze-holdout", owner: evaluator } as const);
		} else if (!draft) {
			assignments.push({ ...target, task: "author", owner: author, kind } as const);
		} else if (artwork && !review) {
			assignments.push({ ...target, task: "review", owner: reviewer, draft, artwork } as const);
		} else if (review?.outcome === "pass" && !evaluation) {
			assignments.push({
				...target,
				task: "evaluate",
				owner: evaluator,
				holdout,
				draft: {
					directory: draft.directory,
					revision: draft.revision,
				},
			} as const);
		} else if (review?.outcome === "revise" || evaluation) {
			assignments.push({
				...target,
				task: "decide",
				owner: coordinator,
				review,
				evaluation,
			} as const);
		}
		return assignments;
	});
}
