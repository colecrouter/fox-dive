import type { Row } from "./report.mts";
export type Notes = Record<string, { status: string; reason?: string }>;
import { channelsFor } from "../catalog/taxonomy.mts";
import assert from "node:assert/strict";
import { digest, summary } from "./summary.mts";

export const channels = [
	"dom",
	"css",
	"resources",
	"timing",
	"responseHeaders",
	"serverTiming",
	"runtime",
	"javascript",
];

export function observedKeys(row: Row, channel: string) {
	switch (channel) {
		case "responseHeaders":
			return row.responseHeaderSignals;
		case "timing":
			return row.timingSignals;
		case "serverTiming":
			return row.serverTimingSignals;
		case "runtime":
			return row.runtimeSignals;
		case "dom":
		case "css":
		case "resources":
			return row.documentSignals;
	}
}

/** A supporting key next to an unrelated strong hit does not establish the
 * channel. Count direct findings and members of satisfied strong combinations. */
export function channelEvidence(row: Row, byKey: Record<string, string[]>) {
	const contributors = new Set<string>();
	const repeated = new Set<string>();
	if (row.environment === "bundle" ? row.matched : row.views?.javascript?.matched)
		contributors.add("javascript");
	const implementation = row.decision?.scope === "implementation";
	if (row.matched || implementation)
		for (const observation of row.observations ?? []) {
			if (observation.type !== "page" && observation.type !== "combination") continue;
			if (!implementation && !["distinctive", "identifying"].includes(observation.specificity))
				continue;
			const keys = observation.type === "page" ? [observation.key] : observation.allOf;
			const sources = keys.map((key) =>
				(byKey[key] ?? []).filter((channel) => observedKeys(row, channel)?.includes(key)),
			);
			// A complete DOM pair can also expose one of its keys on window.
			// Credit each source of the whole pair. Only a combination that
			// actually needs multiple channels earns joint credit.
			if (!sources.length || sources.some((group) => !group.length)) continue;
			const complete = sources[0].filter((c) => sources.every((group) => group.includes(c)));
			if (complete.length) for (const c of sources.flat()) repeated.add(c);
			for (const c of complete.length ? complete : sources.flat()) contributors.add(c);
		}
	const redundant = [...repeated].filter((c) => !contributors.has(c)).sort();
	return { contributors: [...contributors].sort(), ...(redundant.length ? { redundant } : {}) };
}

export function contributingChannels(row: Row, byKey: Record<string, string[]>) {
	return channelEvidence(row, byKey).contributors;
}

/**
 * Count cases where a channel fired, once per case even if several keys fired.
 * A page check can fire on a control without producing a finding. Bundle rows
 * expose a target outcome instead of per-function keys, so use matched there.
 */
export function matrix(
	entry: import("../../packages/technologies/types.mts").Entry,
	rows: Row[],
	notes: Notes = {},
) {
	const data: Record<
		string,
		{ status: string; reason?: string; positive: number; controls: number; keys: string[] }
	> = {};
	for (const channel of channels) {
		const keys = entry.checks.filter((c) => channelsFor(c).includes(channel)).map((c) => c.key);
		const activated = rows.filter((r) => {
			if (channel === "javascript")
				return r.environment === "bundle" ? r.matched : r.views?.javascript?.matched;
			const observed = observedKeys(r, channel);
			return keys.some((k) => observed?.includes(k));
		});
		const positive = activated.filter((r) => r.expected).length;
		const note = notes[channel];
		const scanned =
			channel === "javascript" &&
			rows.some((r) => r.environment === "bundle" || r.views?.javascript);
		data[channel] = {
			status: positive ? "observed" : scanned ? "scanned" : (note?.status ?? "untested"),
			reason: note?.reason,
			positive,
			controls: activated.length - positive,
			keys,
		};
	}
	return data;
}

// Keep single-channel observations alongside the combined decision. A
// successful runtime probe can otherwise mask a lost bundle fingerprint.
function viewHits(views: Row["views"]) {
	if (!views) return;
	return Object.fromEntries(
		Object.entries(views).map(([key, v]) => [
			key,
			v ? v.matched || v.decision?.scope === "implementation" : null,
		]),
	);
}

