import { test } from "vitest";
import { vi } from "vitest";
import { referenceSession } from "./index.mts";
import { format } from "node:util";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let session: ReturnType<typeof referenceSession> | undefined;
async function run(...args: Parameters<Awaited<ReturnType<typeof referenceSession>>>) {
	const execute = await (session ??= referenceSession());
	const lines: string[] = [];
	const log = vi.spyOn(console, "log").mockImplementation((...args) => {
		lines.push(format(...args));
	});
	try {
		await execute(...args);
		return lines.join("\n");
	} finally {
		log.mockRestore();
	}
}

test("generated indexes support inspection and report per-record drift", async (t) => {
	const tmp = mkdtempSync(join(tmpdir(), "fox-dive-index-"));
	t.onTestFinished(() => rmSync(tmp, { recursive: true, force: true }));
	const target = join(tmp, "output");
	await run("generate", target);
	assert.match(await run("diff", target), /, 0 asset differences/);
	const path = join(target, "catalog.bin");
	const bytes = readFileSync(path);
	const end = bytes.indexOf(0);
	const name = bytes.toString("utf8", 0, end);
	// The first published base fingerprint follows an empty both tier and two counts.
	assert.equal(bytes.readUInt32LE(end + 1), 0);
	assert(bytes.readUInt32LE(end + 5) > 0);
	const key = bytes.subarray(end + 9, end + 21);
	const matches: { group: string; index: string }[] = JSON.parse(
		await run("explain", key.toString("hex")),
	);
	assert(matches.some((m) => m.group === name && m.index === "catalog"));
	assert.equal(JSON.parse(await run("inspect", name)).package, name);
	key[0] ^= 1;
	writeFileSync(path, bytes);
	assert((await run("diff", target)).includes(name + " +1 -1"));
});

import { checkLock, refreshLocks } from "./locks.mts";
import { checked } from "../catalog/source.mts";
test("provenance is regenerated from npm locks and deduplicates subpaths", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-lock-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const draft = {
		dir,
		package: "react-dom",
		current: ["react-dom/client"],
		references: ["react-dom", "react-dom/client", "reactdom17"],
	};
	assert.throws(() => checkLock(draft), /missing or stale/);
	assert.equal(refreshLocks([draft]), 1);
	assert.equal(refreshLocks([draft]), 0);
	assert.deepEqual(
		checkLock(draft).map((s) => s.alias),
		["react-dom", "react-dom", "react-dom", "reactdom17"],
	);
	writeFileSync(join(dir, "references.lock"), "{}");
	assert.throws(() => checkLock(draft), /missing or stale/);
	assert.equal(refreshLocks([draft]), 1);
	assert.throws(
		() => refreshLocks([{ ...draft, package: "missing-example-package" }]),
		/direct dependency/,
	);
});
test("reference configuration rejects generated fields and invalid exports", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-manifest-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "references.json");
	for (const invalid of [
		{ exports: [] },
		{ exports: ["of", "of"] },
		{ exports: ["a.b"] },
		{ sources: [] },
		{ comparisons: ["lie@3"] },
		{ comparisons: ["../package"] },
		{ comparisons: ["lie", "lie"] },
		{ train: "of" },
	]) {
		writeFileSync(file, JSON.stringify({ package: "rxjs", exports: ["of"], ...invalid }));
		assert.throws(() => checked("references", file), /references.json/);
	}
});

