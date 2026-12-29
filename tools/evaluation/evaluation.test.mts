import { emptyScan } from "../../tests/fixtures.mts";
import { observed, technology } from "@fox-dive/engine/decision";
import { test } from "vitest";
import assert from "node:assert/strict";
import { ReplayDocument, score, summary, signature } from "./score.mts";
import { compile } from "../catalog/compile.mts";
const config = compile([
	{
		id: "example",
		name: "Example",
		layers: ["client"],
		functions: ["ui"],
		review: true,
		checks: [
			{ key: "appRoot", selector: "main", reason: "root", specificity: "supporting" },
			{
				key: "requestExample",
				hosts: ["example.org"],
				tag: "request",
				path: "/sdk",
				reason: "sdk",
				specificity: "identifying",
			},
		],
	},
]);
const row = {
	id: "example",
	pattern: "load",
	source: "synthetic",
	html: "<main></main>",
	expected: true,
};
const requests = [{ name: "https://example.org/sdk", initiatorType: "script" }];

test("separate weak evidence, strong matches and collisions", () => {
	const weak = score(row, config);
	const hit = score({ ...row, requests }, config);
	const collision = score({ ...row, requests, expected: false }, config);
	assert.equal(weak.issue, "weak evidence");
	assert.equal(hit.decision?.confidence, "confirmed");
	assert.equal(collision.issue, "collision");
	const s = summary([weak, hit, collision]);
	assert.equal(s.recall, 0.5);
	assert.equal(s.falsePositives, 1);
	assert.equal(s.wrongConfirmed, 1);
	assert(s.lower95 !== null && s.lower95 < 0.5);
	assert.equal(summary([]).lower95, null);
});

test("empty fixtures retain skeleton selectors without leaking timing or pruning real markup", () => {
	const compiled = {
		...config,
		plan: { ...config.plan, selectors: { ...config.plan.selectors, skeleton: "body:empty" } },
	};
	const blank = { ...row, html: "" };
	const timed = score({ ...blank, requests }, compiled);
	assert.deepEqual(timed.documentSignals, ["skeleton"]);
	assert(timed.timingSignals.includes("requestExample"));
	assert.deepEqual(score(blank, compiled).documentSignals, ["skeleton"]);
	assert.deepEqual(score(row, compiled).documentSignals, ["appRoot"]);
	assert.deepEqual(score(blank, config).documentSignals, []);
});

test("batched discovery agrees with fresh documents across fixture boundaries", () => {
	using batch = new ReplayDocument();
	const compiled = {
		...config,
		plan: {
			...config.plan,
			selectors: {
				...config.plan.selectors,
				...Object.fromEntries(Array.from({ length: 200 }, (_, i) => ["probe" + i, ".probe" + i])),
				targeted: ":target",
				blank: "body:empty",
				late: "#app",
			},
		},
	};
	for (const input of [
		{
			...row,
			html: '<base href="https://example.org/"><main id="app"><style>.demo{color:red}</style>',
			requests,
		},
		{ ...row, html: "" },
		{ ...row, html: '<main id="app">', documentUrl: "https://example.org/#app" },
		{ ...row, html: '<!doctype html><div id="app" class="probe99"></div>' },
		row,
	]) {
		const fresh = score(input, compiled);
		assert.deepEqual({ ...score(input, compiled, undefined, batch), ms: fresh.ms }, fresh);
	}
});

test("a renamed pattern does not change the example identity", () => {
	assert.equal(signature(row), signature({ ...row, pattern: "different", expected: false }));
	assert.notEqual(signature(row), signature({ ...row, requests }));
	assert.throws(() => score({ ...row, js: "void 0" }, config));
	// @ts-expect-error Exercise runtime rejection of a non-boolean label.
	assert.throws(() => score({ ...row, expected: 1 }, config));
});

import { readFileSync } from "node:fs";
import { regressionErrors } from "./report.mts";
import { plan, rules, technologies, layers, functions } from "@fox-dive/technologies/generated";

import { engine } from "@fox-dive/parser";

test("the coverage audit requires catalog cases even when another fixture supplied the result", () => {
	const positive = { ...row, requests };
	const hit = score(positive, config);
	const miss = score(row, config);
	const negative = { ...row, expected: false };
	assert.deepEqual(
		regressionErrors([{ ...positive, pattern: "alias" }, negative], [hit, miss]),
		[],
	);
	assert.deepEqual(regressionErrors([row, { ...positive, expected: false }], [miss, hit]), [
		"Catalog regression example load",
		"Catalog regression example load",
	]);
	assert.deepEqual(regressionErrors([positive], [miss]), ["Missing catalog case example load"]);
});

