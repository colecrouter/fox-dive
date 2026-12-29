import { test } from "vitest";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { sourceMapPackages } from "@fox-dive/engine/source-map";
import { inspect, addPackageObservations } from "@fox-dive/engine";
const map = (sources: unknown[], sourceRoot = "") => ({
	version: 3,
	sources,
	sourceRoot,
	names: [],
	mappings: "AAAA",
});

test("source paths preserve exact package boundaries across layouts", () => {
	const index = {
		version: 3,
		sections: [
			{
				offset: { line: 0, column: 0 },
				map: map([
					"webpack:///./node_modules/react/index.js?x",
					"../node_modules/.pnpm/react@18/node_modules/react/index.js",
					"C:\\project\\node_modules\\@sentry\\browser\\src\\index.ts",
					"node_modules/vue/node_modules/axios/index.js",
					"src/react.js",
					"other_node_modules/vue/index.js",
					"src/app.js?path=/node_modules/vue/index.js",
					"node_modules/vue/../other/index.js",
					"node_modules/vue",
					"node_modules/vue/node_modules/",
					null,
				]),
			},
			{
				offset: { line: 2, column: 0 },
				map: map(["./lib.js", "/src/unrelated.js"], "webpack:///node_modules/@reduxjs/toolkit"),
			},
		],
	};
	assert.deepEqual(
		[...sourceMapPackages(JSON.stringify(index))],
		["react", "@sentry/browser", "axios", "@reduxjs/toolkit"],
	);
});

test("malformed maps and external sections fail without disclosing content", () => {
	assert.throws(() => sourceMapPackages("private"), /^Error: Invalid source map JSON$/);
	for (const value of [
		{ version: 3, sections: [{ url: "https://invalid.example/map" }] },
		{ version: 3, sources: [] },
		map([{}]),
	])
		assert.throws(() => sourceMapPackages(JSON.stringify(value)));
});

test("declarations cannot promote or duplicate an existing finding", () => {
	const hits = inspect(null, [], { scoped: true });
	const hit = hits.find((f) => f.id === "svelte");
	assert(hit);
	assert.equal(hit.decision.disposition, "review");
	const observation = { package: "svelte", channel: "sourceMap", input: 1 };
	addPackageObservations(hits, [observation, observation, { ...observation, input: 2 }]);
	assert.equal(hits.length, 1);
	assert(hit);
	assert.equal(hit.decision.disposition, "review");
	assert.deepEqual(
		hit.signals.filter((s) => s.key === "package").map((s) => s.input),
		[1, 2],
	);
	assert.deepEqual(hit.files, []);
});

test("CLI only reports supported packages, grouped without source content or file paths", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-map-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const path = join(dir, "private.map");
	writeFileSync(
		path,
		JSON.stringify({
			...map([
				"node_modules/@reduxjs/toolkit/private.ts",
				"node_modules/markdown-it/index.js",
				"node_modules/unknown/index.js",
				"node_modules/reactive/index.js",
			]),
			sourcesContent: ["private node_modules/react/index.js"],
		}),
	);
	const output = execFileSync(process.execPath, ["dist/cli/index.mjs", path], { encoding: "utf8" });
	assert(!output.includes("private"));
	const result = JSON.parse(output);
	assert.deepEqual(result.scripts, []);
	assert.equal(result.sourceMaps, 1);
	assert.deepEqual(
		result.findings.map((f: { id: string }) => f.id),
		["redux-toolkit"],
	);
	assert.equal(result.products[0].id, "redux");
	assert.equal(result.products[0].decision.disposition, "review");
	assert.equal(result.products[0].evidence[0].package, "@reduxjs/toolkit");
});
