// Offline diagnostic for reviewed local fixtures. No label scoring, URL or script output.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { dirname, basename } from "node:path";
import { discover } from "@fox-dive/browser/discover";
import { JSDOM, VirtualConsole } from "jsdom";
import { chromium, type Page } from "playwright";
import { compile } from "../../tools/catalog/compile.mts";
import { loadCatalog } from "../../tools/catalog/source.mts";
import { prepare } from "../../tools/evaluation/render.node.mts";
import type { Recipe } from "../../tools/evaluation/render.mts";
import benchmark from "../../tools/evaluation/deployments/benchmark/pages.json" with { type: "json" };
import { libraries } from "../validation/libraries.mts";
import { services, stubs } from "../validation/services.mts";
import { ui } from "../validation/ui.mts";
import type { Asset } from "../validation/trial.mts";

const origin = "https://fixture.invalid/";
const { plan } = compile(loadCatalog().entries);
const browser = await chromium.launch();
type Result = ReturnType<typeof discover>;

function counts({ scripts, coverage, overflow }: Result, supplied: Set<string>) {
	const flags = coverage.scripts ?? { overflow: 0, oversizedInline: 0 };
	assert.equal(overflow, flags.overflow);
	const urls = scripts.flatMap((s) => (s.url ? [s.url] : []));
	return {
		...flags,
		candidates: scripts.length + overflow,
		units: scripts.reduce((n, s) => n + (s.code?.length ?? 0), 0),
		inline: scripts.filter((s) => s.code !== undefined).length,
		external: urls.length,
		unsupplied: urls.filter((url) => !supplied.has(url)).length,
		unsupported: scripts.filter((s) => s.error === "Unsupported URL").length,
	};
}

type Counts = ReturnType<typeof counts>;
function summarize(rows: Counts[]) {
	assert(rows.length);
	return {
		pages: rows.length,
		maxCandidates: Math.max(...rows.map((r) => r.candidates)),
		maxUnits: Math.max(...rows.map((r) => r.units)),
		overflowPages: rows.filter((r) => r.overflow).length,
		oversizedPages: rows.filter((r) => r.oversizedInline).length,
		unsuppliedPages: rows.filter((r) => r.unsupplied).length,
		totals: Object.fromEntries(
			(Object.keys(rows[0]) as (keyof Counts)[]).map((k) => [
				k,
				rows.reduce((n, r) => n + r[k], 0),
			]),
		),
	};
}

// The application must reach the original ready state. Inspect both the live
// DOM and the unfiltered timing buffer together, as an ordinary scan does.
async function mounted(
	assets: Map<string, Asset>,
	activate: (page: Page) => Promise<void>,
	serverTiming?: string[],
) {
	const page = await browser.newPage({ serviceWorkers: "block" });
	try {
		const errors: Error[] = [];
		page.on("pageerror", (error) => errors.push(error));
		page.setDefaultTimeout(8000);
		await page.context().route("**/*", (route) => {
			const url = route.request().url();
			const asset = assets.get(url);
			const headers =
				url === origin && serverTiming ? { "Server-Timing": serverTiming.join(", ") } : undefined;
			return asset ? route.fulfill({ ...asset, headers }) : route.abort();
		});
		await page.context().routeWebSocket("**/*", (socket) => socket.close());
		await page.goto(origin);
		await activate(page);
		assert.deepEqual(errors, []);
		return counts(await page.evaluate(discover, plan), new Set(assets.keys()));
	} finally {
		await page.close();
	}
}

async function recipes(files: string[], catalog: boolean) {
	const rows = [];
	for (const file of files) {
		const inputs: Recipe[] = JSON.parse(readFileSync(file, "utf8"));
		for (const input of inputs) {
			const recipe = catalog ? { ...input, id: basename(dirname(file)) } : input;
			const { assets, css, js } = await prepare(recipe);
			const supplied = new Map(
				Array.from(assets, ([url, [contentType, body]]) => [url, { contentType, body }]),
			);
			const row = await mounted(
				supplied,
				async (page) => {
					if (css) {
						const link = await page.addStyleTag({ url: css });
						if (recipe.stylesheet?.remove) await link.evaluate((el) => (el as Element).remove());
					}
					if (js) await page.addScriptTag({ url: js });
					if (recipe.click) await page.locator(recipe.click).click();
					await page.locator(recipe.ready).first().waitFor({ state: "attached" });
				},
				recipe.serverTiming,
			);
			rows.push({ row, bundled: !!js });
		}
	}
	return {
		files: files.length,
		bundled: rows.filter((r) => r.bundled).length,
		...summarize(rows.map((r) => r.row)),
	};
}

