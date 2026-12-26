import { level as reportLevel, serialize } from "@fox-dive/engine/legacy";
// Test an unpublished entry against the real catalog without writing build output.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { JSDOM, VirtualConsole } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { compile } from "./compile.mts";
import { entryDir, loadCatalog, loadEntry } from "./source.mts";
export async function inspectEntry(arg: string, file?: string) {
	const { mergePage } = await import("@fox-dive/engine/rules");
	const { entries } = loadCatalog();
	const draft = arg.includes("/") || arg.includes("\\");
	const dir = draft ? resolve(arg) : entryDir(arg);
	const d = loadEntry(dir);
	console.log(d.status, d.statusReason ?? "");
	const { plan, rules, technologies } = compile([...entries.filter((x) => x.id !== d.id), d]);
	console.log(d.name, d.layers.join(", "), d.functions.join(", "), dir);
	console.log(technologies[d.name].relationships, technologies[d.name].observability);
	console.log(d.checks.map((c) => c.key + " — " + c.reason).join("\n"));
	function run(input: string | Record<string, unknown>, expected?: boolean) {
		let page: Record<string, unknown>;
		if (typeof input === "string") {
			const { window } = new JSDOM(input, {
				url: "https://example.org/",
				virtualConsole: new VirtualConsole(),
			});
			try {
				page = discover(plan, window.document, window.location, {
					getEntriesByType: () => [],
				}).page;
			} finally {
				window.close();
			}
		} else page = input;
		const hits: import("../../packages/engine/types.mts").Evidence[] = [];
		mergePage(hits, page, rules);
		const match = hits.find((h) => h.name === d.name);
		if (expected !== undefined) {
			assert.equal(Boolean(match), expected, JSON.stringify({ input, hits }));
			const secondary = hits.filter((h) => h !== match).map((h) => h.name);
			console.log(
				"  " +
					(reportLevel(match?.decision) ?? "No match") +
					(secondary.length ? " | Also found " + secondary.join(", ") : ""),
			);
		} else
			console.log(
				JSON.stringify(
					{
						signals: Object.keys(page).filter((k) => (page as Record<string, unknown>)[k]),
						hits: hits.map(serialize),
					},
					null,
					2,
				),
			);
	}
	if (file) run(readFileSync(file, "utf8"));
	else if (d.checks.length) {
		const fixtures = JSON.parse(readFileSync(dir + "/fixtures.json", "utf8"));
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
			"JavaScript sources present. Use vp run verify and vp run fingerprints inspect <id> for reference entries.",
		);
	console.log("Page evidence only. Independent coverage not evaluated.");
}

if (import.meta.main) {
	const { runCatalog } = await import("./cli.mts");
	runCatalog(["inspect", ...process.argv.slice(2)]);
}
