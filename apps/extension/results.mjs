import { technologies } from "@fox-dive/technologies";

const entries = Object.values(technologies);
const byId = new Map(entries.map((meta) => [meta.id, meta]));
const parents = new Set(entries.flatMap((meta) => meta.relationships.componentOf ?? []));
const alphabetic = new Intl.Collator("en", { sensitivity: "base" });

// inspect already combines repeated evidence. Keep each identity and its own level.
export function popupRows(findings) {
	return findings
		.filter((f) => f.level !== "Review")
		.map((finding) => {
			const info = byId.get(finding.id);
			let name = info?.label ?? finding.name;
			// A product label like "D3 modules" would hide which core package matched.
			if (parents.has(finding.id) && info?.package && name.toLowerCase() !== info.package)
				name = info.package;
			const confidence =
				finding.level === "Confirmed match"
					? "Highly likely"
					: finding.level === "Probable"
						? "Likely"
						: finding.level;
			return { finding, info, name, confidence, library: info?.library ?? !info };
		})
		.sort((a, b) => Number(a.library) - Number(b.library) || alphabetic.compare(a.name, b.name));
}
