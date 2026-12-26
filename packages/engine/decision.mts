import type { Evidence } from "./types.mts";

// Only confidence levels can satisfy detection prerequisites. A confirmed
// family/runtime match still leaves the particular product unresolved.
export const confidence = ["Confirmed match", "Probable", "Possible"] as const;
export const priority = [...confidence, "Review"] as readonly string[];
export function strong(level?: string) {
	return level === confidence[0] || level === confidence[1];
}

export function decision(hit: Evidence) {
	const scope =
		hit.level === "Runtime only"
			? "runtime"
			: hit.level === "Family only"
				? "family"
				: hit.kind === "implementation"
					? "implementation"
					: "technology";
	return {
		name: hit.name,
		scope,
		confidence: confidence.find((level) => level === (hit.matchLevel ?? hit.level)) ?? null,
		disposition: hit.level === "Review" ? "review" : "reported",
	} as const;
}

export type Qualification = {
	name: string;
	base: { required: number; matched: number };
	expanded: { required: number; matched: number } | null;
	// Group numbers are local to this record and index build. Ungrouped keys
	// use the parser's hash. Per-file occurrences do not increase vote counts.
	votes: { file: number; base?: number | string; expanded?: string }[];
	qualified: boolean;
	structural: boolean;
};
