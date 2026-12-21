import { snapshot } from "./runtime-diff.mjs";
// Only explicit --render runs reviewed browser recipes. The pilot dependency
// tree stays out of the production install and the extension bundle.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { entryDir, checked } from "../catalog/source.mjs";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { mergePage } from "@fox-dive/engine/rules";
import { digest, finding } from "./score.mjs";
const root = resolve("labs/pilot");
const requirePilot = createRequire(root + "/package.json");
const origin = "https://fixture.invalid/";
export async function prepare(recipe) {
	const { package: pkg, entry, stylesheet } = recipe;
	const version = (p) =>
		JSON.parse(readFileSync(root + "/node_modules/" + p + "/package.json")).version;
	const assets = new Map();
	const html = '<!doctype html><div id="root">' + recipe.html + "</div>";
	assets.set(origin, ["text/html", html]);
	const js = origin + "app.js";
	if (entry) {
		const { build } = requirePilot("esbuild");
		const result = await build({
			absWorkingDir: root,
			stdin: { contents: "const root=document.getElementById('root');" + entry, resolveDir: root },
			bundle: true,
			minify: true,
			metafile: true,
			write: false,
			alias: recipe.alias,
			define: { "process.env.NODE_ENV": '"production"' },
		});
		assert(
			Object.entries(Object.values(result.metafile.outputs)[0].inputs).some(
				([path, file]) => path.includes("node_modules/" + pkg + "/") && file.bytesInOutput,
			),
			recipe.pattern + " removed its package",
		);
		assets.set(js, ["application/javascript", result.outputFiles[0].text]);
	}
	let css;
	if (stylesheet) {
		css = stylesheet.cdn
			? "https://cdn.jsdelivr.net/npm/" + pkg + "@" + version(pkg) + "/" + stylesheet.file
			: origin + "app.css";
		assets.set(css, [
			"text/css",
			readFileSync(root + "/node_modules/" + pkg + "/" + stylesheet.file, "utf8"),
		]);
	}
	return { assets, css, js: entry ? js : null, source: pkg ? pkg + "@" + version(pkg) : "control" };
}
async function observe(browser, recipe, compiled, diff) {
	const { plan, rules, technologies } = compiled;
	const { assets, css, js, source } = await prepare(recipe);
	const page = await browser.newPage({ serviceWorkers: "block" });
	const errors = [];
	try {
		page.on("pageerror", (e) => errors.push(e.message));
		await page.route("**/*", (route) => {
			const asset = assets.get(route.request().url());
			const headers =
				route.request().url() === origin && recipe.serverTiming
					? { "Server-Timing": recipe.serverTiming.join(", ") }
					: undefined;
			return asset
				? route.fulfill({ headers, contentType: asset[0], body: asset[1] })
				: route.abort();
		});
		await page.goto(origin);
		if (css) {
			const link = await page.addStyleTag({ url: css });
			if (recipe.stylesheet.remove) await link.evaluate((e) => e.remove());
		}
		const before = diff ? await page.evaluateHandle(snapshot, diff) : null;
		if (js) await page.addScriptTag({ url: js });
		if (recipe.click) await page.locator(recipe.click).click({ timeout: 4000 });
		await page.locator(recipe.ready).first().waitFor({ state: "attached", timeout: 5000 });
		assert.deepEqual(errors, [], recipe.pattern + " failed");
		const runtimeDiff = before ? await page.evaluate(snapshot, { ...diff, before }) : undefined;
		const timings = await page.evaluate(() =>
			performance
				.getEntriesByType("resource")
				.map(({ name, initiatorType }) => ({ name, initiatorType })),
		);
		const loaded = timings.filter((t) => assets.has(t.name));
		if (css)
			assert(
				loaded.some((t) => t.name === css),
				"stylesheet timing unavailable",
			);
		const runtimeSignals = await page.evaluate(runtime, plan.runtime ?? []);
		// Separate the live document and resource buffer so one shared CDN key
		// can be attributed to either or both without double-scoring it.
		const collector = await page.addScriptTag({
			content: "globalThis.collectEvidence=" + discover.toString(),
		});
		await collector.evaluate((el) => el.remove());
		const { documentSignals, timingSignals, serverTimingSignals, coverage } = await page.evaluate(
			({ plan, loaded }) => {
				const doc = collectEvidence(plan, document, location, {
					getEntriesByType: (type) =>
						type === "navigation" ? performance.getEntriesByType(type) : [],
				});
				const serverTimingSignals = {};
				for (const { key } of plan.serverTiming ?? [])
					if (doc.page[key]) {
						serverTimingSignals[key] = true;
						delete doc.page[key];
					}
				const timing = collectEvidence(
					plan,
					document.implementation.createHTMLDocument(),
					location,
					{ getEntriesByType: (type) => (type === "resource" ? loaded : []) },
				);
				return {
					serverTimingSignals,
					documentSignals: doc.page,
					timingSignals: timing.page,
					coverage: doc.coverage,
				};
			},
			{ plan, loaded },
		);
		const signals = {
			...documentSignals,
			...timingSignals,
			...serverTimingSignals,
			...runtimeSignals,
		};
		const hits = [];
		mergePage(hits, signals, rules);
		const name = Object.keys(technologies).find((k) => technologies[k].id === recipe.id);
		const { pattern, expected, id } = recipe;
		const signature = digest([
			id,
			source,
			assets.get(origin)[1],
			js && assets.get(js)[1],
			css,
			css && assets.get(css)[1],
			recipe.click,
			recipe.ready,
			recipe.stylesheet?.remove,
			...(recipe.serverTiming ? [recipe.serverTiming] : []),
		]);
		return finding(
			{
				id,
				pattern,
				expected,
				source,
				environment: "chromium",
				browser: browser.version(),
				runtimeDiff,
				markup: await page.locator("body").evaluate((el) => el.innerHTML.slice(0, 2048)),
				signature,
				timings: loaded,
				documentSignals: Object.keys(documentSignals),
				timingSignals: Object.keys(timingSignals),
				serverTimingSignals: Object.keys(serverTimingSignals),
				runtimeSignals: Object.keys(runtimeSignals),
			},
			name,
			hits,
			signals,
			coverage,
			null,
		);
	} finally {
		await page.close();
	}
}
export async function render(ids, compiled, draft, diff) {
	const rows = [],
		recipes = [];
	for (const id of ids) {
		const path = (draft ?? entryDir(id, process.env.FOX_CATALOG)) + "/browser.json";
		if (existsSync(path)) for (const r of checked("browser", path)) recipes.push({ ...r, id });
	}
	assert(recipes.length, "No browser.json recipes for this selection");
	const browser = await chromium.launch();
	try {
		for (const recipe of recipes) {
			const row = await observe(browser, recipe, compiled, diff).catch((error) => {
				throw new Error(recipe.id + " / " + recipe.pattern + ": " + error.message.slice(0, 500));
			});
			assert(
				!rows.some((r) => r.signature === row.signature),
				"Repeated browser input " + row.pattern,
			);
			rows.push(row);
		}
	} finally {
		await browser.close();
	}
	return rows;
}
