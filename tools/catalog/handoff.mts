import assert from "node:assert/strict";
import { artifactDigest, scannerSource } from "./artifacts.mts";
export { artifactDigest } from "./artifacts.mts";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { Schema } from "effect";
import { strong } from "@fox-dive/engine/decision";
import { compare, channels, contributingChannels, type freeze } from "../evaluation/research.mts";
import type { Row } from "../evaluation/report.mts";
import { found, type coverageReport } from "../evaluation/coverage.mts";
import { loadEntry } from "./source.mts";
import { channelsFor } from "./taxonomy.mts";

const text = Schema.String.check(Schema.isPattern(/\S/));
export const Digest = Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/));
const plan = Schema.String.check(Schema.isPattern(/^[a-f0-9]{16}$/));
const channel = Schema.String.check(Schema.makeFilter((v) => channels.includes(v)));
const json = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const strict = { onExcessProperty: "error" } as const;

// Runtime normally has to identify the product on its own. A reviewer can
// also test an explicitly scoped combination such as Shopify + a theme section.
const Claim = Schema.Struct({
	diversity: Schema.optional(Schema.Literals(["positive", "control", "both"])),
	variant: text,
	channel,
	runtimePartner: Schema.optional(
		Schema.Literals(["dom", "resources", "css", "timing", "serverTiming"]),
	),
}).check(Schema.makeFilter((claim) => !claim.runtimePartner || claim.channel === "runtime"));
export const Claims = Schema.Array(Claim).check(Schema.isMinLength(1));
export const claimKey = (v: { channel: string; variant: string }) =>
	v.channel + " / " + v.variant.trim();
const Manifest = Schema.Struct({
	claims: Claims,
	id: text,
	evaluator: text,
	scope: text,
	baselineRevision: text,
	cases: Schema.Array(
		Schema.Struct({
			signature: Digest,
			expected: Schema.Boolean,
			channel,
			variant: text,
			source: text,
			mechanism: Schema.optional(text),
			applicationId: Schema.optional(text),
			knownOverlap: Schema.optional(text),
			kind: Schema.Literals(["original", "derived"]),
			origin: Schema.Literals(["application", "capture", "distribution", "simulation"]),
			parent: Schema.optional(Digest),
		}),
	).check(Schema.isMinLength(1)),
});
const Result = Schema.Union([
	Schema.Struct({ signature: Digest, excluded: text }),
	Schema.Struct({
		signature: Digest,
		before: Schema.Boolean,
		after: Schema.Boolean,
		beforeObserved: Schema.optional(Schema.Array(channel)),
		beforeRuntimeOnly: Schema.optional(Schema.Boolean),
		beforeWithoutRuntime: Schema.optional(Schema.Boolean),
		runtimeOnly: Schema.optional(Schema.Boolean),
		withoutRuntime: Schema.optional(Schema.Boolean),
		// Only credit a channel when it contributed the target evidence.
		observed: Schema.Array(channel),
		redundant: Schema.optional(Schema.Array(channel)),
		reason: text,
		next: Schema.optional(text),
	}),
]);
const Evaluation = Schema.Struct({
	id: text,
	evaluator: text,
	manifestDigest: Digest,
	revision: Digest,
	plan,
	assets: Schema.optional(Digest),
	outcome: Schema.Literals(["pass", "revise", "inconclusive"]),
	secondaryReview: text,
	results: Schema.Array(Result),
});
const Review = Schema.Struct({
	id: text,
	reviewer: text,
	revision: Digest,
	comparisonDigest: Digest,
	scope: text,
	claims: Claims,
	outcome: Schema.Literals(["pass", "revise"]),
	variants: text,
	controls: text,
	limitations: text,
	claimEvidence: Schema.Array(
		Schema.Struct({ variant: text, channel, positive: Digest, control: Digest }),
	),
	gaps: Schema.Array(Schema.Struct({ signature: Digest, reason: text, next: text })),
});
const Receipt = Schema.Struct({
	id: text,
	revision: Digest,
	plan,
	positive: Schema.Finite,
	negative: Schema.Finite,
});

type Scope = { id: string; scope: string; claims: typeof Claims.Type; evaluator: string };
type Holdout = { manifest: string; digest: string; baselineRevision: string };
type Draft = {
	directory: string;
	revision: string;
	developmentFreeze: string;
	comparison: string;
	fixtures: string;
};

