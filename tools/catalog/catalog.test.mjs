import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { JSDOM } from "jsdom";
import { compile } from "./compile.mjs";
import { snapshot } from "@fox-dive/testing";
import { inspect } from "@fox-dive/engine";
import { entryDir, loadEntry } from "./source.mjs";
import { technologies, rules as pageRules } from "@fox-dive/technologies/generated";
import { lookup } from "@fox-dive/fingerprints";
for (const [name, { id }] of Object.entries(technologies)) {
	if (!pageRules.some((r) => r.name === name)) continue;
	test("detector " + id, () => {
		const examples = JSON.parse(read(join(entryDir(id), "fixtures.json")));
		for (const key of ["positive", "negative"]) {
			assert(Array.isArray(examples[key]) && examples[key].length);
			for (const example of examples[key]) {
				let signals = example;
				if (typeof example === "string") {
					const { window } = new JSDOM(example, {
						url: "https://example.org/",
					});
					try {
						signals = snapshot(window).page;
					} finally {
						window.close();
					}
				}
				const hits = inspect(null, [], signals);
				assert.equal(
					hits.some((f) => f.id === id && f.name === name),
					key === "positive",
					JSON.stringify({ example, hits }),
				);
			}
		}
	});
}
test("reject invalid or ambiguous declarations", () => {
	const d = {
		id: "abc",
		name: "Example",
		layers: ["client"],
		functions: ["ui"],
		checks: [{ key: "eg", selector: ".abc", specificity: "distinctive", reason: "class" }],
	};
	for (const patch of [
		{ id: "bad id" },
		{ website: "javascript:alert(1)" },
		{ implies: ["missing"] },
		{ checks: [] },
		{ checks: [{ ...d.checks[0], selector: "[" }] },
	])
		assert.throws(() => compile([{ ...d, ...patch }]));
	assert.throws(() => compile([d, d]), /duplicate/);
	assert.throws(
		() =>
			compile([
				d,
				{
					...d,
					id: "second",
					name: "Another",
					checks: [{ ...d.checks[0], key: "other" }],
				},
			]),
		/duplicates/,
	);
});
test("packed index agrees with every original record, including shared hashes", () => {
	for (const path of [
		"packages/fingerprints/data/catalog.bin",
		"packages/fingerprints/data/compact.bin",
	]) {
		const db = read(path),
			find = lookup(db),
			expected = new Map();
		for (let pos = 0; pos < db.length;) {
			const end = db.indexOf(0, pos),
				name = db.toString("utf8", pos, end);
			pos = end + 1;
			for (const mask of [3, 1, 2]) {
				const n = db.readUInt32LE(pos);
				pos += 4;
				for (let i = 0; i < n; i++, pos += 12) {
					const hash = db.toString("hex", pos, pos + 12);
					if (!expected.has(hash)) expected.set(hash, []);
					expected.get(hash).push({ name, mask });
				}
			}
		}
		for (const [hash, hits] of expected) assert.deepEqual(find(hash), hits);
		assert.throws(() => lookup(db.subarray(0, -1)));
	}
});
import { mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { mergePage } from "@fox-dive/engine/rules";
test("scaffold, compile and exercise an external detector without engine edits", () => {
	const cwd = mkdtempSync(join(tmpdir(), "fox-dive-"));
	try {
		const root = join(cwd, "catalog/technologies/s");
		mkdirSync(root, { recursive: true });
		const args = [resolve("tools/catalog/new.mjs"), "sample", "Sample", "cdn.example.org"];
		execFileSync(process.execPath, args, { cwd });
		assert.throws(() => execFileSync(process.execPath, args, { cwd, stdio: "pipe" }));
		const { plan, rules } = compile([loadEntry(join(root, "sample"))]);
		const examples = JSON.parse(read(join(root, "sample/fixtures.json")));
		for (const k of ["positive", "negative"]) {
			const { window } = new JSDOM(examples[k][0]);
			const hits = [];
			mergePage(hits, snapshot(window, plan).page, rules);
			window.close();
			assert.deepEqual(
				hits.map((x) => x.name),
				k === "positive" ? ["Sample"] : [],
			);
		}
	} finally {
		rmSync(cwd, { recursive: true, force: true });
	}
});

import { writeFileSync } from "node:fs";
import { loadCatalog } from "./source.mjs";

test("layer and function validation, nested sources and ambiguous layouts", (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-catalog-"));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const dir = entryDir("widget", root);
	mkdirSync(join(dir, "dom"), { recursive: true });
	const save = (file, v) => writeFileSync(file, JSON.stringify(v));
	const meta = join(dir, "technology.json");
	const widget = {
		status: "supported",
		name: "Widget",
		layers: ["client", "server"],
		functions: ["ui", "rendering"],
	};
	save(meta, widget);
	const checks = [
		{ selector: "x-widget", key: "widget", specificity: "distinctive", reason: "Widget element" },
	];
	save(join(dir, "dom/rules.json"), checks);
	const { technologies } = compile(loadCatalog(root).entries);
	assert.deepEqual(technologies.Widget.layers, widget.layers);
	assert.deepEqual(technologies.Widget.functions, widget.functions);
	const [entry] = loadCatalog(root).entries;
	assert.throws(() => compile([{ ...entry, functions: ["custom-function"] }]), /invalid function/);
	for (const tag of ["bundler", "e-commerce"]) {
		save(meta, { ...widget, functions: [tag] });
		assert.deepEqual(compile(loadCatalog(root).entries).functions, [tag]);
	}
	save(meta, widget);
	save(join(dir, "dom.json"), checks);
	assert.throws(() => loadCatalog(root), /expected only/);
	rmSync(join(dir, "dom.json"));
	for (const patch of [
		{ layers: ["desktop"] },
		{ status: undefined },
		{ status: "invalid" },
		{ status: "experimental" },
		{ status: "research", statusReason: " " },
		{ layers: ["client", "client"] },
		{ library: "library" },
		...[
			"widget",
			"commerce",
			"ssr",
			"hydration",
			"caching",
			"concurrency",
			"error-tracking",
			"experimentation",
			"social-sharing",
		].map((tag) => ({ functions: [tag] })),
		{ functions: ["Bad tag"] },
		{ functions: ["ui", "custom-function"] },
		{ functions: ["ui", "ui"] },
		{ functions: [] },
		{ categories: ["library"] },
	]) {
		save(meta, { ...widget, ...patch });
		assert.throws(() => loadCatalog(root), /technology.json/);
	}
});
test("reference scaffold reads a pinned dependency and protects existing entries", (t) => {
	const cwd = mkdtempSync(join(tmpdir(), "fox-ref-"));
	t.after(() => rmSync(cwd, { recursive: true, force: true }));
	const args = [
		resolve("tools/fingerprints/new.mjs"),
		"rxjs",
		"rxjs",
		"of,from,Observable",
		"RxJS",
	];
	execFileSync(process.execPath, args, { cwd });
	const path = entryDir("rxjs", join(cwd, "catalog"));
	assert.equal(loadEntry(path).package, "rxjs");
	const js = join(path, "javascript");
	assert.deepEqual(JSON.parse(read(join(js, "references.json"))), {
		package: "rxjs",
		exports: ["of", "from", "Observable"],
	});
	assert.equal(read(join(js, "fingerprints.txt"), "utf8"), "[rxjs]\n");
	assert(JSON.parse(read(join(js, "references.lock"))).sources[0].integrity);
	assert.throws(() => execFileSync(process.execPath, args, { cwd, stdio: "pipe" }));
});

import { supportedEntries } from "./lifecycle.mjs";
test("production drops inactive probes and optional edges, rejects missing dependencies", () => {
	const entry = (id, status) => ({
		id,
		name: id,
		status,
		layers: ["client"],
		functions: ["ui"],
		checks: [{ key: id, selector: "." + id, specificity: "distinctive", reason: id }],
	});
	const active = entry("active", "supported");
	const entries = [active, ...["research", "experimental", "retired"].map((s) => entry(s, s))];
	active.integratesWith = ["experimental"];
	assert.equal(compile(entries).rules.length, 4);
	const result = compile(supportedEntries(entries));
	assert.deepEqual(Object.keys(result.plan.selectors), ["active"]);
	assert.deepEqual(result.technologies.active.relationships.integratesWith, []);
	for (const key of ["requires", "excludes", "implies", "componentOf"]) {
		const broken = { ...active, [key]: key === "componentOf" ? "research" : ["research"] };
		assert.throws(() => compile(supportedEntries([broken, ...entries.slice(1)])), /invalid/);
	}
});
