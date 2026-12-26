import { strong } from "@fox-dive/engine/decision";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { inspect } from "@fox-dive/engine";
import { engine } from "@fox-dive/parser";
import { lookup } from "@fox-dive/fingerprints";
import { bundles } from "../evaluation/bundles.mts";
import { digest } from "../evaluation/deployments/cohort.mts";
import direct from "../evaluation/deployments/comparison/cache.json" with { type: "json" };
import extra from "../evaluation/deployments/comparison/modules/extra.json" with { type: "json" };
import { load, recipes } from "./observations.mts";

import { policies, subset, type RecordVotes } from "./subset.mts";
type Bundle = { id: string; pattern: string; expected: boolean; js: string };
const current = resolve("tools/fingerprints/training/current");
const training = createRequire(new URL("./training/package.json", import.meta.url));

/** Keep the standalone shim controls apart from the frozen evaluation cases.
 * Never execute the fixture sources. Only the installed build tools run. */
async function collisionCases(): Promise<Bundle[]> {
	const read = (path: string) => readFileSync(join(current, "node_modules", path), "utf8");
	const shim = read("setimmediate/setImmediate.js");
	const zip = read("jszip/dist/jszip.js");
	assert(zip.includes(shim.trim()), "Review the embedded shim before repeating this experiment");
	const cases: Bundle[] = [];
	for (const [name, source, expected] of [
		["setimmediate", shim, false],
		["jszip", zip, true],
	] as const) {
		const es = training("esbuild").transformSync(source, { minify: true }).code;
		const swc = (
			await training("@swc/core").minify(source, { compress: true, mangle: true, ecma: 2022 })
		).code;
		for (const [variant, js] of [
			["original", source],
			["esbuild", es],
			["swc", swc],
		]) {
			cases.push({ id: "jszip", pattern: name + " " + variant, expected, js });
		}
	}
	cases.push({
		id: "jszip",
		pattern: "jszip distributed minified",
		expected: true,
		js: read("jszip/dist/jszip.min.js"),
	});
	return cases;
}

// Compare against the two disclosed artifacts that prompted this investigation.
// These are observations, never negative labels inferred from missing metadata.
function disclosures(dir: string) {
	return Object.entries({ ...direct, ...extra })
		.filter(([url]) => url.includes("/_nuxt/vendor.") || url.endsWith("/vue-googlemaps/build.js"))
		.map(([url, meta]) => {
			assert(meta);
			const bytes = readFileSync(join(dir, meta.sha256));
			assert.equal(digest(bytes), meta.sha256);
			return { url, js: bytes.toString() };
		});
}

export async function audit(
	records: RecordVotes[],
	pack: (rows: RecordVotes[]) => Buffer,
	cache?: string,
) {
	const full = pack(records);
	assert(
		full.equals(readFileSync("dist/assets/catalog.bin")),
		"Rebuild production assets before auditing",
	);
	const wasm = readFileSync("dist/assets/engine.wasm");
	const signals = JSON.parse(readFileSync("dist/assets/signals.json", "utf8"));
	const controls = recipes.flatMap((d) => load(d).controls);
	const observed = new Set(controls.flatMap((c) => c.keys));
	const fixed = {
		baseline: await bundles("baseline", current),
		holdout: await bundles("holdout", current),
	};
	const collision = await collisionCases();
	// JSZip pins an older pako than the top-level development control. Keep
	// these separate so compression code never selects the shim experiment.
	const compression = ["pako", "pako.min", "pako_inflate.min", "pako_deflate.min"].map((name) => ({
		id: "jszip",
		pattern: name,
		expected: false,
		js: readFileSync(
			join(current, "node_modules/jszip/node_modules/pako/dist", name + ".js"),
			"utf8",
		),
	}));
	const sites = cache ? disclosures(cache) : [];
	if (cache) assert.equal(sites.length, 2);

	// Remove whole source groups for the targeted trial, even when only one
	// transformed key collides. No deployment artifact contributes to selection.
	const scan = await engine(wasm, full, signals);
	const shared = new Set<string>();
	const zip = records.find((r) => r.name === "jszip")!;
	for (const c of collision.filter((c) => !c.expected)) {
		scan([c.js], (name, key) => {
			if (name === "jszip") shared.add(zip.votes.get(key)!);
		});
	}
	const support = records.map(({ name, votes }) => {
		const used = [...votes].filter(([k]) => observed.has(k));
		return {
			name,
			keys: votes.size,
			groups: new Set(votes.values()).size,
			seenKeys: used.length,
			seenGroups: new Set(used.map(([, fn]) => fn)).size,
		};
	});

	const results = [];
	for (const policy of policies) {
		const rows = subset(policy, records, observed, shared);
		const bytes = pack(rows);
		const candidate = await engine(wasm, bytes, signals);

		function matches(js: string, id: string) {
			const script: { code: string; error?: string } = { code: js };
			const hits = inspect(candidate, [script]);
			assert(!script.error, script.error);
			return hits.some((h) => h.id === id && strong(h.decision));
		}

		function score(cases: Bundle[]) {
			const missed: string[] = [],
				falsePositives: string[] = [];
			for (const c of cases) {
				const hit = matches(c.js, c.id);
				if (hit !== c.expected) (hit ? falsePositives : missed).push(c.id + " " + c.pattern);
			}
			const positives = cases.filter((c) => c.expected).length;
			return {
				positives,
				hits: positives - missed.length,
				controls: cases.length - positives,
				missed,
				falsePositives,
			};
		}

		// Training controls contain runtime keys and retained package names, not
		// source. Count exact package thresholds only. Shared runtimes and families
		// cannot be labeled using package presence alone.
		const find = lookup(bytes);
		const owners = new Set(
			rows.filter((r) => !r.name.includes(":") && r.votes.size).map((r) => r.name),
		);
		let supported = 0,
			unexpected = 0;
		for (const c of controls) {
			const votes = new Map<string, Set<number>>();
			for (const key of c.keys)
				for (const hit of find(key) ?? []) {
					if (!owners.has(hit.name)) continue;
					assert(hit.vote !== undefined);
					if (!votes.has(hit.name)) votes.set(hit.name, new Set());
					votes.get(hit.name)!.add(hit.vote);
				}
			for (const [name, ids] of votes)
				if (ids.size >= 2) {
					if (c.truth.includes(name)) supported++;
					else unexpected++;
				}
		}

		results.push({
			policy,
			bytes: bytes.length,
			keys: rows.reduce((n, r) => n + r.votes.size, 0),
			supported,
			unexpected,
			baseline: score(fixed.baseline),
			holdout: score(fixed.holdout),
			collision: score(collision),
			compression: score(compression),
			siteHits: cache ? sites.filter((s) => matches(s.js, "jszip")).map((s) => s.url) : null,
		});
	}
	console.log(
		JSON.stringify(
			{ database: digest(full), controls: controls.length, shared: [...shared], support, results },
			null,
			2,
		),
	);
}
