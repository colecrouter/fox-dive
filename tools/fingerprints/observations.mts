type Recipe = (typeof recipes)[number];
export type Observation = {
	key: string;
	paths: string[];
	name?: string;
	reason?: string;
	exportOf?: string;
	line?: number;
	offset?: number;
};
type Inventory = {
	builds: { dir: string; role: string; variant: string; entry: string; rows: Observation[] }[];
	controls: { truth: string[]; keys: string[] }[];
};
import { createHash } from "node:crypto";
import { readFileSync as read } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { definitions, snapshot } from "./source.mts";
export const directory = "tools/fingerprints/observations";
export const recipes = [
	...definitions,
	{ id: "_background", package: "", references: snapshot.background, exports: [] },
];
const digest = (bytes: string | Buffer) => createHash("sha256").update(bytes).digest("hex");

// Every cached observation depends on these exact file bytes, including
// comments. Keep explanations of the tracing algorithm in docs/fingerprints.md
// so documentation edits do not require rebuilding the entire corpus.
const tools = [
	"crates/fingerprint/src/extract.rs",
	"tools/fingerprints/hashes.mts",
	"Cargo.lock",
	"tools/fingerprints/training/trace.mts",
	"tools/fingerprints/training/audit-collect.mts",
	...[
		"owner.mts",
		"training/bundle.mts",
		"training/extract.mts",
		"training/package-lock.json",
		"training/current/package-lock.json",
		"training/inputs/package-lock.json",
	].map((f) => "tools/fingerprints/" + f),
].map((f) => digest(read(f)));

export const receipt = directory + "/inputs.sha256";
export const shared = digest(JSON.stringify(tools)) + "\n";

/** Check the shared collector and dependency versions once for the corpus. */
export function verifyInputs() {
	assert.equal(
		read(receipt, "utf8"),
		shared,
		"Shared inputs changed. Run vp run fingerprints collect",
	);
}

/** Track each recipe separately so an entry edit invalidates only its own cache. */
export function stamp(d: Recipe) {
	if (!("dir" in d)) return digest(JSON.stringify(snapshot.background));
	// Comparisons have a separate lock and never participate in attribution.
	// Preserve the original two-space serialization for existing receipts.
	const recipe = JSON.parse(read(d.dir + "/references.json", "utf8"));
	delete recipe.comparisons;
	delete recipe.sourceVariants;
	return digest(JSON.stringify(digest(JSON.stringify(recipe, null, 2) + "\n")));
}

/** Read the saved build observations and controls for one unchanged recipe. */
export function load(d: Recipe): Inventory {
	const data = JSON.parse(gunzipSync(read(directory + "/" + d.id + ".gz")).toString());
	assert(data.id === d.id && data.stamp === stamp(d), "Stale reference observations for " + d.id);
	return data;
}
