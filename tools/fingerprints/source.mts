export type Groups = Record<string, string[]>;
export type Definition = {
	id: string;
	dir: string;
	package: string;
	exports: string[];
	current?: string[];
	references?: string[];
	siblings?: string[];
	runtimes?: string[];
	ownerScopes?: string[];
	ownerPackages?: string[];
	comparisons?: string[];
	sourceVariants?: "exact";
	family?: string;
	familyOnly?: boolean;
	compact?: { name: string; both: string[]; base: string[]; expanded: string[] };
};
import { globSync, readFileSync, existsSync } from "node:fs";
import { dirname, basename } from "node:path";
import { checked } from "../catalog/source.mts";
import assert from "node:assert/strict";

export const json = (path: string) => JSON.parse(readFileSync(path, "utf8"));
export const snapshot: Record<"comparisonPackages" | "background" | "order" | "compact", string[]> =
	json("tools/fingerprints/snapshot.json");
export const definitions: Definition[] = globSync(
	"catalog/technologies/*/*/javascript/references.json",
)
	.sort()
	.map((path) => {
		const dir = dirname(path);
		const d = checked("references", path) as Omit<Definition, "dir" | "id" | "compact">;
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
export function names(d: Definition) {
	return [
		d.package,
		...(d.runtimes ?? []).map((x) => "runtime:" + x),
		...(d.siblings ? ["family:" + d.family] : []),
	];
}
export function format(d: Definition, groups: Groups) {
	return names(d)
		.map((n) => "[" + n + "]\n" + groups[n].map((h) => h + "\n").join(""))
		.join("");
}