import { selection } from "./grouped.mts";
test("source selections reject unknown modules and require exclusion reasons", () => {
	const filter = selection(
		{ include: ["pkg/a.js"], exclude: { "pkg/a.js#f": "shared helper" } },
		"pkg",
	);
	assert.equal(filter.reason("pkg/b.js#f"), "module or function not selected");
	assert.equal(filter.reason("pkg/a.js#g"), undefined);
	assert.throws(() => filter.finish(), /unknown selections/);
	assert.equal(filter.reason("pkg/a.js#f"), "shared helper");
	filter.finish();
	assert.throws(
		() => selection({ exclude: { "pkg/a.js#f": "" } }, "pkg").reason("pkg/a.js#f"),
		/reason/,
	);
	assert.throws(() => selection({ include: [] }, "pkg"), /module paths/);
	assert.throws(() => selection(JSON.parse('{"other":[]}'), "pkg"), /Unknown/);
});
test("explain retains rejected observations with both original owners", async () => {
	const rows: { technology: string; index: string; paths: string[] }[] = JSON.parse(
		await run("explain", "52946eccc7e01e0ef02d12fc"),
	);
	assert.deepEqual([...new Set(rows.map((r) => r.technology))].sort(), ["angular", "svelte"]);
	assert(rows.every((r) => r.index === "observations" && r.paths.length));
});
test("source repairs require a matching trace in the same file and reject conflicts", () => {
	const fn = "foo/a.js#f",
		paths = ["node_modules/foo/a.js"];
	const named = { name: fn, paths },
		gap = { reason: "no enclosing function", paths };
	const policy = selection({ recover: [fn] }, "foo");
	assert.throws(() => policy.finish(), /unused/);
	for (const rows of [
		[gap],
		[named, { ...gap, paths: ["node_modules/foo/b.js"] }],
		[named, gap, { name: "foo/a.js#g", paths }],
		[named, { ...gap, reason: "outside module" }],
	])
		assert(policy.resolve(rows).reason);
	assert.deepEqual(policy.resolve([gap, named]), { fn });
	policy.finish();
});
test("shared functions require the reviewed set and collapse individual variants", () => {
	const [a, b, c] = ["a", "b", "c"].map((name) => ({ name: "foo/file.js#" + name }));
	const policy = selection({ shared: [a.name, b.name] }, "foo");
	assert(policy.resolve([a, b, c]).reason);
	assert.deepEqual(policy.resolve([b, a]), { fn: a.name });
	assert.deepEqual(policy.resolve([b]), { fn: a.name });
	policy.finish();
	assert.throws(() => selection({ shared: [a.name, "foo/other.js#b"] }, "foo"));
});
test("each shared implementation requires its own complete, disjoint source set", () => {
	const [a, b, c, d, e] = ["a", "b", "c", "d", "e"].map((name) => ({
		name: "foo/file.js#" + name,
	}));
	const first = [a.name, b.name];
	const second = [c.name, d.name, e.name];
	const policy = selection({ shared: [first, second] }, "foo");
	for (const rows of [
		[c, d],
		[a, d],
		[a, b, c],
		[a, b, c, d, e],
	])
		assert.equal(policy.resolve(rows).reason, "ambiguous source");
	assert.deepEqual(policy.resolve([b, a]), { fn: a.name });
	assert.deepEqual(policy.resolve([e]), { fn: c.name });
	assert.throws(() => policy.finish(), /unused attribution/);
	assert.deepEqual(policy.resolve([d, c, e]), { fn: c.name });
	assert.deepEqual(policy.resolve([b]), { fn: a.name });
	policy.finish();
	assert.throws(() => selection({ shared: [first, [b.name, c.name]] }, "foo"), /Overlapping/);
	assert.throws(() => selection({ shared: [first, [c.name]] }, "foo"));
	assert.throws(() => selection({ shared: [first, [c.name, "foo/other.js#d"]] }, "foo"));
});
test("CommonJS boundary requires a verified export for this exact source", () => {
	const fn = "foo/index.js#equal";
	const policy = selection({ commonjs: fn }, "foo");
	const gap = { paths: ["node_modules/foo/index.js"], reason: "no enclosing function" };
	assert(policy.resolve([gap]).reason);
	assert(policy.resolve([{ ...gap, exportOf: fn + "2" }]).reason);
	assert.deepEqual(policy.resolve([{ ...gap, exportOf: fn }]), { fn: fn + " [module.exports]" });
	policy.finish();
});

test("prebundled distributions can select exact functions without admitting dependencies", () => {
	const fn = "pkg/dist.js#reader";
	const policy = selection({ include: [fn, "pkg/core.js"] }, "pkg");
	assert.equal(policy.reason("pkg/dist.js#shim"), "module or function not selected");
	assert.equal(policy.reason("pkg/core.js#helper"), undefined);
	assert.throws(() => policy.finish(), /unknown selections/);
	assert.equal(policy.reason(fn), undefined);
	policy.finish();
	assert.throws(() => selection({ include: [fn, "pkg/dist.js"] }, "pkg"), /Redundant/);
	assert.throws(
		() => selection({ include: [fn], exclude: { [fn]: "collision" } }, "pkg"),
		/Conflicting/,
	);
	for (const name of ["pkg#", "#f", "pkg#a#b"]) {
		assert.throws(() => selection({ include: [name] }, "pkg"), /module paths/);
	}
});

