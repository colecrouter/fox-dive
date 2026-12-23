import type { Evidence } from "./types.mts";
import type { Rule } from "../technologies/types.mts";
import { rules } from "@fox-dive/technologies/generated";
export { rules };

const priority = ["Confirmed match", "Probable", "Possible", "Review"];

/** Merge page evidence in place. Prerequisites use the strongest known match and supporting evidence requires an explicit combination. */
export function mergePage(
	findings: Evidence[],
	page: Record<string, unknown>,
	definitions: Rule[] = rules,
) {
	const byName = new Map(findings.map((x) => [x.name, x]));
	const eligible = new Map<string, Rule & { level: string; matched: string[]; done?: boolean }>();
	for (const r of definitions) {
		const matched = Object.keys(r.signals).filter((k) => page[k] === true);
		if (!matched.length) continue;
		// Supporting checks can only qualify through a named pattern. Never sum votes.
		const strengths = new Set(matched.map((k) => r.signals[k]));
		const patterns = (r.combinations ?? []).filter((c) => c.allOf.every((k) => page[k] === true));
		for (const c of patterns) strengths.add(c.specificity);
		const level = strengths.has("identifying")
			? "Confirmed match"
			: strengths.has("distinctive")
				? "Probable"
				: patterns.length
					? "Possible"
					: "Review";
		if (level !== "Review" || r.review || byName.has(r.name))
			eligible.set(r.name, { ...r, level, matched });
	}

	// A bundle hit and a page rule can name the same technology. Preserve
	// both explanations and upgrade only comparable confidence levels.
	function add(
		name: string,
		level: string,
		why: string[],
		kind = "technology",
		pageKeys: string[] = [],
	) {
		const f = byName.get(name);
		if (f) {
			if (
				priority.includes(level) &&
				priority.includes(f.level) &&
				priority.indexOf(level) < priority.indexOf(f.level)
			)
				f.level = level;
			f.why.push(...why);
			(f.pageKeys ??= []).push(...pageKeys);
		} else {
			const item = { name, level, why, kind, pageKeys, files: [] };
			findings.push(item);
			byName.set(name, item);
		}
	}

	const strong = (n: string) =>
		["Confirmed match", "Probable"].includes(byName.get(n)?.level ?? "");

	// Try stronger candidates first. A newly added match or implied parent
	// can satisfy a prerequisite skipped earlier, so retry pending rules until
	// no more qualify. Exclusions block pending rules and never erase a hit.
	const pending = [...eligible.values()].sort(
		(a, b) => priority.indexOf(a.level) - priority.indexOf(b.level) || a.name.localeCompare(b.name),
	);
	let changed = true;
	while (changed) {
		changed = false;
		for (const r of pending) {
			if (r.done || !(r.requires ?? []).every(strong)) continue;
			if (r.excludes?.some(strong)) continue;
			r.done = true;
			changed = true;
			add(
				r.name,
				r.kind === "implementation" ? "Observed" : r.level,
				r.matched.map((k) => r.reasons?.[k] ?? k),
				r.kind,
				r.matched,
			);
			if (strong(r.name))
				for (const parent of r.implies ?? [])
					add(parent, "Probable", [r.name + " implies " + parent + "."]);
		}
	}
}
