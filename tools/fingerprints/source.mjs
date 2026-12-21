import { globSync, readFileSync, existsSync } from "node:fs";
import { dirname, basename } from "node:path";
import { checked } from "../catalog/source.mjs";
import assert from "node:assert/strict";

export const json = (path) => JSON.parse(readFileSync(path));
export const snapshot = json("tools/fingerprints/snapshot.json");
export const definitions = globSync("catalog/technologies/*/*/javascript/references.json")
	.sort()
	.map((path) => {
		const dir = dirname(path);
		const d = checked("references", path);
		const id = basename(dirname(dir));
		return {
			...d,
			id,
			dir,
			compact: existsSync(dir + "/compact.json") ? json(dir + "/compact.json") : null,
		};
	});
assert.equal(
	new Set(definitions.map((d) => d.package)).size,
	definitions.length,
	"Duplicate reference package",
);
export function names(d) {
	return [
		d.package,
		...(d.runtimes ?? []).map((x) => "runtime:" + x),
		...(d.siblings ? ["family:" + d.family] : []),
	];
}
export function format(d, groups) {
	return names(d)
		.map((n) => "[" + n + "]\n" + groups[n].map((h) => h + "\n").join(""))
		.join("");
}
