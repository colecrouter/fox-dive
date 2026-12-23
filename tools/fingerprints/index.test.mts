import { test } from "node:test";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function run(...args: string[]) {
	const result = spawnSync(process.execPath, ["tools/fingerprints/index.mts", ...args], {
		encoding: "utf8",
	});
	assert.equal(result.status, 0, result.stderr);
	return result.stdout;
}

test("generated indexes support inspection and report per-record drift", (t) => {
	const tmp = mkdtempSync(join(tmpdir(), "fox-dive-index-"));
	t.after(() => rmSync(tmp, { recursive: true, force: true }));
	const target = join(tmp, "output");
	run("generate", target);
	assert.match(run("diff", target), /, 0 asset differences/);
	const path = join(target, "catalog.bin");
	const bytes = readFileSync(path);
	const end = bytes.indexOf(0);
	const name = bytes.toString("utf8", 0, end);
	// The first published base fingerprint follows an empty both tier and two counts.
	assert.equal(bytes.readUInt32LE(end + 1), 0);
	assert(bytes.readUInt32LE(end + 5) > 0);
	const key = bytes.subarray(end + 9, end + 21);
	const matches: { group: string; index: string }[] = JSON.parse(
		run("explain", key.toString("hex")),
	);
	assert(matches.some((m) => m.group === name && m.index === "catalog"));
	assert.equal(JSON.parse(run("inspect", name)).package, name);
	key[0] ^= 1;
	writeFileSync(path, bytes);
	assert(run("diff", target).includes(name + " +1 -1"));
});

import { checkLock, refreshLocks } from "./locks.mts";
import { checked } from "../catalog/source.mts";
test("provenance is regenerated from npm locks and deduplicates subpaths", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-lock-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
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
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "references.json");
	for (const invalid of [
		{ exports: [] },
		{ exports: ["of", "of"] },
		{ exports: ["a.b"] },
		{ sources: [] },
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
test("explain retains rejected observations with both original owners", () => {
	const rows: { technology: string; index: string; paths: string[] }[] = JSON.parse(
		run("explain", "52946eccc7e01e0ef02d12fc"),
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
