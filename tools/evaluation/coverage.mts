import type { Entry } from "../../packages/technologies/types.mts";
import type { Row, Input } from "./report.mts";
import { channelsFor } from "../catalog/taxonomy.mts";
import { channels, observedKeys } from "./research.mts";
import { Schema } from "effect";

type Counts = { positive: number; controls: number; status: string };
const text = Schema.String.check(Schema.isPattern(/\S/));
const bundleCases = Schema.Array(
	Schema.Struct({
		id: text,
		pattern: text,
		source: text,
		expected: Schema.Boolean,
		bundle: Schema.Struct({
			entry: text,
			exports: Schema.Array(text),
			owner: Schema.optional(text),
			install: Schema.optional(Schema.Literals(["rendered", "inputs", "development"])),
			sideEffect: Schema.optional(Schema.Literal(true)),
		}),
	}),
);
export function developmentBundles(input: unknown): Input[] {
	const cases = Schema.decodeUnknownSync(bundleCases, { onExcessProperty: "error" })(input);
	const names = new Set<string>();
	return cases.map(({ bundle, ...row }) => {
		const key = row.id + " " + row.pattern;
		if (names.has(key)) throw Error("Repeated bundle recipe " + key);
		names.add(key);
		if (!!bundle.sideEffect === !!bundle.exports.length)
			throw Error("Invalid bundle exports " + key);
		return { ...row, bundle: { ...bundle, exports: [...bundle.exports] } };
	});
}
const openItems = Schema.Array(
	Schema.Struct({
		id: text,
		owner: text,
		diagnosis: text,
		next: text,
		cases: Schema.Array(
			Schema.Struct({
				signature: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)),
				pattern: text,
			}),
		),
		// An unobserved channel can remain even on a target with 100% combined hits.
		inactive: Schema.Array(Schema.String.check(Schema.makeFilter((c) => channels.includes(c)))),
	}),
);

export const developmentGaps = Schema.decodeUnknownSync(openItems, { onExcessProperty: "error" });

export const found = (entry: Pick<Entry, "kind">, r: Pick<Row, "matched" | "decision">) =>
	entry.kind === "implementation" ? r.decision?.scope === "implementation" : r.matched;

/** Keep selection, channel activation and actual findings separate. An unrelated
 * package in a rendered control cannot fill a target's missing positive. */
