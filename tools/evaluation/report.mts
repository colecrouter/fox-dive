import { markupEvidence } from "./markup.mts";
import type { Decision } from "@fox-dive/engine/decision";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { checkScanner } from "../catalog/artifacts.mts";
import { assemble } from "../catalog/entry.mts";
import { catalogReader, readJson } from "../catalog/reader.mts";
import { EvaluationError, failure } from "./browser.mts";
import { freeze, compare, matrix } from "./research.mts";
import { compile } from "../catalog/compile.mts";
import { loadScanner } from "./scanner.mts";
import { digest, score, signature, summary } from "./score.mts";
import { checkCoverage, coverageReport, developmentBundles, found } from "./coverage.mts";

export type Input = {
	id: string;
	pattern: string;
	expected: boolean;
	source: string;
	html?: string;
	documentUrl?: string;
	js?: string;
	bundle?: {
		entry: string;
		exports: string[];
		install?: "development" | "inputs" | "rendered";
		sideEffect?: boolean;
		owner?: string;
	};
	requests?: { name: string; initiatorType: string }[];
	responseHeaders?: object;
	navigationProtocol?: string;
	serverTiming?: string[];
};

// Unlike disclosed observations, catalog regression cases must always match.
// Compare by signature because a fixture may already have supplied the same input.
export function regressionErrors(
	cases: Input[],
	rows: Row[],
	entries: { id: string; kind?: string }[],
) {
	const byId = new Map(entries.map((entry) => [entry.id, entry]));
	const results = new Map(rows.map((row) => [row.signature, row]));
	const errors: string[] = [];
	for (const input of cases) {
		const result = results.get(signature(input));
		if (!result || found(byId.get(input.id) ?? {}, result) !== input.expected)
			errors.push(
				(result ? "Catalog regression " : "Missing catalog case ") + input.id + " " + input.pattern,
			);
	}
	return errors;
}

type Fixtures = { positive: unknown[]; negative: unknown[] };
type Options = {
	id: string;
	split: string;
	draft?: string;
	draftDigest?: string;
	bundles?: boolean;
	browserMarkup?: () => Promise<import("playwright").Browser>;
};

export type Row = {
	observations?: import("@fox-dive/engine/observations").Observation[];
	contributors?: string[];
	redundant?: string[];
	requestCount?: number;
	serverTimingCount?: number;
	views?: ReturnType<typeof import("./observe.mts").renderedEvidence>["views"];
	without?: ReturnType<typeof import("./score.mts").omissions>;
	qualifications?: import("@fox-dive/engine").Qualification[];
	targetName?: string;
	decision: Decision | null;
	decisions?: (Decision & { name: string })[];
	other?: string[];
	id: string;
	pattern: string;
	expected: boolean;
	signature: string;
	environment: string;
	source?: string;
	builtPackage?: string;
	coverage?: ReturnType<typeof import("@fox-dive/browser/discover").discover>["coverage"];
	issue?: string | null;
	matched: boolean;
	documentSignals?: string[];
	timingSignals?: string[];
	responseHeaderSignals?: string[];
	serverTimingSignals?: string[];
	runtimeSignals?: string[];
	signals: string[];
	runtimeDiff?: { changes: { path: string[]; kind: string }[]; truncated: boolean };
};

type Channel = { positive: number; controls: number; status: string };
type Report = {
	split: string;
	draftDigest?: string;
	version: string;
	assets?: string;
	scannerSource?: string;
	corpus: string;
	summary: ReturnType<typeof summary>;
	byId: Record<string, ReturnType<typeof summary>>;
	byEnvironment: Record<string, ReturnType<typeof summary>>;
	rows: Row[];
	matrix?: Record<string, Record<string, Channel>>;
	unrendered?: string[];
	coverage?: ReturnType<typeof coverageReport>;
	audit?: ReturnType<typeof checkCoverage>;
};

/**
 * Score static inputs first. The caller can then run trusted browser recipes
 * and pass their rows to finish() without reloading the catalogue or parser.
 */
