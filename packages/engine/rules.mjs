import { rules } from "@fox-dive/technologies/generated";
export { rules };
export function mergePage(findings, page, definitions = rules) {
	const byName = new Map(findings.map((x) => [x.name, x]));
	const eligible = new Map();
	for (const r of definitions) {
		const matched = Object.keys(r.signals).filter((k) => page[k] === true);
		const score = matched.reduce((s, k) => s + r.signals[k], 0);
		if (score && (score >= (r.review ?? 3) || byName.has(r.name)))
			eligible.set(r.name, { ...r, score, matched });
	}
	function add(name, level, why, kind = "technology", pageKeys = []) {
		const f = byName.get(name);
		if (f) {
			if (level === "Confirmed match" || (f.level === "Review" && level === "Probable"))
				f.level = level;
			f.why.push(...why);
			(f.pageKeys ??= []).push(...pageKeys);
		} else {
			const item = { name, level, why, kind, pageKeys, files: [] };
			findings.push(item);
			byName.set(name, item);
		}
	}
	const strong = (n) => ["Confirmed match", "Probable"].includes(byName.get(n)?.level);
	// Resolve positive prerequisites to a fixed point. An exclusion only
	// suppresses weaker page evidence. Never discard direct bundle evidence.
	const pending = [...eligible.values()].sort(
		(a, b) => b.score - a.score || a.name.localeCompare(b.name),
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
				r.kind === "implementation"
					? "Observed"
					: r.matched.some((k) => r.direct?.includes(k))
						? "Confirmed match"
						: r.score >= 3
							? "Probable"
							: "Review",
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