export function coverageReport(
	entries: Entry[],
	rows: Row[],
	matrix: Record<string, Record<string, Counts>>,
	skippedBundles = new Set<string>(),
	browserRecipes = new Set<string>(),
) {
	const byId = Object.groupBy(rows, (row) => row.id);
	const groups = entries.map((entry) => {
		const { id, status } = entry;
		const cases = byId[id] ?? [];
		const positives = cases.filter((r) => r.expected);
		const controls = cases.filter((r) => !r.expected);
		const rendered = positives.filter((r) => r.environment === "chromium");
		const script = (r: Row) => r.environment === "bundle" || !!r.views?.javascript;
		const javascript = positives.filter(script);
		const runtimeKeys = entry.checks.filter((c) => c.runtime).map((c) => c.key);
		const runtimeWithBundle = rendered.filter(
			(r) => r.builtPackage && r.runtimeSignals?.some((key) => runtimeKeys.includes(key)),
		).length;
		// A different working key can make a whole channel look exercised.
		// Keep activations on controls even below reporting confidence.
		const checks = entry.checks.map((check) => ({
			key: check.key,
			sources: channelsFor(check).map((channel) => {
				const active = cases.filter((r) => observedKeys(r, channel)?.includes(check.key));
				const positive = active.filter((r) => r.expected);
				return {
					channel,
					positive: positive.length,
					controls: active.length - positive.length,
					...(channel === "runtime"
						? {
								withBundle: positive.filter((r) => r.environment === "chromium" && r.builtPackage)
									.length,
							}
						: {}),
				};
			}),
		}));
		const channels = new Set(entry.checks.flatMap(channelsFor));
		if (entry.javascript?.length) channels.add("javascript");
		const activated = [...channels].filter((key) => matrix[id][key].positive);
		const contributors = new Set(positives.flatMap((row) => row.contributors ?? []));
		const missing = positives
			.filter((r) => !found(entry, r))
			.map(({ pattern, signature }) => ({ pattern, signature }));
		return {
			id,
			status,
			scope: entry.kind ?? "technology",
			positives: positives.length,
			hits: positives.length - missing.length,
			missing,
			controls: controls.length,
			collisions: controls.filter((r) => found(entry, r)).length,
			checks,
			controlSignals: [...channels].filter((key) => matrix[id][key].controls),
			secondaryCases: cases.filter((r) => r.other?.length).length,
			rendered: rendered.length,
			runtimeWithBundle,
			renderedWithBundle: rendered.filter(script).length,
			renderedPackages: [
				...new Set(rendered.flatMap((r) => (r.builtPackage ? [r.builtPackage] : []))),
			],
			javascript: javascript.length,
			javascriptControls: controls.filter(script).length,
			activated,
			activationOnly: activated.filter((key) => !contributors.has(key)),
			unobserved: [...channels].filter((key) => !activated.includes(key)),
		};
	});
	const ids = (test: (row: (typeof groups)[number]) => boolean) =>
		groups.filter(test).map((r) => r.id);
	const gaps = {
		noCases: ids((r) => !r.positives && !r.controls),
		noPositives: ids((r) => !r.positives),
		noControls: ids((r) => !!r.positives && !r.controls),
		noHits: ids((r) => !!r.positives && !r.hits),
		controlHits: ids((r) => !!r.collisions),
		// These two lists flag weak provenance for investigation. Retained
		// package bytes still require an independent attribution check.
		renderedWithoutBundle: ids((r) => !!r.rendered && !r.renderedWithBundle),
		runtimeWithoutBundle: ids((r) => r.activated.includes("runtime") && !r.runtimeWithBundle),
		noRuntimeActivation: ids((r) => r.unobserved.includes("runtime")),
		noJavaScriptReplay: ids((r) => r.unobserved.includes("javascript") && !r.javascript),
		noJavaScriptControls: ids(
			(r) =>
				!r.javascriptControls &&
				(r.activated.includes("javascript") || r.unobserved.includes("javascript")),
		),
		unmatchedJavaScript: ids((r) => r.unobserved.includes("javascript") && !!r.javascript),
		skippedBundles: [...skippedBundles].sort(),
		skippedBrowser: [...browserRecipes]
			.filter((id) => !byId[id]?.some((r) => r.environment === "chromium"))
			.sort(),
	};
	// Never assume that an otherwise successful row had full acquisition.
	const diagnostics = Object.groupBy(
		rows.flatMap(({ id, pattern, coverage }) =>
			Object.entries(coverage ?? {}).flatMap(([channel, detail]) =>
				Object.entries(detail ?? {})
					.filter(([reason, value]) => (reason === "available" ? !value : !!value))
					.map(([reason]) => ({ channel, reason, id, pattern })),
			),
		),
		(d) => d.channel,
	);
	return { groups, gaps, diagnostics };
}

/** A CI run verifies the measurements. An open case remains a miss. Missing
 * inputs, collisions and skipped bundle work cannot receive a disposition. */
export function checkCoverage(report: ReturnType<typeof coverageReport>, input: unknown) {
	const records = developmentGaps(input);
	const remaining = new Set<string>();
	const errors: string[] = [];
	for (const item of records) {
		if (!item.cases.length && !item.inactive.length)
			errors.push(item.id + " has an empty disposition");
		for (const key of [
			...item.cases.map((c) => JSON.stringify([item.id, c.signature, c.pattern])),
			...item.inactive.map((channel) => item.id + " " + channel),
		]) {
			if (remaining.has(key)) errors.push("Duplicate gap " + key);
			remaining.add(key);
		}
	}
	if (!report.groups.length) errors.push("No entries measured");
	for (const field of [
		"noPositives",
		"noControls",
		"controlHits",
		"noJavaScriptReplay",
		"noJavaScriptControls",
		"skippedBundles",
		"skippedBrowser",
	] as const) {
		const ids = report.gaps[field];
		if (ids.length) errors.push(field + " " + ids.join(", "));
	}
	for (const entry of report.groups) {
		for (const row of entry.missing)
			if (!remaining.delete(JSON.stringify([entry.id, row.signature, row.pattern])))
				errors.push("Unclassified miss " + entry.id + " " + row.pattern);
		for (const channel of entry.unobserved)
			if (!remaining.delete(entry.id + " " + channel))
				errors.push("Unobserved " + entry.id + " " + channel);
	}
	for (const key of remaining) errors.push("Stale gap " + key);
	return { open: records, errors };
}
