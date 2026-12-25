import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { minify } from "@swc/core";
import { code, es } from "./bundle.mts";
import { hashes } from "../hashes.mts";
import { comparisonStamp } from "../comparisons.mts";
import { json, type Definition } from "../source.mts";

// Resolve only this technology's requested controls. Reuse npm's locked graph
// on refresh, and never import or execute the resulting third-party bundles.
export async function buildComparisons(d: Definition) {
	const dir = mkdtempSync(join(tmpdir(), "fox-comparisons-"));
	const path = d.dir + "/comparisons.lock";
	try {
		const entries = d.comparisons!;
		const dependencies = Object.fromEntries(
			entries.map((entry) => [entry.match(/^(@[^/]+\/)?[^/]+/)![0], "*"]),
		);
		const lock = join(dir, "package-lock.json");
		writeFileSync(
			join(dir, "package.json"),
			JSON.stringify({ name: "comparisons", private: true, dependencies }),
		);
		let command = "install";
		if (existsSync(path)) {
			const previous = json(path).packages;
			writeFileSync(lock, JSON.stringify(previous));
			const pinned = Object.keys(previous.packages[""].dependencies).sort();
			if (JSON.stringify(pinned) === JSON.stringify(Object.keys(dependencies).sort()))
				command = "ci";
		}
		execFileSync(
			"npm",
			[command, "--ignore-scripts", "--no-audit", "--no-fund", "--prefer-offline"],
			{ cwd: dir, stdio: "inherit" },
		);
		const builds = [];
		for (const entry of entries) {
			const input = code(entry, "*");
			const readable = await es(dir, input, false);
			const min = await es(dir, input, true);
			const swc = await minify(readable.js, { compress: true, mangle: true, ecma: 2022 });
			for (const [variant, js] of Object.entries({
				readable: readable.js,
				min: min.js,
				swc: swc.code,
			})) {
				const keys = [...new Set(hashes(js))].sort();
				builds.push({ entry, variant, keys });
			}
		}
		const packages = json(lock);
		return (
			JSON.stringify(
				{ stamp: comparisonStamp(entries, packages, builds), packages, builds },
				null,
				2,
			) + "\n"
		);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}
