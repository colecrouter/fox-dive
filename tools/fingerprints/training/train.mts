import { definitions, snapshot, format } from "../source.mts";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { minify } from "@swc/core";
import { TraceMap } from "@jridgewell/trace-mapping";
import { reference, es, code } from "./bundle.mts";
import assert from "node:assert/strict";

export async function train(target: string) {
	const root = resolve("tools/fingerprints/training");
	const {
		instance: { exports: wasm },
	} = await WebAssembly.instantiate(readFileSync("dist/assets/engine.wasm"));
	const w = wasm as {
		reset(): void;
		reserve(size: number): number;
		memory: WebAssembly.Memory;
		chunk(size: number): number;
		hashes(): number;
		output(): number;
	};
	function hashes(js: string): string[] {
		w.reset();
		const bytes = Buffer.from(js);
		const ptr = w.reserve(bytes.length);
		new Uint8Array(w.memory.buffer, ptr, bytes.length).set(bytes);
		assert.equal(w.chunk(bytes.length), 0);
		const n = w.hashes();
		return JSON.parse(Buffer.from(w.memory.buffer, w.output(), n).toString());
	}
	const negative = new Set(),
		owners = new Map(),
		blocked = new Map(),
		pools = new Map(),
		families = new Map(),
		allRefs = new Map();
	function add(map: Map<string, Set<string>>, h: string, values: Iterable<string>) {
		if (!map.has(h)) map.set(h, new Set());
		for (const v of values) map.get(h)!.add(v);
	}
	async function bundle(p: string, dir = "inputs") {
		const refs: Record<string, Set<string>> = {},
			all = new Set();
		for (const min of [true, false]) {
			const { js, map } = await es(resolve(root, dir), code(p, "*"), min, true);
			function collect(text: string, m: TraceMap | null, parent: TraceMap | null) {
				assert(m);
				reference(text, m, parent, refs);
				for (const h of hashes(text)) all.add(h);
			}
			collect(js, map, null);
			if (!min) {
				const r = await minify(js, { compress: true, mangle: true, ecma: 2022, sourceMap: true });
				collect(r.code, new TraceMap(r.map!), map);
			}
		}
		return { all, refs };
	}
	for (const p of snapshot.background) for (const h of (await bundle(p)).all) negative.add(h);
	for (const d of definitions) {
		const p = d.package,
			{ refs } = await bundle(p, "current");
		const set = new Set();
		allRefs.set(p, refs);
		pools.set(p, set);
		for (const [h, labels] of Object.entries(refs)) {
			add(owners, h, labels);
			if (labels.has(p)) set.add(h);
		}
		for (const [dir, entries] of [
			["inputs", d.references],
			["current", d.current],
		] as const)
			for (const entry of entries ?? []) {
				const { refs } = await bundle(entry, dir);
				for (const [h, labels] of Object.entries(refs))
					if (labels.size === 1 && labels.has(entry.match(/^(@[^/]+\/)?[^/]+/)![0])) {
						set.add(h);
						add(owners, h, [p]);
					}
			}
		if (d.siblings) {
			const family = new Set();
			families.set(d.family, family);
			for (const sibling of d.siblings)
				for (const h of (await bundle(sibling)).all) if (set.has(h)) family.add(h);
		}
		// Every training bundle that emitted a hash must contain its proposed owner.
		for (const entry of d.exports)
			for (const min of [true, false]) {
				const { js, truth } = await es(resolve(root, "current"), code(p, entry), min);
				const text = min
					? js
					: (await minify(js, { compress: true, mangle: true, ecma: 2022 })).code;
				for (const h of hashes(text)) {
					if (!blocked.has(h)) blocked.set(h, new Set(truth));
					else
						for (const name of blocked.get(h))
							if (!truth.includes(name)) blocked.get(h).delete(name);
				}
			}
		console.log("Analyzed", p);
	}
	const groups = Object.create(null);
	for (const d of definitions) {
		const p = d.package;
		const specific = [...pools.get(p)].filter(
			(h) =>
				owners.get(h).size === 1 &&
				!negative.has(h) &&
				(!blocked.has(h) || blocked.get(h).has(p)) &&
				!families.get(d.family)?.has(h),
		);
		if (d.familyOnly) for (const h of specific) families.get(d.family).add(h);
		groups[p] = d.familyOnly ? [] : specific;
		for (const child of d.runtimes ?? [])
			groups["runtime:" + child] = Object.keys(allRefs.get(p)).filter(
				(h) => owners.get(h).size === 1 && owners.get(h).has(child) && !negative.has(h),
			);
	}
	for (const [name, values] of families)
		groups["family:" + name] = [...values].filter((h) => !negative.has(h));
	for (const d of definitions) {
		const dir = resolve(target, d.id);
		mkdirSync(dir, { recursive: true });
		writeFileSync(dir + "/fingerprints.txt", format(d, groups));
	}
	return groups;
}
