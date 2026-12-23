import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { execFileSync } from "node:child_process";
import { definitions, names } from "../tools/fingerprints/source.mts";
import { loadCatalog } from "../tools/catalog/source.mts";
import { technologies, version } from "../packages/technologies/dist/production.mjs";
const { entries } = loadCatalog();

test("application bundles and CLI use the production catalog", () => {
	assert.deepEqual(
		Object.values(technologies)
			.map((d) => d.id)
			.sort(),
		entries
			.filter((d) => d.status === "supported")
			.map((d) => d.id)
			.sort(),
	);
	const result = JSON.parse(
		execFileSync(process.execPath, ["dist/cli/index.mjs", "tests/example.html"], {
			encoding: "utf8",
		}),
	);
	assert.equal(result.version, version);
	for (const file of [
		"extension/worker.js",
		"extension-compact/worker.js",
		"playground/index.html",
	])
		assert(read("dist/" + file, "utf8").includes(version), file);
});

test("production indexes include exactly the supported reference groups", () => {
	for (const [db, extension] of [
		["catalog", "extension"],
		["compact", "extension-compact"],
	]) {
		const bytes = read("dist/assets/" + db + ".bin");
		assert.deepEqual(read("dist/" + extension + "/db.bin"), bytes);
		const labels = [];
		for (let offset = 0; offset < bytes.length;) {
			const end = bytes.indexOf(0, offset);
			assert(end > offset);
			labels.push(bytes.toString("utf8", offset, end));
			offset = end + 1;
			for (let i = 0; i < 3; i++) {
				const header = bytes.readUInt32LE(offset);
				offset += 4 + (12 + (header >>> 30)) * (header & 0x3fffffff);
			}
		}
		const wanted = definitions
			.filter((d) => entries.find((e) => e.id === d.id)?.status === "supported")
			.flatMap((d) => (db === "catalog" ? names(d) : d.compact ? [d.compact.name] : []));
		assert.deepEqual(labels.sort(), wanted.sort());
	}
});