export function checkManifest(entry: Scope, holdout: Holdout) {
	assert.equal(artifactDigest(holdout.manifest), holdout.digest, "Frozen manifest has changed");
	const manifest = Schema.decodeUnknownSync(Manifest, strict)(json(holdout.manifest));
	assert(
		manifest.id === entry.id &&
			manifest.scope === entry.scope &&
			manifest.evaluator === entry.evaluator &&
			manifest.baselineRevision === holdout.baselineRevision,
		"Manifest scope, evaluator or baseline mismatch",
	);
	assert.deepEqual(manifest.claims, entry.claims, "Frozen claims differ from the assignment");
	const assigned = new Set(entry.claims.map(claimKey));
	for (const row of manifest.cases)
		assert(assigned.has(claimKey(row)), "Case outside the frozen claims");
	assert.equal(
		new Set(manifest.cases.map((c) => c.signature)).size,
		manifest.cases.length,
		"Duplicate frozen input",
	);
	const originals = new Set(
		manifest.cases.filter((c) => c.kind === "original").map((c) => c.signature),
	);
	for (const row of manifest.cases) {
		assert(
			row.kind === "derived" ? row.parent && originals.has(row.parent) : !row.parent,
			"Invalid derivation lineage",
		);
	}
	return manifest;
}

type FrozenCase = (typeof Manifest.Type)["cases"][number];
function population(c: FrozenCase) {
	if (c.kind === "derived") return "derived";
	if (c.origin === "simulation") return "simulation";
	if (c.channel === "runtime" && c.origin !== "application") return "unverifiedRuntime";
	return "original";
}

// Spot impossible assignments before the author starts. Recheck on the
// surviving inputs during evaluation, after overlaps have been excluded.
export function missingOriginals(manifest: typeof Manifest.Type) {
	const originals = manifest.cases.filter((c) => !c.knownOverlap && population(c) === "original");
	return manifest.claims.flatMap((claim) => {
		const cases = originals.filter((c) => claimKey(c) === claimKey(claim));
		const missing = [];
		for (const role of ["positive", "control"] as const) {
			const rows = cases.filter((c) => c.expected === (role === "positive"));
			if (!rows.length) missing.push(role);
			else if (claim.diversity === "both" || claim.diversity === role) {
				const mechanisms = new Set(
					rows.flatMap((c) =>
						c.mechanism ? [c.mechanism.trim().toLowerCase().replace(/\s+/g, " ")] : [],
					),
				);
				if (mechanisms.size < 2) missing.push("distinct " + role);
			}
		}
		return missing.length ? [{ ...claim, missing }] : [];
	});
}

