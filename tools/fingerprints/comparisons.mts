import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { shared } from "./observations.mts";
import { json, type Definition } from "./source.mts";

export function comparisonStamp(entries: string[], packages: unknown, builds: unknown) {
	return createHash("sha256")
		.update(shared)
		.update(readFileSync("tools/fingerprints/training/comparisons.mts"))
		.update(JSON.stringify([entries, packages, builds]))
		.digest("hex");
}

// Keep controls separate from the ownership census. A package can legitimately
// embed another technology, so even an exact match is advisory and local.
export function comparisons(d: Definition) {
	const path = d.dir + "/comparisons.lock";
	const index = new Map<string, string[]>();
	if (!d.comparisons) {
		assert(!existsSync(path), "Remove unused " + path);
		return index;
	}
	const refresh = "Run vp run fingerprints comparisons " + d.id;
	assert(existsSync(path), refresh);
	const { packages, builds, stamp } = json(path);
	assert.equal(stamp, comparisonStamp(d.comparisons, packages, builds), refresh);
	for (const { entry, variant, keys } of builds) {
		const pkg = entry.match(/^(@[^/]+\/)?[^/]+/)[0];
		const version = packages.packages["node_modules/" + pkg].version;
		for (const key of keys) {
			if (!index.has(key)) index.set(key, []);
			index.get(key)!.push(entry + " (" + version + ", " + variant + ")");
		}
	}
	return index;
}
