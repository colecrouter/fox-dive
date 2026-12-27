// Optional frozen application and declaration replay. Do not use these labels for tuning.
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { strong } from "@fox-dive/engine/decision";
import { engine } from "@fox-dive/parser";
import * as Effect from "effect/Effect";
import * as catalog from "../../packages/technologies/dist/production.mjs";
import { chromiumLayer, renderBatch } from "../../tools/evaluation/browser.mts";
import { observe } from "../../tools/evaluation/observe.mts";
import type { Recipe } from "../../tools/evaluation/render.mts";
import { prepare } from "../../tools/evaluation/render.node.mts";
import type { Input, Row } from "../../tools/evaluation/report.mts";
import { digest, score, summary } from "../../tools/evaluation/score.mts";

type Controls = { controls: string[] };
function cases<T>(group: string): (T & Controls)[] {
	return JSON.parse(read(new URL("./fresh/" + group + ".json", import.meta.url), "utf8"));
}
const cohorts = {
	original: { apps: ["editors", "ui"], declarations: ["cdn"] },
	followup: { apps: ["apps"], declarations: ["declarations", "distributions"] },
	closing: { apps: ["closing-apps"], declarations: ["closing-inline", "closing-assets"] },
};
const [cohort = "original"] = process.argv.slice(2);
assert(process.argv.length <= 3 && Object.hasOwn(cohorts, cohort));
const groups = cohorts[cohort as keyof typeof cohorts];
const apps = groups.apps.flatMap(cases<Recipe>);
const declarations = groups.declarations.flatMap(cases<Input>);
const names = new Map(Object.entries(catalog.technologies).map(([name, t]) => [t.id, name]));
for (const { id, expected, controls } of [...apps, ...declarations]) {
	assert(expected && new Set([id, ...controls]).size === controls.length + 1);
	for (const target of [id, ...controls]) assert(names.has(target), target);
}
const scan = await engine(
	read("dist/assets/engine.wasm"),
	read("dist/assets/catalog.bin"),
	JSON.parse(read("dist/assets/signals.json", "utf8")),
);
const rendered = await Effect.runPromise(
	renderBatch(
		apps,
		(browser, page, recipe) =>
			Effect.tryPromise(async () =>
				observe(browser, page, recipe, catalog, undefined, await prepare(recipe), scan),
			),
		1,
	).pipe(Effect.provide(chromiumLayer)),
);

function report(inputs: Controls[], rows: Row[]) {
	assert.equal(inputs.length, rows.length);
	assert.equal(new Set(rows.map((r) => r.signature)).size, rows.length);
	const results = rows.map((row, i) => {
		const controls = inputs[i].controls.map((id) => {
			const decision = row.decisions?.find((hit) => hit.name === names.get(id)) ?? null;
			return { id, expected: false, decision, matched: strong(decision ?? undefined) };
		});
		return { ...row, controls };
	});
	return { summary: summary([...rows, ...results.flatMap((r) => r.controls)]), rows: results };
}
console.log(
	JSON.stringify(
		{
			version: catalog.version,
			corpus: digest([apps, declarations]),
			applications: report(apps, rendered),
			declarations: report(
				declarations,
				declarations.map((input) => score(input, catalog)),
			),
		},
		null,
		2,
	),
);
