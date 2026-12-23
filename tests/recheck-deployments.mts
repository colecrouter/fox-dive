import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { digest, routes, type Judgment } from "../tools/evaluation/deployments/cohort.mts";

const split = process.argv[2];
assert(split === "development" || split === "blind", "Choose development or blind");
const judgments: Record<string, Judgment> = (
	await import("../tools/evaluation/deployments/" + split + ".json", { with: { type: "json" } })
).default;

// Fetch just the frozen evidence. Never follow a redirect, crawl links or run page code.
async function read(url: URL, expected: string) {
	const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
	assert.equal(response.status, 200, url.host + " HTTP " + response.status);
	const bytes = new Uint8Array(await response.arrayBuffer());
	assert.equal(digest(bytes), expected, url.host + " content changed");
	return bytes;
}

for (const row of routes(split)) {
	try {
		const raw = new URL(
			"https://raw.githubusercontent.com/" + row.repo + "/" + row.revision + "/" + row.source,
		);
		const html = await read(new URL(row.route), row.sha256);
		await read(raw, row.sha256);
		const { window } = new JSDOM(html, { url: row.route });
		try {
			const scripts = new Set(Array.from(window.document.scripts, (s) => s.src));
			for (const { src, sha256, external } of judgments[row.key].assets) {
				const url = new URL(src, row.route);
				assert(scripts.has(url.href), "Missing script reference");
				assert.equal(!!external, !url.href.startsWith(row.route));
				if (!external) {
					// Query parameters belong to the deployed URL, not the repository path.
					const path = url.pathname.slice(new URL(row.route).pathname.length);
					await read(new URL(path, raw), sha256);
				} else {
					assert(
						url.protocol === "https:" &&
							["code.jquery.com", "cdnjs.cloudflare.com", "stackpath.bootstrapcdn.com"].includes(
								url.host,
							),
						"Unexpected external host",
					);
				}
				await read(url, sha256);
			}
		} finally {
			window.close();
		}
		console.log(row.key, "unchanged");
	} catch (error) {
		process.exitCode = 1;
		console.error(row.key, error instanceof Error ? error.message : "Unavailable");
	}
}
