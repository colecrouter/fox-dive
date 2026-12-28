import assert from "node:assert/strict";
import { chromium } from "playwright";
import { platformCases } from "./index.mts";

const cases = await platformCases();
assert.equal(cases.length, 8);
const browser = await chromium.launch();
try {
	for (const item of cases) {
		const page = await browser.newPage();
		const failures: string[] = [];
		const seen = new Set<string>();
		page.on("pageerror", (error) => failures.push(error.message));
		await page.route("**/*", async (route) => {
			const url = new URL(route.request().url());
			if (url.origin === "http://localhost" || url.origin === "https://cdn.shopify.com") {
				if (url.pathname === "/") {
					await route.fulfill({
						contentType: "text/html",
						body: `<!doctype html><aside>${item.html}</aside>`,
					});
					return;
				}
				const key = url.origin === "http://localhost" ? url.pathname : url.href;
				const body = item.extra?.[key];
				if (body !== undefined) {
					seen.add(key);
					await route.fulfill({
						contentType: "text/javascript",
						headers: { "access-control-allow-origin": "*" },
						body,
					});
					return;
				}
			}
			failures.push(url.href);
			await route.abort();
		});
		await page.goto("http://localhost/");
		await item.verify?.(page);
		assert.deepEqual(failures, [], item.variant);
		assert.deepEqual(seen, new Set(Object.keys(item.extra ?? {})), item.variant);
		await page.close();
		console.log(item.id, item.variant, "ok");
	}
} finally {
	await browser.close();
}
