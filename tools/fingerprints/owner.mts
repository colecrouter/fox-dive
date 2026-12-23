import assert from "node:assert/strict";
import { definitions } from "./source.mts";
// Exact ownership keeps shared utilities out of framework fingerprints.
const packages = new Map();
for (const d of definitions)
	for (const name of d.ownerPackages ?? []) {
		assert(
			!packages.has(name) && !definitions.some((other) => other.package === name),
			"Duplicate owner package " + name,
		);
		packages.set(name, d.package);
	}
const scopes = new Map();
for (const d of definitions)
	for (const scope of d.ownerScopes ?? []) {
		assert(!scopes.has(scope), "Duplicate owner scope " + scope);
		scopes.set(scope, d.package);
	}
export const owner = (path: string) => {
	if (!path?.includes("node_modules/")) return "?";
	const p = path
		.split("node_modules/")
		.at(-1)!
		.match(/^(@[^/]+\/)?[^/]+/)?.[0];
	return packages.get(p) ?? scopes.get(p?.split("/")[0] + "/") ?? p ?? "?";
};
