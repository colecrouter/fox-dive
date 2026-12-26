import { technology, type Decision } from "./decision.mts";
import type { Evidence, Finding } from "./types.mts";
import type { Product } from "./products.mts";
import { explain } from "./observations.mts";

const labels = {
	confirmed: "Confirmed match",
	probable: "Probable",
	possible: "Possible",
} as const;
// Compatibility with frozen evaluation rows and pre-migration CLI reports.
export function level(d?: Decision) {
	if (!d) return null;
	if (d.scope === "family") return "Family only";
	if (d.scope === "runtime") return "Runtime only";
	if (d.scope === "implementation") return "Observed";
	return d.confidence ? labels[d.confidence] : "Review";
}
// Frozen snapshots contain only the original label. They cannot recover
// runtime match confidence. Only direct technology claims count in metrics.
export function historicalClaim(label: string | null) {
	if (label === labels.confirmed) return technology("confirmed");
	if (label === labels.probable) return technology("probable");
	if (label === labels.possible) return technology("possible");
	return undefined;
}

export function serialize(f: Evidence | Finding | Product) {
	const { decision, observations, ...rest } = f;
	const first = "evidence" in f ? f.evidence[0].decision : decision;
	return {
		...rest,
		decision,
		observations,
		level: level(decision),
		kind: decision.scope === "implementation" ? "implementation" : "technology",
		...(first.scope === "runtime" || first.scope === "family"
			? { matchLevel: labels[first.confidence] }
			: {}),
		why: explain(observations),
		...("evidence" in f
			? {
					evidence: f.evidence.map((e) => ({
						...e,
						level: level(e.decision),
						why: explain(e.observations),
					})),
				}
			: {}),
	};
}
