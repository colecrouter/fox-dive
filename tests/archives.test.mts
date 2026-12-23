import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, sep } from "node:path";
import test from "node:test";
import { ZipEntry } from "node:zlib";

for (const [dir, archive] of [
	["dist/extension", "dist/fox-dive-100.zip"],
	["dist/extension-compact", "dist/fox-dive.zip"],
]) {
	test(`${archive} contains the unpacked extension at its root`, () => {
		const files = readdirSync(dir, { recursive: true, encoding: "utf8" })
			.filter((name) => statSync(join(dir, name)).isFile())
			.map((name) => name.split(sep).join("/"));
		const entries = [...ZipEntry.read(readFileSync(archive))];
		assert.deepEqual(entries.map((entry) => entry.name).sort(), files.sort());
		assert.deepEqual(
			JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")),
			JSON.parse(readFileSync("tests/extension-manifest.json", "utf8")),
		);
		for (const asset of ["engine.wasm", "signals.json"]) {
			assert.ok(
				readFileSync(join(dir, asset)).equals(readFileSync(join("dist/assets", asset))),
				asset,
			);
		}
		for (const entry of entries) {
			assert.ok(entry.contentSync().equals(readFileSync(join(dir, entry.name))), entry.name);
		}
	});
}

test("full and compact packages differ only in their fingerprint database", () => {
	const files = (dir: string) =>
		readdirSync(dir, { recursive: true, encoding: "utf8" })
			.filter((f) => statSync(join(dir, f)).isFile())
			.sort();
	const full = "dist/extension",
		compact = "dist/extension-compact";
	assert.deepEqual(files(full), files(compact));
	for (const file of files(full))
		if (file !== "db.bin")
			assert.ok(readFileSync(join(full, file)).equals(readFileSync(join(compact, file))), file);
});

test("bundled brand artwork has local credits and no active or remote content", () => {
	const root = "dist/extension";
	const credits = readFileSync(join(root, "ICON-CREDITS.txt"), "utf8");
	assert.match(credits, /Fonticons, Inc\./);
	assert.match(credits, /CC BY 4\.0/);
	const sources = credits.split("\n").filter((line) => line.includes(" = "));
	assert.ok(sources.length);
	for (const source of sources) {
		const [id] = source.split(" = ");
		const svg = readFileSync(join(root, "icons", id + ".svg"), "utf8");
		assert.match(svg, /^<svg /);
		assert.doesNotMatch(
			svg,
			/<(?:script|foreignObject|image|style)\b|\bon\w+\s*=|href\s*=|url\s*\(/i,
		);
	}
});
