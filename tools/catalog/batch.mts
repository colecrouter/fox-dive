import { Schema } from "effect";
import { existsSync } from "node:fs";
import { loadEntry } from "./source.mts";
import { basename, join, resolve } from "node:path";
import {
	artifactDigest,
	claimKey,
	Claims,
	checkDraft,
	checkEvaluation,
	checkManifest,
	checkReview,
	Digest,
	missingOriginals,
} from "./handoff.mts";

const Text = Schema.String.check(Schema.isPattern(/\S/));
const Id = Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/));
const Batch = Schema.Struct({
	version: Schema.Literal(2),
	entries: Schema.Array(
		Schema.Struct({
			id: Id,
			product: Text,
			scope: Text,
			claims: Claims,
			kind: Schema.Literals(["new", "coverage"]),
			original: Schema.optional(Digest),
			author: Text,
			artworkOwner: Text,
			reviewer: Text,
			evaluator: Text,
			coordinator: Text,
			holdout: Schema.optional(
				Schema.Struct({ manifest: Text, digest: Digest, baselineRevision: Text }),
			),
			draft: Schema.optional(
				Schema.Struct({
					directory: Text,
					revision: Digest,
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
					revision: Digest,
					outcome: Schema.Literals(["pass", "revise"]),
					report: Text,
				}),
			),
			evaluation: Schema.optional(
				Schema.Struct({
					revision: Digest,
					outcome: Schema.Literals(["pass", "revise", "inconclusive"]),
					report: Text,
				}),
			),
			decision: Schema.optional(
				Schema.Union([
					Schema.Struct({
						outcome: Schema.Literals(["ship", "research", "decline"]),
						reason: Text,
					}),
					Schema.Struct({
						outcome: Schema.Literal("experimental"),
						reason: Text,
						baselineRoot: Text,
					}),
				]),
			),
		}),
	).check(Schema.isMinLength(1)),
});

export function validateBatch(input: unknown, integratedRoot?: string) {
	const batch = Schema.decodeUnknownSync(Batch, { onExcessProperty: "error" })(input);
	const ids = new Set<string>();
	const metrics = new Map<string, ReturnType<typeof checkEvaluation>>();
	const pending = new Map<string, ReturnType<typeof missingOriginals>>();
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
		require(entry.kind === "coverage"
			? !!entry.original
			: !entry.original, "record the original entry digest only for existing coverage");
		require(new Set(entry.claims.map(claimKey)).size ===
			entry.claims.length, "duplicate coverage claim");
		require(new Set([author, reviewer, evaluator, entry.coordinator].map((s) => s.trim())).size ===
			4, "author, reviewer, evaluator and coordinator must differ");
		if (holdout) {
			const manifest = checkManifest(entry, holdout);
			if (draft || !decision) {
				const missing = missingOriginals(manifest);
				require(!draft || !missing.length, "incomplete independent freeze: " +
					JSON.stringify(missing));
				if (missing.length) pending.set(id, missing);
			}
		}
		if (draft) {
			require(holdout, "freeze independent inputs before recording a draft");
			require(basename(draft.directory) === id, "draft directory must end in the entry ID");
			require(artifactDigest(draft.directory) === draft.revision, "draft changed since recording");
		}
		const evidence = draft ? checkDraft(id, draft, entry.original) : undefined;
		if (review) {
			require(draft?.revision === review.revision, "review must name the current draft revision");
			require(artwork, "record artwork disposition before review");
			checkReview(entry, draft!, evidence!, review);
		}
		if (evaluation) {
			require(draft?.revision ===
				evaluation.revision, "evaluation must name the current draft revision");
			require(review?.outcome === "pass", "complete independent review before scoring");
			metrics.set(id, checkEvaluation(entry, holdout!, draft!, evidence!, evaluation));
		}
		if (decision?.outcome === "experimental") {
			require(entry.kind === "coverage" &&
				evidence?.target.status ===
					"experimental", "experimental revision requires an existing experimental target");
			require(review?.outcome === "pass" &&
				(evaluation?.outcome === "pass" ||
					evaluation?.outcome ===
						"inconclusive"), "experimental revision needs review and independent evaluation");
			const results = metrics.get(id)!;
			require([
				results.original,
				results.derived,
				results.simulation,
				results.unverifiedRuntime,
			].every((g) => !g.collisions && !g.regressions), "experimental collision or regression");
			const prior = join(decision.baselineRoot, "catalog/technologies", id[0], id);
			require(artifactDigest(prior) === entry.original &&
				loadEntry(prior).status === "experimental", "original must be experimental");
			if (integratedRoot) {
				const current = resolve(integratedRoot, "../..");
				require(resolve(decision.baselineRoot) !== current, "use an independent baseline checkout");
				require(artifactDigest(join(integratedRoot, id[0], id)) ===
					draft!.revision, "installed experimental entry differs from review");
				for (const file of [
					"packages/technologies/dist/production.mjs",
					"dist/assets/engine.wasm",
					"dist/assets/catalog.bin",
					"dist/assets/signals.json",
				]) {
					require(artifactDigest(join(current, file)) ===
						artifactDigest(join(decision.baselineRoot, file)), "production artifact changed: " +
						file);
				}
			}
		}
		if (decision?.outcome === "ship") {
			require(evaluation?.outcome === "pass", "shipping requires a passing independent evaluation");
			require(evidence?.target.status === "supported", "shipping requires supported status");
			if (integratedRoot)
				require(artifactDigest(join(integratedRoot, id[0], id)) ===
					draft!.revision, "integrated entry differs from reviewed draft");
		}
		if (integratedRoot) {
			require(decision, "missing disposition");
			const actual = join(integratedRoot, id[0], id);
			if (
				entry.kind === "coverage" &&
				decision?.outcome !== "ship" &&
				decision?.outcome !== "experimental"
			)
				require(artifactDigest(actual) ===
					entry.original, "deferred coverage changed in production");
			if (entry.kind === "new" && decision?.outcome !== "ship" && existsSync(actual))
				require(loadEntry(actual).status !== "supported", "deferred new entry ships in production");
		}
	}
	return { ...batch, metrics, pending };
}