export function checkDraft(id: string, draft: Draft, original?: string) {
	const target = loadEntry(draft.directory);
	const development = json(draft.comparison) as {
		draftDigest: string;
		rows: Row[];
		split: string;
		version: string;
		assets?: string;
		scannerSource?: string;
		coverage?: ReturnType<typeof coverageReport>;
		comparison: ReturnType<typeof compare>;
	};
	assert(
		development.draftDigest === draft.revision &&
			development.split === "development" &&
			development.rows.length &&
			development.rows.every(
				(r) =>
					r.id === id &&
					/^[a-f0-9]{64}$/.test(r.signature) &&
					typeof r.expected === "boolean" &&
					r.matched === strong(r.decision ?? undefined),
			),
		"Expected a focused development comparison of the recorded draft",
	);
	const seen = new Set(development.rows.map((r) => r.signature));
	assert.equal(seen.size, development.rows.length, "Duplicate development result");
	const previous = json(draft.developmentFreeze) as ReturnType<typeof freeze>;
	assert(previous.rows.length, "Empty development baseline");
	const comparison = compare([id], previous, development.rows);
	// JSON omits undefined optional fields. Compare the same wire representation.
	assert.deepEqual(
		development.comparison,
		JSON.parse(JSON.stringify(comparison)),
		"Stale comparison or development freeze",
	);
	// A late render must not quietly move an existing regression to the
	// added denominator. A new scaffold still needs a recorded identity.
	assert(
		previous.draftDigest && (!original || previous.draftDigest === original),
		"Baseline draft differs from the original entry",
	);
	assert(
		previous.skippedBrowser?.length === 0 && previous.skippedBundles?.length === 0,
		"Baseline omitted existing browser or bundle cases",
	);
	assert(
		development.coverage?.gaps.skippedBrowser.length === 0 &&
			development.coverage.gaps.skippedBundles.length === 0,
		"Comparison omitted browser or bundle cases",
	);
	const receipt = Schema.decodeUnknownSync(Receipt, strict)(json(draft.fixtures));
	assert(
		receipt.id === id &&
			receipt.revision === draft.revision &&
			receipt.plan === development.version,
		"Fixture receipt differs from the compared entry or plan",
	);
	const fixtures = target.checks.length
		? json(join(draft.directory, "fixtures.json"))
		: { positive: [], negative: [] };
	assert(
		receipt.positive === fixtures.positive.length && receipt.negative === fixtures.negative.length,
		"Fixture counts differ",
	);
	const browser = join(draft.directory, "browser.json");
	if (existsSync(browser))
		assert(
			development.rows.filter((r) => r.environment === "chromium").length === json(browser).length,
			"Browser recipes were not run",
		);
	if (target.javascript?.length) {
		assert(
			development.scannerSource === scannerSource(draft.directory),
			"Scanner sources differ from the reviewed draft",
		);
		const js = development.rows.filter((r) => r.environment === "bundle" || r.views?.javascript);
		assert(
			development.assets && js.some((r) => r.expected) && js.some((r) => !r.expected),
			"Missing JavaScript positives, controls, bundle replay or scanner digest",
		);
	}
	const missing = development.rows
		.filter((r) => r.expected && !found(target, r))
		.map((r) => r.signature);
	const collisions = development.rows.filter((r) => !r.expected && found(target, r)).length;
	return { target, development, comparison, missing, seen, collisions };
}

type Evidence = ReturnType<typeof checkDraft>;

function runtimeSupports(
	partner: string | undefined,
	contributors: readonly string[],
	alone: boolean,
	without: boolean,
) {
	return (
		contributors.includes("runtime") &&
		(alone || (!!partner && contributors.includes(partner) && !without))
	);
}
function exercises(row: Row, channel: string) {
	switch (channel) {
		case "javascript":
			return row.environment === "bundle" || !!row.views?.javascript;
		case "runtime":
			return row.environment === "chromium" && !!row.views?.runtime && !!row.views.withoutRuntime;
		case "responseHeaders":
			return row.environment === "response headers";
		case "serverTiming":
			return (row.serverTimingCount ?? 0) > 0 && !!row.coverage?.serverTiming?.available;
		case "timing":
			return row.environment === "navigation timing" || (row.requestCount ?? 0) > 0;
		default:
			return row.environment !== "bundle";
	}
}
export function checkReview(
	entry: Scope & { reviewer: string },
	draft: Draft,
	evidence: Evidence,
	review: { report: string; revision: string; outcome: string },
) {
	const result = Schema.decodeUnknownSync(Review, strict)(json(review.report));
	assert(
		result.id === entry.id &&
			result.reviewer === entry.reviewer &&
			result.revision === review.revision &&
			result.outcome === review.outcome &&
			result.comparisonDigest === artifactDigest(draft.comparison),
		"Review verdict or artifact mismatch",
	);
	assert(result.scope === entry.scope, "Stale review scope");
	assert.deepEqual(result.claims, entry.claims, "Stale review claims");
	assert.deepEqual(
		result.gaps.map((g) => g.signature).sort(),
		evidence.missing.toSorted(),
		"Unreviewed development misses",
	);
	if (result.outcome === "pass") {
		assert(!evidence.comparison.untestedViews.length, "Missing baseline views");
		assert(
			!evidence.comparison.viewRegressions.length &&
				!evidence.comparison.implementationRegressions.length &&
				!evidence.comparison.changes.some((c) => c.outcome === "regression"),
			"Development regression",
		);
		assert(!evidence.collisions, "Development control hit");
		assert(
			evidence.development.rows.some((r) => !r.expected),
			"Missing development controls",
		);
		assert(
			evidence.development.rows.some((r) => r.expected && found(evidence.target, r)),
			"No development positive hit",
		);
		// An existing Perf Kit hit must not stand in for a missing CartForm
		// declaration merely because both would originate in the DOM.
		assert.deepEqual(
			result.claimEvidence.map(claimKey).sort(),
			entry.claims.map(claimKey).sort(),
			"Review must identify evidence for every claim",
		);
		const bySignature = new Map(evidence.development.rows.map((r) => [r.signature, r]));
		const byKey = Object.fromEntries(evidence.target.checks.map((c) => [c.key, channelsFor(c)]));
		const represented = new Set<string>();
		for (const proof of result.claimEvidence) {
			const { channel, positive, control } = proof;
			const claim = entry.claims.find((c) => claimKey(c) === claimKey(proof))!;
			const hit = bySignature.get(positive);
			const neighbor = bySignature.get(control);
			const key = channel + " " + positive;
			assert(!represented.has(key), "One development hit cannot cover two variants");
			represented.add(key);
			const contributors = hit ? contributingChannels(hit, byKey) : [];
			assert(
				hit?.expected && found(evidence.target, hit) && contributors.includes(channel),
				"No target development activation on " + channel,
			);
			if (channel === "runtime") {
				const views = hit.views;
				assert(
					hit.environment === "chromium" &&
						views?.runtime &&
						views.withoutRuntime &&
						found(evidence.target, views.page) &&
						runtimeSupports(
							claim.runtimePartner,
							contributors,
							found(evidence.target, views.runtime),
							found(evidence.target, views.withoutRuntime),
						),
					"Runtime needs an isolated hit or a necessary contribution with its assigned partner",
				);
			}
			assert(
				neighbor &&
					!neighbor.expected &&
					exercises(neighbor, channel) &&
					(!claim.runtimePartner ||
						(hit.views && found(evidence.target, hit.views.runtime)) ||
						exercises(neighbor, claim.runtimePartner)),
				"Missing applicable development control for " + channel,
			);
		}
	}
}

