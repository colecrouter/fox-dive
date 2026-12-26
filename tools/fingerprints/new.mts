import { writeFileSync, mkdirSync } from "node:fs";
import { lockText, resolveSources } from "./locks.mts";
import assert from "node:assert/strict";
import { entryDir } from "../catalog/source.mts";

export function newFingerprint(args: string[]) {
	const [id, pkg, list, name = pkg, ...extra] = args;
	assert(
		!extra.length &&
			id &&
			/^[a-z][a-z0-9-]*$/.test(id) &&
			pkg &&
			list &&
			list.split(",").every((x) => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(x)) &&
			name.trim(),
		'Usage: vp run fingerprint:new id package export[,export...] "Display name"',
	);
	const reference = { package: pkg, exports: [...new Set(list.split(","))] };
	const [input] = resolveSources(reference);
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
		statusReason: "Add attributed functions and review bundle coverage and controls.",
		layers: ["client"],
		functions: ["utilities"],
		library: true,
		package: pkg,
	});
	save("javascript/references.json", reference);
	writeFileSync(
		dir + "/notes.md",
		`# ${name}\n\n- Package ownership, releases, exports and source terms\n- Controls, comparisons and coverage gaps\n- Artwork and attribution review (record the source or explain the fallback)\n`,
		{ flag: "wx" },
	);
	writeFileSync(dir + "/javascript/references.lock", lock, { flag: "wx" });
	// A header alone deliberately fails reference review. The watcher accepts
	// edits once the contributor supplies an attributed, observed function.
	writeFileSync(
		dir + "/javascript/references.js",
		`// Verify the source and license against the actual file before adding code.
// Keep applicable upstream notices alongside this file.
/**
 * @package ${pkg}
 * @version ${input.version}
 * @source ${input.resolved}
 * @license ${input.license ?? ""}
 */
`,
		{ flag: "wx" },
	);
	console.log(dir + " created with an attribution template and no accepted fingerprints.");
	console.log(
		"Collect observations before authoring. See docs/fingerprints.md#starting-a-reference-entry.",
	);
	console.log("Then run vp run fingerprints inspect " + id + " --watch");
}

if (import.meta.main) newFingerprint(process.argv.slice(2));
