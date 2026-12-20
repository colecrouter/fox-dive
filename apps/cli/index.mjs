#!/usr/bin/env node
import { readFileSync as read } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import { engine } from "../../packages/parser/index.mjs";
import { inspect } from "../../packages/engine/index.mjs";
import { snapshot } from "../../packages/testing/index.mjs";
import { version } from "../../packages/technologies/index.mjs";
const args = process.argv.slice(2);
if (!args.length) throw Error("Provide an HTML file and/or local JavaScript files");
const asset = (path) => read(new URL("../../" + path, import.meta.url));
const scan = await engine(
	asset("native/engine.wasm"),
	asset("catalog/catalog.bin"),
	JSON.parse(asset("native/signals.json")),
);
const scripts = [];
let page;
for (const path of args) {
	const code = read(path, "utf8");
	if (!/\.html?$/i.test(path)) {
		scripts.push({ label: path, code });
		continue;
	}
	if (page) throw Error("Scan one HTML page at a time");
	const { window } = new JSDOM(code, {
		url: "https://example.invalid/",
		virtualConsole: new VirtualConsole(),
	});
	const data = snapshot(window);
	window.close();
	page = data.page;
	for (const item of data.scripts) {
		if (item.url) item.error = "External script omitted";
		scripts.push(item);
	}
}
const findings = inspect(scan, scripts, page);
console.log(
	JSON.stringify(
		{
			version,
			findings,
			scripts: scripts.map(({ label, error }) => ({ label, error })),
		},
		null,
		2,
	),
);
