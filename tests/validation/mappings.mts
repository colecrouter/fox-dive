import assert from "node:assert/strict";
import { decode } from "@jridgewell/sourcemap-codec";

type PublishedMap = { version: number; file: string; sources: string[]; mappings: string };

// Independent label derivation for the pinned, flat webpack maps. A listed
// source with no generated segments or only type information casts no vote.
export function mappedSegments(map: PublishedMap, file: string, targets: string[]) {
	assert.equal(map.version, 3);
	assert.equal(map.file, file);
	const owners = map.sources.map((source) => {
		const path = source.replaceAll("\\", "/").split("/");
		const index = path.lastIndexOf("node_modules");
		if (index < 0 || /\.(?:ts|tsx|flow)$/i.test(source)) return;
		const owner = path[index + 1];
		if (targets.includes(owner)) return owner;
	});
	const counts = new Map<string, number>();
	for (const line of decode(map.mappings)) {
		for (const segment of line) {
			if (segment.length === 1) continue;
			const index = segment[1];
			assert(index >= 0 && index < owners.length, "Source index outside map");
			const owner = owners[index];
			if (owner) counts.set(owner, (counts.get(owner) ?? 0) + 1);
		}
	}
	return Object.fromEntries(counts);
}