test("raw script scoring rejects empty scripts and recognizes the Zustand regression", async () => {
	const scan = await engine(
		readFileSync("dist/development/engine.wasm"),
		readFileSync("dist/development/catalog.bin"),
		JSON.parse(readFileSync("dist/development/signals.json", "utf8")),
	);
	assert.throws(
		() => score({ ...row, html: undefined, js: "  " }, config, scan),
		/Empty JavaScript/,
	);
	const raw = JSON.parse(
		readFileSync("tools/evaluation/fixtures/development/observations.json", "utf8"),
	).find((input: { id: string; js?: string }) => input.id === "zustand" && input.js);
	assert.equal(score(raw, { plan, rules, technologies, layers, functions }, scan).matched, true);
});

import { matrix, freeze, compare, channelEvidence } from "./research.mts";

test("a firing check can overlap controls without a target match", () => {
	const a = score(row, config),
		b = score({ ...row, requests, expected: false }, config);
	const m = matrix(
		{
			id: "example",
			name: "Example",
			layers: ["client"],
			functions: ["ui"],
			checks: [
				{ selector: "main", key: "appRoot", reason: "root" },
				{ hosts: ["example.org"], tag: "request", key: "requestExample", reason: "request" },
			],
		},
		[a, b],
		{ css: { status: "unavailable", reason: "No CSS" } },
	);
	assert.equal(m.dom.positive, 1);
	assert.equal(m.dom.controls, 1);
	assert.equal(m.timing.controls, 1);
	assert.equal(m.resources.controls, 0);
	assert.equal(m.css.status, "unavailable");
	assert.equal(m.runtime.status, "untested");
});

test("only direct findings and satisfied strong combinations establish page channels", () => {
	const html = '<script src="https://cdn.shopify.com/pkg.js"></script>';
	const check = (markup: string) =>
		score(
			{ ...row, id: "shopify", html: html + markup },
			{ plan, rules, technologies, layers, functions },
		);
	const incidental = check('<meta name="shopify-digital-wallet" content="abc">');
	assert(incidental.documentSignals.includes("shopifyCDN"));
	assert.deepEqual(incidental.contributors, ["dom"]);
	assert.deepEqual(check('<div class="shopify-section"></div>').contributors, ["dom", "resources"]);
	assert.deepEqual(check("").contributors, []);
});

test("an unchanged response cannot hide a lost static DOM finding", () => {
	const sample = {
		...row,
		id: "next-js",
		html: '<script id="__NEXT_DATA__" type="application/json">{}</script>',
		responseHeaders: { "x-powered-by": "Next.js" },
	};
	const full = { plan, rules, technologies, layers, functions };
	const before = score(sample, full);
	const narrow = structuredClone(full);
	narrow.plan.selectors.nextData += "[defer]";
	const after = score(sample, narrow);
	assert.deepEqual(before.contributors, ["dom", "responseHeaders"]);
	assert.deepEqual(after.contributors, ["responseHeaders"]);
	const ids = [sample.id];
	const result = compare(ids, freeze(ids, { version: "original", rows: [before] }), [after]);
	assert.equal(result.changes[0].outcome, "retained");
	assert.deepEqual(result.viewRegressions, [
		{ id: sample.id, pattern: row.pattern, view: "contributor.dom", before: true, after: false },
	]);
});

test("fixed outcomes include control regressions and exclude added cases", () => {
	const ids = ["example"];
	const a = score(row, config),
		b = score({ ...row, requests, expected: false }, config);
	const baseline = freeze(ids, {
		version: "test",
		rows: [a, { ...b, matched: false, decision: null }],
	});
	const extra = score({ ...row, html: "<article/>" }, config);
	const current = [b, extra, { ...a, matched: true, decision: technology("probable") }];
	assert.throws(() => compare(ids, { ...baseline, format: 1 }, current), /Unsupported snapshot/);
	const result = compare(ids, baseline, current);
	assert.deepEqual(
		result.changes.map((x) => x.outcome),
		["recovered", "regression"],
	);
	assert.equal(result.fixed.falsePositives, 1);
	assert.equal(result.added.positives, 1);
	assert.equal(result.newFailures.length, 1);
	assert.throws(() => compare(ids, baseline, [b, extra]), /Missing/);
	assert.throws(() => compare(ids, baseline, [a, { ...b, expected: true }]), /Relabeled/);
	assert.throws(() => compare(ids, { ...baseline, rows: [] }, current), /edited/);
});

