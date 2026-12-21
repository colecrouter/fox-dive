#!/usr/bin/env node
import { readFileSync as read, statSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import { engine } from "@fox-dive/parser";
import { sourceMapPackages } from "@fox-dive/engine/source-map";
import { inspect, products, addPackageObservations } from "@fox-dive/engine";
import { snapshot } from "@fox-dive/testing";
import { responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import { version, plan } from "@fox-dive/technologies";
const args = process.argv.slice(2);
if (!args.length) throw Error("Provide local HTML, JavaScript or .map files");
const asset = (path) => read(new URL("../assets/" + path, import.meta.url));
const scan = await engine(
	asset("engine.wasm"),
	asset("catalog.bin"),
	JSON.parse(asset("signals.json")),
);
const scripts = [];
const observations = [];
let maps = 0;
let page, headers;
const flag = args.indexOf("--headers");
if (flag >= 0) {
	const file = args[flag + 1];
	if (!file || args.lastIndexOf("--headers") !== flag || statSync(file).size > 16384)
		throw Error("Supply one selected response JSON file up to 16 KiB.");
	try {
		headers = selectedHeaders(JSON.parse(read(file, "utf8")));
	} catch {
		throw Error("Invalid selected response headers. Check supported fields and JSON format.");
	}
	args.splice(flag, 2);
}
for (const path of args) {
	if (/\.map$/i.test(path)) {
		const stat = statSync(path);
		if (!stat.isFile() || stat.size > 32 * 1024 * 1024)
			throw Error("Expected a regular source map file up to 32 MiB");
		maps++;
		for (const pkg of sourceMapPackages(read(path, "utf8")))
			observations.push({ package: pkg, channel: "sourceMap", input: maps });
		continue;
	}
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
if (headers) page = { ...page, ...responseSignals(plan, headers) };
const findings = inspect(scan, scripts, page);
if (maps) addPackageObservations(findings, observations);
console.log(
	JSON.stringify(
		{
			version,
			...(maps ? { sourceMaps: maps } : {}),
			findings,
			products: products(findings),
			scripts: scripts.map(({ label, error }) => ({ label, error })),
		},
		null,
		2,
	),
);