/** Reconcile actual decisions with the private freeze. One channel cannot
 * stand in for an unexercised claim on another. Never put cases in author prompts. */
export function checkEvaluation(
	entry: Scope,
	holdout: Holdout,
	draft: Draft,
	evidence: Evidence,
	evaluation: { report: string; outcome: string },
) {
	const manifest = checkManifest(entry, holdout);
	const report = Schema.decodeUnknownSync(Evaluation, strict)(json(evaluation.report));
	assert(
		report.id === entry.id &&
			report.evaluator === entry.evaluator &&
			report.revision === draft.revision &&
			report.manifestDigest === holdout.digest &&
			report.outcome === evaluation.outcome &&
			report.plan === evidence.development.version,
		"Evaluator verdict or artifact mismatch",
	);
	const results = new Map(report.results.map((r) => [r.signature, r]));
	assert(
		results.size === manifest.cases.length && results.size === report.results.length,
		"Missing or duplicate evaluation results",
	);
	const required = new Set(entry.claims.map(claimKey));
	const needControls = new Set(required);
	const undisposed: string[] = [];
	// A recovery and its denominator must come from the same population.
	const counts = () => ({
		tested: 0,
		hits: 0,
		recovered: 0,
		channelRecovered: 0,
		missed: 0,
		controls: 0,
		collisions: 0,
		clearedCollisions: 0,
		regressions: 0,
		excluded: 0,
	});
	const groups = {
		original: counts(),
		derived: counts(),
		simulation: counts(),
		unverifiedRuntime: counts(),
	};
	const diversity = new Map(
		entry.claims.map((c) => [
			claimKey(c),
			{ applications: new Set<string>(), mechanisms: new Set<string>() },
		]),
	);
	const originals = new Map(entry.claims.map((c) => [claimKey(c), counts()]));
	for (const c of manifest.cases) {
		const r = results.get(c.signature);
		assert(r, "Frozen signature not in evaluation");
		const direct = originals.get(claimKey(c))!;
		const cohort = population(c);
		const group = cohort === "original" ? direct : groups[cohort];
		if ("excluded" in r) {
			group.excluded++;
			continue;
		}
		assert(!c.knownOverlap, "Known overlap needs an explicit exclusion");
		assert(!evidence.seen.has(c.signature), "Development overlap needs an explicit exclusion");
		if (c.expected && r.before)
			assert(
				r.beforeObserved?.length,
				"A baseline positive hit must report its contributing channels",
			);
		if (r.redundant?.length)
			assert(
				r.after && r.observed.length && !r.redundant.some((ch) => r.observed.includes(ch)),
				"A redundant channel needs a separate contributing source",
			);
		const repeated = r.redundant?.includes(c.channel);
		let contributed = r.observed.includes(c.channel);
		let priorContribution = r.before && !!r.beforeObserved?.includes(c.channel);
		let lostChannel =
			c.expected &&
			r.before &&
			!!r.beforeObserved?.includes(c.channel) &&
			!contributed &&
			!repeated;
		if (c.channel === "runtime") {
			assert(
				typeof r.runtimeOnly === "boolean" && typeof r.withoutRuntime === "boolean",
				"Report the isolated runtime and page without runtime for every runtime case",
			);
			assert(!r.runtimeOnly || (r.after && contributed), "Inconsistent isolated runtime hit");
			assert(!r.withoutRuntime || r.after, "Inconsistent page result without runtime");
			assert(!repeated || r.withoutRuntime, "Redundant runtime needs a hit without it");
			const claim = entry.claims.find((claim) => claimKey(claim) === claimKey(c))!;
			contributed = runtimeSupports(
				claim.runtimePartner,
				r.observed,
				r.runtimeOnly,
				r.withoutRuntime,
			);
			if (c.expected && r.before) {
				assert(
					r.beforeObserved &&
						typeof r.beforeRuntimeOnly === "boolean" &&
						typeof r.beforeWithoutRuntime === "boolean",
					"Missing previous isolated runtime or page without runtime result",
				);
				assert(
					!r.beforeRuntimeOnly || r.beforeObserved.includes("runtime"),
					"Inconsistent previous isolated runtime hit",
				);
				// The same joint hit on both revisions can miss an isolated
				// assignment twice. Compare like for like before reporting loss.
				priorContribution = runtimeSupports(
					claim.runtimePartner,
					r.beforeObserved,
					r.beforeRuntimeOnly,
					r.beforeWithoutRuntime,
				);
				lostChannel ||=
					(priorContribution && !contributed && !repeated) ||
					(r.beforeRuntimeOnly && !r.runtimeOnly) ||
					(r.beforeWithoutRuntime && !r.withoutRuntime);
			}
		}
		if ((r.before === c.expected && r.after !== c.expected) || lostChannel) group.regressions++;
		if (!c.expected) {
			group.controls++;
			if (r.after) group.collisions++;
			else if (r.before) group.clearedCollisions++;
			if (group === direct) needControls.delete(claimKey(c));
			continue;
		}
		if (group === direct) {
			const sample = diversity.get(claimKey(c))!;
			if (c.applicationId) sample.applications.add(c.applicationId.trim());
			if (c.mechanism) sample.mechanisms.add(c.mechanism.trim().toLowerCase().replace(/\s+/g, " "));
		}
		group.tested++;
		if (!r.after || !contributed) {
			group.missed++;
			if (!r.next) undisposed.push(c.signature);
			continue;
		}
		group.hits++;
		if (group === direct) required.delete(claimKey(c));
		if (!r.before) group.recovered++;
		if (!priorContribution) group.channelRecovered++;
	}
	for (const row of originals.values())
		for (const key of Object.keys(row) as (keyof typeof row)[]) groups.original[key] += row[key];
	if (report.outcome === "pass") {
		assert(groups.original.hits > 0, "No original independent hit on its intended channel");
		assert(
			Object.values(groups).some((g) => g.controls),
			"No independent control remains after exclusions",
		);
		assert(!required.size, "Unexercised channels: " + [...required].join(", "));
		assert(!needControls.size, "Missing independent controls for " + [...needControls].join(", "));
		assert(
			Object.values(groups).every((g) => !g.collisions && !g.regressions),
			"Independent collision or regression",
		);
		if (entry.claims.some((c) => c.channel === "javascript"))
			assert(
				report.assets && report.assets === evidence.development.assets,
				"Missing or mismatched scanner digest",
			);
	}
	assert(!undisposed.length, "Independent misses need next steps");
	return {
		positiveDiversity: entry.claims.map((c) => {
			const sample = diversity.get(claimKey(c))!;
			return { ...c, applications: sample.applications.size, mechanisms: sample.mechanisms.size };
		}),
		originalByClaim: entry.claims.map((c) => ({ ...c, ...originals.get(claimKey(c))! })),
		...groups,
		unexercised: [...required],
		missingControls: [...needControls],
	};
}
