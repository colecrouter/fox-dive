import { compare, rank, technology } from "./decision.mts";
import type { Finding } from "./types.mts";
import type { Technology } from "../technologies/types.mts";
import { technologies } from "@fox-dive/technologies";

// Group only explicitly related findings after scoring. A component is never
// additional corroboration for its parent or for another component.
const roots = new Map(
	Object.entries(technologies).map(([name, meta]) => [
		meta.id,
		{ ...meta, name: meta.label ?? name },
	]),
);
const runtimes = new Map<string, Technology & { name: string }>();
for (const meta of roots.values())
	for (const runtime of Object.keys(meta.productRuntimes ?? {})) runtimes.set(runtime, meta);

export type Product = Finding & {
	evidence: (Omit<Finding, "catalogVersion"> & { package?: string })[];
};
export function products(findings: Finding[]) {
	const groups = new Map<string, Product>();
	for (const finding of findings) {
		const runtime = finding.decision.scope === "runtime";
		const component = runtime ? runtimes.get(finding.name) : roots.get(finding.id);
		const root = component?.relationships.componentOf
			? roots.get(component.relationships.componentOf[0])
			: component;
		const id = root?.id ?? finding.id;
		let item = groups.get(id);
		const decision =
			runtime && root?.productRuntimes?.[finding.name] === "Probable"
				? technology("probable")
				: finding.decision;
		if (!item) {
			item = {
				...finding,
				id,
				name: root?.name ?? finding.name,
				decision,
				layers: root?.layers ?? finding.layers ?? [],
				functions: root?.functions ?? finding.functions ?? [],
				relationships: root?.relationships ?? finding.relationships ?? {},
				signals: [],
				observations: [],
				files: [],
				evidence: [],
			};
			groups.set(id, item);
		}
		if (rank(decision) < rank(item.decision)) item.decision = decision;
		const pkg = runtime
			? finding.name
			: finding.files.length || finding.signals?.some((s) => s.key === "package")
				? component?.package
				: undefined;
		item.signals.push(...(finding.signals ?? []));
		item.evidence.push({
			signals: finding.signals ?? [],
			layers: finding.layers ?? [],
			functions: finding.functions ?? [],
			relationships: finding.relationships ?? {},
			id: finding.id,
			name: finding.name,
			package: pkg,
			decision: finding.decision,
			files: finding.files,
			observations: finding.observations,
		});
		if (component?.relationships.componentOf && component.label)
			item.observations.push({ type: "component", name: component.label });
		else if (
			pkg &&
			pkg !== item.name &&
			!finding.observations.some((o) => o.type === "fingerprint" && o.reference === pkg)
		)
			item.observations.push({ type: "component", name: pkg });
		item.observations.push(...finding.observations);
		for (const index of finding.files) if (!item.files.includes(index)) item.files.push(index);
	}
	return [...groups.values()].sort(compare);
}
