import assert from "node:assert/strict";
import { references, exactKey } from "./author.mts";
import { comparisons } from "./comparisons.mts";
import { plan, type research } from "./grouped.mts";
import { checkLock, currentVersion } from "./locks.mts";
import { names, type Definition, type Groups } from "./source.mts";

type Inventory = ReturnType<typeof research>;

// Recover the trainer's record order from observations, independently of
// source layout. Family records follow sibling build order.
export function exactInspector(
	d: Definition,
	inventory: Inventory,
	hashes: (js: string) => string[],
) {
	const { data, siblings } = inventory.entries.find((e) => e.d.id === d.id)!;
	const controls = comparisons(d);
	const locks = checkLock(d);
	const observed = new Map<string, Set<string>>();
	const family = new Set<string>();
	const dependencies = new Map<string, Set<string>>();
	for (const role of ["primary", "alternate", "current", "sibling"]) {
		const builds = data.builds.filter((b) => b.role === role);
		for (const entry of new Set(builds.map((b) => b.entry))) {
			const alias = entry.match(/^(@[^/]+\/)?[^/]+/)![0];
			for (const variant of ["min", "readable", "swc"]) {
				const b = builds.find((b) => b.entry === entry && b.variant === variant)!;
				const lock = locks.find((s) => s.alias === alias && s.input.endsWith("/" + b.dir))!;
				for (const row of b.rows) {
					if (row.reason === "extractor only") continue;
					if (role === "sibling") {
						family.add(row.key);
						continue;
					}
					if (role === "primary") {
						for (const path of row.paths) {
							const pkg = path
								.split("node_modules/")
								.at(-1)
								?.match(/^(@[^/]+\/)?[^/]+/)?.[0];
							if (!pkg) continue;
							if (!dependencies.has(row.key)) dependencies.set(row.key, new Set());
							dependencies.get(row.key)!.add(pkg);
						}
					}
					if (!observed.has(row.key)) observed.set(row.key, new Set());
					observed.get(row.key)!.add(lock.name + "@" + lock.version);
				}
			}
		}
	}
	return async (text: string) => {
		const selected = new Map<string, string>(),
			lines: string[] = [],
			errors: string[] = [];
		const refs = references(text, true);
		const keys = new Set<string>();
		for (const ref of refs) {
			const pkg = ref.origin.package;
			const key = exactKey(ref.code, hashes, ref.node);
			const runtime = d.runtimes?.includes(pkg);
			const record = runtime
				? "runtime:" + pkg
				: d.familyOnly || siblings.has(key)
					? "family:" + d.family
					: d.package;
			assert(!selected.has(key), "Duplicate exact reference at line " + ref.line);
			if (pkg === d.package)
				assert(
					observed.get(key)?.has(pkg + "@" + ref.origin.version),
					"Unobserved release at line " + ref.line,
				);
			else {
				assert(
					(runtime || d.ownerPackages?.includes(pkg)) &&
						dependencies.get(key)?.has(pkg) &&
						currentVersion(pkg) === ref.origin.version,
					"Unobserved owner or release at line " + ref.line,
				);
			}
			selected.set(key, record);
			keys.add(key);
		}
		const groups: Groups = {};
		for (const name of names(d)) {
			const order = name.startsWith("family:") ? [...family, ...observed.keys()] : observed.keys();
			groups[name] = [...new Set(order)].filter((k) => selected.get(k) === name);
		}
		const records = plan(groups, inventory, keys);
		for (const [key, name] of selected) {
			const result = records.get(name);
			const group = result?.votes.get(key);
			const overlap = controls.get(key);
			const line =
				key +
				"  " +
				name +
				"  " +
				(group ?? result?.rejected.get(key) ?? "unobserved") +
				(overlap ? "  comparison overlap: " + overlap.join(", ") : "");
			lines.push(line);
			if (!group) errors.push(line);
		}
		return { groups, lines, keys, errors, additions: groups[d.package] };
	};
}
