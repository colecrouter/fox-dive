import assert from "node:assert/strict";
import { SourceTextModule } from "node:vm";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { routes, digest } from "../../tools/evaluation/deployments/cohort.mts";

// Preserve the direct-reference run. Only add statically imported modules to a copy.
const [source, dir] = process.argv.slice(2);
assert(source && dir, "Supply the original cache and a new cache directory");
cpSync(source, dir, { recursive: true, force: false, errorOnExist: true });
const cache = JSON.parse(readFileSync(join(dir, "cache.json"), "utf8"));
for (const { key, route, sha256 } of [...routes("development"), ...routes("blind")]) {
	const { window } = new JSDOM(readFileSync(join(dir, sha256)), { url: route });
	const scripts = Array.from(window.document.scripts);
	const imports =
		JSON.parse(scripts.find((s) => s.type === "importmap")?.textContent ?? "{}").imports ?? {};
	const pending = new Set(scripts.filter((s) => s.type === "module" && s.src).map((s) => s.src));
	window.close();
	// Parse only. The cohort uses exact import-map keys and ordinary relative URLs.
	for (const url of pending) {
		assert(pending.size <= 64, key);
		const target = new URL(url);
		assert(
			url.startsWith(route) ||
				["https://esm.sh", "https://cdn.jsdelivr.net"].includes(target.origin),
			url,
		);
		if (!cache[url]) {
			const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
			assert.equal(response.status, 200, url);
			const bytes = new Uint8Array(await response.arrayBuffer());
			const hash = digest(bytes);
			writeFileSync(join(dir, hash), bytes);
			cache[url] = {
				sha256: hash,
				type: response.headers.get("content-type"),
				cors: response.headers.get("access-control-allow-origin"),
			};
		}
		const code = readFileSync(join(dir, cache[url].sha256), "utf8");
		for (const { specifier } of new SourceTextModule(code).moduleRequests) {
			const resolved = Object.hasOwn(imports, specifier)
				? new URL(imports[specifier], route)
				: new URL(specifier, url);
			pending.add(resolved.href);
		}
	}
	if (pending.size) console.log(key, pending.size);
}
writeFileSync(join(dir, "cache.json"), JSON.stringify(cache));
