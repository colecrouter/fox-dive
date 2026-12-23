import { writeFileSync, mkdirSync } from "node:fs";
import { lockText } from "./locks.mts";
import assert from "node:assert/strict";
import { entryDir } from "../catalog/source.mts";

const [, , id, pkg, list, name = pkg] = process.argv;
assert(
	id &&
		/^[a-z][a-z0-9-]*$/.test(id) &&
		pkg &&
		list &&
		list.split(",").every((x) => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(x)) &&
		name.trim(),
	'Usage: vp run fingerprint:new id package export[,export...] "Display name"',
);
const reference = { package: pkg, exports: [...new Set(list.split(","))] };
const lock = lockText(reference);
const dir = entryDir(id, "catalog");
mkdirSync("catalog/technologies/" + id[0], { recursive: true });
mkdirSync(dir);
mkdirSync(dir + "/javascript");
const save = (file: string, data: unknown) =>
	writeFileSync(dir + "/" + file, JSON.stringify(data, null, 2) + "\n", { flag: "wx" });
save("technology.json", {
	name,
	status: "research",
	statusReason: "Replace scaffold examples with reviewed evidence and controls.",
	layers: ["client"],
	functions: ["utilities"],
	library: true,
	package: pkg,
});
save("javascript/references.json", reference);
writeFileSync(dir + "/javascript/references.lock", lock, { flag: "wx" });
writeFileSync(dir + "/javascript/fingerprints.txt", "[" + pkg + "]\n", { flag: "wx" });
console.log(
	dir + " created without accepted fingerprints. See docs/fingerprints.md for training and review.",
);
