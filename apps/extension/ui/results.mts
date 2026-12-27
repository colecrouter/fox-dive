import { explain } from "@fox-dive/engine/observations";
import type { Finding } from "../../../packages/engine/types.mts";
import { technologies } from "@fox-dive/technologies";

const entries = Object.values(technologies);
const byId = new Map(entries.map((meta) => [meta.id, meta]));
const parents = new Set(entries.flatMap((meta) => meta.relationships.componentOf ?? []));
const alphabetic = new Intl.Collator("en", { sensitivity: "base" });

/** Preserve individual packages for lookup. Unlike the CLI product summary,
 * the popup keeps components separate and uses the decision for the confidence
 * of a shared runtime or family whose exact package is unresolved. */
export function popupRows(findings: Finding[]) {
	const confirmed = new Set(
		findings
			.filter((f) => f.decision.scope === "technology" && f.decision.confidence === "confirmed")
			.map((f) => f.name),
	);
	return (
		findings
			.filter((f) => f.decision.disposition === "reported")
			// A confirmed package already accounts for its same-named shared code.
			.filter((f) => f.decision.scope !== "family" || !confirmed.has(f.id.slice(7)))
			.map((finding) => {
				const info = byId.get(finding.id);
				let name =
					finding.decision.scope === "family" ? finding.id.slice(7) : (info?.label ?? finding.name);
				// A product label like "D3 modules" would hide which core package matched.
				if (parents.has(finding.id) && info?.package && name.toLowerCase() !== info.package)
					name = info.package;
				const level = finding.decision.confidence;
				const confidence =
					level === "confirmed"
						? "Confirmed"
						: level === "probable"
							? "Likely"
							: level === "possible"
								? "Possible"
								: "Observed";
				return {
					finding,
					why: explain(finding.observations),
					info,
					name,
					confidence,
					library: info?.library ?? !info,
				};
			})
			.sort((a, b) => Number(a.library) - Number(b.library) || alphabetic.compare(a.name, b.name))
	);
}

const categories = {
	client: "Frontend",
	server: "Server",
	content: "Content",
	integration: "Integrations",
	build: "Build tools",
	infrastructure: "Infrastructure",
	network: "Network",
	document: "Document",
	library: "Libraries",
};

// Use the first catalogue layer as the lookup location for multi-layer entries.
export function popupSections(rows: ReturnType<typeof popupRows>) {
	const groups = Object.groupBy(rows, (row) =>
		row.library || !row.info ? "library" : row.info.layers[0],
	);
	return Object.entries(categories).flatMap(([id, label]) =>
		groups[id] ? [{ id, label, rows: groups[id] }] : [],
	);
}

// Preserve familiar acronyms and punctuation when displaying the catalogue vocabulary.
export function tagLabel(tag: string) {
	if (["cdn", "cms", "dom", "http", "ssg", "ui"].includes(tag)) return tag.toUpperCase();
	if (tag === "e-commerce") return "E-commerce";
	if (tag === "date-time") return "Date & time";
	return tag.charAt(0).toUpperCase() + tag.slice(1).replaceAll("-", " ");
}

export type ResultRow = ReturnType<typeof popupRows>[number];
