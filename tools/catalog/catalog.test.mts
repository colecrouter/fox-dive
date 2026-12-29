import { test } from "vitest";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { compile } from "./compile.mts";
import { discover } from "@fox-dive/browser/discover";
import { references } from "../fingerprints/author.mts";
import { assertDetection, detectorFixtures } from "./fixtures.mts";
import { lookup } from "@fox-dive/fingerprints";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { mergePage } from "@fox-dive/engine/rules";
import { supportedEntries } from "./lifecycle.mts";
import settings from "../../.vscode/settings.json" with { type: "json" };
import {
	existsSync,
	globSync,
	mkdirSync,
	mkdtempSync,
	readFileSync as read,
	rmSync,
	writeFileSync,
} from "node:fs";
import { join, matchesGlob, resolve } from "node:path";
import { checked, entryDir, loadCatalog, loadEntry } from "./source.mts";

test("page fixtures require a positive but allow an empty control set", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-fixtures-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "fixtures.json");
	writeFileSync(file, JSON.stringify({ positive: ["<main></main>"], negative: [] }));
	checked("fixtures", file);
	writeFileSync(file, JSON.stringify({ positive: [], negative: [] }));
	assert.throws(() => checked("fixtures", file), /positive/);
});

// Boolean examples test scoring without a browser. The Chromium suite exercises
// the HTML examples using the same cases and the same assertions.
for (const input of detectorFixtures().signals) {
	test(input.label, () => assertDetection(input, input.example));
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
	const path = "dist/reference/catalog.bin";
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
});

test("scaffold installed and isolated page rules, including passive requests", (t) => {
	const cwd = mkdtempSync(join(tmpdir(), "fox-dive-"));
	t.onTestFinished(() => rmSync(cwd, { recursive: true, force: true }));
	const args = [resolve("tools/catalog/cli.mts"), "new", "sample", "Sample", "cdn.example.org"];
	const run = (...extra: string[]) =>
		execFileSync(process.execPath, [...args, ...extra], { cwd, stdio: "pipe" });
	const installed = entryDir("sample", join(cwd, "catalog"));
	const draft = join(cwd, "my drafts", "sample");
	assert.throws(() => run("--draft", join(cwd, "wrong")), /must end in sample/);
	assert.throws(() => run("--prefix", "/sdk/?bad"), /literal pathname/);
	assert.throws(() => run("--typo"), /Unknown option|Unrecognized flag/);
	run("--draft", draft, "--prefix", "/widget/");
	assert(!existsSync(installed));
	assert.throws(() => run("--draft", draft), /EEXIST/);
	run();
	assert.throws(() => run(), /EEXIST/);

	for (const dir of [draft, installed]) {
		const entry = loadEntry(dir);
		assert.equal(entry.status, "research");
		assert(existsSync(join(dir, "notes.md")));
		const { plan, rules } = compile([entry]);
		function detected(html: string, requests: unknown[] = []) {
			const { window } = new JSDOM(html, { url: "https://example.org/" });
			try {
				const { page } = discover(plan, window.document, window.location, {
					getEntriesByType: (type) => (type === "resource" ? requests : []),
				});
				const hits: import("../../packages/engine/types.mts").Evidence[] = [];
				mergePage(hits, page, rules);
				return hits.some((hit) => hit.name === "Sample");
			} finally {
				window.close();
			}
		}
		const examples = JSON.parse(read(join(dir, "fixtures.json"), "utf8"));
		assert.deepEqual(examples.negative, []);
		assert.equal(examples.positive.length, 2);
		for (const html of examples.positive) assert(detected(html), html);
		const rows = JSON.parse(read(join(dir, "evaluation.json"), "utf8"));
		assert.equal(rows.length, 1);
		const [row] = rows;
		assert.equal(row.expected, true);
		assert(detected(row.html, row.requests));
		const path = dir === draft ? "/widget/" : "/";
		const url = "https://cdn.example.org" + path + "lazy.js";
		assert(!detected("", [{ name: url, initiatorType: "img" }]));
		assert(!detected('<script src="https://cdn.example.org.invalid' + path + 'sdk.js"></script>'));
		assert(
			!detected('<script src="https://cdn.example.org.invalid/app.js?next=' + url + '"></script>'),
		);
		if (dir === draft)
			assert(!detected('<script src="https://cdn.example.org/?next=/widget/sdk.js"></script>'));
		assert.equal(
			detected('<script src="https://cdn.example.org/other.js"></script>'),
			dir === installed,
		);
	}
});

test("layer and function validation, nested sources and ambiguous layouts", (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-catalog-"));
	t.onTestFinished(() => rmSync(root, { recursive: true, force: true }));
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
	t.onTestFinished(() => rmSync(cwd, { recursive: true, force: true }));
	const args = [
		resolve("tools/fingerprints/cli.mts"),
		"new",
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
	const input = JSON.parse(read(join(js, "references.lock"), "utf8")).sources[0];
	assert(input.integrity);
	assert(!existsSync(join(js, "fingerprints.txt")));
	const header = read(join(js, "references.js"), "utf8");
	assert.throws(() => references(header), /Paste an attributed function/);
	const [ref] = references(header + "function example(value) { return value; }");
	assert.deepEqual(ref.origin, {
		package: "rxjs",
		version: input.version,
		source: input.resolved,
		license: input.license,
	});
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

test("catalogue schemas document every property for editor hover and completion", () => {
	function check(node: unknown, path: string) {
		if (!node || typeof node !== "object") return;
		if ("properties" in node && node.properties && typeof node.properties === "object") {
			for (const [key, field] of Object.entries(node.properties)) {
				assert.match(field.description ?? "", /\S/, path + ".properties." + key);
			}
		}
		for (const [key, child] of Object.entries(node)) check(child, path + "." + key);
	}

	for (const file of globSync("catalog/schemas/*.schema.json")) {
		const schema = JSON.parse(read(file, "utf8"));
		assert.match(schema.description ?? "", /\S/, file);
		check(schema, file);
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