export const prepareEvaluation = Effect.fn("evaluate.prepare")(function* ({
	id,
	split,
	draft,
	draftDigest,
	bundles: extraBundles,
	browserMarkup,
}: Options) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const { loadCatalog, loadEntry, entryDir } = yield* catalogReader;
	const catalog = yield* loadCatalog();
	const all = id === "all" && split === "development";
	const ids = all
		? catalog.entries.map((entry) => entry.id)
		: id === "trial"
			? yield* readJson<string[]>(path.join("tools", "evaluation", "fixtures", "cohort.json"))
			: [id];

	// Replace only the draft's entry so competing detectors and relationships
	// are still checked against the rest of the catalogue.
	if (draft) {
		const entry = yield* loadEntry(path.resolve(draft));
		if (entry.id !== id)
			return yield* new EvaluationError({ message: "Draft ID must match " + id });
		catalog.entries = yield* Effect.try({
			try: () => assemble(catalog.entries.filter((x) => x.id !== id).concat(entry)).entries,
			catch: failure("Replacing draft"),
		});
	}

	const compiled = yield* Effect.try({
		try: () => compile(catalog.entries),
		catch: failure("Compiling catalog"),
	});

	const keep = (r: { id: string }) => ids.includes(r.id);
	const inputs: Input[] = [];
	const regressions: Input[] = [];
	const extra = new Set<Input>();
	const skippedBundles = new Set<string>();
	const browserRecipes = new Set<string>();
	const notes = new Map<string, import("./research.mts").Notes>();

	if (split === "development") {
		for (const key of ids) {
			if (!catalog.entries.some((e) => e.id === key))
				return yield* new EvaluationError({ message: "Unknown id " + key });
			const dir = draft ?? entryDir(key);
			const fixtures = path.join(dir, "fixtures.json");
			if (yield* fs.exists(path.join(dir, "browser.json"))) browserRecipes.add(key);
			const research = path.join(dir, "research.json");
			if (yield* fs.exists(research))
				notes.set(key, yield* readJson<import("./research.mts").Notes>(research));
			if (yield* fs.exists(fixtures)) {
				const cases = yield* readJson<Fixtures>(fixtures);
				for (const type of ["positive", "negative"] as const)
					cases[type].forEach((html, i) => {
						if (typeof html === "string")
							inputs.push({
								id: key,
								pattern: type + "-" + i,
								expected: type === "positive",
								html,
								source: "author fixture",
							});
					});
			}
			const evaluation = path.join(dir, "evaluation.json");
			if (yield* fs.exists(evaluation))
				for (const row of yield* readJson<Input[]>(evaluation)) {
					const input = { ...row, id: key };
					inputs.push(input);
					if (!input.bundle) regressions.push(input);
				}
		}

		// Disclosed development observations keep their original labels and channels
		// even when the detector deliberately abstains. They participate in snapshots.
		const development = path.join("tools", "evaluation", "fixtures", "development");
		for (const file of ["observations", "libraries", "services", "ui", "controls"]) {
			const cases = yield* readJson<Input[]>(path.join(development, file + ".json"));
			if (all && cases.some((row) => !keep(row)))
				return yield* new EvaluationError({ message: "Unknown development target in " + file });
			inputs.push(...cases.filter(keep));
		}
		// Keep the ordinary page-only CLI usable without the optional package installs.
		// A focused JS-only target still gets its cases by default.
		const existing = new Set(inputs.map((row) => row.id));
		const recipes = yield* readJson<unknown>(path.join(development, "javascript.json"));
		const cases = yield* Effect.try({
			try: () => developmentBundles(recipes),
			catch: failure("Reading development bundle recipes"),
		});
		if (all && cases.some((row) => !keep(row)))
			return yield* new EvaluationError({ message: "Unknown development bundle target" });
		for (const item of cases) {
			if (!keep(item)) continue;
			if (extraBundles || (!all && !existing.has(item.id))) {
				extra.add(item);
				inputs.push(item);
			} else skippedBundles.add(item.id);
		}
	} else
		inputs.push(
			...(yield* readJson<Input[]>(
				path.join("tools", "evaluation", "fixtures", split + ".json"),
			)).filter(keep),
		);

	// Page-only development runs can skip the optional bundler and WASM assets.
	let scan: Effect.Success<typeof loadScanner>["scan"] | undefined, assets: string | undefined;
	const scanner = yield* Effect.cached(
		loadScanner.pipe(
			Effect.map((loaded) => {
				assets = loaded.assets;
				return loaded.scan;
			}),
		),
	);
	if (split !== "development" || inputs.some((x) => x.bundle || x.js)) {
		const current = yield* path.fromFileUrl(
			new URL("../fingerprints/training/current/", import.meta.url),
		);
		yield* Effect.tryPromise({
			try: async () => {
				const { bundles, example } = await import("./bundles.mts");
				const locations = {
					inputs: path.resolve(current, "../inputs"),
					development: path.resolve(current, "../development"),
					rendered: path.resolve("tools/evaluation/rendered"),
				};
				if (split !== "development") inputs.push(...(await bundles(split, current)).filter(keep));
				for (const input of inputs)
					if (input.bundle)
						input.js = await example(
							input,
							catalog.entries.find((d) => d.id === input.id)?.package,
							extra.has(input) && input.bundle.install ? locations[input.bundle.install] : current,
							extra.has(input),
						);
			},
			catch: failure("Bundling"),
		});

		scan = yield* scanner;
	}

	// Development examples can overlap. Frozen trials require unique inputs
	// so a repeated example cannot change the reported recall.
	const staticRows = yield* Effect.tryPromise({
		try: async () => {
			const evidence = new Map<Input, import("./markup.mts").MarkupEvidence>();
			if (browserMarkup && split === "development") {
				const markup = inputs.filter((x) => typeof x.html === "string");
				const browser = await browserMarkup();
				try {
					const rows = await markupEvidence(
						browser,
						compiled.plan,
						markup.map(({ html, requests, navigationProtocol, serverTiming, documentUrl }) => ({
							html: html!,
							requests,
							navigationProtocol,
							serverTiming,
							documentUrl,
						})),
					);
					markup.forEach((x, i) => evidence.set(x, rows[i]));
				} finally {
					await browser.close();
				}
			}

			const seen = new Map(),
				staticRows: Row[] = [];
			for (const input of inputs) {
				const key = signature(input);
				if (seen.has(key)) {
					if (input.expected !== seen.get(key))
						throw Error("Conflicting labels for " + input.pattern);
					if (split !== "development") throw Error("Repeated evaluation case " + input.pattern);
					continue;
				}
				seen.set(key, input.expected);
				staticRows.push(score(input, compiled, scan, evidence.get(input)));
				// JSDOM retains documents until pending events run. Yield between
				// groups so an all-catalog replay stays bounded on a normal Node heap.
				if (staticRows.length % 20 === 0)
					await new Promise<void>((resolve) => setImmediate(resolve));
			}
			return staticRows;
		},
		catch: failure("Scoring " + id),
	});

	return { ids, compiled, scanner, finish, hasBrowserRecipes: browserRecipes.size > 0 };

	function finish(
		rendered: Row[],
		{ live, save, prior, audit }: { live: boolean; save?: string; prior?: string; audit?: boolean },
	) {
		return Effect.gen(function* () {
			const baseline = prior ? yield* readJson<ReturnType<typeof freeze>>(prior) : undefined;
			const open = audit
				? yield* readJson<unknown>(
						path.join("tools", "evaluation", "fixtures", "development", "gaps.json"),
					)
				: undefined;
			const report = yield* Effect.try({
				try: () => {
					const rows = [...staticRows, ...rendered];
					for (const key of ids)
						if (!all && !rows.some((x) => x.id === key)) throw Error("No cases for " + key);

					const group = (field: "id" | "environment") =>
						Object.fromEntries(
							Object.entries(Object.groupBy(rows, (r) => r[field])).map(([k, v]) => [
								k,
								summary(v!),
							]),
						);

					const report: Report = {
						split,
						draftDigest,
						version: digest(compiled).slice(0, 16),
						assets,
						scannerSource:
							assets && split === "development" ? checkScanner(assets, draft) : undefined,
						corpus: digest(inputs),
						summary: summary(rows),
						byId: group("id"),
						byEnvironment: group("environment"),
						rows,
					};

					// Rendered development cases become part of the comparison corpus.
					// Preserve the frozen trial identity for the other splits.
					if (split === "development") {
						report.matrix = Object.fromEntries(
							ids.map((key) => {
								return [
									key,
									matrix(
										catalog.entries.find((e) => e.id === key)!,
										rows.filter((r) => r.id === key),
										notes.get(key) ?? {},
									),
								];
							}),
						);
						report.corpus = digest(rows.map((r) => [r.signature, r.expected]));
						report.coverage = coverageReport(
							catalog.entries.filter(keep),
							rows,
							report.matrix,
							skippedBundles,
							browserRecipes,
						);
						if (audit) {
							report.audit = checkCoverage(report.coverage, open);
							report.audit.errors.push(
								...regressionErrors(regressions, staticRows, catalog.entries),
							);
						}
					}
					if (live)
						report.unrendered = ids.filter(
							(id) => !rows.some((r) => r.id === id && r.environment === "chromium"),
						);
					return { ...report, comparison: prior ? compare(ids, baseline!, rows) : undefined };
				},
				catch: failure("Reporting " + id),
			});
			if (save)
				yield* fs.writeFileString(save, JSON.stringify(freeze(ids, report), null, 2) + "\n", {
					flag: "wx",
				});
			return report;
		});
	}
});

