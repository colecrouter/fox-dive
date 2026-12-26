export type Confidence = "confirmed" | "probable" | "possible";
export type Decision =
	| { scope: "technology"; confidence: Confidence; disposition: "reported" }
	| { scope: "runtime" | "family"; confidence: "confirmed" | "probable"; disposition: "reported" }
	| { scope: "implementation"; confidence: null; disposition: "reported" }
	| { scope: "technology"; confidence: null; disposition: "review" };

export const review = { scope: "technology", confidence: null, disposition: "review" } as const;
export const observed = {
	scope: "implementation",
	confidence: null,
	disposition: "reported",
} as const;
export function technology(confidence: Confidence) {
	return { scope: "technology", confidence, disposition: "reported" } as const;
}
export function strong(d?: Decision) {
	return d?.scope === "technology" && (d.confidence === "confirmed" || d.confidence === "probable");
}

// Grouping may promote a component to a product. Page merges compare only
// technology decisions and cannot promote shared code to a product.
function category(d: Decision) {
	return d.scope === "technology" ? (d.confidence ?? "review") : d.scope;
}
type Category = ReturnType<typeof category>;
const priority: Record<Category, number> = {
	confirmed: 0,
	probable: 1,
	possible: 2,
	implementation: 3,
	review: 4,
	family: 5,
	runtime: 6,
};
export function rank(d: Decision) {
	return priority[category(d)];
}

// Keep existing report order independent of scoring priority.
const displayOrder: Record<Category, number> = {
	confirmed: 0,
	family: 1,
	implementation: 2,
	possible: 3,
	probable: 4,
	review: 5,
	runtime: 6,
};
export function compare(
	a: { name: string; decision: Decision },
	b: { name: string; decision: Decision },
) {
	return (
		displayOrder[category(a.decision)] - displayOrder[category(b.decision)] ||
		a.name.localeCompare(b.name)
	);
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