import { references, variants } from "./author.mts";
import { comparisonStamp, comparisons } from "./comparisons.mts";
import { inspector } from "./inspect.mts";
import { hashes } from "./hashes.mts";
import type { research } from "./grouped.mts";

test("reference blocks share attribution and never run pasted code", () => {
	const header = `/**
 * @package example
 * @version 1.0.0
 * @source https://example.org/file.js
 * @license MIT
 */`;
	const source = header + "\nfunction first() {}\n/** @line 23 */\nconst second = x => x;";
	const refs = references(source);
	const [member] = references(header + "\n({ update(data) { super.update(data) } });");
	assert.equal(member.name, "update");
	assert.throws(() => references(header + "\n({ one() {}, two() {} });"), /Only function/);
	assert.deepEqual(
		refs.map((r) => r.name),
		["first", "second"],
	);
	assert.equal(refs[0].origin, refs[1].origin);
	assert.throws(() => references("function missing() {}"), /Missing attribution/);
	assert.throws(() => references(source.replace("@license MIT", "")), /Missing @license/);
	assert.throws(() => references(source.replace("https:", "http:")), /HTTPS/);
	assert.throws(() => references(source + "\nthrow new Error()"), /Only function/);
	assert.throws(() => references(source + header), /without a function/);
});

test("authored variants require a matching release and unique upstream ownership", async (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-dive-author-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const d = { id: "rxjs", package: "rxjs", exports: ["of"], dir };
	refreshLocks([d]);
	const version = checkLock(d)[0].version;
	const body =
		"function example(a){ return a.active ? a.entries.map(item=>item.id+item.name+item.total+item.tax+item.price) : a.other.concat(a.list).filter(item=>item.enabled) }";
	const header = `/**
 * @package rxjs
 * @version ${version}
 * @source https://example.org/file.js
 * @license Apache-2.0
 */
`;
	const outputs = await variants(body, hashes);
	const keys = [...new Set(outputs.map((v) => v.key!))];
	assert(keys.length && keys.every(Boolean));
	const rows = keys.map((key) => ({
		key,
		paths: ["node_modules/rxjs/index.js"],
		name: "rxjs/index.js#example",
		offset: 1,
	}));
	const inventory: ReturnType<typeof research> = {
		owners: new Map(keys.map((k) => [k, new Set(["rxjs"])])),
		negative: new Set(),
		controls: new Map(),
		entries: [
			{
				d,
				data: {
					builds: [{ dir: "current", role: "primary", entry: "rxjs", variant: "readable", rows }],
					controls: [],
				},
				siblings: new Set(),
				primary: new Map(),
			},
		],
	};
	const inspect = inspector(d, { rxjs: [] }, inventory, hashes);
	// Source order can change without reordering the reviewed pack.
	rows.reverse();
	const report = await inspect(header + body + "\n" + body.replace("example", "other"));
	assert.deepEqual(report.errors, []);
	const approved = await inspector(d, { rxjs: keys }, inventory, hashes)(header + body);
	assert.deepEqual(approved.errors, []);
	assert.deepEqual(approved.additions, []);
	assert.match(approved.lines.join("\n"), /already approved/);
	assert.deepEqual(report.additions, keys.toReversed());
	assert.match(report.lines.join("\n"), /duplicate/);
	assert.match(report.lines.at(-1)!, /across 1 source groups/);
	assert((await inspect(header.replace(version, "0.0.0") + body)).errors.length);
	assert((await inspect(header + "function tiny() {}")).errors.length);
	assert((await inspect(header + body.replace("active", "changed"))).errors.length);
	await assert.rejects(inspect(header.replace("rxjs", "another") + body), /@package/);
	// A scoped comparison warns on the exact variant without changing approval.
	const control = { ...d, comparisons: ["other/dist/index.js"] };
	const path = join(dir, "comparisons.lock");
	assert.throws(() => comparisons(control), /comparisons rxjs/);
	const packages = { packages: { "node_modules/other": { version: "2.0.0" } } };
	const builds = [{ entry: control.comparisons[0], variant: "min", keys: [keys[0]] }];
	writeFileSync(
		path,
		JSON.stringify({
			packages,
			builds,
			stamp: comparisonStamp(control.comparisons, packages, builds),
		}),
	);
	const warned = await inspector(control, { rxjs: [] }, inventory, hashes)(header + body);
	assert.deepEqual(warned.additions, report.additions);
	assert.deepEqual(warned.errors, []);
	assert.match(warned.lines.join("\n"), /comparison overlap: other\/dist\/index.js \(2.0.0, min\)/);
	assert.throws(() => comparisons({ ...control, comparisons: ["lie"] }), /comparisons rxjs/);
	assert.throws(() => comparisons(d), /unused/);
	writeFileSync(path, readFileSync(path, "utf8").replace("2.0.0", "3.0.0"));
	assert.throws(() => comparisons(control), /comparisons rxjs/);
	for (const k of keys) inventory.owners.get(k)!.add("other");
	const conflict = await inspect(header + body);
	assert(conflict.errors.length);
	assert.deepEqual(conflict.additions, []);
	assert.match(conflict.lines.join("\n"), /shared with other/);
	for (const k of keys) inventory.negative.add(k);
	assert.match((await inspect(header + body)).lines.join("\n"), /background collision/);
});

