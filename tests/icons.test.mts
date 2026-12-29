import test from "node:test";
import assert from "node:assert/strict";
import { fallbackIconPath } from "../apps/extension/ui/icon-paths.mts";

test("all layers have distinct placeholders and libraries override layers", () => {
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
	const icons = layers.map((layer) => fallbackIconPath(row(layer)));
	const library = fallbackIconPath(row("client", true));
	assert.equal(new Set([...icons, library]).size, 9);
	assert.equal(fallbackIconPath({ finding: {}, library: true }), library);
	assert.equal(fallbackIconPath(row("unknown")), library);
});
