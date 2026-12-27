import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { engine } from "@fox-dive/parser";
import { example } from "../../tools/evaluation/bundles.mts";
import { ui } from "./ui.mts";

// Requires the optional validation and fingerprint inputs. Keep this replay
// separate from the original browser trial's assigned labels and scoring.
test("ECharts bundles leave package attribution to genuine library code", async () => {
	const scan = await engine(
		read("dist/extension/engine.wasm"),
		read("dist/extension/db.bin"),
		JSON.parse(read("dist/assets/signals.json", "utf8")),
	);
	const current = resolve("tools/fingerprints/training/current");
	const targets = ["d3-shape", "gl-matrix"];
	const charts: string[] = [];
	for await (const { id, expected, assets, pattern } of ui()) {
		if (id !== "echarts" || !expected) continue;
		const code = assets.get("/assets/main.js")!.body.toString();
		const votes: string[] = [];
		const { hits } = scan([code], (name) => {
			if (targets.includes(name)) votes.push(name);
		});
		assert(hits.includes("react"), pattern);
		assert.deepEqual(votes, [], pattern);
		assert.deepEqual(
			hits.filter((name) => targets.includes(name)),
			[],
			pattern,
		);
		charts.push(code);
	}
	assert.equal(charts.length, 2);

	const libraries: string[] = [];
	for (const [id, api] of [
		["d3-shape", "arc"],
		["gl-matrix", "vec2"],
	]) {
		const recipe = {
			id,
			pattern: api,
			source: id,
			expected: true,
			bundle: { entry: id, exports: [api] },
		};
		const code = await example(recipe, id, current);
		libraries.push(code);
		for (const chart of charts) {
			assert.deepEqual(
				scan([chart, code]).hits.filter((name) => targets.includes(name)),
				[id],
			);
		}
	}
	const { hits } = scan([...charts, ...libraries]);
	assert.deepEqual(hits.filter((name) => targets.includes(name)).sort(), targets);
});
