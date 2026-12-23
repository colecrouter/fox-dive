import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { digest, routes } from "../../tools/evaluation/deployments/cohort.mts";

// Build a shared cache from document references only. Never import the judgments.
const dir = process.argv[2];
assert(dir, "Supply a fresh scratch directory");
mkdirSync(dir);
const cdns = new Set([
	"cdnjs.cloudflare.com",
	"stackpath.bootstrapcdn.com",
	"cdn.jsdelivr.net",
	"code.jquery.com",
	"use.fontawesome.com",
	"fonts.googleapis.com",
]);
const cache: Record<string, { sha256: string; type: string; cors: string | null } | null> = {};

async function capture(url: string) {
	if (url in cache) return;
	try {
		const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
		assert.equal(response.status, 200);
		const bytes = new Uint8Array(await response.arrayBuffer());
		const sha256 = digest(bytes);
		writeFileSync(join(dir, sha256), bytes);
		cache[url] = {
			sha256,
			type: response.headers.get("content-type") ?? "application/octet-stream",
			cors: response.headers.get("access-control-allow-origin"),
		};
		return bytes;
	} catch (error) {
		cache[url] = null;
		console.error(
			"Unavailable",
			new URL(url).hostname,
			error instanceof Error ? error.message : "Fetch failed",
		);
	}
}

for (const { key, route, sha256 } of [...routes("development"), ...routes("blind")]) {
	const html = await capture(route);
	assert(html && digest(html) === sha256, key + " HTML changed");
	const { window } = new JSDOM(html, { url: route });
	const urls = [
		...Array.from(window.document.scripts, (s) => s.src),
		...Array.from(
			window.document.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"]'),
			(s) => s.href,
		),
	];
	window.close();
	const eligible = [
		...new Set(
			urls.filter(
				(src) =>
					src &&
					(src.startsWith(route) || cdns.has(new URL(src).host)) &&
					src.startsWith("https://"),
			),
		),
	];
	for (let i = 0; i < eligible.length; i += 4)
		await Promise.all(eligible.slice(i, i + 4).map(capture));
	console.log(key, eligible.length, urls.filter(Boolean).length);
}
writeFileSync(join(dir, "cache.json"), JSON.stringify(cache));
