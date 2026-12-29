import type { Browser, Page } from "playwright";
import type { Recipe, Diff, prepareRecipe } from "./render.mts";
import type * as Effect from "effect/Effect";
declare const collectEvidence: typeof import("@fox-dive/browser/discover").discover;
// Browser-side observations stay independent of the Node and Effect runtimes.
import assert from "node:assert/strict";
import { snapshot, type State, type Changes } from "./runtime-diff.mts";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { channelEvidence } from "./research.mts";

import { digest, finding, analyzeScript, omissions, outcome, replay, score } from "./score.mts";
const origin = "https://fixture.invalid/";
/** Render one trusted recipe. Abort every request outside its supplied assets and record live document and timing evidence separately. */
export async function observe(
	browser: Browser,
	page: Page,
	recipe: Recipe,
	compiled: ReturnType<typeof import("../catalog/compile.mts").compile>,
	diff: Diff | undefined,
	prepared: Effect.Success<ReturnType<typeof prepareRecipe>>,
	scan?: Parameters<typeof analyzeScript>[1],
	baseline?: import("./markup.mts").MarkupEvidence,
) {
	const { plan, rules, technologies } = compiled;
	const { assets, css, js, source } = prepared;
	const errors: string[] = [];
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
		if (recipe.stylesheet?.remove) await link.evaluate((e) => (e as Element).remove());
	}
	const before = diff ? await page.evaluateHandle(snapshot as (opts: Diff) => State, diff) : null;
	if (js) await page.addScriptTag({ url: js });
	if (recipe.click) await page.locator(recipe.click).click({ timeout: 4000 });
	await page.locator(recipe.ready).first().waitFor({ state: "attached", timeout: 5000 });
	assert.deepEqual(errors, [], recipe.pattern + " failed");
	const runtimeDiff = before
		? await page.evaluate(snapshot as (opts: Diff & { before: State }) => Changes, {
				...diff!,
				before,
			})
		: undefined;
	const timings = await page.evaluate(() =>
		performance.getEntriesByType("resource").map((entry) => ({
			name: entry.name,
			initiatorType: (entry as PerformanceResourceTiming).initiatorType,
		})),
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
	await collector.evaluate((el) => (el as Element).remove());
	const { documentSignals, timingSignals, serverTimingSignals, coverage } = await page.evaluate(
		({ plan, loaded }) => {
			const doc = collectEvidence(plan, document, location, {
				getEntriesByType: (type) =>
					type === "navigation" ? performance.getEntriesByType(type) : [],
			});
			const serverTimingSignals: Record<string, boolean> = {};
			for (const { key } of plan.serverTiming ?? [])
				if (doc.page[key]) {
					serverTimingSignals[key] = true;
					delete doc.page[key];
				}
			const timing = collectEvidence(plan, document.implementation.createHTMLDocument(), location, {
				getEntriesByType: (type) => (type === "resource" ? loaded : []),
			});
			for (const { key } of plan.navigationProtocols ?? [])
				if (doc.page[key]) {
					timing.page[key] = true;
					delete doc.page[key];
				}
			return {
				serverTimingSignals,
				documentSignals: doc.page,
				timingSignals: timing.page,
				coverage: doc.coverage,
			};
		},
		{ plan, loaded },
	);
	const name = Object.keys(technologies).find((k) => technologies[k].id === recipe.id);
	assert(name);
	const { pattern, expected, id } = recipe;
	const initial = score(
		{ id, pattern, expected, source, html: assets.get(origin)![1] },
		compiled,
		undefined,
		baseline,
	);
	const script = js ? analyzeScript(assets.get(js)![1], scan) : null;
	const { hits, views, without, signals } = renderedEvidence(
		name,
		rules,
		initial,
		{
			document: documentSignals,
			timing: timingSignals,
			serverTiming: serverTimingSignals,
			runtime: runtimeSignals,
		},
		script,
	);
	const signature = digest([
		id,
		source,
		assets.get(origin)![1],
		js && assets.get(js)![1],
		css,
		css && assets.get(css)![1],
		recipe.click,
		recipe.ready,
		recipe.stylesheet?.remove,
		...(recipe.serverTiming ? [recipe.serverTiming] : []),
	]);
	const row = finding(
		{
			id,
			pattern,
			expected,
			source,
			environment: "chromium",
			builtPackage: recipe.entry ? recipe.package : undefined,
			views,
			without,
			...(script ? { qualifications: script.qualifications, targetName: name } : {}),
			browser: browser.version(),
			runtimeDiff,
			markup: await page.locator("body").evaluate((el) => el.innerHTML.slice(0, 2048)),
			signature,
			timings: loaded,
			requestCount: loaded.length,
			serverTimingCount: recipe.serverTiming?.length ?? 0,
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
	return { ...row, ...channelEvidence(row, technologies[name].observability.page) };
}

// Initial markup is a diagnostic baseline. Only final page signals and
// the exact application bundle served to this page enter the scored finding.
export function renderedEvidence(
	name: string,
	rules: Parameters<typeof replay>[1],
	initial: ReturnType<typeof score>,
	channels: Record<"document" | "timing" | "serverTiming" | "runtime", Record<string, unknown>>,
	script: ReturnType<typeof analyzeScript> | null,
) {
	const withoutRuntime = {
		...channels.document,
		...channels.timing,
		...channels.serverTiming,
	};
	const signals = { ...withoutRuntime, ...channels.runtime };
	const { decision, matched, decisions, observations } = initial;
	const page = (keys: Record<string, unknown>) => outcome(name, replay(keys, rules));
	return {
		signals,
		hits: replay(signals, rules, script?.hits),
		without: omissions(name, signals, rules, script?.hits),
		views: {
			initial: { decision, matched, decisions, observations },
			document: page(channels.document),
			timing: page(channels.timing),
			serverTiming: page(channels.serverTiming),
			runtime: page(channels.runtime),
			withoutRuntime: page(withoutRuntime),
			page: page(signals),
			javascript: script ? outcome(name, script.hits) : null,
		},
	};
}