test("bundle diagnostics distinguish an abstention from no votes without promoting it", () => {
	const input = { ...row, html: undefined, js: "example()" };
	const absent = score(input, config, () => emptyScan);
	const partial = score(input, config, (_, vote) => {
		vote!("Example", "variant", 1, 0);
		vote!("runtime:dependency", "first", 1);
		vote!("runtime:dependency", "second", 1);
		return emptyScan;
	});
	assert.deepEqual(absent.qualifications, []);
	assert.equal(partial.matched, false);
	assert.equal(partial.issue, absent.issue);
	assert.equal(partial.signature, absent.signature);
	assert.equal(partial.targetName, "Example");
	assert.deepEqual(partial.qualifications?.[0].base, { matched: 1, required: 2 });
	assert.deepEqual(partial.decisions, [
		{
			name: "dependency",
			scope: "runtime",
			confidence: "confirmed",
			disposition: "reported",
		},
	]);
});

import { analyzeScript, outcome } from "./score.mts";
import { renderedEvidence } from "./observe.mts";

test("a repeated Remix context cannot stand in for a working runtime pair", () => {
	const initial = score(row, config);
	function render(document: Record<string, boolean>, runtime: Record<string, boolean>) {
		const { views, hits } = renderedEvidence(
			"Remix",
			rules,
			initial,
			{ document, timing: {}, serverTiming: {}, runtime },
			null,
		);
		const rendered = {
			...initial,
			id: "remix",
			...outcome("Remix", hits),
			views,
			environment: "chromium",
			documentSignals: Object.keys(document),
			runtimeSignals: Object.keys(runtime),
		};
		return { ...rendered, ...channelEvidence(rendered, technologies.Remix.observability.page) };
	}
	function check(document: Record<string, boolean>, runtime: Record<string, boolean>) {
		const { contributors, views } = render(document, runtime);
		return { contributors, alone: views.runtime.matched, without: views.withoutRuntime.matched };
	}
	const pair = { context: true, routes: true };
	assert.deepEqual(check(pair, { context: true }), {
		contributors: ["dom"],
		alone: false,
		without: true,
	});
	assert.deepEqual(check({}, pair), {
		contributors: ["runtime"],
		alone: true,
		without: false,
	});
	assert.deepEqual(check(pair, pair), {
		contributors: ["dom", "runtime"],
		alone: true,
		without: true,
	});
	assert.deepEqual(check({ context: true }, { routes: true }), {
		contributors: ["dom", "runtime"],
		alone: false,
		without: false,
	});
	const ids = ["remix"];
	const snapshot = freeze(ids, {
		version: "original",
		rows: [render({ context: true }, { routes: true })],
	});
	for (const next of [render(pair, { routes: true }), render({ context: true }, pair)]) {
		assert.equal(next.redundant?.length, 1);
		assert.deepEqual(compare(ids, snapshot, [next]).viewRegressions, []);
	}
	assert.equal(
		compare(ids, snapshot, [render(pair, {})]).viewRegressions[0].view,
		"contributor.runtime",
	);
});

