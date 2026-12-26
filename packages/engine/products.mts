import { confidence } from "./decision.mts";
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

const levels = [...confidence, "Observed", "Review", "Family only", "Runtime only"];
export function products(findings: Finding[]) {
	const groups = new Map<
		string,
		Finding & { evidence: (Omit<Finding, "catalogVersion"> & { package?: string })[] }
	>();
	for (const finding of findings) {
		const runtime = finding.level === "Runtime only";
		const component = runtime ? runtimes.get(finding.name) : roots.get(finding.id);
		const root = component?.relationships.componentOf
			? roots.get(component.relationships.componentOf[0])
			: component;
		const id = root?.id ?? finding.id;
		let item = groups.get(id);
		const level = runtime && root ? root.productRuntimes![finding.name] : finding.level;
		if (!item) {
			item = {
				...finding,
				id,
				name: root?.name ?? finding.name,
				level,
				layers: root?.layers ?? finding.layers ?? [],
				functions: root?.functions ?? finding.functions ?? [],
				relationships: root?.relationships ?? finding.relationships ?? {},
				signals: [],
				why: [],
				files: [],
				evidence: [],
			};
			groups.set(id, item);
		}
		if (levels.indexOf(level) < levels.indexOf(item.level)) item.level = level;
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
			level: finding.level,
			files: finding.files,
			why: finding.why,
		});
		if (component?.relationships.componentOf && component.label)
			item.why.push("Component: " + component.label + ".");
		else if (pkg && pkg !== item.name && !finding.why.includes("Reference package: " + pkg + "."))
			item.why.push("Component: " + pkg + ".");
		item.why.push(...finding.why);
		for (const index of finding.files) if (!item.files.includes(index)) item.files.push(index);
	}
	return [...groups.values()].sort(
		(a, b) => a.level.localeCompare(b.level) || a.name.localeCompare(b.name),
	);
}
