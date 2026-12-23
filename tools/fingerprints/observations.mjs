import { createHash } from "node:crypto";
import { readFileSync as read } from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { definitions, snapshot } from "./source.mjs";
export const directory = "tools/fingerprints/observations";
export const recipes = [
	...definitions,
	{ id: "_background", package: "", references: snapshot.background, exports: [] },
];
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const tools = [
	"crates/fingerprint/src/extract.rs",
	"Cargo.lock",
	"labs/fingerprint-inventory/trace.mts",
	"labs/fingerprint-inventory/audit-collect.mts",
	...[
		"owner.mjs",
		"training/bundle.mjs",
		"training/extract.mjs",
		"training/package-lock.json",
		"training/current/package-lock.json",
		"training/inputs/package-lock.json",
	].map((f) => "tools/fingerprints/" + f),
].map((f) => digest(read(f)));
export const receipt = directory + "/inputs.sha256";
export const shared = digest(JSON.stringify(tools)) + "\n";
export function verifyInputs() {
	assert.equal(
		read(receipt, "utf8"),
		shared,
		"Shared inputs changed. Run vp run fingerprints collect",
	);
}
export function stamp(d) {
	const config = d.package ? digest(read(d.dir + "/references.json")) : snapshot.background;
	return digest(JSON.stringify(config));
}
export function load(d) {
	const data = JSON.parse(gunzipSync(read(directory + "/" + d.id + ".gz")));
	assert(data.id === d.id && data.stamp === stamp(d), "Stale reference observations for " + d.id);
	return data;
}
