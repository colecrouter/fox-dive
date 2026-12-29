import { discover } from "@fox-dive/browser/discover";
import type { Browser } from "playwright";
import type { Input } from "./report.mts";

declare const collectEvidence: typeof discover;

// Detached documents inherit the parser's URL and lack active stylesheets.
// Keep URL-sensitive, CSS and multi-channel fixtures on the document path.
export function plainMarkup(input: Input): input is Input & { html: string } {
	return (
		typeof input.html === "string" &&
		input.documentUrl === undefined &&
		!input.requests?.length &&
		!input.serverTiming &&
		!/<(?:style|link)\b/i.test(input.html)
	);
}

export async function markupEvidence(
	browser: Browser,
	plan: Parameters<typeof discover>[0],
	html: string[],
	origin = "https://fixture.invalid/",
) {
	const page = await browser.newPage({ serviceWorkers: "block" });
	try {
		await page.route("**/*", (route) =>
			route.request().isNavigationRequest() && route.request().url() === origin
				? route.fulfill({ contentType: "text/html", body: "<!doctype html>" })
				: route.abort(),
		);
		await page.goto(origin);
		await page.addScriptTag({ content: "globalThis.collectEvidence=" + discover.toString() });
		return await page.evaluate(
			({ html, plan }) => {
				const parser = new DOMParser();
				return html.map((source) => {
					const doc = parser.parseFromString(source, "text/html");
					const start = performance.now();
					const { page, coverage } = collectEvidence(plan, doc, location, {
						getEntriesByType: () => [],
					});
					return { page, coverage, ms: performance.now() - start };
				});
			},
			{ html, plan },
		);
	} finally {
		await page.close();
	}
}
export type MarkupEvidence = Awaited<ReturnType<typeof markupEvidence>>[number];
