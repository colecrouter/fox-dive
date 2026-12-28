// Test an unpublished entry against the real catalog without writing build output.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { JSDOM, VirtualConsole } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { assemble } from "./entry.mts";
import { artifactDigest } from "./handoff.mts";
import { digest } from "../evaluation/summary.mts";
import { compile } from "./compile.mts";
import type { Examples } from "./fixtures.mts";
import { checked, entryDir, loadCatalog, loadEntry } from "./source.mts";
export async function inspectEntry(arg: string, file?: string, json = false) {
	assert(!json || !file, "Use --json only with the full fixture suite");
	const log = (...args: unknown[]) => {
		if (!json) console.log(...args);
	};
	const { mergePage } = await import("@fox-dive/engine/rules");
	const { entries } = loadCatalog();
	const draft = arg.includes("/") || arg.includes("\\");
	const dir = draft ? resolve(arg) : entryDir(arg);
	const d = loadEntry(dir);
	log(d.status, d.statusReason ?? "");
	const compiled = compile(assemble([...entries.filter((x) => x.id !== d.id), d]).entries);
	const { plan, rules, technologies } = compiled;
	const totals = { positive: 0, negative: 0 };
	log(d.name, d.layers.join(", "), d.functions.join(", "), dir);
	log(technologies[d.name].relationships, technologies[d.name].observability);
	log(d.checks.map((c) => c.key + " — " + c.reason).join("\n"));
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
			log(
				"  " +
					(match
						? (match.decision.confidence ??
							(match.decision.disposition === "review" ? "review" : match.decision.scope))
						: "No match") +
					(secondary.length ? " | Also found " + secondary.join(", ") : ""),
			);
		} else
			log(
				JSON.stringify(
					{
						signals: Object.keys(page).filter((k) => (page as Record<string, unknown>)[k]),
						hits,
					},
					null,
					2,
				),
			);
	}
	if (file) run(readFileSync(file, "utf8"));
	else if (d.checks.length) {
		const fixtures = checked("fixtures", dir + "/fixtures.json") as Examples;
		if (fixtures.positive.length < 2)
			console.warn("Only one positive fixture. Add a separate usage pattern before review.");
		for (const type of ["positive", "negative"] as const) {
			if (!fixtures[type].length) {
				log("No collision controls supplied.");
				continue;
			}
			for (const x of fixtures[type]) run(x, type === "positive");
			totals[type] = fixtures[type].length;
			log(type, fixtures[type].length, "passed");
		}
	}
	if (existsSync(dir + "/javascript"))
		log(
			"JavaScript sources present. Use vp run verify and vp run fingerprints inspect <id> for reference entries.",
		);
	log("Page evidence only. Independent coverage not evaluated.");
	if (json)
		console.log(
			JSON.stringify({
				id: d.id,
				revision: artifactDigest(dir),
				plan: digest(compiled).slice(0, 16),
				...totals,
			}),
		);
}
