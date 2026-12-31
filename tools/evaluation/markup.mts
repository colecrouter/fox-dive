import { discover } from "@fox-dive/browser/discover";
import type { Browser } from "playwright";
import type { Input } from "./report.mts";

declare const collectEvidence: typeof discover;
type Fixture = Pick<Input, "navigationProtocol" | "requests" | "serverTiming" | "documentUrl"> & {
	html: string;
};

// Serialized into a clean realm. Never use real navigation or resource timings.
function collect(inputs: (Fixture & { active: boolean })[]) {
	const parser = new DOMParser();
	return inputs.map(({ html, active, requests = [], navigationProtocol, serverTiming }) => {
		const doc = active ? document : parser.parseFromString(html, "text/html");
		const start = performance.now();
		const { page, coverage } = collectEvidence(fixturePlan, doc, location, {
			getEntriesByType: (type) =>
				type === "resource"
					? requests
					: type === "navigation" && (serverTiming || navigationProtocol)
						? [
								{
									nextHopProtocol: navigationProtocol,
									serverTiming: serverTiming?.map((name) => ({ name })),
								},
							]
						: [],
		});
		const ms = performance.now() - start;
		const documentSignals = Object.keys(
			requests.length || navigationProtocol || serverTiming
				? collectEvidence(fixturePlan, doc, location, { getEntriesByType: () => [] }).page
				: page,
		);
		const timingSignals = requests.length
			? Object.keys(
					collectEvidence(fixturePlan, document.implementation.createHTMLDocument(), location, {
						getEntriesByType: (type) => (type === "resource" ? requests : []),
					}).page,
				)
			: [];
		return { page, coverage, ms, documentSignals, timingSignals };
	});
}
declare const fixturePlan: Parameters<typeof discover>[0];
export type MarkupEvidence = ReturnType<typeof collect>[number];

export async function markupEvidence(
	browser: Browser,
	plan: typeof fixturePlan,
	inputs: (string | Fixture)[],
	origin = "https://fixture.invalid/",
) {
	// Every navigation needs a fresh copy of the plan. Send it as JSON text, because
	// Playwright's argument serializer walks each of its values in both processes.
	const setup =
		"globalThis.collectEvidence=" +
		discover.toString() +
		";globalThis.fixturePlan=JSON.parse(" +
		JSON.stringify(JSON.stringify(plan)) +
		");void 0";
	const page = await browser.newPage({ serviceWorkers: "block", javaScriptEnabled: false });
	try {
		let body = "<!doctype html>";
		let destination = "";
		await page.route("**/*", (route) =>
			route.request().isNavigationRequest() &&
			route.request().frame() === page.mainFrame() &&
			route.request().url() === destination
				? route.fulfill({
						contentType: "text/html",
						body,
						headers: { "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'" },
					})
				: route.abort(),
		);
		const load = async (url: string, html: string) => {
			const target = new URL(url);
			if (!["http:", "https:"].includes(target.protocol))
				throw Error("Expected an HTTP(S) fixture URL");
			target.hash = "";
			destination = target.href;
			// A fragment-only navigation reuses the previous DOM and skips routing.
			if (
				page.url().split("#")[0] === destination &&
				(url.includes("#") || page.url().includes("#"))
			)
				await page.goto("about:blank");
			body = html;
			await page.goto(url);
			await page.evaluate(setup);
		};
		const fixtures = inputs.map((input) => (typeof input === "string" ? { html: input } : input));
		const results: MarkupEvidence[] = [];
		const detached: number[] = [];
		for (const [i, f] of fixtures.entries()) {
			// Detached documents inherit the parser URL and lack active stylesheets.
			if (f.documentUrl === undefined && !/<(?:style|link)\b/i.test(f.html)) {
				detached.push(i);
				continue;
			}
			await load(f.documentUrl ?? origin, f.html);
			[results[i]] = await page.evaluate(collect, [{ ...f, html: "", active: true }]);
		}
		if (detached.length) {
			await load(origin, "<!doctype html>");
			const rows = await page.evaluate(
				collect,
				detached.map((i) => ({ ...fixtures[i], active: false })),
			);
			detached.forEach((index, i) => (results[index] = rows[i]));
		}
		return results;
	} finally {
		await page.close();
	}
}