function inert(html: string) {
	const { window } = new JSDOM(html, { url: origin, virtualConsole: new VirtualConsole() });
	try {
		return counts(
			discover(plan, window.document, window.location, { getEntriesByType: () => [] }),
			new Set(),
		);
	} finally {
		window.close();
	}
}

try {
	const script = (text: string) => "<script>" + text + "</script>";
	// A supplementary character occupies two UTF-16 code units.
	const text = "/*" + "🌿".repeat((2_097_152 - 4) / 2) + "*/";
	const tiny = script("0");
	// Check the exact boundaries, then exercise one loss of each kind.
	const full = inert(tiny.repeat(300));
	assert.equal(full.candidates, 300);
	assert.equal(full.overflow, 0);
	assert.equal(inert(tiny.repeat(301)).overflow, 1);
	const large = inert(script(text) + tiny);
	assert.equal(large.units, 2_097_152);
	assert.equal(large.oversizedInline, 1);
	const both = inert(tiny.repeat(300) + script(text));
	assert.equal(both.overflow, 1);
	assert.equal(both.oversizedInline, 1);
	const data = inert('<script type="application/json">"' + text + '"</script>' + tiny);
	assert.equal(data.candidates, 1);
	assert.equal(data.units, 1);
	assert.equal(data.oversizedInline, 0);

	console.log(JSON.stringify({ chromium: browser.version(), boundaries: "passed" }));
	for (const mode of ["cold", "warm", "reload"] as const) {
		const scans = benchmark.rows.flatMap((r) => r[mode] ?? []);
		const failures = scans.flatMap((s) => s.failures);
		console.log(
			JSON.stringify({
				mode,
				scans: scans.length,
				interrupted: benchmark.rows.length - scans.length,
				routes: new Set(benchmark.rows.filter((r) => r[mode]).map((r) => r.key)).size,
				maxCandidates: Math.max(...scans.map((s) => s.candidates)),
				candidates: scans.reduce((n, s) => n + s.candidates, 0),
				analyzed: scans.reduce((n, s) => n + s.analyzed, 0),
				overflow: scans.reduce((n, s) => n + s.overflow, 0),
				errors: Object.fromEntries(
					Object.entries(Object.groupBy(failures, (f) => String(f[1]))).map(([key, rows]) => [
						key,
						rows?.length,
					]),
				),
			}),
		);
	}
	for (const [name, group] of Object.entries({ libraries, ui, services })) {
		const rows = [];
		for await (const trial of group()) {
			const assets = new Map(
				Array.from(trial.assets, ([path, asset]) => [new URL(path, origin).href, asset]),
			);
			if (group === services)
				for (const url of stubs)
					assets.set(url, { contentType: "text/javascript", body: "/* inert */" });
			rows.push(await mounted(assets, trial.activate));
		}
		console.log(JSON.stringify({ [name]: summarize(rows) }));
	}
	const apps = ["editors", "ui", "apps", "closing-apps"].map(
		(name) => "tests/validation/fresh/" + name + ".json",
	);
	console.log(JSON.stringify({ applications: await recipes(apps, false) }));
	console.log(
		JSON.stringify({
			development: await recipes(globSync("catalog/technologies/*/*/browser.json").sort(), true),
		}),
	);
	const files = globSync("tools/evaluation/rendered/node_modules/**/*.html");
	console.log(
		JSON.stringify({
			packageHtml: summarize(files.map((file) => inert(readFileSync(file, "utf8")))),
		}),
	);
} finally {
	await browser.close();
}
