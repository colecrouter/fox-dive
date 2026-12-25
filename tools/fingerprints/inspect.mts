import assert from "node:assert/strict";
import { readFileSync, watchFile } from "node:fs";
import { references, variants } from "./author.mts";
import { plan, research } from "./grouped.mts";
import { comparisons } from "./comparisons.mts";
import { checkLock } from "./locks.mts";
import { names, type Groups, type Definition } from "./source.mts";

type Inventory = ReturnType<typeof research>;
type Hashes = (source: string) => string[];
export function inspector(d: Definition, groups: Groups, inventory: Inventory, hashes: Hashes) {
	const { data } = inventory.entries.find((e) => e.d.id === d.id)!;
	const locked = checkLock(d);
	const controls = comparisons(d);
	const approved = new Set(groups[d.package]);
	const existing = new Map<string, string[]>();
	for (const [name, keys] of Object.entries(groups))
		for (const key of keys) {
			if (!existing.has(key)) existing.set(key, []);
			existing.get(key)!.push(name);
		}
	// Resolve release provenance from the build input. A lock can also contain
	// evaluation-only releases, which cannot corroborate a new fingerprint.
	// Preserve the trainer's first-seen key order independently of source edits.
	// It visits the main entry, aliases, then current subpaths, with minified
	// output first for each. Observations store readable output first.
	const roles = ["primary", "alternate", "current"];
	const variantsByOrder = ["min", "readable", "swc"];
	const observed = new Map<string, Set<string>>();
	const builds = roles.flatMap((role) => data.builds.filter((b) => b.role === role));
	const entries = [...new Set(builds.map((b) => b.dir + "/" + b.entry))];
	const rank = (b: (typeof builds)[number]) =>
		entries.indexOf(b.dir + "/" + b.entry) * 3 + variantsByOrder.indexOf(b.variant);
	for (const b of builds.sort((a, b) => rank(a) - rank(b))) {
		const alias = b.entry.match(/^(@[^/]+\/)?[^/]+/)![0];
		const source = locked.find(
			(s) => s.alias === alias && s.input !== "hundred/older" && s.input.endsWith("/" + b.dir),
		);
		if (!source || source.name !== d.package) continue;
		for (const row of b.rows) {
			if (row.reason === "extractor only" || row.offset === -1) continue;
			if (!observed.has(row.key)) observed.set(row.key, new Set());
			observed.get(row.key)!.add(source.version);
		}
	}
	return async (text: string) => {
		const drafts = new Set<string>();
		const functions = [];
		for (const ref of references(text)) {
			assert.equal(ref.origin.package, d.package, "@package must match " + d.package);
			const outputs = await variants(ref.code, hashes);
			for (const output of outputs)
				if (output.key && !output.reason && !approved.has(output.key)) drafts.add(output.key);
			functions.push({ ref, outputs });
		}
		const proposed = Object.fromEntries(names(d).map((n) => [n, groups[n]]));
		proposed[d.package] = [...approved, ...drafts];
		const { votes, rejected } = plan(proposed, inventory, drafts).get(d.package)!;
		const additions = new Set<string>();
		const seen = new Set<string>();
		const keys = new Set<string>();
		const errors: string[] = [];
		const lines: string[] = [];
		for (const { ref, outputs } of functions) {
			const label = ref.name + " (line " + ref.line + ")";
			lines.push(label);
			const groupsFound = new Set<string>();
			for (const { variant, key, nested, reason } of outputs) {
				const fn = key && votes.get(key);
				const matches = key ? (existing.get(key) ?? []) : [];
				if (key) keys.add(key);
				const overlap = key && controls.get(key);
				const owners = key ? [...(inventory.owners.get(key) ?? [])] : [];
				const status =
					reason ??
					(key && rejected.get(key)) ??
					(!key || !observed.get(key)?.has(ref.origin.version)
						? "not observed in " + ref.origin.version
						: undefined);
				let result = status;
				if (!status && fn && key) {
					groupsFound.add(fn);
					result = approved.has(key)
						? "already approved"
						: seen.has(key)
							? "duplicate"
							: "eligible";
					seen.add(key);
					if (!approved.has(key)) additions.add(key);
				}
				lines.push(
					"  " +
						variant +
						"  " +
						(key ?? "—") +
						"  " +
						(result ?? "unavailable") +
						(fn ? "  " + fn : "") +
						(matches.length ? "  catalogue: " + matches.join(", ") : "") +
						(owners.length ? "  owners: " + owners.join(", ") : "") +
						(overlap ? "  comparison overlap: " + overlap.join(", ") : "") +
						(nested ? "  nested (ignored): " + nested : ""),
				);
			}
			if (groupsFound.size !== 1)
				errors.push(
					label +
						(groupsFound.size
							? " maps to conflicting source functions"
							: " has no eligible upstream match"),
				);
		}
		lines.push(
			additions.size +
				" new distinct keys across " +
				new Set([...additions].map((k) => votes.get(k))).size +
				" source groups",
		);
		return {
			lines,
			errors,
			keys,
			additions: [...observed.keys()].filter((key) => additions.has(key)),
		};
	};
}

// Poll the path rather than an inode so editor rename-on-save and transient
// syntax errors do not terminate the session. Serialize bursts of edits.
export async function inspectFile(
	path: string,
	inspect: ReturnType<typeof inspector>,
	watch: boolean,
) {
	let previous = new Set<string>();
	let pending = Promise.resolve();
	async function refresh() {
		try {
			const { lines, errors, keys } = await inspect(readFileSync(path, "utf8"));
			if (watch && previous.size) {
				for (const k of previous.difference(keys)) console.log("-", k);
				for (const k of keys.difference(previous)) console.log("+", k);
			}
			previous = keys;
			console.log(lines.join("\n"));
			assert(!errors.length, errors.join("\n"));
		} catch (e) {
			if (!watch) throw e;
			console.error(e instanceof Error ? e.message : e);
		}
	}
	if (watch) {
		console.log("Watching", path);
		watchFile(path, { interval: 250 }, () => {
			pending = pending.then(refresh);
		});
	}
	pending = pending.then(refresh);
	await pending;
}
