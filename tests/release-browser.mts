// Check a clean install and a persistent profile upgraded from the last compact release.
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { ZipEntry } from "node:zlib";
import { chromium } from "playwright";
import { extensionArchive, nextVersion, productVersion } from "../tools/version.mts";
import { toolbar } from "./toolbar.mts";

const version = productVersion(".");
const previous = "0.1.0";

async function previousArchive() {
	const file = process.env.FOX_PREVIOUS_ZIP;
	let bytes: Buffer;
	if (file) bytes = readFileSync(file);
	else {
		const response = await fetch(
			`https://github.com/colecrouter/fox-dive/releases/download/v${previous}/fox-dive-${previous}-compact.zip`,
		);
		assert(response.ok, "Cannot fetch previous ZIP, set FOX_PREVIOUS_ZIP to a local copy");
		bytes = Buffer.from(await response.arrayBuffer());
	}
	// Authenticate the historical fixture against the release checksum before unpacking.
	assert.equal(
		createHash("sha256").update(bytes).digest("hex"),
		"f4c6cfbdac742bf63c973ee44db96774c98c014abaaeff75749714021a967ec1",
	);
	return bytes;
}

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
			stage === "prior" ? previous : version,
		);
		// Check the installed index independently of the popup layout.
		const digest = await popup.evaluate<string>(`(async () => {
			const response = await fetch(chrome.runtime.getURL("db.bin"));
			const hash = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
			return new Uint8Array(hash).toHex();
		})()`);
		const production = createHash("sha256")
			.update(readFileSync("dist/assets/catalog.bin"))
			.digest("hex");
		assert.equal(digest === production, stage !== "prior", "Unexpected installed index");
		assert.match(results, /SvelteKit\nConfirmed/);
		assert.match(results, /Redux Toolkit\nLikely/);
		assert.doesNotMatch(results, /Express|headers checked/);
		if (stage === "prior") {
			// Save a conflicting legacy choice through the 0.1.0 UI.
			await popup.evaluate(`document.querySelector("#settings").click();
				document.querySelector("#compact").click();
				document.querySelector("#compact").click()`);
			assert.equal(await popup.evaluate("localStorage.compact"), "false");
		} else {
			assert.equal(
				await popup.evaluate('!!document.querySelector("#settings, #preferences")'),
				false,
			);
			assert.equal(
				await popup.evaluate(
					'getComputedStyle(document.querySelector(".technology summary")).minHeight',
				),
				"30px",
			);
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
	nextVersion(previous, version);
	const name = extensionArchive(version);
	const zip = readFileSync(join("dist/release", name));
	const dir = join(work, "extension");
	extract(zip, dir);
	await scan(base, dir, join(work, "clean"), "clean");

	// Keep the unpacked path stable so Chromium preserves the extension ID and storage.
	const profile = join(work, "upgrade");
	extract(await previousArchive(), dir);
	const id = await scan(base, dir, profile, "prior");
	extract(zip, dir);
	assert.equal(await scan(base, dir, profile, "updated"), id);
	console.log(name, "clean install and unpacked upgrade passed");
} finally {
	server.close();
	rmSync(work, { recursive: true, force: true });
}
