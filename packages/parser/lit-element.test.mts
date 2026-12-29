import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { test } from "vitest";
import { inspect, products } from "@fox-dive/engine";
import { engine } from "@fox-dive/parser";

const scan = await engine(
	read("dist/assets/engine.wasm"),
	read("dist/assets/catalog.bin"),
	JSON.parse(read("dist/assets/signals.json", "utf8")),
);
const declaration = `var C=class extends Base {
	createRenderRoot(){} update(){} render(){} connectedCallback(){} disconnectedCallback(){}
};`;
const marker = "C._$litElement$=!0;";
const hook = "support?.({LitElement:C})";

test("LitElement structure identifies the component before registration", () => {
	const hits = inspect(scan, [{ code: declaration + marker + hook }]);
	assert.deepEqual(
		hits.map((hit) => hit.id),
		["lit-element"],
	);
	assert.equal(hits[0].decision.scope, "technology");
	assert.equal(hits[0].decision.confidence, "probable");
	assert.deepEqual(
		hits[0].observations.map((item) => item.type),
		["structural"],
	);
	assert.deepEqual(
		products(hits).map((product) => product.id),
		["lit"],
	);
});

test("similarly named constructors in separate scripts cannot complete the LitElement signature", () => {
	const scripts = [declaration + marker, declaration + hook];
	assert.deepEqual(scan(scripts).shapes, []);
	assert.deepEqual(
		inspect(
			scan,
			scripts.map((code) => ({ code })),
		),
		[],
	);
});
