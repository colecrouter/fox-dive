import type { Evidence } from "./types.mts";
import type { Decision } from "./decision.mts";
import { observed, rank, review, strong, technology } from "./decision.mts";
import type { Rule } from "../technologies/types.mts";
import { rules } from "@fox-dive/technologies/generated";
export { rules };

export function mergePage(
	findings: Evidence[],
	page: Record<string, unknown>,
	definitions: Rule[] = rules,
) {
	const byName = new Map(findings.map((f) => [f.name, f]));
	const pending: {
		rule: Rule;
		decision: Decision;
		observations: Evidence["observations"];
		keys: string[];
		done?: boolean;
	}[] = [];
	for (const r of definitions) {
		const keys = Object.keys(r.signals).filter((k) => page[k] === true);
		if (!keys.length) continue;
		const patterns = (r.combinations ?? []).filter((c) => c.allOf.every((k) => page[k] === true));
		const strengths = new Set([
			...keys.map((k) => r.signals[k]),
			...patterns.map((p) => p.specificity),
		]);
		const decision = strengths.has("identifying")
			? technology("confirmed")
			: strengths.has("distinctive")
				? technology("probable")
				: patterns.length
					? technology("possible")
					: review;
		if (decision.disposition === "review" && !r.review && !byName.has(r.name)) continue;
		const observations: Evidence["observations"] = keys.map((key) => ({
			type: "page",
			key,
			specificity: r.signals[key],
			reason: r.reasons?.[key] ?? key,
		}));
		for (const p of patterns)
			observations.push({ type: "combination", allOf: p.allOf, specificity: p.specificity });
		pending.push({ rule: r, decision, observations, keys });
	}
	function add(
		name: string,
		decision: Decision,
		observations: Evidence["observations"],
		pageKeys: string[] = [],
	) {
		const f = byName.get(name);
		if (f) {
			if (
				f.decision.scope === "technology" &&
				decision.scope === "technology" &&
				rank(decision) < rank(f.decision)
			)
				f.decision = decision;
			f.observations.push(...observations);
			(f.pageKeys ??= []).push(...pageKeys);
		} else {
			const item = { name, decision, observations, pageKeys, files: [] };
			findings.push(item);
			byName.set(name, item);
		}
	}
	const established = (name: string) => strong(byName.get(name)?.decision);
	// Process stronger candidates first. Retry prerequisites after implications.
	// Exclusions block pending rules and never erase an established finding.
	pending.sort(
		(a, b) => rank(a.decision) - rank(b.decision) || a.rule.name.localeCompare(b.rule.name),
	);
	let changed = true;
	while (changed) {
		changed = false;
		for (const item of pending) {
			const r = item.rule;
			if (item.done || !(r.requires ?? []).every(established) || r.excludes?.some(established))
				continue;
			item.done = true;
			changed = true;
			add(
				r.name,
				r.kind === "implementation" ? observed : item.decision,
				item.observations,
				item.keys,
			);
			if (established(r.name))
				for (const target of r.implies ?? [])
					add(target, technology("probable"), [{ type: "implied", by: r.name, target }]);
		}
	}
}
