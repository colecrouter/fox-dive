import { review, compare } from "./decision.mts";
import { technologies, version } from "@fox-dive/technologies";

// The build selects the catalog. No inferred aliases or parent packages.
const labels = new Map<string, string>();
for (const [name, meta] of Object.entries(technologies))
	if (meta.package) labels.set(meta.package, name);

export function packageName(pkg: string) {
	return labels.get(pkg);
}

// Attach declarations after scoring so they cannot satisfy prerequisites,
// promote a weak finding or manufacture evidence for a script.
export function addPackageObservations(
	findings: import("./types.mts").Finding[],
	observations: { package: string; channel: string; input: number }[],
) {
	const byId = new Map(findings.map((f) => [f.id, f]));
	for (const { package: pkg, channel, input } of observations) {
		const name = packageName(pkg);
		if (!name) continue;
		const { id, layers, functions, relationships } = technologies[name];
		let hit = byId.get(id);
		if (!hit) {
			hit = {
				id,
				name,
				layers,
				functions,
				relationships,
				catalogVersion: version,
				decision: review,
				files: [],
				observations: [],
				signals: [],
			};
			findings.push(hit);
			byId.set(id, hit);
		}
		if (
			hit.signals.some(
				(s) => s.key === "package" && s.channels.includes(channel) && s.input === input,
			)
		)
			continue;
		hit.signals.push({ key: "package", channels: [channel], package: pkg, input });
		hit.observations.push({ type: "declaration", package: pkg, channel, input });
	}
	return findings.sort(compare);
}
