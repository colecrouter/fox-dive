import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { lookup } from "@fox-dive/fingerprints";
import { bundles, example } from "../evaluation/bundles.mts";
import type { Input } from "../evaluation/report.mts";
import { hashes, digest } from "./hashes.mts";
import type { plan, research } from "./grouped.mts";
import { json, names } from "./source.mts";

type Sample = {
	split: string;
	record: string;
	expected: boolean;
	pattern: string;
	file: string;
	sha256: string;
};
type Manifest = { current?: string; samples?: Sample[]; remove?: string[] };

// Each canonical function contributes once, including when several transforms
// survive. Give the strongest matching variant the vote in weighted trials.
export function policies(groups: Map<string, number>) {
	const count = groups.size;
	const modules = new Set([...groups.keys()].map((fn) => fn.split("#")[0])).size;
	let specificity = 0,
		overlap = 0;
	for (const [fn, owners] of groups) {
		specificity += fn.endsWith("<anonymous>") ? 0.5 : 1;
		overlap += 1 / owners;
	}
	return {
		count,
		modules,
		current: count >= 2,
		three: count >= 3,
		four: count >= 4,
		five: count >= 5,
		diverse: modules >= 2,
		named: specificity >= 2,
		discount: overlap >= 2 - 1e-12,
	};
}

export async function scoreCatalogue(
	records: ReturnType<typeof plan>,
	inventory: ReturnType<typeof research>,
	manifest?: string,
) {
	const config: Manifest = manifest ? json(manifest) : {};
	const current = resolve(config.current ?? "tools/fingerprints/training/current");
	const db = readFileSync("dist/assets/catalog.bin");
	const find = lookup(db);
	const sources = new Map<string, Set<string>>();
	const owners = new Map<string, string>();
	// Include experimental and rejected observations in the overlap census.
	// Several distributions of one technology still count as one source.
	for (const { d, data } of inventory.entries) {
		for (const name of names(d)) owners.set(name, d.id);
		for (const build of data.builds)
			for (const row of build.rows) {
				if (row.reason === "extractor only") continue;
				if (!sources.has(row.key)) sources.set(row.key, new Set());
				sources.get(row.key)!.add(d.id);
			}
	}
	const active = new Map([...records].filter(([, r]) => r.votes.size));
	const census = [];
	for (const [name, { votes }] of active) {
		const groups = new Map<string, number>();
		let shared = 0;
		for (const [key, fn] of votes) {
			const n = sources.get(key)!.size;
			if (n > 1) shared++;
			groups.set(fn, Math.min(groups.get(fn) ?? Infinity, n));
			assert(
				find(key)?.some((h) => h.name === name && h.vote !== undefined),
				"Rebuild before scoring " + name,
			);
		}
		census.push({ name, id: owners.get(name), keys: votes.size, shared, ...policies(groups) });
	}
	const removed = new Set(config.remove ?? []);
	for (const key of removed)
		assert(/^[a-f0-9]{24}$/.test(key) && find(key)?.length, "Unknown removal " + key);
	type Result = ReturnType<typeof policies> &
		Omit<Sample, "file" | "sha256"> & { sha256?: string; retained: number };
	const results: Result[] = [];
	function score(
		split: string,
		record: string,
		pattern: string,
		expected: boolean,
		keys: string[],
		sha256?: string,
	) {
		const { votes } = records.get(record) ?? {};
		assert(votes, "Unknown production record " + record);
		const groups = new Map<string, number>(),
			ids = new Set<number>(),
			retained = new Set<string>();
		for (const key of keys) {
			const fn = votes.get(key);
			if (fn && !removed.has(key)) retained.add(fn);
			if (fn) groups.set(fn, Math.min(groups.get(fn) ?? Infinity, sources.get(key)!.size));
			for (const h of find(key) ?? [])
				if (h.name === record && h.vote !== undefined) ids.add(h.vote);
		}
		assert.equal(groups.size, ids.size, "Stale packed groups for " + record);
		results.push({
			split,
			record,
			pattern,
			expected,
			sha256,
			retained: retained.size,
			...policies(groups),
		});
	}
	// Whole builds are a training ceiling. Keep them apart from export usage
	// and labeled cases. Evaluate only the main package on its own primary build.
	for (const { d, data } of inventory.entries) {
		if (!active.has(d.package)) continue;
		for (const b of data.builds)
			if (b.role === "primary")
				score(
					"primary",
					d.package,
					b.variant,
					true,
					b.rows.filter((r) => r.reason !== "extractor only").map((r) => r.key),
				);
	}
	// A control can retain multiple dependencies. Include zero-vote targets.
	for (const { d, data } of inventory.entries)
		for (const [i, c] of data.controls.entries()) {
			// Index once per script rather than scanning every function for each target.
			const matches = new Map<string, string[]>();
			for (const key of c.keys)
				for (const { name } of find(key) ?? []) {
					if (!matches.has(name)) matches.set(name, []);
					matches.get(name)!.push(key);
				}
			for (const name of active.keys())
				if (!name.includes(":"))
					score("exports", name, d.id + " " + i, c.truth.includes(name), matches.get(name) ?? []);
		}
	for (const { d } of inventory.entries) {
		const file = d.dir + "/../evaluation.json";
		if (!active.has(d.package) || !existsSync(file)) continue;
		for (const row of json(file) as Input[])
			if (row.bundle || row.js !== undefined) {
				const js = row.js ?? (await example(row, d.package, current));
				assert(js.trim(), "Empty JavaScript input");
				score("development", d.package, row.pattern, row.expected, hashes(js), digest(js));
			}
	}
	for (const split of ["baseline", "holdout"])
		for (const row of await bundles(split, current))
			score(split, row.id, row.pattern, row.expected, hashes(row.js), digest(row.js));
	for (const sample of config.samples ?? []) {
		assert(
			typeof sample.expected === "boolean" && sample.split && sample.pattern,
			"Invalid scoring sample",
		);
		const bytes = readFileSync(sample.file);
		assert.equal(digest(bytes), sample.sha256, sample.file);
		score(
			sample.split,
			sample.record,
			sample.pattern,
			sample.expected,
			hashes(bytes.toString()),
			sample.sha256,
		);
	}
	// Keep the denominators separate. These samples differ in both provenance
	// and how much exposure the selection process has had to them.
	const summary = Object.fromEntries(
		[...new Set(results.map((r) => r.split))].map((split) => {
			const rows = results.filter((r) => r.split === split);
			function tally(expected: boolean) {
				const cases = rows.filter((r) => r.expected === expected);
				const totals = Object.fromEntries(
					(["current", "three", "four", "five", "diverse", "named", "discount"] as const).map(
						(k) => [k, cases.filter((r) => r[k]).length],
					),
				);
				return {
					cases: cases.length,
					...totals,
					afterRemoval: [2, 3, 4, 5].map((n) => cases.filter((r) => r.retained >= n).length),
				};
			}
			return [split, { positives: tally(true), controls: tally(false) }];
		}),
	);
	console.log(
		JSON.stringify(
			{ database: digest(db), removed: [...removed], summary, census, results },
			null,
			2,
		),
	);
}
