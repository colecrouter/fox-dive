import { strong } from "@fox-dive/engine/decision";
import { historicalClaim } from "@fox-dive/engine/legacy";
import assert from "node:assert/strict";
import { summary } from "../../tools/evaluation/score.mts";
import type { Scan } from "../comparison/measure.mts";
import type { Label } from "./trial.mts";

type Result = Label & {
	level: string | null;
	inert: string | null;
	mounted: { level: string | null };
	signature: string;
	scan: Scan;
};

function tally(rows: Result[], getLevel: (row: Result) => string | null) {
	const { hits, positives, negatives, falsePositives, confirmed, wrongConfirmed } = summary(
		rows.map((row) => {
			const level = getLevel(row);
			return {
				expected: row.expected,
				level,
				matched: strong(historicalClaim(level)),
			};
		}),
	);
	return { hits, positives, negatives, falsePositives, confirmed, wrongConfirmed };
}

/** An interrupted scan is neither a miss nor a clean control. Validate the
 * complete assignment before calculating rates over the completed rows. */
export function report(rows: Result[], interrupted: Label[]) {
	const all = [...rows, ...interrupted];
	const ids = new Set(all.map((r) => r.id));
	assert.equal(ids.size, 4);
	for (const id of ids) {
		const group = all.filter((r) => r.id === id);
		assert.equal(group.length, 4, id);
		assert.equal(new Set(group.map((r) => r.pattern)).size, 4, id);
		assert.equal(group.filter((r) => r.expected).length, 2, id);
	}
	const coverage = {
		candidates: 0,
		analyzed: 0,
		failures: 0,
		overflow: 0,
		partialCSS: 0,
		runtimeUnavailable: 0,
	};
	for (const { scan } of rows) {
		assert.equal(scan.analyzed + scan.failures.length + scan.overflow, scan.candidates);
		coverage.candidates += scan.candidates;
		coverage.analyzed += scan.analyzed;
		coverage.failures += scan.failures.length;
		coverage.overflow += scan.overflow;
		coverage.partialCSS += Number(scan.partialCSS);
		coverage.runtimeUnavailable += Number(scan.runtimeUnavailable);
	}
	const sameMarkup = [];
	for (const group of Object.values(Object.groupBy(rows, (r) => r.signature))) {
		if (group && group.length > 1)
			sameMarkup.push(group.map(({ id, pattern, expected }) => ({ id, pattern, expected })));
	}
	return {
		interrupted: interrupted.length,
		coverage,
		sameMarkup,
		inert: tally(rows, (r) => r.inert),
		mounted: tally(rows, (r) => r.mounted.level),
		popup: tally(rows, (r) => r.level),
	};
}