test("one rendered case can recover from JavaScript without leaking evidence into page views", () => {
	const initial = score(row, config);
	let scans = 0;
	const script = analyzeScript("example()", (_, vote) => {
		scans++;
		for (const name of ["Example", "Companion"]) {
			vote!(name, "first", 1);
			vote!(name, "second", 1);
		}
		return emptyScan;
	});
	const channels = { document: { appRoot: true }, timing: {}, serverTiming: {}, runtime: {} };
	const { views, hits, without } = renderedEvidence(
		"Example",
		config.rules,
		initial,
		channels,
		script,
	);
	assert.equal(scans, 1);
	assert.equal(views.page.matched, false);
	assert.equal(views.javascript?.matched, true);
	assert.deepEqual(
		views.javascript?.observations.map((o) => o.type),
		["fingerprint"],
	);
	const combined = outcome("Example", hits);
	assert.deepEqual(
		combined.observations.map((o) => o.type),
		["fingerprint", "page"],
	);
	assert(combined.decisions.some((d) => d.name === "Companion"));
	assert.equal(without[0].matched, true);
	const evaluated = { ...initial, ...combined, views, environment: "chromium" };
	const entry = {
		id: "example",
		name: "Example",
		layers: ["client"],
		functions: ["ui"],
		checks: [],
	};
	assert.equal(matrix(entry, [evaluated]).javascript.positive, 1);
	const pageOnly = { ...evaluated, views: { ...views, javascript: views.page } };
	assert.equal(matrix(entry, [pageOnly]).javascript.positive, 0);
	const earlier = { ...evaluated, views: { ...views, initial: views.javascript! } };
	const diagnostic = compare(["example"], freeze(["example"], { version: "a", rows: [earlier] }), [
		evaluated,
	]);
	assert.deepEqual(diagnostic.initialChanges, [
		{ id: "example", pattern: row.pattern, before: true, after: false },
	]);
	assert.deepEqual(diagnostic.viewRegressions, []);
	const snapshot = freeze(["example"], { version: "a", rows: [evaluated] });
	const lost = compare(["example"], snapshot, [pageOnly]);
	assert.deepEqual(lost.before, lost.fixed);
	assert.deepEqual(lost.viewRegressions, [
		{ id: "example", pattern: row.pattern, view: "javascript", before: true, after: false },
	]);
	const skipped = compare(["example"], snapshot, [
		{ ...evaluated, views: { ...views, javascript: null } },
	]);
	assert.equal(skipped.viewRegressions[0].after, null);
	const old = freeze(["example"], {
		version: "before views",
		rows: [{ ...evaluated, views: undefined }],
	});
	assert.equal(compare(["example"], old, [pageOnly]).untestedViews.length, 1);
	assert.equal(
		matrix(entry, [pageOnly], { javascript: { status: "untested" } }).javascript.status,
		"scanned",
	);
	assert.equal(
		matrix(entry, [{ ...evaluated, views: { ...views, javascript: null } }]).javascript.status,
		"untested",
	);
	assert.equal(summary([evaluated]).positives, 1);
});

test("shared keys count once, initial markup stays diagnostic and a missing bundle stays distinct", () => {
	const initial = score({ ...row, requests }, config);
	const shared = { requestExample: true };
	const channels = { document: shared, timing: shared, runtime: {}, serverTiming: {} };
	const { views, without, hits } = renderedEvidence(
		"Example",
		config.rules,
		initial,
		channels,
		null,
	);
	assert(views.document.matched && views.timing.matched);
	assert.equal(views.javascript, null);
	assert.equal(hits[0].observations.length, 1);
	assert.deepEqual(without, [{ key: "requestExample", matched: false, decision: null }]);
	const partial = analyzeScript("example()", (_, vote) => {
		vote!("Example", "first", 1);
		return emptyScan;
	});
	const missing = renderedEvidence(
		"Example",
		config.rules,
		initial,
		{ ...channels, document: {}, timing: {} },
		partial,
	);
	assert(missing.views.initial.matched);
	assert.equal(missing.views.javascript?.matched, false);
	assert.deepEqual(missing.hits, []);
});

test("combined replay resolves page prerequisites against script findings and measures redundant keys", () => {
	const initial = score(row, config);
	const script = analyzeScript("dependency()", (_, vote) => {
		vote!("Dependency", "first", 1);
		vote!("Dependency", "second", 1);
		return emptyScan;
	});
	const rules = [
		{
			name: "Example",
			requires: ["Dependency"],
			signals: { marker: "identifying", binding: "distinctive" },
			reasons: { marker: "markup", binding: "API" },
		},
	];
	const channels = {
		document: { marker: true },
		timing: {},
		serverTiming: {},
		runtime: { binding: true },
	};
	const { views, hits, without } = renderedEvidence("Example", rules, initial, channels, script);
	assert.equal(views.page.matched, false);
	assert.equal(views.javascript?.matched, false);
	assert.equal(outcome("Example", hits).decision?.confidence, "confirmed");
	assert.deepEqual(
		without.map((o) => [o.key, o.matched, o.decision?.confidence]),
		[
			["marker", true, "probable"],
			["binding", true, "confirmed"],
		],
	);
});

test("implementation regressions cannot be hidden by an unchanged technology score", () => {
	const ids = ["example"];
	const markup = { ...score(row, config), decision: observed };
	const control = {
		...score({ ...row, html: "<footer/>", expected: false }, config),
		decision: null,
	};
	const snapshot = freeze(ids, { version: "example", rows: [markup, control] });
	const delta = compare(ids, snapshot, [
		{ ...markup, decision: null },
		{ ...control, decision: observed },
	]);
	assert.deepEqual(delta.before, delta.fixed);
	assert.equal(delta.implementationRegressions.length, 2);
	assert.equal(delta.baselineDigest, snapshot.digest);
});
