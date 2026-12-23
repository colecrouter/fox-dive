// Development only. Inspect declared links without executing scripts or fetching linked assets.
import { JSDOM } from "jsdom";
import { technologies } from "../../packages/technologies/dist/production.mjs";

for (const id of process.argv.slice(2)) {
	try {
		const entry = Object.values<{ id: string; website?: string }>(technologies).find(
			(item) => item.id === id,
		);
		if (!entry?.website) throw Error("No production website for " + id);
		const response = await fetch(entry.website, { signal: AbortSignal.timeout(15000) });
		if (!response.ok) throw Error("HTTP " + response.status);
		const { window } = new JSDOM(await response.text(), { url: response.url });
		const links = new Map();
		for (const link of window.document.querySelectorAll<HTMLLinkElement>("link[rel][href]")) {
			if (!/(^|\s)(icon|apple-touch-icon(-precomposed)?)(\s|$)/i.test(link.rel)) continue;
			if (link.href.startsWith("https://"))
				links.set(link.href, link.getAttribute("sizes") || link.type || link.rel);
		}
		window.close();
		const fallback = new URL("/favicon.ico", response.url);
		if (!links.has(fallback.href) && fallback.protocol === "https:")
			links.set(fallback.href, "unverified fallback");
		for (const [url, hint] of links) console.log(id, hint, url);
	} catch (error) {
		console.error(id, error instanceof Error ? error.message : String(error));
		process.exitCode = 1;
	}
}
