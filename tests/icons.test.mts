import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { technologyIcon } from "../apps/extension/icons.mts";

test("all layers have distinct placeholders and libraries override layers", (t) => {
	const dom = new JSDOM();
	globalThis.document = dom.window.document;
	t.after(() => {
		Reflect.deleteProperty(globalThis, "document");
		dom.window.close();
	});
	const row = (layer: string, library = false) => ({
		finding: {},
		info: { layers: [layer] },
		library,
	});
	const layers = [
		"client",
		"server",
		"network",
		"infrastructure",
		"integration",
		"content",
		"build",
		"document",
	];
	const icons = layers.map((layer) => technologyIcon(row(layer)).outerHTML);
	const library = technologyIcon(row("client", true)).outerHTML;
	assert.equal(new Set([...icons, library]).size, 9);
	assert.equal(technologyIcon({ finding: {}, library: true }).outerHTML, library);
	const image = technologyIcon(row("client"), "missing.png");
	document.body.append(image);
	image.dispatchEvent(new dom.window.Event("error"));
	assert.equal(document.body.innerHTML, icons[0]);
});
