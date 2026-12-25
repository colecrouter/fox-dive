import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { comparisons } from "./comparisons.mts";
import { digest, hashes } from "./hashes.mts";
import { definitions, json } from "./source.mts";
import { load } from "./observations.mts";

type Example = { pattern: string; expected: boolean; keys: Set<string> };

// Greedy multi-cover. Give every reachable positive its first distinct vote
// before seeking a second. Never count two variants of one function twice.
export function shortlist(
	votes: Map<string, string>,
	cases: Example[],
	warnings: Iterable<string> = [],
) {
	const blocked = new Set(warnings);
	for (const c of cases) if (!c.expected) for (const k of c.keys) blocked.add(k);
	const positive = cases.filter((c) => c.expected);
	assert(positive.length, "Need positive examples");
	const hits = positive.map(() => new Set<string>());
	const candidates = [...votes]
		.filter(([key]) => !blocked.has(key))
		.sort(([a], [b]) => (a < b ? -1 : 1));
	const selected = new Map<string, string>();
	const groups = new Set<string>();
	const steps: { depth: number; groups: number; keys: string[] }[] = [];
	for (let depth = 1; depth <= 16; depth++) {
		for (;;) {
			let best: string | undefined,
				score = 0;
			for (const [key, fn] of candidates) {
				if (selected.has(key)) continue;
				const gain = positive.filter(
					(c, i) => hits[i].size < depth && !hits[i].has(fn) && c.keys.has(key),
				).length;
				if (!gain) continue;
				// Break ties by avoiding new groups, then preferring named functions.
				const value = 4 * gain + 2 * Number(groups.has(fn)) + Number(!fn.endsWith("<anonymous>"));
				if (value > score) {
					score = value;
					best = key;
				}
			}
			if (!best) break;
			const fn = votes.get(best)!;
			selected.set(best, fn);
			groups.add(fn);
			for (const [i, c] of positive.entries()) if (c.keys.has(best)) hits[i].add(fn);
		}
		if ([2, 4, 8, 16].includes(depth))
			steps.push({ depth, groups: groups.size, keys: [...selected.keys()] });
	}
	return {
		original: votes.size,
		groups: new Set(votes.values()).size,
		blocked: [...votes.keys()].filter((k) => blocked.has(k)),
		steps,
		functions: Object.fromEntries(selected),
		results: measure(votes, cases, steps),
	};
}

function measure(votes: Map<string, string>, cases: Example[], steps: { keys: string[] }[]) {
	const count = (c: Example, keys: Iterable<string>) =>
		new Set([...keys].filter((k) => c.keys.has(k)).map((k) => votes.get(k))).size;
	return cases.map((c) => ({
		pattern: c.pattern,
		expected: c.expected,
		full: count(c, votes.keys()),
		retained: steps.map((s) => count(c, s.keys)),
	}));
}

export function proposal(
	id: string,
	votes: Map<string, string>,
	manifest: string,
	frozen?: string,
) {
	const d = definitions.find((d) => d.id === id)!;
	const training: Example[] = load(d)
		.builds.filter((b) => b.role === "primary")
		.map((b) => ({
			pattern: "training " + b.variant,
			expected: true,
			keys: new Set(b.rows.filter((r) => r.reason !== "extractor only").map((r) => r.key)),
		}));
	const samples = json(manifest).samples;
	const cases: Example[] = [];
	const inputs = new Set<string>();
	for (const s of samples) {
		if (s.record !== d.package) continue;
		assert(!inputs.has(s.sha256), "Repeated sample " + s.file);
		inputs.add(s.sha256);
		const bytes = readFileSync(s.file);
		assert(
			typeof s.pattern === "string" &&
				typeof s.expected === "boolean" &&
				digest(bytes) === s.sha256,
			"Invalid sample " + s.file,
		);
		cases.push({
			pattern: s.pattern,
			expected: s.expected,
			keys: new Set(hashes(bytes.toString())),
		});
	}
	assert(inputs.size, "No samples for " + d.package);
	const catalogue = digest(JSON.stringify([...votes]));
	if (frozen) {
		const saved = json(frozen);
		assert(
			saved.id === id && saved.catalogue === catalogue,
			"Different detector or vote inventory",
		);
		const seen = new Set(saved.inputs);
		assert(
			[...inputs].every((k) => !seen.has(k)),
			"Replay contains a development sample",
		);
		const steps: { depth: number; groups: number; keys: string[] }[] = saved.steps;
		for (const step of steps)
			assert(
				step.keys.every((k) => votes.has(k)),
				"Unknown candidate key",
			);
		return { id, catalogue, steps, results: measure(votes, cases, steps) };
	}
	assert(
		cases.some((c) => !c.expected) && cases.some((c) => c.expected),
		"Supply usage examples and controls",
	);
	return {
		id,
		catalogue,
		inputs: [...inputs],
		...shortlist(votes, [...training, ...cases], comparisons(d).keys()),
	};
}
