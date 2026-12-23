import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { compile } from "./compile.mts";
import { snapshot } from "@fox-dive/testing";
import { inspect } from "@fox-dive/engine";
import { technologies, rules as pageRules } from "@fox-dive/technologies/generated";
import { lookup } from "@fox-dive/fingerprints";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { mergePage } from "@fox-dive/engine/rules";
import { supportedEntries } from "./lifecycle.mts";
import settings from "../../.vscode/settings.json" with { type: "json" };
import {
	globSync,
	mkdirSync,
	mkdtempSync,
	readFileSync as read,
	rmSync,
	writeFileSync,
} from "node:fs";
import { join, matchesGlob, resolve } from "node:path";
import { checked, entryDir, loadCatalog, loadEntry } from "./source.mts";

// HTML fixtures exercise collection and scoring. Boolean fixtures bypass the
// collector so the rule can be tested independently of browser behavior.
for (const [name, { id }] of Object.entries(technologies)) {
	if (!pageRules.some((r) => r.name === name)) continue;
	test("detector " + id, () => {
		const examples = JSON.parse(read(join(entryDir(id), "fixtures.json"), "utf8"));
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
					hits.some((f) => "id" in f && f.id === id && f.name === name),
					key === "positive",
					JSON.stringify({ example, hits }),
				);
			}
		}
	});
}

test("a shared probe runs once but each technology scores it independently", () => {
	const common = { layers: ["client"], functions: ["ui"] };
	const check = { key: "marker", probe: { classPrefix: "widget-" }, reason: "Widget marker" };
	const { plan, rules, technologies } = compile([
		{
			...common,
			id: "alpha",
			name: "Alpha",
			checks: [{ ...check, specificity: "supporting" }],
			requires: ["beta"],
		},
		{ ...common, id: "beta", name: "Beta", checks: [{ ...check, specificity: "distinctive" }] },
	]);

	assert.deepEqual(plan.probes, [{ key: "marker", probe: check.probe }]);
	assert.deepEqual(
		rules.map((rule) => rule.signals.marker),
		["supporting", "distinctive"],
	);
	assert.deepEqual(rules[0].requires, ["Beta"]);
	assert.deepEqual(technologies.Alpha.relationships.requires, ["beta"]);
});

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
	for (const path of ["dist/reference/catalog.bin", "dist/reference/compact.bin"]) {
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

test("scaffold, compile and exercise an external detector without engine edits", () => {
	const cwd = mkdtempSync(join(tmpdir(), "fox-dive-"));
	try {
		const root = join(cwd, "catalog/technologies/s");
		mkdirSync(root, { recursive: true });
		const args = [resolve("tools/catalog/new.mts"), "sample", "Sample", "cdn.example.org"];
		execFileSync(process.execPath, args, { cwd });
		assert.throws(() => execFileSync(process.execPath, args, { cwd, stdio: "pipe" }));
		const { plan, rules } = compile([loadEntry(join(root, "sample"))]);
		const examples = JSON.parse(read(join(root, "sample/fixtures.json"), "utf8"));
		for (const k of ["positive", "negative"]) {
			const { window } = new JSDOM(examples[k][0]);
			const hits: import("../../packages/engine/types.mts").Evidence[] = [];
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

test("layer and function validation, nested sources and ambiguous layouts", (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-catalog-"));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const dir = entryDir("widget", root);
	mkdirSync(join(dir, "dom"), { recursive: true });
	const save = (file: string, v: unknown) => writeFileSync(file, JSON.stringify(v));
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
		resolve("tools/fingerprints/new.mts"),
		"rxjs",
		"rxjs",
		"of,from,Observable",
		"RxJS",
	];
	execFileSync(process.execPath, args, { cwd });
	const path = entryDir("rxjs", join(cwd, "catalog"));
	assert.equal(loadEntry(path).package, "rxjs");
	const js = join(path, "javascript");
	assert.deepEqual(JSON.parse(read(join(js, "references.json"), "utf8")), {
		package: "rxjs",
		exports: ["of", "from", "Observable"],
	});
	assert.equal(read(join(js, "fingerprints.txt"), "utf8"), "[rxjs]\n");
	assert(JSON.parse(read(join(js, "references.lock"), "utf8")).sources[0].integrity);
	assert.throws(() => execFileSync(process.execPath, args, { cwd, stdio: "pipe" }));
});

test("production drops inactive probes and optional edges, rejects missing dependencies", () => {
	const entry = (
		id: string,
		status: string,
	): import("../../packages/technologies/types.mts").Entry => ({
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

/** Keep editor associations and CI on exactly the same local schema files. */

test("every catalogue JSON file has one matching workspace schema and validates", () => {
	const schemas = settings["json.schemas"];
	assert.deepEqual(
		schemas.map((s) => s.url).sort(),
		globSync("catalog/schemas/*.schema.json")
			.map((f) => "./" + f.replaceAll("\\", "/"))
			.sort(),
	);
	for (const file of globSync("catalog/technologies/**/*.json")) {
		const path = "/" + file.replaceAll("\\", "/");
		const matches = schemas.filter((s) =>
			s.fileMatch.some((pattern) => matchesGlob(path, pattern)),
		);
		assert.equal(matches.length, 1, file);
		const type = matches[0].url.split("/").at(-1)!.split(".")[0];
		checked(type, file);
	}
});
