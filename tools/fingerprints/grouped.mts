import type { Observation } from "./observations.mts";
type Selection = {
	include?: string[];
	exclude?: Record<string, string>;
	aliases?: Record<string, string>;
	recover?: string[];
	shared?: string[] | string[][];
	commonjs?: string;
};
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { load, recipes, verifyInputs } from "./observations.mts";
import { owner } from "./owner.mts";
import { names, json } from "./source.mts";

const root = (entry: string) => entry.match(/^(@[^/]+\/)?[^/]+/)![0];
function add<T>(map: Map<string, Set<T>>, key: string, value: T) {
	if (!map.has(key)) map.set(key, new Set());
	map.get(key)!.add(value);
}

// Resolve ownership *before* applying selections. Even a rejected function
// or an experimental package can invalidate a previously unique signature.
export function research() {
	verifyInputs();
	const owners = new Map<string, Set<string>>(),
		negative = new Set<string>(),
		controls = new Map<string, Set<string>>(),
		entries = [];

	for (const d of recipes) {
		const data = load(d);
		const siblings = new Set<string>(),
			primary = new Map<string, Set<string>>(),
			extra = new Map<string, Map<string, Set<string>>>();
		for (const b of data.builds) {
			for (const r of b.rows) {
				if (b.role === "background" || b.role === "sibling") {
					if (r.reason !== "extractor only")
						(b.role === "background" ? negative : siblings).add(r.key);
					continue;
				}
				if (r.reason === "runtime only") continue;
				if (b.role === "primary") {
					for (const path of r.paths) {
						if (path === "?") continue;
						const label = owner(path);
						add(owners, r.key, label);
						add(primary, r.key, label);
					}
				} else {
					if (!extra.has(b.entry)) extra.set(b.entry, new Map());
					for (const path of r.paths)
						if (path !== "?") add(extra.get(b.entry)!, r.key, owner(path));
				}
			}
		}
		for (const [entry, keys] of extra)
			for (const [key, labels] of keys)
				if (labels.size === 1 && labels.has(root(entry))) add(owners, key, d.package);
		for (const c of data.controls)
			for (const key of c.keys) {
				if (!controls.has(key)) controls.set(key, new Set(c.truth));
				else
					for (const label of controls.get(key)!)
						if (!c.truth.includes(label)) controls.get(key)!.delete(label);
			}
		if ("dir" in d) entries.push({ d, data, siblings, primary });
	}
	return { owners, negative, controls, entries };
}

