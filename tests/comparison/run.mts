import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { X509Certificate, createHash } from "node:crypto";
import { createServer } from "node:https";
import { chromium } from "playwright";
import { routes, digest } from "../../tools/evaluation/deployments/cohort.mts";
import { toolbar } from "../toolbar.mts";

const [dir, extension, output, only] = process.argv.slice(2);
assert(dir && extension && output, "Supply cache, unpacked extension and a fresh output path");
// The longer repeat checks sensitivity to extension initialization and page timing.
const settled = process.env.FOX_REPLAY_SETTLED === "1";
const root = resolve(extension);
const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const fox = manifest.name === "Fox Dive";
assert(fox || manifest.short_name === "Wappalyzer");
const cache: Record<string, { sha256: string; type: string; cors: string | null } | null> =
	JSON.parse(readFileSync(join(dir, "cache.json"), "utf8"));
const hosts = new Set(Object.keys(cache).map((u) => new URL(u).hostname));

// Preserve original origins, including cross-origin fetch restrictions. Only
// this temporary browser profile trusts the short-lived replay certificate.
const prefix = fox ? "fox" : "wappalyzer";
const key = join(dir, prefix + ".key.pem"),
	cert = join(dir, prefix + ".cert.pem");
execFileSync(
	"openssl",
	[
		"req",
		"-x509",
		"-newkey",
		"rsa:2048",
		"-nodes",
		"-days",
		"1",
		"-subj",
		"/CN=localhost",
		"-keyout",
		key,
		"-out",
		cert,
	],
	{ stdio: "ignore" },
);
const spki = createHash("sha256")
	.update(new X509Certificate(readFileSync(cert)).publicKey.export({ format: "der", type: "spki" }))
	.digest("base64");
const served = new Set<string>();
const server = createServer({ key: readFileSync(key), cert: readFileSync(cert) }, (req, res) => {
	const asset = cache["https://" + req.headers.host + req.url];
	if (!asset || req.method !== "GET") {
		res.writeHead(404).end();
		return;
	}
	assert.match(asset.sha256, /^[0-9a-f]{64}$/);
	const bytes = readFileSync(join(dir, asset.sha256));
	assert.equal(digest(bytes), asset.sha256);
	if (asset.cors) res.setHeader("Access-Control-Allow-Origin", asset.cors);
	res.setHeader("Content-Type", asset.type);
	served.add("https://" + req.headers.host + req.url);
	res.end(bytes);
});
await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
const address = server.address();
assert(address && typeof address !== "string");
const mappings = [...hosts]
	.map((h) => "MAP " + h + " 127.0.0.1:" + address.port)
	.concat("MAP * ~NOTFOUND");
const cases = [...routes("development"), ...routes("blind")].filter(
	(row) => !only || row.key === only,
);
assert(cases.length);
let version;

async function predict({ key, route, sha256 }: (typeof cases)[number]) {
	assert.equal(cache[route]?.sha256, sha256);
	const context = await chromium.launchPersistentContext("", {
		channel: "chromium",
		headless: true,
		args: [
			"--enable-unsafe-extension-debugging",
			"--disable-extensions-except=" + root,
			"--load-extension=" + root,
			"--no-proxy-server",
			"--disable-quic",
			"--host-resolver-rules=" + mappings.join(","),
			"--ignore-certificate-errors-spki-list=" + spki,
		],
	});
	try {
		version = context.browser()?.version();
		const page = context.pages()[0];
		await page.waitForTimeout(settled ? 5000 : 750);
		await page.bringToFront();
		const response = await page.goto(route, { waitUntil: "domcontentloaded", timeout: 20000 });
		// Chromium's response.body() may omit a leading UTF-8 BOM. Verify the
		// exact bytes on the replay server and require the pinned document here.
		assert(response?.status() === 200 && response.url() === route);
		await page.waitForTimeout(settled ? 6000 : 3000);
		// Client-side routers can set a fragment without changing the document.
		assert.equal(page.url().split("#")[0], route);
		const open = await toolbar(context, page, route, manifest.name, manifest.action.default_popup);
		const popup = await open();
		if (fox) await popup.report();
		else {
			// A cold profile may still be loading the extension's technology data.
			for (let attempt = 0; attempt < 40; attempt++) {
				await page.waitForTimeout(250);
				if (
					await popup.evaluate(
						"!!document.querySelector('.detections:not(.detections--hidden) .technology__name,.empty:not(.empty--hidden)')",
					)
				)
					break;
			}
			await page.waitForTimeout(settled ? 3000 : 1000);
		}

		// Read names only. Versions, tags and repeated category entries must not
		// create additional matches. The Fox Dive icon precedes the text node.
		const names = await popup.evaluate<string[]>(
			fox
				? `Array.from(document.querySelectorAll('#results .category summary'),s=>Array.from(s.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join("").trim())`
				: `Array.from(document.querySelectorAll('.detections .technology__name'),s=>s.textContent.trim())`,
		);
		const ready = await popup.evaluate<boolean>(
			fox
				? "!!document.querySelector('#coverage')"
				: "!!document.querySelector('.detections:not(.detections--hidden),.empty:not(.empty--hidden)')",
		);
		assert(ready && names.every(Boolean), "No completed popup");
		const possible = fox
			? await popup.evaluate<string[]>(
					`Array.from(document.querySelectorAll("#results .category summary .possible"),tag=>Array.from(tag.parentElement.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join("").trim())`,
				)
			: undefined;
		console.log(key, names.length);
		return { key, names: [...new Set(names)].sort(), possible };
	} finally {
		await context.close();
	}
}

try {
	const rows = [];
	for (let i = 0; i < cases.length; i += 2) {
		const batch = await Promise.allSettled(cases.slice(i, i + 2).map(predict));
		for (const [j, r] of batch.entries()) {
			if (r.status === "fulfilled") rows.push(r.value);
			else {
				const key = cases[i + j].key;
				console.error(key, r.reason);
				process.exitCode = 1;
				rows.push({ key, error: "No completed scan" });
			}
		}
	}
	// Report unused inputs so reviewers can check whether the browser requested
	// a dependency. A legacy nomodule script can legitimately be unused.
	const missed = Object.keys(cache).filter((u) => cache[u] && !served.has(u));
	console.log("Unused cache entries", missed);
	writeFileSync(
		output,
		JSON.stringify(
			{
				name: manifest.name,
				version: manifest.version,
				chromium: version,
				settled,
				cache: digest(JSON.stringify(cache)),
				rows,
			},
			null,
			2,
		) + "\n",
		{ flag: "wx" },
	);
} finally {
	server.close();
	rmSync(key);
	rmSync(cert);
}
