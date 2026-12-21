// Test an unpublished entry against the real catalog without writing build output.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { JSDOM, VirtualConsole } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { mergePage } from "@fox-dive/engine/rules";
import { compile } from "./compile.mjs";
import { entryDir, loadCatalog, loadEntry } from "./source.mjs";
const [arg, file] = process.argv.slice(2);
assert(arg, "Usage: npm run catalog -- <id or draft directory> [file.html]");
const { entries } = loadCatalog();
const draft = arg.includes("/") || arg.includes("\\");
const dir = draft ? resolve(arg) : entryDir(arg);
const d = loadEntry(dir);
console.log(d.status, d.statusReason ?? "");
const { plan, rules, technologies } = compile([...entries.filter((x) => x.id !== d.id), d]);
console.log(d.name, d.layers.join(", "), d.functions.join(", "), dir);
console.log(technologies[d.name].relationships, technologies[d.name].observability);
console.log(d.checks.map((c) => c.key + " — " + c.reason).join("\n"));
function run(input, expected) {
	let page = input;
	if (typeof input === "string") {
		const { window } = new JSDOM(input, {
			url: "https://example.org/",
			virtualConsole: new VirtualConsole(),
		});
		try {
			page = discover(plan, window.document, window.location, { getEntriesByType: () => [] }).page;
		} finally {
			window.close();
		}
	}
	const hits = [];
	mergePage(hits, page, rules);
	const match = hits.find((h) => h.name === d.name);
	if (expected !== undefined) {
		assert.equal(Boolean(match), expected, JSON.stringify({ input, hits }));
		const secondary = hits.filter((h) => h !== match).map((h) => h.name);
		console.log(
			"  " +
				(match?.level ?? "No match") +
				(secondary.length ? " | Also found " + secondary.join(", ") : ""),
		);
	} else
		console.log(
			JSON.stringify({ signals: Object.keys(page).filter((k) => page[k]), hits }, null, 2),
		);
}
if (file) run(readFileSync(file, "utf8"));
else if (d.checks.length) {
	const fixtures = JSON.parse(readFileSync(dir + "/fixtures.json"));
	if (fixtures.positive.length < 2)
		console.warn("Only one positive fixture. Add a separate usage pattern before review.");
	for (const type of ["positive", "negative"]) {
		assert(Array.isArray(fixtures[type]) && fixtures[type].length, type + " required");
		for (const x of fixtures[type]) run(x, type === "positive");
		console.log(type, fixtures[type].length, "passed");
	}
}
if (existsSync(dir + "/javascript"))
	console.log(
		"JavaScript sources present. Use npm run verify and npm run fingerprints -- inspect <id> for reference entries.",
	);
console.log("Page evidence only. Independent coverage not evaluated.");
