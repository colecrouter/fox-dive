// Exercise a real Chromium side panel. An extension page in a normal tab
// would change which document receives activeTab and invalidate this trial.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type Socket } from "node:net";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { toolbar } from "./toolbar.mts";

const dir = resolve("dist/extension");
const manifest = JSON.parse(readFileSync(resolve(dir, "manifest.json"), "utf8"));
assert.deepEqual(manifest.permissions, ["activeTab", "scripting", "webRequest", "sidePanel"]);
assert.equal(manifest.host_permissions, undefined);
assert.equal(manifest.optional_host_permissions, undefined);
assert.equal(manifest.background, undefined);
const context = await chromium.launchPersistentContext("", {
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
	const base = "https://demo.example/";
	await context.route("https://*.example/**", (route) =>
		route.fulfill({
			contentType: "text/html",
			body: '<meta name="generator" content="SvelteKit"><button onclick="this.dataset.bsToggle=\'modal\'">Show modal</button>',
		}),
	);
	await page.goto(base);
	const open = await toolbar(context, page, base);
	const popup = await open();
	assert.match(await popup.report(), /SvelteKit/);
	const point = await popup.evaluate<{ x: number; y: number }>(`(() => {
		const rect = document.querySelector("#open-panel").getBoundingClientRect();
		return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
	})()`);
	for (const type of ["mousePressed", "mouseReleased"])
		await popup.send("Input.dispatchMouseEvent", { type, ...point, button: "left", clickCount: 1 });
	const panel = await open(manifest.side_panel.default_path);
	const { evaluate } = panel;
	async function until(condition: string) {
		for (let i = 0; i < 150; i++) {
			if (await evaluate(condition)) return;
			await page.waitForTimeout(40);
		}
		assert.fail(condition + "\n" + (await evaluate("document.body.innerText")));
	}
	async function scan() {
		await evaluate('document.querySelector("#scan-tab").click()', true);
		await until('!document.querySelector("#scan-tab").disabled');
		return evaluate<string>("document.body.innerText");
	}
	const cleared =
		'document.querySelector("#status").innerText.includes("Page changed") && !document.querySelector("#content") && document.querySelector("#host").innerText === "Current tab"';
	await until('!!document.querySelector("#scan-tab")');
	assert.equal(
		await evaluate('!!document.querySelector("#settings, #preferences, main.compact")'),
		false,
	);
	assert.equal(await evaluate('!!document.querySelector("#content")'), false);
	const toggle = () => evaluate('document.querySelector("#auto-rescan").click()');
	const enabled = () => evaluate('document.querySelector("#auto-rescan").checked');
	const finished =
		'!!document.querySelector("#coverage") && !document.querySelector("#scan-tab").disabled';
	assert.equal(await evaluate('document.querySelector("#auto-rescan").disabled'), false);
	assert.equal(await enabled(), false);
	await toggle();
	await until(finished);
	assert.equal(
		await evaluate('getComputedStyle(document.querySelector(".technology summary")).minHeight'),
		"38px",
	);
	await panel.send("Emulation.setEmulatedMedia", {
		features: [{ name: "prefers-reduced-motion", value: "reduce" }],
	});
	assert.equal(
		await evaluate(
			'getComputedStyle(document.querySelector(".technology summary")).transitionDuration',
		),
		"0s",
	);
	await panel.send("Emulation.setEmulatedMedia", { features: [] });
	assert.match(await evaluate<string>("document.body.innerText"), /SvelteKit\nConfirmed/);
	assert.equal(await enabled(), true);
	await toggle();
	assert.equal(await enabled(), false);
	assert.ok(
		await evaluate('!!document.querySelector(".snapshot") && !document.querySelector("#deep")'),
	);
	await evaluate('document.querySelector("#results summary").click()');
	await page.getByRole("button").click();
	assert.doesNotMatch(await evaluate<string>("document.body.innerText"), /Bootstrap/);
	assert.match(await scan(), /Bootstrap\nConfirmed/);
	assert.ok(await evaluate('!!document.querySelector("#results details[open]")'));

	// Same-document routing and a reload of the same URL both invalidate a snapshot.
	await page.evaluate(() => history.pushState({}, "", "/settings"));
	await until(cleared);
	assert.match(await scan(), /Bootstrap/);
	await page.reload();
	await until(cleared);
	assert.doesNotMatch(await scan(), /Bootstrap/);
	assert.ok(await evaluate('!!document.querySelector("#results")'));

	// Count actual discovery requests, including ones cancelled before they
	// can publish results. Never replace the extension's response data.
	await evaluate(`(() => {
		window.discoveries = 0;
		const execute = chrome.scripting.executeScript.bind(chrome.scripting);
		chrome.scripting.executeScript = (request) => {
			if (request.args && !request.world) window.discoveries++;
			return execute(request);
		};
		// Hold the panel's 450 ms quiet period so the test can inspect and release it.
		// Other timers stay real. A changed delay leaves settle() without a timer.
		window.settling = new Map();
		const start = window.setTimeout.bind(window), stop = window.clearTimeout.bind(window);
		let held = 0;
		window.setTimeout = (run, ms, ...args) => {
			if (ms !== 450) return start(run, ms, ...args);
			window.settling.set(--held, run);
			return held;
		};
		window.clearTimeout = (id) => window.settling.delete(id) || stop(id);
		// Registered after the panel's listener, so it records updates already handled.
		chrome.tabs.onUpdated.addListener((_id, change) => {
			if (change.url) window.lastUpdate = new URL(change.url).pathname + new URL(change.url).hash;
		});
	})()`);
	const idle = "window.settling.size === 0";
	async function settle() {
		await until("window.settling.size === 1");
		await evaluate(`(() => {
			const [[id, run]] = window.settling;
			window.settling.delete(id);
			run();
		})()`);
	}
	await toggle();
	await page.getByRole("button").click();
	await page.evaluate(() => {
		location.hash = "section";
	});
	await until('window.lastUpdate?.endsWith("#section")');
	assert.ok(await evaluate(idle));
	assert.equal(await evaluate("window.discoveries"), 0);
	assert.ok(await evaluate(finished));
	await page.evaluate(() => {
		history.pushState({}, "", "/first");
		history.replaceState({}, "", "/second");
		history.pushState({}, "", "/last");
	});
	await until('window.lastUpdate === "/last"');
	assert.equal(await evaluate("window.discoveries"), 0);
	await settle();
	await until("window.discoveries === 1 && " + finished);
	assert.match(await evaluate<string>("document.body.innerText"), /Bootstrap/);
	await page.reload();
	await settle();
	await until("window.discoveries === 2 && " + finished);
	assert.doesNotMatch(await evaluate<string>("document.body.innerText"), /Bootstrap/);
	await page.evaluate(() => {
		location.hash = "/products";
	});
	await settle();
	await until("window.discoveries === 3 && " + finished);
	await page.evaluate(() => {
		history.pushState({}, "", "/cancel");
	});
	await until('document.querySelector("#scan-tab").disabled');
	await toggle();
	await until(cleared);
	assert.ok(await evaluate(idle));
	assert.equal(await evaluate("window.discoveries"), 3);
	assert.match(await scan(), /SvelteKit/);

	// Stop acquisition after early markup results but before the worker can
	// publish a final report. The next scan must not inherit the old worker.
	const sockets = new Set<Socket>();
	const stalled = createServer((socket) => {
		sockets.add(socket);
		socket.on("error", () => socket.destroy());
		socket.on("close", () => sockets.delete(socket));
	});
	await new Promise<void>((ok) => stalled.listen(0, "127.0.0.1", ok));
	try {
		const endpoint = stalled.address();
		assert(endpoint && typeof endpoint === "object");
		await page.goto(base + "pending");
		await until(cleared);
		assert.match(await scan(), /SvelteKit/);
		await toggle();
		await page.evaluate((port) => {
			document.body.innerHTML = '<script src="https://127.0.0.1:' + port + '/slow.js"></script>';
			history.pushState({}, "", "/slow");
		}, endpoint.port);
		await settle();
		await until(
			'!!document.querySelector("#results summary") && document.querySelector("#scan-tab").disabled',
		);
		assert.ok(sockets.size);
		await page.goto(base + "after");
		await settle();
		await until(finished);
		assert.match(await evaluate<string>("document.body.innerText"), /SvelteKit/);
		assert.equal(await evaluate('document.querySelectorAll("#files li").length'), 0);
		assert.equal(await enabled(), true);
	} finally {
		stalled.close();
		for (const socket of sockets) socket.destroy();
	}

	await page.evaluate(() => {
		history.pushState({}, "", "/before-switch");
	});
	await until('document.querySelector("#scan-tab").disabled');
	const other = await context.newPage();
	await other.goto("https://other.example/");
	await until(cleared);
	assert.equal(await enabled(), true);
	await toggle();
	assert.equal(await enabled(), false);
	assert.match(await scan(), /toolbar/);
	assert.equal(await evaluate('!!document.querySelector("#content")'), false);
	await page.bringToFront();
	await until(cleared);
	assert.match(await scan(), /SvelteKit/);
	// Invoke the toolbar again on the second tab, then return to the
	// already-open panel. A new grant alone must not populate the panel.
	await other.bringToFront();
	await until(cleared);
	const grant = await toolbar(context, other, "https://other.example/");
	const secondPopup = await grant();
	assert.match(await secondPopup.report(), /SvelteKit/);
	await secondPopup.evaluate('document.querySelector("#open-panel").click()', true);
	assert.ok(await evaluate(cleared));
	assert.match(await scan(), /SvelteKit/);
	await other.close();
	await until(cleared);
	assert.match(await scan(), /SvelteKit/);
	await toggle();
	// A subdomain needs another toolbar grant. Preserve the opt-in and
	// resume once Chrome exposes the new page to the panel.
	const paused =
		'document.querySelector("#status").innerText.includes("toolbar") && !document.querySelector("#content") && document.querySelector("#host").innerText === "Current tab"';
	const previous = await evaluate("window.discoveries");
	const subdomain = "https://docs.demo.example/";
	const correction = new URL(
		await evaluate<string>(
			'document.querySelector("article[aria-label=SvelteKit] .correction").href',
		),
	);
	assert.equal(correction.searchParams.get("template"), "incorrect-detection.yml");
	assert.equal(correction.searchParams.get("technology"), "SvelteKit");
	assert.equal(correction.searchParams.get("extension-version"), manifest.version);
	await page.goto(subdomain);
	await until(paused);
	assert.equal(await enabled(), true);
	assert.equal(await evaluate('!!document.querySelector(".profile .correction")'), false);
	assert.ok(await evaluate(idle));
	assert.equal(await evaluate("window.discoveries"), previous);
	const reopen = await toolbar(context, page, subdomain);
	const subPopup = await reopen();
	assert.match(await subPopup.report(), /SvelteKit/);
	await subPopup.evaluate('document.querySelector("#open-panel").click()', true);
	await settle();
	await until(finished);
	assert.equal(await enabled(), true);
	assert.match(await evaluate<string>("document.body.innerText"), /docs\.demo\.example/);
	await page.goto("https://different.example/");
	await until(paused);
	assert.equal(await enabled(), true);
	await toggle();
	await until(cleared);
	assert.equal(await enabled(), false);
	assert.match(await scan(), /toolbar/);
	assert.equal(await evaluate("localStorage.length"), 0);
	console.log(
		"Side panel passed: explicit scans, route updates, debounce, cancellation and activeTab boundaries.",
	);
} finally {
	await context.close();
}
