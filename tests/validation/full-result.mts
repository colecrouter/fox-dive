import assert from "node:assert/strict";

type Label = {
	id: string;
	expected: "present" | "absent" | "unknown";
	source: string;
};

type Finding = {
	id: string;
	name: string;
	confidence: string;
	scope: string;
	why: readonly string[];
};

type Observation = {
	id: string;
	pattern: string;
	variant: string;
	phase: string;
	source: string;
	expected: boolean;
	labels?: readonly Label[];
	findings: readonly Finding[];
};

function required(value: string) {
	assert(typeof value === "string" && value.trim(), "Missing identity or provenance");
	return value;
}

/** One outcome per product per observation. Keep every popup reason, even
 * when multiple rows refer to one product or the label is unknown. */
export function scoreFullResults(rows: readonly Observation[]) {
	const seen = new Set<string>();
	const outcomes = rows.flatMap(
		({ id, pattern, variant, phase, source, expected, labels, findings }) => {
			const key = JSON.stringify([id, pattern, variant, phase].map(required));
			assert(!seen.has(key), "Duplicate observation " + key);
			seen.add(key);
			assert.equal(typeof expected, "boolean");
			const truth = new Map<string, Label>();
			for (const label of [
				{ id, expected: expected ? ("present" as const) : ("absent" as const), source },
				...(labels ?? []),
			]) {
				assert(!truth.has(label.id), "Duplicate label " + label.id);
				assert(["present", "absent", "unknown"].includes(label.expected));
				required(label.source);
				truth.set(required(label.id), label);
			}
			for (const finding of findings) {
				required(finding.id);
				required(finding.name);
				assert(["Confirmed", "Likely", "Possible", "Observed"].includes(finding.confidence));
				assert(
					["technology", "family", "runtime", "implementation"].includes(finding.scope),
					"Unknown finding scope",
				);
				assert(finding.why.length > 0, "Finding lacks reasons");
				finding.why.forEach(required);
				if (!truth.has(finding.id))
					truth.set(finding.id, {
						id: finding.id,
						expected: "unknown",
						source: "Unassigned finding",
					});
			}
			return Array.from(truth.values(), (label) => {
				const evidence = findings.filter((f) => f.id === label.id);
				const detected = evidence.some(
					(f) =>
						f.scope === "technology" && (f.confidence === "Confirmed" || f.confidence === "Likely"),
				);
				const outcome: "unknown" | "hit" | "miss" | "collision" | "clear" =
					label.expected === "unknown"
						? "unknown"
						: label.expected === "present"
							? detected
								? "hit"
								: "miss"
							: detected
								? "collision"
								: "clear";
				return {
					target: id,
					pattern,
					variant,
					phase,
					observationSource: source,
					...label,
					evidence,
					outcome,
				};
			});
		},
	);
	const counts = { hit: 0, miss: 0, collision: 0, clear: 0, unknown: 0 };
	const targets = { ...counts };
	const secondary = { ...counts };
	let findings = 0;
	for (const row of outcomes) {
		counts[row.outcome]++;
		const group = row.id === row.target ? targets : secondary;
		group[row.outcome]++;
		findings += row.evidence.length;
	}
	return { observations: rows.length, findings, counts, targets, secondary, outcomes };
}

/** An incomplete acquisition cannot establish either a miss or a clear control. */
export function completeScan(row: {
	scan: Pick<
		import("../comparison/measure.mts").Scan,
		| "partialCSS"
		| "runtimeSampled"
		| "runtimeUnavailable"
		| "candidates"
		| "analyzed"
		| "overflow"
		| "failures"
	>;
	failedRequests: readonly unknown[];
	httpErrors: readonly unknown[];
	consoleErrors: readonly unknown[];
}) {
	const { scan } = row;
	return !(
		row.httpErrors.length ||
		row.failedRequests.length ||
		row.consoleErrors.length ||
		scan.partialCSS ||
		scan.runtimeUnavailable ||
		scan.runtimeSampled ||
		scan.failures.length ||
		scan.overflow ||
		scan.analyzed !== scan.candidates
	);
}