import { policies as scoringPolicies } from "./scoring.mts";

test("scoring separates repeated votes, module diversity, attribution and overlap", () => {
	const groups = new Map([
		["one#fn", 1],
		["one#fn", 1],
	]);
	assert.equal(scoringPolicies(groups).current, false);
	groups.set("one#<anonymous>", 2);
	assert.deepEqual(scoringPolicies(groups), {
		count: 2,
		modules: 1,
		current: true,
		three: false,
		four: false,
		five: false,
		diverse: false,
		named: false,
		discount: false,
	});
	groups.set("two#<anonymous>", 2);
	const result = scoringPolicies(groups);
	assert(result.three && result.diverse && result.named && result.discount);
});

import { exactKey } from "./author.mts";
import { exactInspector } from "./exact.mts";
import { definitions } from "./source.mts";
import { research as loadResearch } from "./grouped.mts";

test("exact references accept isolated class contexts and attribute only the outer function", () => {
	const header = `/**
 * @package example
 * @version 1.0.0
 * @source https://example.org/file.js
 * @license MIT
 */`;
	const body = "this.value = x.one + x.two + x.three + x.four + x.five + x.six + x.seven + x.eight";
	for (const code of [
		"(class extends Object {constructor(x){super();" + body + "}});",
		"(class {#key; static {({method(x){this.#key=x;" + body + "}});}});",
	]) {
		const [ref] = references(header + code, true);
		assert(hashes(code).includes(exactKey(ref.code, hashes)));
		assert.throws(() => references(header + code), /exact variants/);
	}
	for (const code of [
		"(class { static {run()} });",
		"(class { constructor(){} other(){} });",
		"(class { #key=run(); constructor(){} });",
	])
		assert.throws(() => references(header + code, true), /Only function/);
	const child = "function(x){" + body + "}";
	const outer = "function(){return " + child + "}";
	assert.notEqual(exactKey(outer, hashes), exactKey(child, hashes));
	assert.throws(() => exactKey(outer, () => [exactKey(child, hashes)]), /outer function/);
});

test("reference nodes and lines match functions parsed on their own", () => {
	const header = `/**
 * @package example
 * @version 1.0.0
 * @source https://example.org/file.js
 * @license MIT
 */`;
	const sum = (x: string) =>
		x +
		".one + " +
		Array(8)
			.fill(x + ".two")
			.join(" + ");
	// A nested function that also has a fingerprint must never replace the outer one.
	const body = "const inner = function(y){return " + sum("y") + "}; return inner(x) * " + sum("x");
	const forms = [
		"function named(x){" + body + "}",
		"(function(x){" + body + "});",
		"const arrow = (x) => {" + body + "};",
		"({method(x){" + body + "}});",
		"(class extends Object {constructor(x){super();" + body + "}});",
		"(class {#key; static {({method(x){this.#key=x;" + body + "}});}});",
	];
	for (const newline of ["\n", "\r\n", "\r", "\u2028"]) {
		const refs = references(header + forms.map((code) => newline + newline + code).join(""), true);
		assert.deepEqual(
			refs.map((ref) => ref.line),
			forms.map((_, i) => 8 + i * 2),
		);
		for (const ref of refs)
			assert.equal(exactKey(ref.code, hashes, ref.node), exactKey(ref.code, hashes));
	}
	const [ref] = references(header + forms[0], true);
	assert.throws(() => exactKey(ref.code, () => [], ref.node), /outer function/);
});

