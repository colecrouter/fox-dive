import type { Row } from "./report.mts";
import { createHash } from "node:crypto";

// Keep snapshot comparison usable before any generated catalogue exists.
export const digest = (x: unknown) => createHash("sha256").update(JSON.stringify(x)).digest("hex");

/**
 * Recall and false positives include Probable and Confirmed matches.
 * lower95 is the Wilson lower bound for precision among Confirmed matches
 * alone. With no confirmed cases there is no estimate.
 */
export function summary(rows: Pick<Row, "matched" | "expected" | "decision">[]) {
	const positives = rows.filter((x) => x.expected);
	const hits = positives.filter((x) => x.matched).length;
	const confirmed = rows.filter((row) => {
		const d = row.decision;
		return d?.scope === "technology" && d.confidence === "confirmed";
	});
	const n = confirmed.length;
	const wrong = confirmed.filter((x) => !x.expected).length;
	const p = n ? 1 - wrong / n : 0,
		z = 1.96;
	return {
		hits,
		positives: positives.length,
		recall: positives.length ? hits / positives.length : null,
		negatives: rows.length - positives.length,
		falsePositives: rows.filter((x) => !x.expected && x.matched).length,
		confirmed: n,
		wrongConfirmed: wrong,
		lower95: n
			? (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) /
				(1 + (z * z) / n)
			: null,
	};
}