/** Keep a receipt of the decision even when the next assignment supersedes it.
 * Retain the assigned variant names but omit workers, paths, rationale and per-input data. */
export function integrationReceipt(input: unknown, root: string) {
	const { entries, metrics } = validateBatch(input, root);
	return entries.map((e) => {
		const installed = join(root, e.id[0], e.id);
		return {
			id: e.id,
			claims: e.claims,
			decision: e.decision!.outcome,
			installedRevision: existsSync(installed) ? artifactDigest(installed) : null,
			draftRevision: e.draft?.revision,
			comparisonDigest: e.draft && artifactDigest(e.draft.comparison),
			review: e.review?.outcome,
			reviewDigest: e.review && artifactDigest(e.review.report),
			manifestDigest: e.holdout?.digest,
			evaluation: e.evaluation?.outcome,
			evaluationDigest: e.evaluation && artifactDigest(e.evaluation.report),
			evidence: metrics.get(e.id),
		};
	});
}

/** Send each worker only their assignment. Keep the shared record with the coordinator. */
export function nextAssignments(input: unknown) {
	const { entries, metrics, pending } = validateBatch(input);
	return entries.flatMap((entry) => {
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
		const target = { id, product, scope, claims: entry.claims };
		if (decision) return [];
		const assignments = [];
		if (!artwork)
			assignments.push({ ...target, task: "resolve-artwork", owner: artworkOwner } as const);
		const missing = pending.get(id);
		if (!holdout || missing) {
			assignments.push({
				...target,
				task: "freeze-holdout",
				owner: evaluator,
				...(missing && { missing }),
			} as const);
		} else if (!draft) {
			assignments.push({ ...target, task: "author", owner: author, kind, artwork } as const);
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
					comparison: draft.comparison,
				},
			} as const);
		} else if (review?.outcome === "revise" || evaluation) {
			assignments.push({
				...target,
				task: "decide",
				owner: coordinator,
				evidence: metrics.get(id),
				review,
				evaluation,
			} as const);
		}
		return assignments;
	});
}