test("exact sources retain observed vote order and reject duplicate keys or stale versions", async () => {
	const d = definitions.find((d) => d.id === "mitt")!;
	const inspect = exactInspector(d, loadResearch(), hashes);
	const text = readFileSync(d.dir + "/references.js", "utf8");
	const report = await inspect(text);
	assert.deepEqual(report.errors, []);
	assert.equal(report.keys.size, 2);
	const [first, second] = references(text, true);
	const header = text.slice(0, text.indexOf("/** @line"));
	const reversed = header + "(" + second.code + ");(" + first.code + ");";
	assert.deepEqual((await inspect(reversed)).groups, report.groups);
	await assert.rejects(inspect(text + "(" + first.code + ");"), /Duplicate/);
	await assert.rejects(
		inspect(text.replace(/@version .*/, "@version 0.0.0")),
		/Unobserved release/,
	);
});

import { shortlist } from "./shortlist.mts";
test("shortlisting covers distinct functions, respects controls and preserves the full vote set", () => {
	const votes = new Map([
		["a", "same"],
		["b", "same"],
		["c", "other"],
		["d", "control"],
		["e", "comparison"],
		["f", "spare"],
	]);
	const cases = [
		{ pattern: "first", expected: true, keys: new Set(["a", "c", "d", "e", "f"]) },
		{ pattern: "second", expected: true, keys: new Set(["b", "c", "d", "e"]) },
		{ pattern: "control", expected: false, keys: new Set(["d"]) },
	];
	const report = shortlist(votes, cases, ["e"]);
	assert.deepEqual(report.blocked, ["d", "e"]);
	assert.deepEqual(report.steps[0].keys, ["c", "a", "b"]);
	assert.equal(report.steps[0].groups, 2);
	assert.deepEqual(
		report.results.map((r) => r.retained[0]),
		[2, 2, 0],
	);
	assert.equal(votes.size, 6);
	assert.deepEqual(shortlist(new Map([...votes].reverse()), cases, ["e"]).steps, report.steps);
});

import { proposal } from "./shortlist.mts";
import { digest } from "./hashes.mts";
test("replay measures the saved selection without fitting held-out labels", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-replay-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const sample = (pattern: string, expected: boolean) => {
		const file = join(dir, pattern + ".js");
		const code = "function example(x){return x.a+x.b+x.c+x.d+x.e+x.f+x.g+x.h+" + pattern + "}";
		writeFileSync(file, code);
		return { file, record: "mitt", pattern, expected, sha256: digest(code) };
	};
	const a = sample("1", true),
		b = sample("2", false),
		c = sample("3", true);
	const votes = new Map([a, c].map((s) => [hashes(readFileSync(s.file, "utf8"))[0], s.pattern]));
	const manifest = join(dir, "input.json"),
		saved = join(dir, "saved.json");
	writeFileSync(manifest, JSON.stringify({ samples: [a, b] }));
	const initial = proposal("mitt", votes, manifest);
	writeFileSync(saved, JSON.stringify(initial));
	assert.throws(() => proposal("mitt", votes, manifest, saved), /development sample/);
	writeFileSync(manifest, JSON.stringify({ samples: [c] }));
	const result = proposal("mitt", votes, manifest, saved);
	assert.deepEqual(result.steps, initial.steps);
	assert.equal(result.results[0].full, 1);
	assert.deepEqual(result.results[0].retained, [0, 0, 0, 0]);
	votes.clear();
	assert.throws(() => proposal("mitt", votes, manifest, saved), /vote inventory/);
});
