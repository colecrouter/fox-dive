import assert from "node:assert/strict";
import { routes, type Judgment } from "../../tools/evaluation/deployments/cohort.mts";
import development from "../../tools/evaluation/deployments/development.json" with { type: "json" };
import blind from "../../tools/evaluation/deployments/blind.json" with { type: "json" };
import baseline from "../infrastructure/results.json" with { type: "json" };
import type { Scan } from "./measure.mts";
import { canonical } from "./names.mts";

const judgments: Record<string, Judgment> = { ...development, ...blind };
const keys = [...routes("development"), ...routes("blind")].map((r) => r.key);
type Row = {
	key: string;
	pass: number;
	dialogs: number;
	cold: Scan;
	warm: Scan;
	reload: Scan | null;
};
type HeaderRow = { pattern: string; ordinary: boolean; reload: boolean };

/** Nearest-rank tails and the midpoint median, measured in whole milliseconds. */
export function timing(values: number[]) {
	assert(values.length && values.every((x) => Number.isFinite(x) && x >= 0));
	const sorted = values.toSorted((a, b) => a - b);
	const n = sorted.length;
	return {
		median: (sorted[Math.floor((n - 1) / 2)] + sorted[Math.floor(n / 2)]) / 2,
		p95: sorted[Math.ceil(0.95 * n) - 1],
		max: sorted[n - 1],
	};
}

/** Interrupted scans have no predictions. Keep their missing labels separate
 * so losing a negative case cannot silently turn it into a true negative. */
export function summarize(rows: Row[]) {
	assert.equal(rows.length, 2 * keys.length);
	for (const pass of [1, 2])
		assert.deepEqual(
			rows
				.filter((r) => r.pass === pass)
				.map((r) => r.key)
				.sort(),
			keys.toSorted(),
		);

	return (["cold", "warm", "reload"] as const).map((mode) => {
		const completed: Scan[] = [];
		const interrupted: string[] = [];
		const changed = new Set<string>();
		const reasons: Record<string, number> = {};
		let hits = 0,
			positives = 0,
			falsePositives = 0,
			controls = 0,
			missingLabels = 0,
			analyzed = 0,
			candidates = 0,
			partialCSS = 0,
			runtimeUnavailable = 0;
		for (const row of rows) {
			const scan = row[mode];
			const labels = Object.entries(judgments[row.key].labels);
			if (scan === null) {
				assert.equal(mode, "reload");
				interrupted.push(row.key);
				missingLabels += labels.length;
				continue;
			}
			// Compare sorted popup rows with the first cold result on that route.
			// This includes unlabeled findings but never scores those as false positives.
			const first = rows.find((r) => r.key === row.key && r.pass === 1)!;
			if (JSON.stringify(first.cold.names) !== JSON.stringify(scan.names)) changed.add(row.key);
			completed.push(scan);
			assert(scan.ms.length === 3 && scan.ms.every(Number.isInteger));
			assert(
				[scan.candidates, scan.analyzed, scan.overflow].every((n) => Number.isInteger(n) && n >= 0),
			);
			assert.equal(new Set(scan.failures.map(([index]) => index)).size, scan.failures.length);
			for (const [index] of scan.failures)
				assert(Number.isInteger(index) && index > 0 && index <= scan.candidates - scan.overflow);
			assert.equal(scan.analyzed + scan.overflow + scan.failures.length, scan.candidates);
			analyzed += scan.analyzed;
			candidates += scan.candidates;
			if (scan.partialCSS) partialCSS++;
			if (scan.runtimeUnavailable) runtimeUnavailable++;
			if (scan.overflow) reasons.overflow = (reasons.overflow ?? 0) + scan.overflow;
			for (const [, reason] of scan.failures) reasons[reason] = (reasons[reason] ?? 0) + 1;
			const found = new Set(scan.names.map(canonical));
			for (const [name, expected] of labels) {
				const detected = found.has(canonical(name));
				if (expected) {
					positives++;
					if (detected) hits++;
				} else {
					controls++;
					if (detected) falsePositives++;
				}
			}
		}
		const [total, acquisition, analysis] = [0, 1, 2].map((i) =>
			timing(completed.map((s) => s.ms[i])),
		);
		return {
			mode,
			completed: completed.length,
			interrupted,
			changed: [...changed],
			hits,
			positives,
			falsePositives,
			controls,
			missingLabels,
			analyzed,
			candidates,
			reasons,
			partialCSS,
			runtimeUnavailable,
			total,
			acquisition,
			analysis,
		};
	});
}

/** Preserve the original exclusions. Score only the target of each labeled case. */
export function headers(rows: HeaderRow[]) {
	assert.deepEqual(
		rows.map((r) => r.pattern),
		baseline.rows.map((r) => r.pattern),
	);
	return (["ordinary", "reload"] as const).map((mode) => {
		let hits = 0,
			positives = 0,
			falsePositives = 0;
		const gains: Record<string, number> = {};
		const lost: string[] = [];
		for (const [i, row] of rows.entries()) {
			const { id, expected } = baseline.rows[i];
			assert.equal(typeof row[mode], "boolean");
			if (expected) {
				positives++;
				if (row[mode]) hits++;
				if (mode === "reload" && !row.ordinary && row.reload) gains[id] = (gains[id] ?? 0) + 1;
				if (mode === "reload" && row.ordinary && !row.reload) lost.push(row.pattern);
			} else if (row[mode]) falsePositives++;
		}
		return {
			mode,
			hits,
			positives,
			falsePositives,
			controls: rows.length - positives,
			gains,
			lost,
		};
	});
}