// Store outcomes by input identity, independent of filenames and display labels.
// A changed example cannot replace a failing example in the fixed denominator.
export function freeze(
	ids: string[],
	report: {
		version: string;
		assets?: string;
		rows: Row[];
		draftDigest?: string;
		coverage?: { gaps: { skippedBundles: string[]; skippedBrowser: string[] } };
	},
) {
	const data = {
		format: 2,
		ids,
		version: report.version,
		assets: report.assets,
		draftDigest: report.draftDigest,
		skippedBrowser: report.coverage?.gaps.skippedBrowser,
		skippedBundles: report.coverage?.gaps.skippedBundles,
		rows: report.rows.map(
			({ id, signature, pattern, expected, matched, decision, views, contributors }) => ({
				id,
				signature,
				pattern,
				expected,
				matched,
				decision,
				views: viewHits(views),
				contributors,
			}),
		),
	};
	return { ...data, digest: digest(data) };
}
/** Require all original cases and labels before comparing outcomes. Newly added cases have a separate denominator. */
export function compare(ids: string[], baseline: ReturnType<typeof freeze>, rows: Row[]) {
	const { digest: hash, ...data } = baseline;
	assert(data.format === 2, "Unsupported snapshot format. Freeze a new baseline before editing");
	assert(digest(data) === hash, "Invalid or edited baseline");
	assert.deepEqual(data.ids, ids, "Different technology selection");
	const current = new Map(rows.map((r) => [r.signature, r]));
	assert(current.size === rows.length, "Repeated comparison input");
	const fixed = [],
		changes = [],
		viewRegressions = [],
		initialChanges = [],
		untestedViews = [];
	for (const old of data.rows) {
		const next = current.get(old.signature);
		assert(next, "Missing or changed baseline input: " + old.id + " " + old.pattern);
		assert.equal(next.id, old.id, "Reassigned baseline input");
		assert.equal(next.expected, old.expected, "Relabeled baseline input: " + old.pattern);
		current.delete(old.signature);
		fixed.push(next);
		// Two sources can independently identify the same product. A retained
		// header, for instance, must not hide the loss of its DOM declaration.
		if (old.expected && old.contributors)
			for (const channel of old.contributors)
				// A channel can still supply the same member of a pair after
				// another source starts supplying both. Its evidence survived.
				if (!next.contributors?.includes(channel) && !next.redundant?.includes(channel))
					viewRegressions.push({
						id: old.id,
						pattern: old.pattern,
						view: "contributor." + channel,
						before: true,
						after: next.contributors ? false : null,
					});
		if (old.views) {
			const views = viewHits(next.views);
			for (const [view, before] of Object.entries(old.views)) {
				const after = views?.[view];
				// Browser labels describe the page after setup. The initial markup
				// precedes the requested interaction and has no independent label.
				if (view === "initial") {
					if (before !== after)
						initialChanges.push({ id: old.id, pattern: old.pattern, before, after: after ?? null });
					continue;
				}
				// Preserve measured views, including a control whose replay went missing.
				if (before !== null && (after == null || (before === old.expected && after !== before)))
					viewRegressions.push({
						id: old.id,
						pattern: old.pattern,
						view,
						before,
						after: after ?? null,
					});
			}
		} else if (next.views) untestedViews.push({ id: old.id, pattern: old.pattern });
		const before = old.expected === old.matched,
			after = next.expected === next.matched;
		const outcome = before
			? after
				? "retained"
				: "regression"
			: after
				? "recovered"
				: "unresolved";
		changes.push({
			id: old.id,
			pattern: old.pattern,
			expected: old.expected,
			outcome,
			from: old.decision,
			to: next.decision,
		});
	}
	const added = [...current.values()];
	return {
		baselineDigest: hash,
		viewRegressions,
		initialChanges,
		untestedViews,
		before: summary(data.rows),
		fixed: summary(fixed),
		changes,
		// The published technology score deliberately excludes implementation
		// observations. Check their actual presence and absence separately.
		implementationRegressions: changes.filter((c) =>
			c.expected
				? c.from?.scope === "implementation" && c.to?.scope !== "implementation"
				: c.from?.scope !== "implementation" && c.to?.scope === "implementation",
		),
		added: summary(added),
		newFailures: added
			.filter((r) => r.issue)
			.map(({ id, pattern, issue }) => ({ id, pattern, issue })),
	};
}
