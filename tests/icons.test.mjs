import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { packageIcons } from "../tools/catalog/icons.mjs";
import { technologyIcon } from "../apps/extension/icons.mjs";

test("only selected icons ship and duplicates share one file", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-icons-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	for (const id of ["a", "b", "c"]) {
		mkdirSync(join(dir, id, id), { recursive: true });
		writeFileSync(join(dir, id, id, "icon.svg"), id === "c" ? "unused" : "<svg/>");
	}
	const result = packageIcons(
		[{ id: "a", icon: "icon.svg" }, { id: "b", icon: "icon.svg" }, { id: "d" }],
		dir,
		dir,
	);
	assert.deepEqual(readdirSync(join(dir, "icons")), ["a.svg"]);
	assert.deepEqual(result, { icons: { a: "icons/a.svg", b: "icons/a.svg" }, unique: 1, bytes: 6 });
});

test("all layers have distinct placeholders and libraries override layers", (t) => {
	const dom = new JSDOM();
	globalThis.document = dom.window.document;
	t.after(() => {
		delete globalThis.document;
		dom.window.close();
	});
	const row = (layer, library = false) => ({ info: { layers: [layer] }, library });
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
