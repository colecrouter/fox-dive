import assert from "node:assert/strict";
import type { Trial } from "./trial.mts";
import fixtures from "./services.json" with { type: "json" };

// Allow only these exact script requests. The replay server returns inert bytes,
// including on refetch by the extension. There are no real SDKs or credentials.
export const stubs = [
	"https://widget.intercom.io/widget/abc123xyz",
	"https://widget.intercom.io/widget/qwe456rty",
	"https://stats.example.invalid/matomo.js",
	"https://metrics.example.invalid/matomo.js",
	"https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js",
	"https://assets.example.invalid/_mp/libs/mixpanel-browser.js",
	"https://js.hcaptcha.com/1/api.js",
	"https://js.hcaptcha.com/1/api.js?onload=readyCaptcha&render=explicit",
];

export function* services(): Generator<Trial> {
	for (const { id, pattern, expected, html } of fixtures) {
		yield {
			id,
			pattern,
			expected,
			assets: new Map([["/", { body: html, contentType: "text/html" }]]),
			async activate(page) {
				const button = page.locator("button[id]");
				if (await button.count()) await button.click();
				if (expected) {
					await page.waitForFunction(() =>
						performance
							.getEntriesByType("resource")
							.some((r) => (r as PerformanceResourceTiming).initiatorType === "script"),
					);
				}
				const scripts = await page
					.locator("script[src]")
					.evaluateAll((nodes) => nodes.map((node) => (node as HTMLScriptElement).src));
				assert.equal(scripts.length, expected ? 1 : 0, pattern);
				for (const url of scripts) assert(stubs.includes(url), url);
			},
		};
	}
}
