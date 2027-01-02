import { comparisons } from "./comparisons.mts";
import type { Groups } from "./source.mts";
// Training dependencies live in an isolated install with their own typecheck.
const trainingModule = "./training/train.mts";
import { inputRoots, checkLock, refreshLocks, comparisonSource } from "./locks.mts";
import { globSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { definitions, snapshot, names, json } from "./source.mts";

import { load, recipes } from "./observations.mts";
import { plan, research, encode } from "./grouped.mts";

// Bulk training stays optional. Builds compile attributed functions against local observations.
export async function runFingerprints(args: string[]) {
	const execute = await prepare(args);
	if (execute) await execute(args);
}

// A read-only session shares the ungrouped inventory for a fixed checkout.
// Builds, training, verification and review always prepare their own inputs.
export async function referenceSession() {
	const execute = await prepare(["generate"]);
	assert(execute);
	return (action: "generate" | "diff" | "inspect" | "explain", arg: string) =>
		execute([action, arg]);
}

async function prepare(args: string[]) {
	const [action, arg, ...options] = args;
	const receipt = "tools/fingerprints/review.json";
	const groups: Groups = Object.create(null);

	// These commands prepare inputs that may not yet pass the checks below.
	if (action === "comparisons" || (action === "collect" && arg === "--check")) {
		const check = arg === "--check";
		const selected = definitions.filter((d) => d.comparisons && (check || d.id === arg));
		assert(
			(check || selected.length) && !options.length,
			"Use comparisons ID with declared comparison entries",
		);
		const collector = "./training/comparisons.mts";
		const { buildComparisons } = await import(collector);
		for (const d of selected) {
			const path = d.dir + "/comparisons.lock";
			if (check) comparisons(d);
			const fresh = await buildComparisons(d);
			if (check) assert(readFileSync(path, "utf8") === fresh, "Comparison drift: " + d.id);
			else writeFileSync(path, fresh);
			console.log(d.id, comparisons(d).size, "distinct comparison keys");
		}
		if (action === "comparisons") return;
	}
	if (action === "collect") {
		(await import("./collect.mts")).collect(arg);
		return;
	}
	if (action === "lock") {
		assert(!arg, "lock regenerates all reference locks and takes no arguments");
		console.log(refreshLocks(definitions), "reference locks updated");
		return;
	}

	const hash = /^[0-9a-f]{24}$/;
	const digest = (b: Buffer | string) => createHash("sha256").update(b).digest("hex");
	let signals: string[] | undefined;
	const sources = snapshot.comparisonPackages.map(comparisonSource);
	const supportedSources = new Set(sources);
	const supportedNames = new Set<string>();
	let supportedSignals = false;
	let inventory: ReturnType<typeof research> | undefined;
	let records: ReturnType<typeof plan> | undefined;
	const runtimeRecords = () => (records ??= plan(groups, inventory));

	// Solid signals preserve their own ordering
	// and thresholds. They never add candidates to the full ownership census.
	async function seed(path: string) {
		if (!existsSync("dist/assets/engine.wasm")) await import("../wasm.mts");
		const { hashes } = await import("./hashes.mts");
		const { references, exactKey } = await import("./author.mts");
		const keys = references(readFileSync(path, "utf8"), true).map((ref) =>
			exactKey(ref.code, hashes, ref.node),
		);
		assert.equal(new Set(keys).size, keys.length, "Duplicate reference in " + path);
		return keys;
	}

	// A package may own multiple records. Consume section names in recipe order
	// so a missing or renamed section cannot silently reassign the following keys.
	for (const d of definitions) {
		const meta = json(d.dir + "/../technology.json");
		if (["production", "utility", "scoring"].includes(action) && meta.status !== "supported")
			continue;
		assert.equal(meta.package, d.package, d.id);
		const locked = checkLock(d);
		sources.push(...locked);
		if (meta.status === "supported") {
			for (const source of locked) supportedSources.add(source);
			for (const name of names(d)) supportedNames.add(name);
		}
		const expected = names(d);
		let current;
		const legacy = d.dir + "/fingerprints.txt";
		assert(
			!d.sourceVariants || (!existsSync(legacy) && existsSync(d.dir + "/references.js")),
			d.id + " exact variants require source alone",
		);
		assert(
			existsSync(legacy) || existsSync(d.dir + "/references.js"),
			d.id + " missing reference inputs",
		);
		const text = existsSync(legacy)
			? readFileSync(legacy, "utf8")
			: expected.map((n) => "[" + n + "]").join("\n");
		for (const line of text.trim().split(/\r?\n/)) {
			if (line.startsWith("[")) {
				current = expected.shift();
				assert(
					current && line === "[" + current + "]" && !groups[current],
					d.id + " unexpected group " + line,
				);
				groups[current] = [];
			} else {
				assert(current && hash.test(line), d.id + " invalid fingerprint " + line);
				groups[current].push(line);
			}
		}
		assert(!expected.length, d.id + " incomplete fingerprint groups");
		if (existsSync(d.dir + "/signals.js")) {
			assert(!signals);
			supportedSignals = meta.status === "supported";
			signals = await seed(d.dir + "/signals.js");
			assert(signals?.every((h) => hash.test(h)));
		}
	}

	// Authoring shares the observation index and vote resolver with the packer.
	// Plain inspect remains the machine-readable package inventory.
	const pathFor = (d: (typeof definitions)[number]) => d.dir + "/references.js";
	const paths = new Set(definitions.map(pathFor));
	for (const file of globSync("catalog/technologies/*/*/javascript/references.js"))
		assert(paths.has(file), file + " requires references.json");
	const authored = definitions.filter(
		(d) => Object.hasOwn(groups, d.package) && existsSync(pathFor(d)),
	);
	// Reuse only the reviewed base tables, never an unchecked generated file.
	// Verification and review always parse every function from source. Selection
	// and ownership are reapplied by plan() even for a warm production build.
	const stampFile = "dist/reference/exact.json";
	const packedFile = "dist/reference/catalog.bin";
	const stamps: Record<string, string> = {};
	const preview = action === "inspect" && options.length > 0;
	if (preview || authored.length) {
		const { inspector, inspectFile } = await import("./inspect.mts");
		// Verification runs before the regular build on a fresh checkout.
		if (!existsSync("dist/assets/engine.wasm")) await import("../wasm.mts");
		const { hashes } = await import("./hashes.mts");
		const observed = research();
		inventory = observed;
		const { exactInspector } = await import("./exact.mts");
		const reader = (d: (typeof definitions)[number]) =>
			d.sourceVariants
				? exactInspector(d, observed, hashes)
				: inspector(d, groups, observed, hashes);
		if (preview) {
			const d = definitions.find((d) => d.id === arg || d.package === arg);
			assert(d, "Unknown technology");
			const watch = options.includes("--watch");
			const rest = options.filter((x) => x !== "--watch");
			assert(
				rest.length === 0 || (rest.length === 2 && rest[0] === "--file"),
				"Use inspect ID [--file PATH] [--watch]",
			);
			await inspectFile(rest[1] ?? pathFor(d), reader(d), watch);
			if (!watch) return;
			// The file watcher keeps Node alive. Do not fall through to metadata inspection.
			await new Promise<never>(() => {});
		}
		const reuse =
			!["verify", "review"].includes(action) && existsSync(stampFile) && existsSync(packedFile);
		const prior = reuse ? json(stampFile) : {};
		const packed = reuse ? readFileSync(packedFile) : undefined;
		const cached = packed && digest(packed) === json(receipt)["catalog.bin"] ? unpack(packed) : {};
		const compiler = createHash("sha256");
		for (const path of [
			"dist/assets/engine.wasm",
			"package-lock.json",
			...globSync("tools/fingerprints/*.mts")
				.filter((file) => !file.endsWith(".test.mts"))
				.sort(),
			"tools/fingerprints/training/extract.mts",
			"tools/fingerprints/observations/inputs.sha256",
		])
			compiler.update(readFileSync(path));
		const version = compiler.digest("hex");
		for (const d of authored) {
			const path = pathFor(d);
			const text = readFileSync(path, "utf8");
			if (d.sourceVariants) {
				const stamp = digest(
					JSON.stringify([
						version,
						d,
						text,
						digest(readFileSync("tools/fingerprints/observations/" + d.id + ".gz")),
						checkLock(d),
					]),
				);
				stamps[d.id] = stamp;
				if (prior[d.id] === stamp && names(d).every((name) => cached[name])) {
					for (const name of names(d))
						groups[name] = Array.from(cached[name], (row: string) => row.slice("base:".length));
					continue;
				}
			}
			const report = await reader(d)(text);
			assert(!report.errors.length, path + "\n" + report.errors.join("\n"));
			if ("groups" in report) Object.assign(groups, report.groups);
			else groups[d.package].push(...report.additions);
		}
	}

	sources.sort(
		(a, b) =>
			inputRoots.indexOf(a.input) - inputRoots.indexOf(b.input) ||
			(a.alias < b.alias ? -1 : a.alias > b.alias ? 1 : 0),
	);

	// Retain established record order for byte compatibility. New entries append automatically.
	function order(original: string[], keys: Iterable<string>) {
		const positions = new Map(original.map((k, i) => [k, i]));
		return [...keys].sort(
			(a, b) => (positions.get(a) ?? Infinity) - (positions.get(b) ?? Infinity),
		);
	}

	/**
	 * Write a NUL-terminated name and three tables in lookup order (both, base,
	 * expanded). Each little-endian header stores a 30-bit key count and a 2-bit
	 * group ID width. Only grouped base tables append IDs after the 12-byte keys.
	 * The nth ID belongs to the nth key. Keep this layout in sync with lookup().
	 */
	function pack(
		records: {
			name: string;
			both?: string[];
			base?: string[];
			expanded?: string[];
			votes?: Map<string, string> | null;
		}[],
	) {
		const parts = [];
		const labels = new Set();
		for (const { name, both = [], base = [], expanded = [], votes } of records) {
			assert(name && !name.includes("\0") && !labels.has(name), name);
			labels.add(name);
			parts.push(Buffer.from(name + "\0"));
			const seen = new Set();
			for (const list of [both, base, expanded]) {
				for (const h of list) {
					assert(hash.test(h) && !seen.has(h), name + " invalid or repeated fingerprint " + h);
					seen.add(h);
				}
				const size = Buffer.alloc(4);
				const groups = votes && list === base ? encode(votes) : null;
				size.writeUInt32LE(list.length + (groups?.width ?? 0) * 2 ** 30);
				parts.push(size, Buffer.from(list.join(""), "hex"));
				if (groups) parts.push(groups.bytes);
			}
		}
		return Buffer.concat(parts);
	}

	// The review receipt covers the ungrouped reference set. Runtime builds
	// apply source selection and group equivalent functions in the full pack.
	function assets(values: Groups, target?: "development" | "production") {
		const production = target === "production";
		const records = target ? runtimeRecords() : null;
		const provenance = production
			? sources.filter((source) => supportedSources.has(source))
			: sources;
		const selected = Object.keys(values).filter((name) => !production || supportedNames.has(name));
		return {
			"catalog.bin": pack(
				order(snapshot.order, selected).map((name) => ({
					name,
					base: records ? [...records.get(name)!.votes.keys()] : values[name],
					votes: records ? records.get(name)!.votes : null,
				})),
			),
			"signals.json": Buffer.from(
				JSON.stringify(production && !supportedSignals ? [] : (signals ?? [])),
			),
			"provenance.json": Buffer.from(JSON.stringify({ sources: provenance }, null, 2) + "\n"),
		};
	}

	function write(target: string, values: Groups, mode?: "development" | "production") {
		mkdirSync(target, { recursive: true });
		for (const [name, bytes] of Object.entries(assets(values, mode))) {
			writeFileSync(resolve(target, name), bytes);
			console.log(name, bytes.length, digest(bytes));
		}
	}

	/** Decode ungrouped reference packs for diff. Grouped runtime packs use
	 * the high header bits for ID widths and must go through lookup() instead. */
	function unpack(bytes: Buffer) {
		const result = Object.create(null);
		let i = 0;
		while (i < bytes.length) {
			const end = bytes.indexOf(0, i);
			assert(end > i, "Invalid record");
			const name = bytes.toString("utf8", i, end);
			i = end + 1;
			assert(!result[name], "Repeated record");
			const rows = (result[name] = new Set());
			for (const tier of ["both", "base", "expanded"] as const) {
				const n = bytes.readUInt32LE(i);
				i += 4;
				assert(i + n * 12 <= bytes.length, "Truncated record");
				for (let j = 0; j < n; j++, i += 12)
					rows.add(tier + ":" + bytes.toString("hex", i, i + 12));
			}
		}
		return result;
	}

	function diff(a: Buffer, b: Buffer) {
		const left = unpack(a),
			right = unpack(b);
		for (const name of new Set([...Object.keys(left), ...Object.keys(right)])) {
			const from = left[name] ?? new Set(),
				to = right[name] ?? new Set();
			const added = to.difference(from),
				removed = from.difference(to);
			if (added.size || removed.size || !left[name] || !right[name])
				console.log(name, "+" + added.size, "-" + removed.size);
		}
	}
	return async ([action, arg, ...options]: string[]) => {
		switch (action) {
			case "shortlist": {
				const d = definitions.find((d) => d.id === arg);
				assert(
					d && (options.length === 1 || (options.length === 3 && options[1] === "--replay")),
					"Use shortlist ID manifest.json [--replay saved.json]",
				);
				const { proposal } = await import("./shortlist.mts");
				const votes = plan(groups).get(d.package)!.votes;
				assert(votes.size, "No primary votes");
				console.log(JSON.stringify(proposal(d.id, votes, options[0], options[2]), null, 2));
				break;
			}
			case "scoring": {
				const inventory = research();
				const { scoreCatalogue } = await import("./scoring.mts");
				await scoreCatalogue(plan(groups, inventory), inventory, arg);
				break;
			}
			case "utility": {
				// Resolve every owner and rejection before simulating smaller runtime packs.
				// The audit has no path to promote its subsets or update the receipt.
				const records = plan(groups);
				const ordered = order(snapshot.order, Object.keys(groups)).map((name) => ({
					name,
					votes: records.get(name)!.votes,
				}));
				const { audit } = await import("./utility.mts");
				await audit(
					ordered,
					(rows) => pack(rows.map((row) => ({ ...row, base: [...row.votes.keys()] }))),
					arg,
				);
				break;
			}
			case "review":
			case "verify": {
				assert(!arg, action + " takes no arguments");
				for (const d of definitions) comparisons(d);
				runtimeRecords();
				const packed = assets(groups);
				const checksums = Object.fromEntries(
					Object.entries(packed).map(([name, bytes]) => [name, digest(bytes)]),
				);
				if (action === "review")
					writeFileSync(receipt, JSON.stringify(checksums, null, "\t") + "\n");
				else
					assert.deepEqual(
						checksums,
						json(receipt),
						"Reference drift. Inspect with fingerprints diff before updating review.json.",
					);
				// Only materialize the historical ungrouped format after checking the receipt.
				mkdirSync("dist/reference", { recursive: true });
				for (const [name, bytes] of Object.entries(packed))
					writeFileSync(resolve("dist/reference", name), bytes);
				writeFileSync(stampFile, JSON.stringify(stamps));
				console.log(
					definitions.length,
					"reference packages,",
					Object.keys(checksums).length,
					"verified assets",
				);
				break;
			}
			case "diff": {
				const target = arg;
				assert(target, "Specify a comparison directory");
				let changed = 0;
				for (const [name, bytes] of Object.entries(assets(groups))) {
					const other = readFileSync(resolve(target, name));
					if (!bytes.equals(other)) {
						changed++;
						console.log(name, digest(bytes), "->", digest(other));
						if (name.endsWith(".bin")) diff(bytes, other);
					}
				}
				console.log(definitions.length, "reference packages,", changed, "asset differences");

				break;
			}
			case "development":
			case "production": {
				assert(arg, "Supply the production asset directory");
				write(arg, groups, action);
				break;
			}
			case "generate":
			case "train": {
				assert(arg && !existsSync(arg), "Supply a new output directory");
				const values =
					action === "generate" ? groups : await (await import(trainingModule)).train(arg);
				write(arg, values);
				break;
			}
			case "sources": {
				const d = definitions.find((d) => d.id === arg || d.package === arg);
				assert(d, "Unknown technology");
				const records = plan(groups);
				for (const name of names(d)) {
					const { votes } = records.get(name)!;
					const counts = Object.create(null);
					for (const fn of votes.values()) counts[fn] = (counts[fn] ?? 0) + 1;
					console.log(JSON.stringify({ name, keys: votes.size, functions: counts }, null, 2));
				}
				break;
			}
			case "inspect": {
				const d = definitions.find((d) => d.id === arg || d.package === arg);
				assert(d, "Unknown technology");
				const controls = comparisons(d);
				const records = controls.size ? plan(groups) : undefined;
				const overlaps = [];
				if (records)
					for (const build of load(d).builds)
						for (const row of build.rows) {
							const matches = controls.get(row.key);
							if (!matches || row.reason === "extractor only") continue;
							const selected = names(d).flatMap((name) => {
								const group = records.get(name)!.votes.get(row.key);
								return group ? [{ name, group }] : [];
							});
							overlaps.push({
								key: row.key,
								entry: build.entry,
								variant: build.variant,
								source: row.name,
								selected,
								matches,
							});
						}
				console.log(
					JSON.stringify(
						{
							...d,
							...(controls.size ? { overlaps } : {}),
							sources: checkLock(d),
							groups: names(d).map((name) => ({
								name,
								count: groups[name].length,
								sha256: digest(groups[name].join("")),
							})),
						},
						null,
						2,
					),
				);
				break;
			}
			case "explain": {
				assert(hash.test(arg), "Expected a 24-character lowercase hex fingerprint");
				const matches = [];
				const records = plan(groups);
				for (const d of definitions) {
					const matchesForKey = comparisons(d).get(arg);
					if (matchesForKey)
						matches.push({ technology: d.id, index: "comparisons", matches: matchesForKey });
					for (const name of names(d))
						if (groups[name].includes(arg))
							matches.push({
								technology: d.id,
								group: name,
								index: "catalog",
								source: records.get(name)!.votes.get(arg),
								rejected: records.get(name)!.rejected.get(arg),
							});
					if (existsSync(d.dir + "/signals.js") && signals?.includes(arg))
						matches.push({ technology: d.id, index: "signals" });
				}
				for (const d of recipes) {
					for (const b of load(d).builds)
						for (const row of b.rows)
							if (row.key === arg)
								matches.push({
									technology: d.id,
									index: "observations",
									entry: b.entry,
									role: b.role,
									variant: b.variant,
									...row,
								});
				}
				console.log(JSON.stringify(matches, null, 2));
				break;
			}
			default:
				throw Error(
					"Use shortlist ID manifest, comparisons ID, scoring [manifest], utility [module-cache], collect [id|--check], lock, verify, review, sources <id>, inspect <id> [--file PATH] [--watch], explain <hash>, generate <new-dir>, train <new-dir>, diff <dir>",
				);
		}
	};
}

// One process per build. Verify the ungrouped receipt before emitting either
// runtime pack. Both selections use the same complete ownership census.
if (import.meta.main) {
	const [mode, development, production, ...extra] = process.argv.slice(2);
	assert(
		(mode === "build" || mode === "dev") && development && production && !extra.length,
		"Use vp run fingerprints --help for contributor commands",
	);
	const execute = await prepare([mode === "build" ? "verify" : "development"]);
	assert(execute);
	if (mode === "build") await execute(["verify"]);
	await execute(["development", development]);
	await execute(["production", production]);
}