// Select modules or individual functions only after global ownership and function attribution.
export function selection(config: Selection, id: string) {
	assert(
		config && typeof config === "object" && !Array.isArray(config),
		"Expected selection object",
	);
	assert(
		Object.keys(config).every((k) =>
			["include", "exclude", "aliases", "recover", "shared", "commonjs"].includes(k),
		),
		"Unknown selection field",
	);
	const { include, exclude = {}, aliases = {}, recover = [], shared, commonjs } = config;
	assert(
		include === undefined ||
			(Array.isArray(include) &&
				include.length &&
				include.every((s) => typeof s === "string" && /^[^#\s][^#]*(?:#[^#\s][^#]*)?$/.test(s)) &&
				new Set(include).size === include.length),
		"Expected distinct module paths or qualified functions",
	);
	assert(
		exclude && typeof exclude === "object" && !Array.isArray(exclude),
		"Expected function exclusions",
	);
	assert(
		aliases && typeof aliases === "object" && !Array.isArray(aliases),
		"Expected module aliases",
	);
	const paths = new Set();
	for (const [from, to] of Object.entries(aliases)) {
		assert(
			typeof to === "string" &&
				from &&
				to &&
				!from.includes("#") &&
				!to.includes("#") &&
				!Object.hasOwn(aliases, to),
			"Invalid module alias",
		);
		paths.add(from);
		paths.add(to);
	}
	// A flat list is the original single-set form. Each source function must
	// identify exactly one set, including when only one variant names it.
	const sets: string[][] = [];
	if (shared !== undefined) {
		assert(Array.isArray(shared) && shared.length, "Expected shared function sets");
		if (shared.every(Array.isArray)) sets.push(...shared);
		else {
			assert(
				shared.every((fn) => typeof fn === "string"),
				"Mixed shared function sets",
			);
			sets.push(shared);
		}
	}
	for (const list of [recover, ...sets, commonjs === undefined ? [] : [commonjs]]) {
		assert(
			Array.isArray(list) &&
				list.every((fn) => typeof fn === "string" && /^[^#]+#[^#]+$/.test(fn)) &&
				new Set(list).size === list.length,
			"Expected distinct qualified functions",
		);
	}
	const byMember = new Map<string, string[]>();
	for (const group of sets) {
		assert(
			group.length >= 2 && new Set(group.map((fn) => fn.split("#")[0])).size === 1,
			"Expected shared functions in one module",
		);
		for (const fn of group) {
			assert(!byMember.has(fn), "Overlapping shared functions: " + fn);
			byMember.set(fn, group);
		}
	}
	// A whole-module entry would silently override a narrower selection.
	for (const fn of include ?? []) {
		if (!fn.includes("#")) continue;
		assert(!include?.includes(fn.split("#")[0]), "Redundant function selection");
		assert(!Object.hasOwn(exclude, fn), "Conflicting function selection");
	}
	const pending = new Set([...(include ?? []), ...Object.keys(exclude)]);
	const unused = new Set([
		...recover.map((fn) => "recover " + fn),
		...sets.map(([first]) => "shared " + first),
	]);
	if (commonjs) unused.add("commonjs " + commonjs);
	return {
		resolve(rows: Partial<Observation>[]) {
			const names = new Set<string>();
			const gaps: Partial<Observation>[] = [];
			for (const row of rows) {
				if (!row.reason) {
					assert(row.name, "Missing source name");
					names.add(row.name);
				} else if (row.reason !== "no enclosing function" || row.paths?.length !== 1)
					return { reason: row.reason };
				else if (commonjs && row.exportOf === commonjs) {
					names.add(commonjs + " [module.exports]");
					unused.delete("commonjs " + commonjs);
				} else gaps.push(row);
			}
			const [fn] = names;
			if (gaps.length) {
				// An exact key traced in another build of the same physical file can
				// repair an unmapped span, never an owner conflict or a different file.
				if (
					names.size !== 1 ||
					!recover.includes(fn) ||
					!rows.every((row) => row.paths?.length === 1 && row.paths[0] === gaps[0].paths![0])
				)
					return { reason: "no enclosing function" };
				unused.delete("recover " + fn);
			}
			const group = byMember.get(fn);
			if (names.size > 1) {
				if (!group || names.size !== group.length || !group.every((n) => names.has(n)))
					return { reason: "ambiguous source" };
				unused.delete("shared " + group[0]);
			}
			// Collapse even unambiguous variants of a shared implementation.
			return { fn: group?.[0] ?? fn };
		},
		canonical(fn: string) {
			const [path] = fn.split("#");
			paths.delete(path);
			return Object.hasOwn(aliases, path) ? aliases[path] + fn.slice(path.length) : fn;
		},
		reason(fn: string) {
			const path = fn.split("#")[0];
			if (include && !include.includes(path)) {
				if (!include.includes(fn)) return "module or function not selected";
				pending.delete(fn);
			}
			pending.delete(path);
			if (!Object.hasOwn(exclude, fn)) return;
			assert(typeof exclude[fn] === "string" && exclude[fn].trim(), "Missing exclusion reason");
			pending.delete(fn);
			return exclude[fn];
		},
		finish() {
			assert(!unused.size, id + " unused attribution " + [...unused]);
			assert(!paths.size, id + " unknown module aliases " + [...paths]);
			assert(!pending.size, id + " unknown selections " + [...pending]);
		},
	};
}

/** Check approved keys against all known owners before selecting functions. Rejected observations remain available for collision review. */
export function plan(
	approved: Record<string, string[]>,
	inventory = research(),
	drafts?: ReadonlySet<string>,
) {
	const { owners, negative, controls, entries } = inventory;
	const records = new Map<string, { votes: Map<string, string>; rejected: Map<string, string> }>();

	for (const { d, data, siblings, primary } of entries) {
		if (!Object.hasOwn(approved, d.package)) continue;
		const path = d.dir + "/selection.json";
		const filter = selection(existsSync(path) ? json(path) : {}, d.id);

		for (const name of names(d)) {
			if (!Object.hasOwn(approved, name)) continue;
			const runtime = name.startsWith("runtime:"),
				family = name.startsWith("family:");
			const expected = runtime ? name.slice(8) : d.package;
			const candidates = new Map<string, Set<Observation>>(),
				rejected = new Map<string, string>();
			const keys = new Set(approved[name]);

			// A key can survive several transformations. Collect every source
			// attribution before deciding whether the key can represent one function.
			for (const b of data.builds) {
				if (b.role === "sibling" || (runtime && b.role !== "primary")) continue;
				for (const r of b.rows) {
					if (!keys.has(r.key)) continue;
					const source = owner(r.paths[0]);
					if (
						(!r.reason || r.reason === "no enclosing function") &&
						source !== expected &&
						!(b.role === "alternate" && source === root(b.entry))
					) {
						rejected.set(r.key, "different owner");
						continue;
					}
					add(candidates, r.key, r);
				}
			}

			// A family may share code with its siblings. An exact package match
			// requires ownership evidence that distinguishes it from those siblings.
			const votes = new Map<string, string>();
			for (const key of keys) {
				const labels = owners.get(key);
				const unique = labels?.size === 1 && labels.has(expected);
				const valid = runtime
					? unique && primary.get(key)?.has(expected)
					: family && siblings.has(key)
						? labels?.has(expected)
						: unique &&
							!siblings.has(key) &&
							(!controls.has(key) || controls.get(key)!.has(expected));
				// An inspector must explain rejected drafts without weakening the assertion
				// for the approved inventory, including on production builds.
				if (drafts?.has(key) && (!valid || negative.has(key))) {
					const others = [...(labels ?? [])].filter((label) => label !== expected);
					rejected.set(
						key,
						negative.has(key)
							? "background collision"
							: siblings.has(key)
								? "shared with sibling"
								: others.length
									? "shared with " + others.join(", ")
									: !labels?.size
										? "unobserved"
										: "control conflict",
					);
					continue;
				}
				assert(valid && !negative.has(key), name + " unverified ownership " + key);

				const choices = candidates.get(key);
				if (rejected.has(key)) continue;
				if (!choices && drafts?.has(key)) {
					rejected.set(key, "unobserved in this entry");
					continue;
				}
				assert(choices, name + " missing observation " + key);
				const resolved = filter.resolve([...choices]);
				if (resolved.reason) {
					rejected.set(key, resolved.reason);
					continue;
				}

				// Several hashes can resolve to the same function. The packed group
				// ID makes those variants count as one base vote across all chunks.
				const fn = filter.canonical(resolved.fn!);
				const reason = filter.reason(fn);
				if (reason) {
					rejected.set(key, reason);
					continue;
				}
				votes.set(key, fn);
			}

			records.set(name, { votes, rejected });
		}

		filter.finish();
	}

	return records;
}

/** Assign stable record-local IDs in sorted source order, then emit them in the same order as the packed keys. */
export function encode(votes: Map<string, string>) {
	const ids = new Map([...new Set(votes.values())].sort().map((fn, i) => [fn, i]));
	assert(ids.size <= 65536, "Too many fingerprint groups");

	const width = ids.size > 256 ? 2 : 1;
	const bytes = Buffer.alloc(votes.size * width);
	let offset = 0;
	for (const fn of votes.values()) offset = bytes.writeUIntLE(ids.get(fn)!, offset, width);
	return { bytes, width };
}
