import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { observed, technology } from "@fox-dive/engine/decision";
import {
	checkCoverage,
	coverageReport,
	developmentBundles,
} from "../tools/evaluation/coverage.mts";
import { matrix } from "../tools/evaluation/research.mts";
import type { Row } from "../tools/evaluation/report.mts";
import type { Entry } from "../packages/technologies/types.mts";
import { coverageSummary } from "../tools/catalog/coverage-summary.mts";
import { readBacklog, backlogMarkdown } from "../tools/catalog/backlog.mts";
import { loadCatalog } from "../tools/catalog/source.mts";

const demo: Entry = {
	id: "demo",
	name: "Demo",
	layers: ["client"],
	functions: ["ui"],
	status: "supported",
	checks: [{ key: "demo", selector: "article", specificity: "distinctive", reason: "Demo" }],
};
const hit: Row = {
	id: "demo",
	expected: true,
	environment: "markup",
	pattern: "article",
	signature: "a".repeat(64),
	decision: technology("probable"),
	matched: true,
	signals: ["demo"],
	documentSignals: ["demo"],
	contributors: ["dom"],
};
const control: Row = {
	...hit,
	expected: false,
	pattern: "neighbor",
	signature: "b".repeat(64),
	matched: false,
	decision: null,
	signals: [],
	documentSignals: [],
	contributors: [],
};
const measure = (rows: Row[], entry: Entry = demo, skipped?: Set<string>) =>
	coverageReport([entry], rows, { demo: matrix(entry, rows) }, skipped);
const failures = (rows: Row[]) => checkCoverage(measure(rows), []).errors.join("\n");

test("coverage keeps unexercised entries and rejects missing cases or controls", () => {
	assert.deepEqual(measure([]).gaps.noCases, ["demo"]);
	assert.match(failures([control]), /noPositives/);
	assert.match(failures([hit]), /noControls/);
	assert.match(
		failures([hit, { ...control, matched: true, decision: technology("confirmed") }]),
		/controlHits/,
	);
	assert.deepEqual(checkCoverage(measure([hit, control]), []).errors, []);
	assert.deepEqual(
		measure([hit, { ...control, documentSignals: ["demo"] }]).groups[0].controlSignals,
		["dom"],
	);
	assert.match(checkCoverage(coverageReport([], [], {}), []).errors.join(), /No entries/);
});

test("implementation findings remain distinct from family and technology outcomes", () => {
	const observation = { ...hit, matched: false, decision: observed };
	const entry = { ...demo, kind: "implementation" };
	assert.equal(measure([observation, control], entry).groups[0].hits, 1);
	assert.equal(measure([observation, control]).groups[0].hits, 0);
	assert.deepEqual(
		measure([observation, { ...control, decision: observed }], entry).gaps.controlHits,
		["demo"],
	);
	for (const scope of ["family", "runtime"] as const) {
		const weak = {
			...hit,
			matched: false,
			decision: { scope, confidence: "confirmed", disposition: "reported" } as const,
		};
		assert.deepEqual(measure([weak, control]).gaps.noHits, ["demo"]);
	}
});

test("a supporting activation stays visible even when another channel earned the finding", () => {
	const result = measure([{ ...hit, contributors: ["responseHeaders"] }, control]);
	assert.deepEqual(result.groups[0].activated, ["dom"]);
	assert.deepEqual(result.groups[0].activationOnly, ["dom"]);
	assert.deepEqual(measure([hit, control]).groups[0].activationOnly, []);
	const text = coverageSummary({ coverage: result, audit: checkCoverage(result, []) });
	assert.match(text, /without contributing to a target finding — 1 \(demo \/ dom\)/);
});

test("a combined hit cannot cover omitted JS replay, controls or a missing channel", () => {
	const entry = { ...demo, javascript: ["fingerprint"] };
	const incomplete = measure([hit, control], entry, new Set(["demo"]));
	const gaps = [
		{
			id: "demo",
			owner: "Package reviewer",
			cases: [],
			inactive: ["javascript"],
			diagnosis: "Insufficient groups",
			next: "Compare another build",
		},
	];
	const errors = checkCoverage(incomplete, gaps).errors.join();
	for (const issue of ["skippedBundles", "noJavaScriptReplay", "noJavaScriptControls"])
		assert.ok(errors.includes(issue));
	const script = {
		...hit,
		signature: "c".repeat(64),
		environment: "bundle",
		pattern: "API",
		decision: null,
		matched: false,
		documentSignals: [],
	};
	const result = measure([hit, control, script, { ...control, environment: "bundle" }], entry);
	assert.deepEqual(result.gaps.unmatchedJavaScript, ["demo"]);
	assert.deepEqual(result.gaps.noHits, []);
	assert.match(checkCoverage(result, gaps).errors.join(), /Unclassified miss/);
	const record = { ...gaps[0], cases: [{ signature: script.signature, pattern: script.pattern }] };
	assert.deepEqual(checkCoverage(result, [record]).errors, []);
	const text = coverageSummary({ coverage: result, audit: checkCoverage(result, [record]) });
	assert.match(text, /Missed positive cases — 1 across 1 entry/);
	assert(!text.includes(record.cases[0].signature));
	assert.match(checkCoverage(result, [record, record]).errors.join(), /Duplicate/);
	assert.match(
		checkCoverage(result, [
			{ ...record, cases: [{ ...record.cases[0], pattern: "replacement" }] },
		]).errors.join(),
		/Stale/,
	);
	assert.throws(() => checkCoverage(result, [{ ...record, diagnosis: " " }]));
	assert.throws(() => checkCoverage(result, [{ ...record, owner: "" }]));
	assert.throws(() => checkCoverage(result, [{ ...record, inactive: ["invented"] }]));
	assert.match(checkCoverage(result, [{ ...record, inactive: [] }]).errors.join(), /Unobserved/);
});

