import type { Definition } from "./source.mts";
type Recipe = Pick<Definition, "dir" | "package" | "references" | "current" | "siblings">;
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

// Keep historical source labels stable in the published provenance inventory.
// Only direct dependencies are eligible, never incidental transitive packages.
export const inputRoots = ["hundred/current", "hundred/older", "catalog/inputs"];
const trees = inputRoots.map(
	(input) =>
		JSON.parse(
			readFileSync(
				new URL("./training/" + input.split("/")[1] + "/package-lock.json", import.meta.url),
				"utf8",
			),
		).packages,
);
function source(index: number, alias: string) {
	const tree = trees[index];
	assert(
		Object.hasOwn(tree[""].dependencies, alias),
		"Missing locked direct dependency " + alias + " in " + inputRoots[index],
	);
	const {
		name = alias,
		version,
		license = null,
		resolved,
		integrity,
	} = tree["node_modules/" + alias];
	assert(version && resolved && integrity, "Expected registry dependency " + alias);
	return { input: inputRoots[index], alias, name, version, license, resolved, integrity };
}
const packageName = (entry: string) => entry.match(/^(@[^/]+\/)?[^/]+/)![0];
export function resolveSources(d: Omit<Recipe, "dir">) {
	const current = new Set([d.package, ...(d.current ?? []).map(packageName)]);
	const sources = [...current].map((alias) => source(0, alias));
	if (Object.hasOwn(trees[1][""].dependencies, d.package)) sources.push(source(1, d.package));
	const extras = [...(d.references ?? []), ...(d.siblings ?? [])];
	for (const alias of [...new Set(extras.map(packageName))].sort()) sources.push(source(2, alias));
	return sources;
}
export function lockText(d: Omit<Recipe, "dir">) {
	return JSON.stringify({ sources: resolveSources(d) }, null, 2) + "\n";
}
export function refreshLocks(entries: Recipe[]) {
	const changes = entries
		.map((d) => [d.dir + "/references.lock", lockText(d)])
		.filter(([path, text]) => !existsSync(path) || readFileSync(path, "utf8") !== text);
	for (const [path, text] of changes) writeFileSync(path, text);
	return changes.length;
}
export function checkLock(d: Recipe) {
	const file = d.dir + "/references.lock";
	const text = lockText(d);
	assert(
		existsSync(file) && readFileSync(file, "utf8") === text,
		file + " missing or stale. Run vp run fingerprints lock",
	);
	return JSON.parse(text).sources as ReturnType<typeof resolveSources>;
}
export function comparisonSource(alias: string) {
	return source(2, alias);
}

/** Explicit runtime and owner packages can be transitive in the primary build. */
export function currentVersion(name: string): string | undefined {
	return trees[0]["node_modules/" + name]?.version;
}
