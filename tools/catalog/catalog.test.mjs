import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { JSDOM } from "jsdom";
import { compile } from "./compile.mjs";
import { snapshot } from "../../packages/testing/index.mjs";
import { inspect } from "../../packages/engine/index.mjs";
import { technologies } from "../../packages/technologies/generated.mjs";
import { lookup } from "../../packages/fingerprints/index.mjs";
for (const [name, { id }] of Object.entries(technologies)) {
	test("detector " + id, () => {
		const examples = JSON.parse(read("packages/detectors/" + id + "/fixtures.json"));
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
		category: "service",
		checks: [{ key: "eg", selector: ".abc", weight: 3, reason: "class" }],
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
	for (const path of ["catalog/catalog.bin", "ownership/reselected.bin"]) {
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
import { mergePage } from "../../packages/engine/rules.mjs";
test("scaffold, compile and exercise an external detector without engine edits", () => {
	const cwd = mkdtempSync(join(tmpdir(), "fox-dive-"));
	try {
		const root = join(cwd, "packages/detectors");
		mkdirSync(root, { recursive: true });
		const args = [resolve("tools/catalog/new.mjs"), "sample", "Sample", "cdn.example.org"];
		execFileSync(process.execPath, args, { cwd });
		assert.throws(() => execFileSync(process.execPath, args, { cwd, stdio: "pipe" }));
		const { plan, rules } = compile([JSON.parse(read(join(root, "sample/detector.json")))]);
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