test("render provenance and acquisition diagnostics survive successful outcomes", () => {
	const entry = {
		...demo,
		checks: [
			{ key: "demo", runtime: { global: "Demo" }, specificity: "identifying", reason: "Demo" },
		],
	};
	const row = {
		...hit,
		environment: "chromium",
		runtimeSignals: ["demo"],
		coverage: {
			css: { unreadable: 0, truncated: false, skippedImports: 1 },
			runtime: { sampled: true },
			serverTiming: { available: false, truncated: false },
		},
	};
	const report = measure([row, control], entry);
	assert.deepEqual(report.gaps.noRuntimeActivation, []);
	assert.deepEqual(report.gaps.runtimeWithoutBundle, ["demo"]);
	assert.deepEqual(report.gaps.renderedWithoutBundle, ["demo"]);
	assert.equal(report.diagnostics.css?.[0].reason, "skippedImports");
	assert.equal(report.diagnostics.runtime?.[0].reason, "sampled");
	assert.equal(report.diagnostics.serverTiming?.[0].reason, "available");
});

test("each page check shows missing sources even when every channel fired", () => {
	const entry: Entry = {
		...demo,
		checks: [
			{ key: "current", runtime: { global: "Now" }, specificity: "identifying", reason: "New API" },
			{ key: "legacy", runtime: { global: "Old" }, specificity: "distinctive", reason: "Old API" },
			{ key: "hidden", runtime: { global: "Other" }, specificity: "supporting", reason: "Absent" },
			{
				key: "file",
				hosts: ["example.org"],
				tag: "script",
				initiator: "script",
				specificity: "distinctive",
				reason: "Asset",
			},
			{
				key: "request",
				hosts: ["example.org"],
				tag: "request",
				specificity: "distinctive",
				reason: "Request",
			},
		],
	};
	const row = {
		...hit,
		environment: "chromium",
		builtPackage: "renderer",
		runtimeSignals: ["current", "neighbor"],
		documentSignals: ["file"],
		timingSignals: ["request"],
		contributors: ["runtime", "resources", "timing"],
	};
	const report = measure(
		[
			row,
			{
				...hit,
				environment: "chromium",
				runtimeSignals: ["legacy", "legacy"],
				contributors: ["runtime"],
			},
			{ ...control, environment: "chromium", runtimeSignals: ["hidden"], timingSignals: ["file"] },
		],
		entry,
	);
	const group = report.groups[0];
	assert.deepEqual(group.unobserved, []);
	assert.deepEqual(report.gaps.runtimeWithoutBundle, []);
	assert.equal(group.runtimeWithBundle, 1);
	assert.deepEqual(
		group.checks.map(({ key }) => key),
		["current", "legacy", "hidden", "file", "request"],
	);
	assert.deepEqual(group.checks[0].sources, [
		{ channel: "runtime", positive: 1, controls: 0, withBundle: 1 },
	]);
	assert.deepEqual(group.checks[1].sources, [
		{ channel: "runtime", positive: 1, controls: 0, withBundle: 0 },
	]);
	assert.deepEqual(group.checks[2].sources, [
		{ channel: "runtime", positive: 0, controls: 1, withBundle: 0 },
	]);
	assert.deepEqual(group.checks[3].sources, [
		{ channel: "resources", positive: 1, controls: 0 },
		{ channel: "timing", positive: 0, controls: 1 },
	]);
	const audit = checkCoverage(report, []);
	assert.deepEqual(audit.errors, []);
	const text = coverageSummary({ coverage: report, audit });
	assert.match(text, /no positive activation — 1. Alternative sources with no activation — 1/);
	assert.ok(text.includes("| demo | hidden | file (timing) | legacy |"));
	assert(!text.includes("neighbor"));
});

test("pinned recipes reject ambiguous labels, imports and stale targets", () => {
	const data = JSON.parse(
		readFileSync("tools/evaluation/fixtures/development/javascript.json", "utf8"),
	);
	const ids = new Set(
		loadCatalog()
			.entries.filter((e) => e.javascript?.length)
			.map((e) => e.id),
	);
	const recipes = developmentBundles(data);
	assert.ok(recipes.length);
	for (const row of recipes) assert(ids.has(row.id), row.id);
	const first = recipes[0];
	assert.throws(() => developmentBundles([first, first]), /Repeated/);
	for (const change of [
		{ expected: 1 },
		{ html: "" },
		{ bundle: { ...first.bundle, install: "other" } },
		{ bundle: { ...first.bundle, exports: [] } },
		{ bundle: { ...first.bundle, sideEffect: true } },
	])
		assert.throws(() => developmentBundles([{ ...first, ...change }]));
});

test("supported entries with declared gaps or missing notes remain in the generated backlog", () => {
	const live = readBacklog().find((s) => s.status === "supported")!;
	const expected = loadCatalog().entries.filter((e) => {
		if (e.status !== "supported") return false;
		const path = "catalog/technologies/" + e.id[0] + "/" + e.id + "/research.json";
		if (!existsSync(path)) return true;
		const notes = Object.values<{ status: string }>(JSON.parse(readFileSync(path, "utf8")));
		return (
			!notes.length || notes.some(({ status }) => status === "untested" || status === "unavailable")
		);
	});
	assert.deepEqual(
		live.candidates.map((c) => c.id),
		expected.map((e) => e.id),
	);
	assert(live.candidates.every((c) => c.missing || c.gaps.length));
	const backlog = backlogMarkdown();
	assert.match(backlog, /### Framework researcher\n/);
	assert.match(backlog, /### Collector reviewer\n/);
	assert.equal(backlog, readFileSync("docs/backlog.md", "utf8"));
});
