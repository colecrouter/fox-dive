import type { Decision } from "@fox-dive/engine/decision";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { catalogReader, readJson } from "../catalog/reader.mts";
import { EvaluationError, failure } from "./browser.mts";
import { freeze, compare, matrix } from "./research.mts";
import { compile } from "../catalog/compile.mts";
import { engine } from "@fox-dive/parser";
import { digest, score, signature, summary } from "./score.mts";

export type Input = {
	id: string;
	pattern: string;
	expected: boolean;
	source: string;
	html?: string;
	documentUrl?: string;
	js?: string;
	bundle?: { entry: string; exports: string[] };
	requests?: { name: string; initiatorType: string }[];
	responseHeaders?: object;
	serverTiming?: string[];
};

type Fixtures = { positive: unknown[]; negative: unknown[] };
type Legacy = { id: string; source: string | string[]; positive: string[]; negative: string[] };
type Options = { id: string; split: string; draft?: string };

export type Row = {
	qualifications?: import("@fox-dive/engine").Qualification[];
	targetName?: string;
	decision?: Decision | null;
	decisions?: (Decision & { name: string })[];
	other?: string[];
	id: string;
	pattern: string;
	expected: boolean;
	signature: string;
	environment: string;
	issue?: string | null;
	matched: boolean;
	level: string | null;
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
	version: string;
	assets?: string;
	corpus: string;
	summary: ReturnType<typeof summary>;
	byId: Record<string, ReturnType<typeof summary>>;
	byEnvironment: Record<string, ReturnType<typeof summary>>;
	rows: Row[];
	matrix?: Record<string, Record<string, Channel>>;
	unrendered?: string[];
};

/**
 * Score static inputs first. The caller can then run trusted browser recipes
 * and pass their rows to finish() without reloading the catalogue or parser.
 */
export const prepareEvaluation = Effect.fn("evaluate.prepare")(function* ({
	id,
	split,
	draft,
}: Options) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const { loadCatalog, loadEntry, entryDir } = yield* catalogReader;
	const ids =
		id === "trial"
			? yield* readJson<string[]>(path.join("tools", "evaluation", "fixtures", "cohort.json"))
			: [id];

	// Replace only the draft's entry so competing detectors and relationships
	// are still checked against the rest of the catalogue.
	const catalog = yield* loadCatalog();
	if (draft) {
		const entry = yield* loadEntry(path.resolve(draft));
		if (entry.id !== id)
			return yield* new EvaluationError({ message: "Draft ID must match " + id });
		catalog.entries = catalog.entries.filter((x) => x.id !== id).concat(entry);
	}

	const compiled = yield* Effect.try({
		try: () => compile(catalog.entries),
		catch: failure("Compiling catalog"),
	});

	const keep = (r: { id: string }) => ids.includes(r.id);
	const inputs: Input[] = [];
	const notes = new Map<string, import("./research.mts").Notes>();

	if (split === "development") {
		for (const key of ids) {
			if (!catalog.entries.some((e) => e.id === key))
				return yield* new EvaluationError({ message: "Unknown id " + key });
			const dir = draft ?? entryDir(key);
			const fixtures = path.join(dir, "fixtures.json");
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
				for (const row of yield* readJson<Input[]>(evaluation)) inputs.push({ ...row, id: key });
		}

		// Disclosed development observations keep their original labels and channels
		// even when the detector deliberately abstains. They participate in snapshots.
		const development = path.join("tools", "evaluation", "fixtures", "development");
		const observations = yield* readJson<Input[]>(path.join(development, "observations.json"));
		inputs.push(...observations.filter(keep));

		// The disclosed pilot cases store several documents under one source label.
		for (const file of ["libraries", "services", "ui"])
			for (const row of (yield* readJson<Legacy[]>(path.join(development, file + ".json"))).filter(
				keep,
			)) {
				for (const type of ["positive", "negative"] as const)
					row[type].forEach((html, i) =>
						inputs.push({
							id: row.id,
							html,
							expected: type === "positive",
							source: [row.source].flat().join(" "),
							pattern: "legacy-" + type + "-" + i,
						}),
					);
			}
	} else
		inputs.push(
			...(yield* readJson<Input[]>(
				path.join("tools", "evaluation", "fixtures", split + ".json"),
			)).filter(keep),
		);

	// Page-only development runs can skip the optional bundler and WASM assets.
	let scan: Awaited<ReturnType<typeof engine>> | undefined, assets: string | undefined;
	if (split !== "development" || inputs.some((x) => x.bundle || x.js)) {
		const current = yield* path.fromFileUrl(
			new URL("../fingerprints/training/current/", import.meta.url),
		);
		yield* Effect.tryPromise({
			try: async () => {
				const { bundles, example } = await import("./bundles.mts");
				if (split !== "development") inputs.push(...(await bundles(split, current)).filter(keep));
				for (const input of inputs)
					if (input.bundle)
						input.js = await example(
							input,
							catalog.entries.find((d) => d.id === input.id)?.package,
							current,
						);
			},
			catch: failure("Bundling"),
		});

		const read = (file: string) => path.join("dist", "development", file);
		const wasm = yield* fs.readFile(read("engine.wasm"));
		const db = yield* fs.readFile(read("catalog.bin"));
		const signals = yield* readJson<string[]>(read("signals.json"));
		assets = digest([wasm.toBase64(), db.toBase64(), signals]);
		scan = yield* Effect.tryPromise({
			try: () => engine(wasm, db, signals),
			catch: failure("Starting parser"),
		});
	}

	// Development examples can overlap. Frozen trials require unique inputs
	// so a repeated example cannot change the reported recall.
	const staticRows = yield* Effect.try({
		try: () => {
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
				staticRows.push(score(input, compiled, scan));
			}
			return staticRows;
		},
		catch: failure("Scoring " + id),
	});

	return { ids, compiled, finish };

	function finish(
		rendered: Row[],
		{ live, save, prior }: { live: boolean; save?: string; prior?: string },
	) {
		return Effect.gen(function* () {
			const baseline = prior ? yield* readJson<ReturnType<typeof freeze>>(prior) : undefined;
			const report = yield* Effect.try({
				try: () => {
					const rows = [...staticRows, ...rendered];
					for (const key of ids)
						if (!rows.some((x) => x.id === key)) throw Error("No cases for " + key);

					const group = (field: "id" | "environment") =>
						Object.fromEntries(
							Object.entries(Object.groupBy(rows, (r) => r[field])).map(([k, v]) => [
								k,
								summary(v!),
							]),
						);

					const report: Report = {
						split,
						version: digest(compiled).slice(0, 16),
						assets,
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
	if (report.comparison) {
		const { before, fixed, added, changes, newFailures } = report.comparison;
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
	for (const r of rows.filter((x) => x.issue)) {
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
		yield* Console.log(r.id, r.pattern, r.environment, r.issue, detail);
	}
	const others = new Set(rows.flatMap((row) => row.other ?? []));
	if (others.size) yield* Console.log("Also detected (unscored):", [...others].sort().join(", "));
	yield* Console.log(
		"Secondary findings and individual reasons available with --json. No release decision.",
	);
});
