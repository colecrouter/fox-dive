import { test } from "vitest";
import assert from "node:assert/strict";
import { fallbackIconPath } from "./ui/icon-paths.mts";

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

test("fallbacks distinguish functions and specialize broad embed tags", () => {
	const outline = (id: string, functions: string[]) =>
		fallbackIconPath({ finding: { id, functions, layers: ["integration"] }, library: false });
	assert.notEqual(outline("tabby", ["payments"]), outline("tally", ["forms"]));
	assert.equal(
		outline("clerk", ["authentication", "ui"]),
		outline("next-auth", ["authentication"]),
	);
	assert.notEqual(outline("next-auth", ["authentication"]), outline("widget", ["ui"]));
	assert.equal(outline("tally", ["unknown", "forms"]), outline("tally", ["forms"]));
	assert.equal(outline("youtube-embed", ["embeds"]), outline("vimeo-embed", ["embeds"]));
	assert.notEqual(outline("youtube-embed", ["embeds"]), outline("spotify-embed", ["embeds"]));
	assert.notEqual(outline("calendly", ["embeds"]), outline("miro-embed", ["embeds"]));
});