export const printSummary = Effect.fn("evaluate.summary")(function* (
	report: Report & { comparison?: ReturnType<typeof compare> },
	diff: boolean,
) {
	const { split, rows } = report;
	yield* Console.log(split, report.version);
	if (report.coverage) {
		for (const [kind, ids] of Object.entries(report.coverage.gaps))
			if (ids.length) yield* Console.log(kind, ids.length, ids.join(", "));
	}
	if (report.audit)
		yield* Console.log(
			"Open investigations",
			report.audit.open.length,
			"| audit errors",
			report.audit.errors.length,
		);
	if (diff)
		for (const row of rows) {
			if (!row.runtimeDiff) continue;
			const { changes, truncated } = row.runtimeDiff;
			yield* Console.log(
				row.id,
				row.pattern,
				row.expected ? "positive" : "control",
				changes.length,
				"changes",
				truncated ? "(truncated)" : "",
				changes
					.filter((c) => c.path.length === 1)
					.map((c) => c.kind + " " + c.path[0])
					.join(", "),
			);
		}
	if (report.unrendered?.length)
		yield* Console.log("No browser recipes", report.unrendered.join(", "));
	for (const [key, s] of Object.entries(report.byId))
		yield* Console.log(
			key,
			s.hits + "/" + s.positives,
			"positives,",
			s.falsePositives + "/" + s.negatives,
			"false positives",
		);
	for (const [key, channels] of Object.entries(report.matrix ?? {})) {
		yield* Console.log(
			key,
			Object.entries(channels)
				.map(
					([k, v]) =>
						k +
						"=" +
						(v.positive ? v.positive : v.status) +
						(v.controls ? " (" + v.controls + " controls)" : ""),
				)
				.join(" | "),
		);
	}
	if (report.coverage?.groups.length === 1) {
		const missing = report.coverage.groups[0].checks.flatMap(({ key, sources }) =>
			sources.filter((s) => !s.positive).map((s) => key + " (" + s.channel + ")"),
		);
		if (missing.length) yield* Console.log("No positive activation for", missing.join(", "));
	}
	if (report.comparison) {
		const {
			before,
			fixed,
			added,
			changes,
			newFailures,
			viewRegressions,
			implementationRegressions,
			initialChanges,
			untestedViews,
		} = report.comparison;
		if (untestedViews.length)
			yield* Console.log(
				"Earlier snapshot lacks separate views for",
				untestedViews.length,
				"cases",
			);
		for (const c of initialChanges)
			yield* Console.log("Initial markup changed", c.id, c.pattern, c.before, "→", c.after);
		for (const c of viewRegressions) yield* Console.log("View regression", c.id, c.pattern, c.view);
		for (const c of implementationRegressions)
			yield* Console.log("Implementation regression", c.id, c.pattern);
		yield* Console.log(
			"Fixed positives",
			before.hits,
			"→",
			fixed.hits,
			"of",
			fixed.positives,
			"| fixed false positives",
			before.falsePositives,
			"→",
			fixed.falsePositives,
			"of",
			fixed.negatives,
			"| new positives",
			added.hits,
			"of",
			added.positives,
			"| new false positives",
			added.falsePositives,
			"of",
			added.negatives,
			"| new failures",
			newFailures.length,
		);
		for (const [k, v] of Object.entries(Object.groupBy(changes, (c) => c.outcome)))
			yield* Console.log(k, v?.length);
		for (const c of changes.filter((c) => ["recovered", "regression"].includes(c.outcome)))
			yield* Console.log(c.outcome, c.id, c.pattern);
	}
	for (const r of rows) {
		if (r.views && (r.expected || r.matched || r.views.page.matched)) {
			const label = (view: { decision: Decision | null } | null) =>
				view === null
					? "no bundle"
					: (view.decision?.confidence ?? view.decision?.disposition ?? "—");
			yield* Console.log(
				r.id,
				r.pattern,
				"initial=" + label(r.views.initial),
				"page=" + label(r.views.page),
				"JS=" + label(r.views.javascript),
				"combined=" + label(r),
				...(r.matched
					? (r.without?.filter((o) => !o.matched).map((o) => "needs " + o.key) ?? [])
					: []),
			);
		}
		if (!r.issue) continue;
		const q = r.qualifications?.find((item) => item.name === r.targetName);
		const detail = q
			? [
					q.base.matched + "/" + q.base.required + " base groups",
					...(q.expanded?.matched
						? [q.expanded.matched + "/" + q.expanded.required + " expanded"]
						: []),
					...(q.structural ? ["structural"] : []),
				]
			: r.qualifications
				? ["no direct target votes"]
				: r.signals;
		yield* Console.log(
			r.id,
			r.pattern,
			r.environment,
			r.issue,
			r.qualifications ? [...r.signals, ...detail] : detail,
		);
	}
	const others = new Set(rows.flatMap((row) => row.other ?? []));
	if (others.size) yield* Console.log("Also detected (unscored):", [...others].sort().join(", "));
	yield* Console.log(
		"Secondary findings and individual reasons available with --json. No release decision.",
	);
});
