import type { Row } from "./report.mts";
export type Notes = Record<string, { status: string; reason?: string }>;
import { channelsFor } from "../catalog/taxonomy.mts";
import assert from "node:assert/strict";
import { digest, summary } from "./score.mts";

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
			const observed =
				{
					responseHeaders: r.responseHeaderSignals,
					timing: r.timingSignals,
					serverTiming: r.serverTimingSignals,
					runtime: r.runtimeSignals,
				}[channel] ??
				(channel === "dom" || channel === "css" || channel === "resources"
					? r.documentSignals
					: []);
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

// Store outcomes by input identity, independent of filenames and display labels.
// A changed example cannot replace a failing example in the fixed denominator.
export function freeze(ids: string[], report: { version: string; assets?: string; rows: Row[] }) {
	const data = {
		format: 2,
		ids,
		version: report.version,
		assets: report.assets,
		rows: report.rows.map(({ id, signature, pattern, expected, matched, decision }) => ({
			id,
			signature,
			pattern,
			expected,
			matched,
			decision,
		})),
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
	const fixed = [],
		changes = [];
	for (const old of data.rows) {
		const next = current.get(old.signature);
		assert(next, "Missing or changed baseline input: " + old.id + " " + old.pattern);
		assert.equal(next.expected, old.expected, "Relabeled baseline input: " + old.pattern);
		current.delete(old.signature);
		fixed.push(next);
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
		before: summary(data.rows),
		fixed: summary(fixed),
		changes,
		added: summary(added),
		newFailures: added
			.filter((r) => r.issue)
			.map(({ id, pattern, issue }) => ({ id, pattern, issue })),
	};
}
