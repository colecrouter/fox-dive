import type { Entry } from "../../packages/technologies/types.mts";
// Compile the full graph first. Keep scoring and grouping dependencies strict
// in production, but omit optional links to unavailable integrations.
export function supportedEntries(entries: Entry[]) {
	const supported = entries.filter((d) => d.status === "supported");
	const ids = new Set(supported.map((d) => d.id));
	return supported.map((d) =>
		d.integratesWith ? { ...d, integratesWith: d.integratesWith.filter((id) => ids.has(id)) } : d,
	);
}
