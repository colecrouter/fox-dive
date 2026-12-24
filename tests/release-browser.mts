// Exercise the versioned ZIPs after release:check has compared every entry with
// the local build. Use a separate Chromium profile per variant and install path.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { ZipEntry } from "node:zlib";
import { chromium } from "playwright";
import { productVersion } from "../tools/version.mts";
import { toolbar } from "./toolbar.mts";

const version = productVersion(".");
const work = mkdtempSync(join(tmpdir(), "fox-dive-candidate-"));
let loads = 0;
const server = createServer((request, response) => {
	if (request.url !== "/") {
		response.writeHead(404).end();
		return;
	}
	loads++;
	response.writeHead(200, {
		"Content-Type": "text/html",
		"Cache-Control": "no-store",
		"X-Powered-By": "Express",
	});
	response.end(`<meta name="generator" content="SvelteKit">
    <script>function slice(name,actions,caseReducers){let r;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}</script>`);
});

function extract(zip: Buffer, dir: string) {
	rmSync(dir, { recursive: true, force: true });
	for (const file of ZipEntry.read(zip)) {
		assert(
			file.name.split("/").every((part) => /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(part)),
			file.name,
		);
		const path = join(dir, file.name);
		mkdirSync(dirname(path), { recursive: true });
		writeFileSync(path, file.contentSync());
	}
}

async function scan(
	base: string,
	dir: string,
	profile: string,
	stage: "clean" | "prior" | "updated",
) {
	// Another extension with mandatory webRequest can mask missing events
	// after a dynamic permission grant. Never use a shared browser profile.
	const context = await chromium.launchPersistentContext(profile, {
		channel: "chromium",
		headless: true,
		args: [
			"--enable-unsafe-extension-debugging",
			"--disable-extensions-except=" + dir,
			"--load-extension=" + dir,
		],
	});
	try {
		const page = context.pages()[0];
		const before = loads;
		await page.goto(base);
		const open = await toolbar(context, page, base);
		const popup = await open();
		const results = await popup.report();
		const id = await popup.evaluate<string>("chrome.runtime.id");
		assert.equal(
			await popup.evaluate("chrome.runtime.getManifest().version"),
			stage === "prior" ? "0.0.1" : version,
		);
		assert.match(results, /SvelteKit\nConfirmed/);
		assert.match(results, /Redux Toolkit\nLikely/);
		assert.doesNotMatch(results, /Express|headers checked/);
		assert.equal(
			await popup.evaluate('document.querySelector("#compact").checked'),
			stage === "updated",
		);
		if (stage === "prior") {
			await popup.evaluate(
				'document.querySelector("#settings").click();document.querySelector("#compact").click()',
			);
			assert.equal(await popup.evaluate("localStorage.compact"), "true");
		}
		assert.equal(loads, before + 1);
		console.log(context.browser()?.version(), stage, id, "ordinary scan passed");
		if (stage === "prior") return id;
		await popup.evaluate('document.querySelector("#deep").click()', true);
		const deep = await popup.report();
		assert.match(deep, /Document response headers checked/);
		assert.match(deep, /Express\nLikely/);
		assert.equal(loads, before + 2);
		await popup.evaluate('document.querySelector("#again").click()');
		const fresh = await popup.report();
		assert.match(fresh, /SvelteKit\nConfirmed/);
		assert.doesNotMatch(fresh, /Express|headers checked/);
		assert.equal(loads, before + 2);
		return id;
	} finally {
		await context.close();
	}
}

try {
	await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
	const address = server.address();
	assert(address && typeof address !== "string");
	const base = "http://127.0.0.1:" + address.port + "/";
	for (const variant of ["compact", "full"]) {
		const name = "fox-dive-" + version + "-" + variant + ".zip";
		console.log(name);
		const zip = readFileSync(join("dist/release", name));
		const dir = join(work, variant);
		extract(zip, dir);
		await scan(base, dir, join(work, variant + "-clean"), "clean");

		// There is no published predecessor. Seed a lower version in a second
		// profile, then replace the entire directory with the untouched candidate.
		const manifest = join(dir, "manifest.json");
		const prior = JSON.parse(readFileSync(manifest, "utf8"));
		prior.version = "0.0.1";
		writeFileSync(manifest, JSON.stringify(prior));
		const profile = join(work, variant + "-upgrade");
		const id = await scan(base, dir, profile, "prior");
		extract(zip, dir);
		assert.equal(await scan(base, dir, profile, "updated"), id);
		console.log(name, "clean install and unpacked upgrade passed");
	}
} finally {
	server.close();
	rmSync(work, { recursive: true, force: true });
}
