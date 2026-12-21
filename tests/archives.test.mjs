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
		const files = readdirSync(dir, { recursive: true })
			.filter((name) => statSync(join(dir, name)).isFile())
			.map((name) => name.split(sep).join("/"));
		const entries = [...ZipEntry.read(readFileSync(archive))];
		assert.deepEqual(entries.map((entry) => entry.name).sort(), files.sort());
		assert.ok(files.includes("manifest.json"));
		for (const entry of entries) {
			assert.ok(entry.contentSync().equals(readFileSync(join(dir, entry.name))), entry.name);
		}
	});
}
