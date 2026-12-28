import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { mkdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { integrationReceipt, nextAssignments, validateBatch } from "../tools/catalog/batch.mts";
import {
	artifactDigest,
	checkDraft,
	checkEvaluation,
	checkReview,
} from "../tools/catalog/handoff.mts";
import { renderedEvidence } from "../tools/evaluation/observe.mts";
import { score } from "../tools/evaluation/score.mts";
import * as catalog from "@fox-dive/technologies/generated";
import { checkScanner, scannerSource } from "../tools/catalog/artifacts.mts";
import { technology } from "@fox-dive/engine/decision";
import { compare, freeze } from "../tools/evaluation/research.mts";

const claims = [{ variant: "v3 mount", channel: "dom" }];
const entry = {
	claims,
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
const batch = (...entries: unknown[]) => ({ version: 2, entries });
const decision = { outcome: "ship", reason: "Reviewed the direct application and neighbor" };
const artwork = { disposition: "omit", evidence: "Publisher terms unavailable" };

function setup(t: TestContext, experimental = false) {
	const root = mkdtempSync(join(tmpdir(), "fox-batch-"));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const save = (name: string, value: unknown) => {
		const path = join(root, name);
		writeFileSync(path, JSON.stringify(value));
		return path;
	};
	const directory = join(root, entry.id);
	mkdirSync(directory);
	save(entry.id + "/technology.json", {
		name: entry.product,
		status: experimental ? "experimental" : "supported",
		...(experimental && { statusReason: "Trial only" }),
		layers: ["client"],
		functions: ["ui"],
	});
	save(entry.id + "/dom.json", [
		{ key: "exampleWidget", reason: "A widget", specificity: "distinctive", selector: "article" },
	]);
	save(entry.id + "/fixtures.json", {
		positive: ["<article>Demo</article>"],
		negative: ["<section>Demo</section>"],
	});
	const revision = artifactDigest(directory);
	const cases = [true, false].map((expected, i) => ({
		signature: String(i).repeat(64),
		expected,
		...claims[0],
		kind: "original",
		origin: "application",
		source: i ? "Related widget" : "Real local mount",
	}));
	const baselineRevision = "base";
	const manifest = save("private.json", {
		id: entry.id,
		evaluator: entry.evaluator,
		scope: entry.scope,
		claims,
		baselineRevision,
		cases,
	});
	const holdout = { manifest, baselineRevision, digest: artifactDigest(manifest) };
	const version = "a".repeat(16);
	const rows = [true, false].map((expected, i) => ({
		id: entry.id,
		signature: (i ? "c" : "d").repeat(64),
		pattern: "author" + i,
		expected,
		matched: expected,
		decision: expected ? technology("probable") : null,
		environment: "markup",
		signals: expected ? ["exampleWidget"] : [],
		observations: expected
			? [
					{
						type: "page" as const,
						key: "exampleWidget",
						specificity: "distinctive",
						reason: "A widget",
					},
				]
			: [],
		documentSignals: expected ? ["exampleWidget"] : [],
	}));
	const coverage = { gaps: { skippedBundles: [] as string[], skippedBrowser: [] as string[] } };
	const snapshot = freeze([entry.id], { version: "prior", rows, draftDigest: revision, coverage });
	const development = {
		split: "development",
		coverage,
		version,
		draftDigest: revision,
		rows,
		comparison: compare([entry.id], snapshot, rows),
	};
	const receipt = { id: entry.id, revision, plan: version, positive: 1, negative: 1 };
	const draft = {
		directory,
		revision,
		developmentFreeze: save("freeze.json", snapshot),
		comparison: save("comparison.json", development),
		fixtures: save("fixtures.json", receipt),
	};
	const report = {
		id: entry.id,
		scope: entry.scope,
		claims,
		reviewer: entry.reviewer,
		revision,
		comparisonDigest: artifactDigest(draft.comparison),
		outcome: "pass",
		variants: "Browser v3 and v2",
		controls: "Core only",
		limitations: "No timing",
		claimEvidence: [{ ...claims[0], positive: rows[0].signature, control: rows[1].signature }],
		gaps: [],
	};
	const review = { revision, outcome: "pass", report: save("review.json", report) };
	const results = cases.map(({ signature, expected }) => ({
		signature,
		before: false,
		after: expected,
		observed: expected ? ["dom"] : [],
		reason: "Checked widget mount",
	}));
	const replay = {
		id: entry.id,
		evaluator: entry.evaluator,
		revision,
		manifestDigest: holdout.digest,
		plan: version,
		outcome: "pass",
		secondaryReview: "No extra names",
		results,
	};
	const evaluation = { revision, outcome: "pass", report: save("evaluation.json", replay) };
	const ready = { ...entry, artwork, holdout, draft, review, evaluation };
	return { root, save, ready, report, replay, cases, results, snapshot, development, receipt };
}

test("routes isolated assignments and checks full integrated tree", (t) => {
	const { root, ready } = setup(t);
	const { holdout, draft, review, evaluation } = ready;
	const [art, freeze] = nextAssignments(batch(entry));
	assert.equal(art.task, "resolve-artwork");
	assert.deepEqual(freeze, {
		id: entry.id,
		product: entry.product,
		scope: entry.scope,
		claims,
		task: "freeze-holdout",
		owner: "evaluator",
	});
	const [author] = nextAssignments(batch({ ...entry, artwork, holdout }));
	assert.equal(author.task, "author");
	assert(!JSON.stringify(author).includes("private.json"));
	assert.equal(nextAssignments(batch({ ...entry, artwork, holdout, draft }))[0].task, "review");
	assert.deepEqual(nextAssignments(batch({ ...entry, artwork, holdout, draft, review }))[0], {
		id: entry.id,
		product: entry.product,
		scope: entry.scope,
		claims,
		task: "evaluate",
		owner: entry.evaluator,
		holdout,
		draft: { directory: draft.directory, revision: draft.revision, comparison: draft.comparison },
	});
	const [choice] = nextAssignments(batch(ready));
	assert.equal(choice.task, "decide");
	assert.equal(choice.evidence?.original.hits, 1);
	assert.equal(choice.evidence?.original.controls, 1);
	const finished = batch({ ...ready, decision });
	assert.deepEqual(nextAssignments(finished), []);
	assert.throws(() => validateBatch(batch(ready), root), /missing disposition/);
	const catalog = join(root, "catalog");
	const integrated = join(catalog, "e", entry.id);
	cpSync(draft.directory, integrated, { recursive: true });
	const [record] = integrationReceipt(finished, catalog);
	assert.deepEqual(record.claims, entry.claims);
	assert.equal(record.installedRevision, draft.revision);
	assert.equal(record.draftRevision, draft.revision);
	assert.equal(record.reviewDigest, artifactDigest(review.report));
	assert.equal(record.evaluationDigest, artifactDigest(evaluation.report));
	assert.equal(record.evidence?.originalByClaim[0].controls, 1);
	assert(!JSON.stringify(record).includes(root));
	assert(!JSON.stringify(record).includes(decision.reason));
	assert(!JSON.stringify(record).includes("0".repeat(64)));
	writeFileSync(join(integrated, "icon.svg"), "changed");
	assert.throws(() => validateBatch(finished, catalog), /integrated entry/);
	assert.throws(
		() => validateBatch(batch({ ...ready, evaluation: undefined, decision })),
		/passing independent evaluation/,
	);
	assert.equal(evaluation.revision, draft.revision);
});

test("an incomplete freeze returns to the evaluator before authoring", (t) => {
	const { ready, cases, save } = setup(t);
	const { holdout } = ready;
	const initial = JSON.parse(readFileSync(holdout.manifest, "utf8"));
	const runtime = { variant: "live widget", channel: "runtime" };
	const declared = [...claims, runtime];
	const route = (records: unknown[]) => {
		save("private.json", { ...initial, claims: declared, cases: records });
		holdout.digest = artifactDigest(holdout.manifest);
		return nextAssignments(batch({ ...entry, claims: declared, artwork, holdout }));
	};
	const [positive, control] = cases;
	const runtimeCases = cases.map((row, i) => ({
		...row,
		...runtime,
		signature: String(i + 2).repeat(64),
	}));
	const pending = route([
		positive,
		{ ...control, origin: "simulation" },
		{ ...runtimeCases[0], origin: "capture" },
		{ ...runtimeCases[1], kind: "derived", parent: runtimeCases[0].signature },
	]);
	assert.equal(pending.length, 1);
	assert.equal(pending[0].task, "freeze-holdout");
	assert.equal(pending[0].owner, entry.evaluator);
	assert.deepEqual(pending[0].missing, [
		{ ...claims[0], missing: ["control"] },
		{ ...runtime, missing: ["positive", "control"] },
	]);
	assert(!JSON.stringify(pending).includes("private.json"));
	assert(!JSON.stringify(pending).includes(positive.signature));
	const premature = { ...entry, claims: declared, artwork, holdout, draft: ready.draft };
	assert.throws(() => validateBatch(batch(premature)), /incomplete independent freeze/);
	const defer = { outcome: "decline", reason: "Control unavailable" };
	assert.deepEqual(nextAssignments(batch({ ...premature, draft: undefined, decision: defer })), []);
	assert.equal(route([...cases, ...runtimeCases])[0].task, "author");
});

test("rejects malformed, premature and stale handoffs", (t) => {
	const { ready, save, report } = setup(t);
	const { draft, review } = ready;
	assert.throws(() => validateBatch(batch(entry, entry)), /duplicate assignment/);
	assert.throws(() => validateBatch(batch({ ...entry, reviewer: entry.author })), /must differ/);
	assert.throws(
		() => validateBatch(batch({ ...entry, coordinator: entry.author + " " })),
		/must differ/,
	);
	assert.throws(() => validateBatch(batch({ ...entry, scope: " " })), /scope/);
	assert.throws(() => validateBatch(batch({ ...entry, holdotu: {} })), /holdotu/);
	assert.throws(() => validateBatch(batch({ ...entry, draft })), /freeze independent inputs/);
	assert.throws(
		() => validateBatch(batch({ ...ready, artwork: undefined })),
		/artwork disposition/,
	);
	assert.throws(
		() => validateBatch(batch({ ...ready, review: { ...review, revision: "f".repeat(64) } })),
		/review must name/,
	);
	assert.throws(
		() => validateBatch(batch({ ...ready, review: undefined })),
		/complete independent review/,
	);
	save("review.json", { ...report, outcome: "revise" });
	assert.throws(() => validateBatch(batch(ready)), /Review verdict/);
	assert.equal(
		nextAssignments(
			batch({ ...ready, review: { ...review, outcome: "revise" }, evaluation: undefined }),
		)[0].task,
		"decide",
	);
	save(entry.id + "/notes.md", "changed notes");
	assert.throws(() => validateBatch(batch(ready)), /draft changed/);
});

test("a pass requires actual independent outcomes and the declared channel", (t) => {
	const { ready, save, replay, results } = setup(t);
	const [hit, control] = results;
	const check = (rows: unknown[], reason: RegExp) => {
		save("evaluation.json", { ...replay, results: rows });
		assert.throws(() => validateBatch(batch({ ...ready, decision })), reason);
	};
	check([{ ...hit, after: false }, control], /No original/);
	check([{ ...hit, observed: ["runtime"] }, control], /No original/);
	check([hit, { signature: control.signature, excluded: "overlap" }], /No independent control/);
	check([hit, { ...control, after: true }], /collision/);
	check([hit, hit], /duplicate/);
	check([hit], /Missing/);
	save("evaluation.json", { ...replay, outcome: "inconclusive" });
	assert.throws(() => validateBatch(batch(ready)), /verdict/);
	const unresolved = { ...ready, evaluation: { ...ready.evaluation, outcome: "inconclusive" } };
	assert.equal(nextAssignments(batch(unresolved))[0].task, "decide");
	assert.throws(() => validateBatch(batch({ ...unresolved, decision })), /passing independent/);
	save("evaluation.json", {
		...replay,
		outcome: "inconclusive",
		results: [{ ...hit, after: false, observed: [] }, control],
	});
	assert.throws(() => validateBatch(batch(unresolved)), /misses need next steps/);
	save("private.json", {});
	assert.throws(() => validateBatch(batch(ready)), /Frozen manifest has changed/);
});

test("evidence must come from a real alternative, with a control, on each channel", (t) => {
	const { ready, save, replay, cases, results, report, development, snapshot } = setup(t);
	const second = { ...development.rows[0], signature: "a".repeat(64), pattern: "second version" };
	const rows = [...development.rows, second];
	save("comparison.json", {
		...development,
		rows,
		comparison: compare([entry.id], snapshot, rows),
	});
	const verify = (frozen: unknown[], scores: unknown[], reason: RegExp, declared = claims) => {
		const holdout = { ...ready.holdout };
		save("private.json", {
			id: ready.id,
			evaluator: ready.evaluator,
			scope: ready.scope,
			claims: declared,
			baselineRevision: holdout.baselineRevision,
			cases: frozen,
		});
		holdout.digest = artifactDigest(holdout.manifest);
		save("evaluation.json", { ...replay, manifestDigest: holdout.digest, results: scores });
		save("review.json", {
			...report,
			claims: declared,
			comparisonDigest: artifactDigest(ready.draft.comparison),
			claimEvidence: declared.map((claim, i) => ({
				...claim,
				positive: (i ? second : rows[0]).signature,
				control: rows[1].signature,
			})),
		});
		assert.throws(
			() =>
				checkEvaluation(
					{ ...ready, claims: declared },
					holdout,
					ready.draft,
					checkDraft(ready.id, ready.draft),
					ready.evaluation,
				),
			reason,
		);
	};
	const [hit, control] = cases;
	verify([{ ...hit, origin: "simulation" }, control], results, /No original/);
	verify([{ ...hit, kind: "derived", parent: control.signature }, control], results, /No original/);
	verify([{ ...hit, kind: "derived" }, control], results, /lineage/);
	verify([hit, { ...control, channel: "runtime" }], results, /outside the frozen/);
	verify([hit, { ...control, origin: "simulation" }], results, /Missing independent controls/);
	verify(
		[hit, { ...control, kind: "derived", parent: hit.signature }],
		results,
		/Missing independent controls/,
	);
	verify(
		[hit, { ...control, signature: "d".repeat(64) }],
		[results[0], { ...results[1], signature: "d".repeat(64) }],
		/overlap/,
	);
	const more = { ...hit, variant: "v2 mount", signature: "f".repeat(64) };
	const both = [...claims, { variant: more.variant, channel: more.channel }];
	verify(
		[...cases, more],
		[...results, { ...results[0], signature: more.signature, after: false }],
		/Unexercised/,
		both,
	);
	verify(
		[...cases, { ...more, variant: hit.variant }],
		[...results, { ...results[0], signature: more.signature, after: false }],
		/misses need next steps/,
	);
	verify(
		[...cases, more],
		[...results, { signature: more.signature, excluded: "duplicate" }],
		/Unexercised/,
		both,
	);
	verify(
		[...cases, { ...more, variant: hit.variant }],
		[
			...results,
			{
				...results[0],
				signature: more.signature,
				before: true,
				beforeObserved: ["dom"],
				after: false,
			},
		],
		/regression/,
	);
	verify(
		[...cases, { ...more, variant: hit.variant }],
		[...results, { ...results[0], signature: more.signature, before: true }],
		/baseline positive hit/,
	);
	verify(
		[...cases, { ...more, variant: hit.variant }],
		[
			...results,
			{
				...results[0],
				signature: more.signature,
				before: true,
				beforeObserved: ["dom"],
				observed: ["runtime"],
				next: "Recheck the missing declaration",
			},
		],
		/regression/,
	);
	verify(
		cases,
		[...results.slice(0, 1), { ...results[1], signature: "f".repeat(64) }],
		/Frozen signature/,
	);
});

test("decision counts never pool direct recoveries or controls with replays", (t) => {
	const { ready, save, replay, cases, results } = setup(t);
	const { holdout } = ready;
	const frozen = JSON.parse(readFileSync(holdout.manifest, "utf8"));
	const extra = [2, 3, 4, 5].map((n) => ({
		...cases[n % 2],
		signature: String(n).repeat(64),
		...(n < 4 ? { kind: "derived", parent: cases[n % 2].signature } : { origin: "simulation" }),
	}));
	save("private.json", { ...frozen, cases: [...cases, ...extra] });
	holdout.digest = artifactDigest(holdout.manifest);
	save("evaluation.json", {
		...replay,
		manifestDigest: holdout.digest,
		results: [
			{ ...results[0], before: true, beforeObserved: ["dom"] },
			results[1],
			...extra.map(({ signature }, i) => ({ ...results[i % 2], signature })),
		],
	});
	const [assignment] = nextAssignments(batch(ready));
	assert.equal(assignment.task, "decide");
	const evidence = assignment.evidence!;
	for (const group of [evidence.original, evidence.derived, evidence.simulation]) {
		assert.equal(group.tested, 1);
		assert.equal(group.hits, 1);
		assert.equal(group.controls, 1);
	}
	assert.equal(evidence.original.recovered, 0);
	assert.equal(evidence.original.channelRecovered, 0);
	assert.equal(evidence.derived.channelRecovered, 1);
	assert.equal(evidence.derived.recovered, 1);
	assert.equal(evidence.simulation.recovered, 1);
	assert.deepEqual(evidence.originalByClaim, [{ ...claims[0], ...evidence.original }]);
});

test("reconcile the actual fixtures, development outcomes and reviewed report", (t) => {
	const { ready, development, snapshot, receipt, save, report } = setup(t);
	save("fixtures.json", { ...receipt, positive: 2 });
	assert.throws(() => validateBatch(batch(ready)), /Fixture counts/);
	save("fixtures.json", { ...receipt, plan: "0".repeat(16) });
	assert.throws(() => validateBatch(batch(ready)), /Fixture receipt/);
	save("fixtures.json", receipt);
	save("comparison.json", { ...development, comparison: undefined });
	assert.throws(() => validateBatch(batch(ready)), /Stale comparison/);
	const replace = (rows: typeof development.rows) => {
		save("comparison.json", {
			...development,
			rows,
			comparison: compare([ready.id], snapshot, rows),
		});
	};
	const [positive, control] = development.rows;
	const missing = { ...positive, signature: "b".repeat(64), matched: false, decision: null };
	replace([...development.rows, missing]);
	assert.throws(() => validateBatch(batch(ready)), /Review verdict/);
	const updateReview = () =>
		save("review.json", {
			...report,
			comparisonDigest: artifactDigest(ready.draft.comparison),
			gaps: [
				{ signature: missing.signature, reason: "Hidden state", next: "Compare a second release" },
			],
		});
	save("review.json", { ...report, comparisonDigest: artifactDigest(ready.draft.comparison) });
	assert.throws(() => validateBatch(batch(ready)), /Unreviewed development misses/);
	save("review.json", {
		...report,
		comparisonDigest: artifactDigest(ready.draft.comparison),
		outcome: "revise",
		claimEvidence: [],
	});
	assert.throws(
		() =>
			validateBatch(
				batch({
					...ready,
					review: { ...ready.review, outcome: "revise" },
					evaluation: undefined,
				}),
			),
		/Unreviewed development misses/,
	);
	updateReview();
	validateBatch(batch(ready));
	replace([
		...development.rows,
		missing,
		{ ...control, signature: "e".repeat(64), matched: true, decision: technology("probable") },
	]);
	updateReview();
	assert.throws(() => validateBatch(batch(ready)), /Development control hit/);
	replace([{ ...positive, matched: false, decision: null }, control]);
	save("review.json", {
		...report,
		comparisonDigest: artifactDigest(ready.draft.comparison),
		gaps: [{ signature: positive.signature, reason: "lost", next: "restore" }],
	});
	assert.throws(() => validateBatch(batch(ready)), /Development regression/);
});

test("review binds the scope, claimed variants and original development snapshot", (t) => {
	const { ready, report, save, development } = setup(t);
	save("review.json", { ...report, scope: "Browser widget v2" });
	assert.throws(() => validateBatch(batch(ready)), /review scope/);
	save("review.json", { ...report, claims: [{ ...claims[0], variant: "v2" }] });
	assert.throws(() => validateBatch(batch(ready)), /review claims/);
	save("review.json", report);
	save("freeze.json", freeze([ready.id], { version: "replacement", rows: development.rows }));
	assert.throws(() => validateBatch(batch(ready)), /Stale comparison/);
});

test("a different channel cannot be inferred from a successful combined match", (t) => {
	const { ready, report, save, development } = setup(t);
	save("comparison.json", {
		...development,
		rows: development.rows.map((r) => ({ ...r, documentSignals: [], runtimeSignals: r.signals })),
	});
	save("review.json", { ...report, comparisonDigest: artifactDigest(ready.draft.comparison) });
	assert.throws(() => validateBatch(batch(ready)), /No target development activation/);
});

test("a request claim needs a contributing signal and a control with an actual request", (t) => {
	const { ready, report, save } = setup(t);
	const claims = [{ variant: "removed script", channel: "timing" }];
	const evidence = checkDraft(entry.id, ready.draft);
	evidence.target.checks = [
		...evidence.target.checks,
		{ key: "asset", tag: "request", reason: "A script request", hosts: ["cdn.example.org"] },
	];
	const [hit, neighbor] = evidence.development.rows;
	hit.timingSignals = ["asset"];
	hit.requestCount = 1;
	hit.observations!.push({
		type: "page",
		key: "asset",
		specificity: "supporting",
		reason: "Shared CDN",
	});
	neighbor.environment = "response headers";
	neighbor.requestCount = 0;
	const review = () => {
		save("comparison.json", evidence.development);
		save("review.json", {
			...report,
			claims,
			claimEvidence: [{ ...report.claimEvidence[0], ...claims[0] }],
			comparisonDigest: artifactDigest(ready.draft.comparison),
		});
		checkReview({ ...entry, claims }, ready.draft, evidence, ready.review);
	};
	assert.throws(review, /No target development activation/);
	hit.observations!.push({
		type: "combination",
		allOf: ["exampleWidget", "asset"],
		specificity: "distinctive",
	});
	assert.throws(review, /applicable development control/);
	neighbor.requestCount = 1;
	review();
});

test("a runtime review distinguishes an isolated result from an assigned combination", (t) => {
	const { ready, report, save } = setup(t);
	const evidence = checkDraft(entry.id, ready.draft);
	evidence.target.checks = [
		{ key: "shopifySection", selector: ".shopify-section", reason: "Theme section" },
		{ key: "shopifyGlobal", runtime: { global: "Shopify" }, reason: "Namespace" },
	];
	const [hit, neighbor] = evidence.development.rows;
	const initial = score(
		{
			id: "shopify",
			html: "",
			expected: true,
			pattern: "theme",
			source: "test",
		},
		catalog,
	);
	const { views } = renderedEvidence(
		"Shopify",
		catalog.rules,
		initial,
		{
			document: { shopifySection: true },
			runtime: { shopifyGlobal: true },
			timing: {},
			serverTiming: {},
		},
		null,
	);
	Object.assign(hit, views.page, {
		views,
		environment: "chromium",
		documentSignals: ["shopifySection"],
		runtimeSignals: ["shopifyGlobal"],
	});
	neighbor.environment = "chromium";
	const claim = { channel: "runtime", variant: "Shopify theme" };
	const review = (runtimePartner?: "dom" | "resources") => {
		const claims = [runtimePartner ? { ...claim, runtimePartner } : claim];
		save("comparison.json", evidence.development);
		save("review.json", {
			...report,
			claims,
			claimEvidence: [{ ...report.claimEvidence[0], ...claim }],
			comparisonDigest: artifactDigest(ready.draft.comparison),
		});
		checkReview({ ...entry, claims }, ready.draft, evidence, ready.review);
	};
	assert.throws(() => review(), /isolated hit/);
	assert.throws(() => review("resources"), /isolated hit/);
	assert.throws(() => review("dom"), /applicable development control/);
	neighbor.views = renderedEvidence(
		"Shopify",
		catalog.rules,
		initial,
		{ document: {}, timing: {}, serverTiming: {}, runtime: {} },
		null,
	).views;
	review("dom");
	hit.views = { ...views, withoutRuntime: views.page };
	assert.throws(() => review("dom"), /isolated hit/);
});

test("an evaluator must separate isolated runtime, necessary combinations and redundant keys", (t) => {
	const { ready, save, cases, replay, results } = setup(t);
	const evidence = checkDraft(entry.id, ready.draft);
	const claim = { channel: "runtime", variant: "Live app" };
	const verify = (extra: object, runtimePartner?: "dom" | "timing", anotherHit = false) => {
		const claims = [runtimePartner ? { ...claim, runtimePartner } : claim];
		const scope = { ...entry, claims };
		const frozen = cases.map((row) => ({ ...row, ...claim }));
		const signature = "2".repeat(64);
		if (anotherHit) frozen.push({ ...frozen[0], signature });
		const manifest = save("private.json", {
			id: entry.id,
			evaluator: entry.evaluator,
			scope: entry.scope,
			claims,
			baselineRevision: ready.holdout.baselineRevision,
			cases: frozen,
		});
		const holdout = { ...ready.holdout, digest: artifactDigest(manifest) };
		save("evaluation.json", {
			...replay,
			manifestDigest: holdout.digest,
			results: [
				{ ...results[0], observed: ["dom", "runtime"], ...extra },
				{ ...results[1], runtimeOnly: false, withoutRuntime: false },
				...(anotherHit
					? [
							{
								...results[0],
								signature,
								observed: ["runtime"],
								runtimeOnly: true,
								withoutRuntime: false,
							},
						]
					: []),
			],
		});
		return checkEvaluation(scope, holdout, ready.draft, evidence, ready.evaluation);
	};
	assert.throws(() => verify({}), /isolated runtime/);
	const joint = { runtimeOnly: false, withoutRuntime: false };
	assert.throws(() => verify(joint), /No original/);
	assert.throws(() => verify(joint, "timing"), /No original/);
	assert.throws(() => verify({ ...joint, withoutRuntime: true }, "dom"), /No original/);
	assert.equal(verify(joint, "dom").original.hits, 1);
	assert.equal(verify({ runtimeOnly: true, withoutRuntime: true }).original.hits, 1);
	const earlier = {
		...joint,
		before: true,
		beforeObserved: ["dom", "runtime"],
		beforeWithoutRuntime: false,
	};
	assert.throws(() => verify(earlier, "dom"), /previous isolated/);
	assert.throws(() => verify({ ...earlier, beforeRuntimeOnly: true }, "dom"), /regression/);
	const unchanged = {
		...earlier,
		beforeRuntimeOnly: false,
		next: "Find a standalone runtime signal",
	};
	const mixed = verify(unchanged, undefined, true).original;
	assert.deepEqual([mixed.hits, mixed.missed, mixed.regressions], [1, 1, 0]);
	assert.throws(() => verify({ ...unchanged, withoutRuntime: true }, "dom", true), /regression/);
	assert.throws(
		() =>
			verify(
				{
					...earlier,
					beforeRuntimeOnly: true,
					beforeWithoutRuntime: true,
					runtimeOnly: true,
					observed: ["runtime"],
				},
				"dom",
			),
		/regression/,
	);
	const repeated = {
		...unchanged,
		observed: ["dom"],
		redundant: ["runtime"],
		withoutRuntime: true,
	};
	assert.throws(() => verify(repeated, "dom"), /No original/);
	assert.equal(verify(repeated, "dom", true).original.regressions, 0);
	assert.throws(() => verify({ ...repeated, beforeRuntimeOnly: true }, "dom", true), /regression/);
});

test("review cannot count a different winning variant on the same channel", (t) => {
	const { ready, report, save, development, snapshot } = setup(t);
	const missed = {
		...development.rows[0],
		pattern: "silent cart form",
		matched: false,
		signature: "a".repeat(64),
		decision: null,
		documentSignals: [],
		signals: [],
	};
	const rows = [...development.rows, missed];
	save("comparison.json", {
		...development,
		rows,
		comparison: compare([entry.id], snapshot, rows),
	});
	const update = (claimEvidence: typeof report.claimEvidence) =>
		save("review.json", {
			...report,
			comparisonDigest: artifactDigest(ready.draft.comparison),
			gaps: [
				{
					signature: missed.signature,
					reason: "Indistinguishable",
					next: "Compare separate server builds",
				},
			],
			claimEvidence,
		});
	const [proof] = report.claimEvidence;
	update([]);
	assert.throws(() => validateBatch(batch(ready)), /identify evidence for every claim/);
	update([{ ...proof, positive: missed.signature }]);
	assert.throws(() => validateBatch(batch(ready)), /No target development activation/);
	update([{ ...proof, control: proof.positive }]);
	assert.throws(() => validateBatch(batch(ready)), /applicable development control/);
	update([{ ...proof, variant: "simulated global" }]);
	assert.throws(() => validateBatch(batch(ready)), /identify evidence for every claim/);
});

test("integrated deferrals preserve existing coverage and exclude new supported entries", (t) => {
	const { root, ready } = setup(t);
	const catalog = join(root, "catalog");
	const integrated = join(catalog, "e", entry.id);
	const [deferred] = integrationReceipt(
		batch({ ...entry, decision: { outcome: "research", reason: "Collect a host-only control" } }),
		catalog,
	);
	assert.deepEqual(deferred.claims, claims);
	assert.equal(deferred.installedRevision, null);
	const declined = {
		...ready,
		decision: { outcome: "decline", reason: "needs stronger separation" },
	};
	validateBatch(batch(declined), catalog);
	cpSync(ready.draft.directory, integrated, { recursive: true });
	assert.throws(() => validateBatch(batch(declined), catalog), /deferred new/);
	const coverage = { ...declined, kind: "coverage", original: ready.draft.revision };
	validateBatch(batch(coverage), catalog);
	assert.throws(
		() => validateBatch(batch({ ...coverage, original: undefined })),
		/original entry digest/,
	);
	writeFileSync(join(integrated, "notes.md"), "Original notes");
	assert.throws(() => validateBatch(batch(coverage), catalog), /deferred coverage/);
});

test("a draft cannot reuse the installed scanner after deleting JavaScript sources", (t) => {
	const { root } = setup(t);
	const draft = join(root, "ajv");
	cpSync("catalog/technologies/a/ajv", draft, { recursive: true });
	const receipt = JSON.parse(readFileSync("dist/development/scanner.json", "utf8"));
	assert.equal(checkScanner(receipt.assets, draft), scannerSource(draft));
	assert.throws(() => checkScanner("0".repeat(64), draft), /Different scanner assets/);
	writeFileSync(join(draft, "javascript", "references.js"), "");
	assert.throws(() => checkScanner(receipt.assets, draft), /Draft differs/);
	rmSync(join(draft, "javascript"), { recursive: true });
	assert.throws(() => checkScanner(receipt.assets, draft), /Draft differs/);
});

test("existing browser and JS cases must be frozen before authoring", (t) => {
	const { ready, save, development } = setup(t);
	const coverageEntry = { ...ready, kind: "coverage", original: ready.draft.revision };
	assert.throws(
		() => validateBatch(batch({ ...coverageEntry, original: "b".repeat(64) })),
		/differs from the original/,
	);
	for (const key of ["skippedBrowser", "skippedBundles"]) {
		const coverage = { gaps: { ...development.coverage.gaps, [key]: [entry.id] } };
		const baseline = freeze([entry.id], { ...development, version: "prior", coverage });
		save("freeze.json", baseline);
		save("comparison.json", {
			...development,
			comparison: compare([entry.id], baseline, development.rows),
		});
		assert.throws(() => validateBatch(batch(coverageEntry)), /Baseline omitted/);
	}
});
test("diversity is checked per claim and role before releasing a draft", (t) => {
	const { ready, save, cases } = setup(t);
	const { holdout } = ready;
	const manifest = JSON.parse(readFileSync(holdout.manifest, "utf8"));
	const declared = [{ ...claims[0], diversity: "both" }];
	const assignment = { ...entry, claims: declared, artwork, holdout };
	const route = (rows: unknown[]) => {
		save("private.json", { ...manifest, claims: declared, cases: rows });
		holdout.digest = artifactDigest(holdout.manifest);
		return nextAssignments(batch(assignment));
	};
	const [hit, control] = cases.map((row) => ({ ...row, mechanism: "private path" }));
	const alternate = { ...hit, signature: "2".repeat(64), mechanism: "alternate" };
	const competitor = { ...control, signature: "3".repeat(64), mechanism: "competitor" };
	const pending = route([
		hit,
		control,
		{ ...alternate, mechanism: " Private PATH " },
		{ ...competitor, origin: "simulation" },
	]);
	assert.equal(pending[0].task, "freeze-holdout");
	assert.deepEqual(pending[0].missing, [
		{ ...declared[0], missing: ["distinct positive", "distinct control"] },
	]);
	assert.throws(
		() => validateBatch(batch({ ...assignment, draft: ready.draft })),
		/incomplete independent freeze/,
	);
	const [overlap] = route([
		hit,
		control,
		{ ...alternate, knownOverlap: "same as development" },
		competitor,
	]);
	assert.equal(overlap.task, "freeze-holdout");
	assert.deepEqual(overlap.missing, [{ ...declared[0], missing: ["distinct positive"] }]);
	const author = route([hit, control, alternate, competitor]);
	assert.equal(author[0].task, "author");
	assert(!JSON.stringify(author).includes("private path"));
});

test("known overlaps cannot supply an original or be silently scored", (t) => {
	const { ready, save, cases, replay } = setup(t);
	const { holdout } = ready;
	const manifest = JSON.parse(readFileSync(holdout.manifest, "utf8"));
	const overlap = { ...cases[0], knownOverlap: "prior developer example" };
	save("private.json", { ...manifest, cases: [overlap, cases[1]] });
	holdout.digest = artifactDigest(holdout.manifest);
	assert.throws(() => validateBatch(batch(ready)), /incomplete independent freeze/);
	const extra = { ...cases[0], signature: "2".repeat(64) };
	save("private.json", { ...manifest, cases: [overlap, cases[1], extra] });
	holdout.digest = artifactDigest(holdout.manifest);
	const results = [...replay.results, { ...replay.results[0], signature: extra.signature }];
	save("evaluation.json", { ...replay, manifestDigest: holdout.digest, results });
	assert.throws(() => validateBatch(batch(ready)), /Known overlap/);
	save("evaluation.json", {
		...replay,
		manifestDigest: holdout.digest,
		results: [
			{ signature: overlap.signature, excluded: overlap.knownOverlap },
			...results.slice(1),
		],
	});
	validateBatch(batch(ready));
});

test("a new channel can contribute to an existing page hit", (t) => {
	const { ready, save, replay, results } = setup(t);
	const compare = (beforeObserved: string[]) => {
		save("evaluation.json", {
			...replay,
			results: [{ ...results[0], before: true, beforeObserved }, results[1]],
		});
		const [assignment] = nextAssignments(batch(ready));
		assert.equal(assignment.task, "decide");
		return assignment.evidence!.originalByClaim[0];
	};
	assert.throws(() => compare([]), /baseline positive hit/);
	const row = compare(["resources"]);
	assert.equal(row.channelRecovered, 1);
	assert.equal(row.recovered, 0);
	assert.equal(compare(["resources", "dom"]).channelRecovered, 0);
});

import { completeFreeze, handoff } from "../tools/catalog/submission.mts";

test("author baselines reject partial coverage before releasing the snapshot", (t) => {
	const { snapshot, ready } = setup(t);
	completeFreeze(snapshot, ready.draft.revision);
	for (const key of ["skippedBrowser", "skippedBundles"]) {
		assert.throws(
			() => completeFreeze({ ...snapshot, [key]: [entry.id] }, ready.draft.revision),
			/Incomplete baseline/,
		);
	}
	assert.throws(() => completeFreeze(snapshot, "wrong"), /original draft/);
});

test("eligible applications can share one mechanism and clear a former collision", (t) => {
	const { ready, save, replay, cases, results } = setup(t);
	const { holdout } = ready;
	const initial = JSON.parse(readFileSync(holdout.manifest, "utf8"));
	const extra = "7".repeat(64);
	save("private.json", {
		...initial,
		cases: [
			{ ...cases[0], mechanism: "same", applicationId: "a" },
			cases[1],
			{ ...cases[0], mechanism: "same", applicationId: "b", signature: extra },
		],
	});
	holdout.digest = artifactDigest(holdout.manifest);
	save("evaluation.json", {
		...replay,
		manifestDigest: holdout.digest,
		results: [results[0], { ...results[1], before: true }, { ...results[0], signature: extra }],
	});
	const metrics = validateBatch(batch(ready)).metrics.get(entry.id)!;
	assert.equal(metrics.original.clearedCollisions, 1);
	assert.deepEqual(metrics.positiveDiversity, [{ ...claims[0], applications: 2, mechanisms: 1 }]);
});

test("experimental revisions preserve inconclusive verdicts and require unchanged production artifacts", (t) => {
	const { root, ready, save, replay } = setup(t, true);
	const baselineRoot = join(root, "prior"),
		current = join(root, "current");
	const catalog = join(current, "catalog/technologies");
	for (const tree of [baselineRoot, current]) {
		cpSync(ready.draft.directory, join(tree, "catalog/technologies/e", entry.id), {
			recursive: true,
		});
		for (const file of [
			"packages/technologies/dist/production.mjs",
			"dist/assets/engine.wasm",
			"dist/assets/catalog.bin",
			"dist/assets/signals.json",
		]) {
			const dest = join(tree, file);
			mkdirSync(join(dest, ".."), { recursive: true });
			writeFileSync(dest, "unchanged");
		}
	}
	save("evaluation.json", { ...replay, outcome: "inconclusive" });
	const trial = {
		...ready,
		kind: "coverage",
		original: ready.draft.revision,
		evaluation: { ...ready.evaluation, outcome: "inconclusive" },
		decision: { outcome: "experimental", baselineRoot, reason: "More cases needed" },
	};
	assert.equal(integrationReceipt(batch(trial), catalog)[0].evaluation, "inconclusive");
	assert.throws(() => validateBatch(batch({ ...trial, decision })), /passing independent/);
	assert.throws(
		() => validateBatch(batch({ ...trial, evaluation: undefined })),
		/independent evaluation/,
	);
	writeFileSync(join(current, "dist/assets/catalog.bin"), "changed");
	assert.throws(() => integrationReceipt(batch(trial), catalog), /production artifact changed/);
	writeFileSync(join(catalog, "e", entry.id, "notes.md"), "changed");
	assert.throws(() => integrationReceipt(batch(trial), catalog), /installed experimental/);
});

test("trusted author handoffs publish complete receipts and protect earlier runs", (t) => {
	const { root, ready } = setup(t);
	const draft = ready.draft.directory,
		work = join(root, "receipts");
	assert.throws(() => handoff("prepare", draft, join(draft, "receipts")), /outside/);
	const baseline = handoff("prepare", draft, work);
	assert("cases" in baseline);
	assert.equal(baseline.cases, 2);
	assert.throws(() => handoff("prepare", draft, work), /already exists/);
	writeFileSync(join(draft, "notes.md"), "Investigated the closest control.");
	const packet = handoff("submit", draft, work);
	assert("draft" in packet);
	assert.equal(packet.original, ready.draft.revision);
	assert.equal(packet.draft.revision, artifactDigest(draft));
	assert.equal(packet.comparisonDigest, artifactDigest(packet.draft.comparison));
	assert.throws(() => handoff("submit", draft, work), /already exists/);
});
