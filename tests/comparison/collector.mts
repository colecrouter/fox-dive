import assert from "node:assert/strict";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { plan, version } from "../../packages/technologies/dist/production.mjs";
import { timing } from "./summary.mts";

// Installed once by addScriptTag before each measurement series.
declare const collect: typeof discover;
declare const inspectRuntime: typeof runtime;

// Local review budgets. Wall-clock checks are opt-in and never gate CI.
const maxPlanBytes = 120 * 1024;
const workloads = [
	{ name: "small", cards: 20, scripts: 0, entries: 100, inline: 0, css: 0, medianMs: 5 },
	{ name: "medium", cards: 200, scripts: 0, entries: 100, inline: 0, css: 0, medianMs: 15 },
	{ name: "large", cards: 1000, scripts: 0, entries: 100, inline: 0, css: 0, medianMs: 50 },
	{ name: "assets", cards: 200, scripts: 200, entries: 500, inline: 0, css: 0, medianMs: 25 },
	{ name: "styled", cards: 200, scripts: 0, entries: 100, inline: 40, css: 3000, medianMs: 30 },
];

export function checkBudget(
	bytes: number,
	rows: { name: string; medianMs: number; median: number; p95: number }[],
) {
	const over = [];
	if (bytes > maxPlanBytes) over.push("plan bytes");
	for (const { name, medianMs, median, p95 } of rows) {
		if (median > medianMs) over.push(name + " median");
		if (p95 > 2 * medianMs) over.push(name + " p95");
	}
	return over;
}

async function benchmark() {
	const browser = await chromium.launch();
	try {
		const page = await browser.newPage({ serviceWorkers: "block" });
		const origin = "https://fixture.invalid/";
		await page.route("**/*", (route) =>
			route.request().url() === origin
				? route.fulfill({
						contentType: "text/html",
						body: '<!doctype html><meta charset="utf-8"><title>Shop</title><body></body>',
					})
				: route.abort(),
		);
		await page.goto(origin);
		// Serialize the same standalone entry points the extension injects. Keep
		// injection, setup, CDP and script analysis outside the timed region.
		const setup = await page.addScriptTag({
			content:
				"window.collect = " +
				discover.toString() +
				"; window.inspectRuntime = " +
				runtime.toString(),
		});
		await setup.evaluate((s) => s.parentNode!.removeChild(s));
		const rows = [];
		for (const workload of workloads) {
			const { elements, samples, scripts, overflow, signals, rules, css } = await page.evaluate(
				({ workload, plan }) => {
					// Script elements created by innerHTML are inert. Their URLs
					// exercise discovery without contributing network latency.
					document.body.innerHTML =
						Array.from(
							{ length: workload.cards },
							(_, i) =>
								`<article id="item-${i}" class="product grid-item"><header class="card-title">Product</header><section class="item-body"><p class="intro">Copy</p><button type="button" class="button is-primary" data-state="pending">Buy</button></section></article>`,
						).join("") +
						Array.from(
							{ length: workload.scripts },
							(_, i) => `<script src="/static/chunk-${i}.js"></script>`,
						).join("");
					if (workload.css) {
						const style = document.createElement("style");
						style.textContent = Array.from(
							{ length: workload.css },
							(_, i) =>
								`.item-${i} { --shop-gap-${i}: 4px; display: flex; gap: var(--shop-gap-${i}); }`,
						).join("\n");
						document.body.append(style);
					}
					document.body.insertAdjacentHTML(
						"beforeend",
						Array.from(
							{ length: workload.inline },
							(_, i) => `<!-- widget ${i} --><script>void ${i};</script>`,
						).join(""),
					);
					const entries = Array.from({ length: workload.entries }, (_, i) => ({
						name: `https://assets.example.invalid/app-${i}.js`,
						initiatorType: "script",
					}));
					const buffer = {
						getEntriesByType: (type: string) => (type === "resource" ? entries : []),
					};
					const run = () => ({
						discovery: collect(plan, document, location, buffer),
						flags: inspectRuntime(plan.runtime),
					});
					const { discovery, flags } = run();
					for (let i = 0; i < 4; i++) run();
					const samples = Array.from({ length: 31 }, () => {
						const start = performance.now();
						run();
						return performance.now() - start;
					});
					return {
						elements: document.getElementsByTagName("*").length,
						scripts: discovery.scripts.length,
						overflow: discovery.overflow,
						css: discovery.coverage.css,
						rules: document.styleSheets[0]?.cssRules.length ?? 0,
						signals: Object.keys({ ...discovery.page, ...flags }),
						samples,
					};
				},
				{ workload, plan },
			);
			assert.equal(
				elements,
				5 + workload.cards * 5 + workload.scripts + workload.inline + Number(workload.css > 0),
			);
			assert.equal(rules, workload.css);
			assert.deepEqual(css, { unreadable: 0, truncated: false });
			// Both the tags and the distinct script timings are candidates.
			assert.equal(scripts + overflow, workload.scripts + workload.entries + workload.inline);
			rows.push({
				...workload,
				elements,
				overflow,
				signals,
				samples: samples.length,
				...timing(samples),
			});
		}
		const bytes = Buffer.byteLength(JSON.stringify(plan));
		return {
			version,
			chromium: browser.version(),
			bytes,
			maxPlanBytes,
			selectors: Object.keys(plan.selectors).length,
			rows,
			over: checkBudget(bytes, rows),
		};
	} finally {
		await browser.close();
	}
}

if (import.meta.main) {
	assert(
		process.argv.slice(2).every((arg) => arg === "--check"),
		"Expected only --check",
	);
	const report = await benchmark();
	console.log(JSON.stringify(report, null, 2));
	if (process.argv.includes("--check") && report.over.length) process.exitCode = 1;
}
