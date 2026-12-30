import type { Finding } from "../packages/engine/types.mts";
import { discover } from "@fox-dive/browser/discover";
import { plan, rules, technologies, layers, functions } from "@fox-dive/technologies/generated";
import { toolbar } from "./toolbar.mts";
import { createServer as createSocketServer, type Socket } from "node:net";
import { createServer } from "node:http";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { render } from "../tools/evaluation/render.node.mts";
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

// Injected by addScriptTag before the page callbacks run.
declare const collect: typeof discover;

// Exercise the development runner without installing any pilot dependencies.
const draft = mkdtempSync(resolve(tmpdir(), "fox-render-"));
try {
	writeFileSync(
		resolve(draft, "browser.json"),
		JSON.stringify([
			{
				pattern: "dynamic generator",
				html: `<button onclick="this.after(this.nextElementSibling.content)">Mount</button><template><meta name="generator" content="Docusaurus v3"></template>`,
				click: "button",
				ready: "meta",
				expected: true,
			},
		]),
	);
	const [row] = await render(
		["docusaurus"],
		{ plan, rules, technologies, layers, functions },
		draft,
	);
	assert(row.matched);
	assert(row.documentSignals.length);
	assert(!row.views.initial.matched && row.views.document.matched);
	assert.equal(row.views.javascript, null);
} finally {
	rmSync(draft, { recursive: true, force: true });
}
const browser = await chromium.launch();
try {
	// Build-time selector validation uses JSDOM. Check the full catalogue in
	// Chromium too, including checks excluded from the production extension.
	const timing = await browser.newPage();
	await timing.evaluate((selectors) => {
		for (const [key, selector] of Object.entries(selectors)) {
			try {
				document.querySelector(selector);
			} catch (cause) {
				throw new Error(`Invalid Chromium selector for ${key}: ${selector}`, { cause });
			}
		}
	}, plan.selectors);

	// Chromium records the request even after a dynamic loader removes its tag.
	// Intercept locally so no external package is fetched or executed.
	await timing.route("**/*", (r) =>
		r.fulfill({ contentType: "application/javascript", body: "void 0;" }),
	);
	const script = await timing.addScriptTag({
		url: "https://unpkg.com/element-plus@2.9.7/dist/index.full.min.js",
	});
	await script.evaluate((el) => el.parentNode?.removeChild(el));
	await timing.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	assert.equal(await timing.locator("script[src]").count(), 0);
	assert.equal(
		await timing.evaluate((config) => collect(config).page.elementplusDistribution, plan),
		true,
	);
	await timing.close();
	const nested = await browser.newPage();
	await nested.route("**/*", (route) =>
		route.request().isNavigationRequest()
			? route.fulfill({
					contentType: "text/html",
					body: '<section class="shopify-section"></section><script src="/shop.js"></script>',
				})
			: route.fulfill({
					headers: {
						"Server-Timing": "pageType, servedBy, _y, _s, _cmp, cfCacheStatus, cfEdge, cfOrigin",
					},
					contentType: "application/javascript",
					body: "void 0;",
				}),
	);
	await nested.goto("https://example.invalid/");
	await nested.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	const isolated = await nested.evaluate(
		(config) => ({
			observed: (
				performance.getEntriesByName(
					"https://example.invalid/shop.js",
				)[0] as PerformanceResourceTiming
			).serverTiming.length,
			signals: collect(config).page,
		}),
		plan,
	);
	assert.equal(isolated.observed, 8);
	assert(isolated.signals.shopifySection);
	assert(!isolated.signals.shopifyTiming);
	assert(!isolated.signals.cloudflareDeliveryTiming);
	await nested.route("https://example.invalid/document", (route) =>
		route.fulfill({
			contentType: "text/html",
			body: "<main></main>",
			headers: { "Server-Timing": 'cfEdge;dur=5, cfOrigin, cfCacheStatus;desc="private"' },
		}),
	);
	await nested.goto("https://example.invalid/document");
	await nested.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	const documentSignals = await nested.evaluate((config) => collect(config).page, plan);
	assert.equal(documentSignals.cloudflareDeliveryTiming, true);
	assert(!JSON.stringify(documentSignals).includes("private"));
	await nested.close();
	const delivery = await browser.newPage();
	await delivery.route("**/*", (r) =>
		r.fulfill(
			r.request().isNavigationRequest()
				? { contentType: "text/html", body: "<main></main>" }
				: {
						body: "void 0;",
						contentType: "application/javascript",
						headers: { "access-control-allow-origin": "*" },
					},
		),
	);
	await delivery.goto("https://example.invalid/");
	await delivery.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
	await delivery.evaluate(() => {
		new Image().src = "https://www.facebook.com/tr?img";
		navigator.sendBeacon("https://www.facebook.com/tr?beacon");
	});
	await delivery.waitForFunction(
		() =>
			performance
				.getEntriesByType("resource")
				.filter((e) => e.name.startsWith("https://www.facebook.com/tr")).length === 2,
	);
	const observed = await delivery.evaluate((p) => collect(p).page, plan);
	assert(observed.metaPixelImg && observed.metaPixelBeacon);
	// The route above fulfills every request locally. Check actual Chromium
	// initiators, including a script no longer present in the document.
	const loader = await delivery.addScriptTag({
		url: "https://js.sentry-cdn.com/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.min.js",
	});
	await loader.evaluate((el) => el.parentNode?.removeChild(el));
	await delivery.evaluate(async () => {
		await fetch("https://o123.ingest.us.sentry.io/api/456/envelope/?sentry_key=hidden", {
			method: "POST",
			body: "test",
		});
	});
	await delivery.waitForFunction(() =>
		performance.getEntriesByType("resource").some((e) => e.name.includes("/envelope/")),
	);
	const signals = await delivery.evaluate((p) => collect(p), plan);
	assert(signals.page.sentryEnvelope && signals.page.sentryLoader);
	assert.doesNotMatch(JSON.stringify(signals), /ingest\.us|sentry_key/);

	// All requests are fulfilled locally. Remove the script to isolate timing evidence.
	const sdk = await delivery.addScriptTag({
		url: "https://d2wy8f7a9ursnm.cloudfront.net/v9/bugsnag.min.js",
	});
	await sdk.evaluate((el) => el.parentNode?.removeChild(el));
	await delivery.evaluate(async () => {
		const response = await fetch("https://sessions.bugsnag.com/?private_session=hidden", {
			method: "POST",
			body: "test",
		});
		await response.text();
		await new Promise<void>((resolve, reject) => {
			const xhr = new XMLHttpRequest();
			xhr.open("POST", "https://notify.bugsnag.com/");
			xhr.onload = () => resolve();
			xhr.onerror = () => reject(new Error("Mock notification failed"));
			xhr.send("test");
		});
	});
	await delivery.waitForFunction(() =>
		["notify", "sessions"].every((host) =>
			performance
				.getEntriesByType("resource")
				.some((e) => e.name.startsWith("https://" + host + ".bugsnag.com/")),
		),
	);
	const bugsnag = await delivery.evaluate((p) => collect(p), plan);
	assert(bugsnag.page.bugsnagCdn && bugsnag.page.bugsnagNotify && bugsnag.page.bugsnagSessions);
	assert.doesNotMatch(JSON.stringify(bugsnag), /bugsnag\.com|private_session/);
	await delivery.close();
	const page = await browser.newPage();
	await page.goto(new URL("../dist/playground/index.html", import.meta.url).href);
	const results = (): Promise<Finding[]> =>
		page.locator("pre").evaluate((el) => JSON.parse(el.textContent));
	assert((await results()).some((f) => f.id === "sveltekit"));
	await page.fill(
		"textarea",
		'<script>Reflect.get(window,"executed")=true</script><meta name="generator" content="Docusaurus v3">',
	);
	await page.click("button");
	assert((await results()).some((f) => f.id === "docusaurus"));
	assert.equal(await page.evaluate(() => Reflect.get(window, "executed")), undefined);
	// Replay the server markup in Chromium as well as the offline evaluator.
	const frameworks = ["django", "laravel", "rails", "spring"];
	for (const id of frameworks) {
		const root = resolve("catalog/technologies", id[0], id);
		const fixtures = JSON.parse(readFileSync(join(root, "fixtures.json"), "utf8"));
		const cases = JSON.parse(readFileSync(join(root, "evaluation.json"), "utf8"));
		for (const expected of [true, false]) {
			for (const html of fixtures[expected ? "positive" : "negative"])
				cases.push({ html, expected });
		}
		for (const { html, expected } of cases) {
			await page.fill("textarea", html.replaceAll("example", "private-placeholder"));
			await page.click("button");
			const hits = await results();
			assert.doesNotMatch(JSON.stringify(hits), /private-placeholder/);
			const found = hits.map((hit) => hit.id).filter((name) => frameworks.includes(name));
			assert.deepEqual(found, expected ? [id] : [], id);
		}
	}
	const state = '<input type="hidden" name="__VIEWSTATE">';
	const validation = '<input type="hidden" name="__EVENTVALIDATION">';
	for (const split of [true, false]) {
		const divider = split ? '</form><form method="post">' : "";
		await page.fill("textarea", `<form method="post">${state}${divider}${validation}</form>`);
		await page.click("button");
		assert.equal(
			(await results()).some((f) => f.id === "asp-net"),
			!split,
		);
	}
} finally {
	await browser.close();
}

const cli: {
	schemaVersion: number;
	findings: Finding[];
	scripts: unknown[];
} = JSON.parse(
	execFileSync(process.execPath, ["dist/cli/index.mjs", "tests/example.html"], {
		encoding: "utf8",
	}),
);
assert.equal(cli.schemaVersion, 2);
assert(
	cli.findings.some(
		(f) => f.id === "sveltekit" && f.decision.confidence === "confirmed" && !("level" in f),
	),
);
assert.equal(cli.scripts.length, 1);
const initialHeaders = {
	"X-Powered-By": "Next.js",
	Server: "Cloudflare",
	"CF-Cache-Status": "DYNAMIC",
	"X-Envoy-Upstream-Service-Time": "145782",
	"X-Vercel-Cache": "PRERENDER",
};
let delivery: Record<string, string> = initialHeaders;
let interrupt = false;
const toolkit =
	"function slice(name,actions,caseReducers){let r;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}";
const missingScript = "/wp-content/plugins/wpforms-lite/assets/js/wpforms.js";
const server = createServer((req, res) => {
	if (req.url === missingScript) {
		res.writeHead(404, { "Content-Type": "application/javascript" }).end();
		return;
	}
	res.setHeader("Content-Type", "text/html");
	for (const [key, value] of Object.entries(delivery)) res.setHeader(key, value);
	res.setHeader("Server-Timing", 'pageType;desc="private-value", servedBy, _y, _s, _cmp');
	if (interrupt) res.write('<script>alert("Location unavailable")</script>');
	res.end(
		`<section data-bs-toggle="modal" class="shopify-section"></section><meta name="generator" content="SvelteKit"><script>${toolkit}</script>`,
	);
});
await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
try {
	const address = server.address();
	assert(address && typeof address !== "string");
	const base = "http://127.0.0.1:" + address.port;
	const name = "extension";
	delivery = initialHeaders;
	const dir = resolve("dist", name);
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
		await page.goto(base);
		const open = await toolbar(context, page, base);
		const popup = await open();
		const report = await popup.report();
		assert.ok(
			await popup.evaluate(`(async () => {
        const image = document.querySelector('#results summary img[src="icons/bootstrap.png"]');
        await image.decode();
        const svelte = document.querySelectorAll('#results summary img[src="icons/svelte.svg"]');
        await Promise.all([...svelte].map(icon=>icon.decode()));
        return image.src === chrome.runtime.getURL("icons/bootstrap.png") &&
          image.alt === "" && image.width === 20 && image.height === 20 &&
          svelte.length === 2 && [...svelte].every(icon => icon.width === 20 && icon.height === 20);
      })()`),
		);
		assert.match(report, /SvelteKit\nConfirmed/);
		assert.ok(
			await popup.evaluate(`(() => {
          const sections = [...document.querySelectorAll("#results .category")];
          return sections.at(-1).querySelector("h2").id === "heading-library" &&
            sections.at(-1).textContent.includes("Redux Toolkit") &&
            sections.every(section => {
              const heading = section.querySelector("h2");
              return getComputedStyle(heading).position === "sticky" &&
                getComputedStyle(heading).backgroundColor === getComputedStyle(sections[0].querySelector("h2")).backgroundColor &&
                Number(heading.querySelector("span").textContent) === section.querySelectorAll("details").length;
            });
        })()`),
		);
		assert.ok(
			await popup.evaluate(`(async () => {
          const panel = document.querySelector("#content");
          const row = document.querySelector("#heading-library").parentElement.querySelector(".technology:last-child");
          const summary = row.querySelector("summary");
          summary.click();
          const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
          await frame();
          await frame();
          await Promise.allSettled(row.getAnimations({ subtree: true }).map(animation => animation.finished));
          await frame();
          const article = row.querySelector("article");
          const visible = article.querySelector(".source").getBoundingClientRect().bottom <= panel.getBoundingClientRect().bottom;
          const tag = article.querySelector(".tags li");
          const correct = tag?.textContent === "State management" &&
            getComputedStyle(tag).backgroundColor === getComputedStyle(article.querySelector(".source .index")).backgroundColor &&
            article.querySelector("a")?.hostname === "redux-toolkit.js.org" &&
            article.querySelector(".source .index")?.textContent === "#1";
          summary.click();
          panel.scrollTop = 0;
          return visible && correct;
        })()`),
			"Opening Redux Toolkit reveals its function, website and matching script inside the list",
		);
		// Inspect links without sending a scan or opening GitHub from CI.
		const extensionVersion = await popup.evaluate<string>("chrome.runtime.getManifest().version");
		async function checkForm(
			selector: string,
			template: string,
			fields: Record<string, string> = {},
		) {
			const [href, target, rel] = await popup.evaluate<string[]>(`(() => {
				const link = document.querySelector(${JSON.stringify(selector)});
				return [link.href, link.target, link.rel];
			})()`);
			const issue = new URL(href);
			assert.equal(
				issue.origin + issue.pathname,
				"https://github.com/colecrouter/fox-dive/issues/new",
			);
			assert.equal(issue.hash, "");
			assert.equal(target, "_blank");
			assert.equal(rel, "external noopener noreferrer");
			const params = { template, "extension-version": extensionVersion, ...fields };
			assert.deepEqual([...issue.searchParams], Object.entries(params));
			const form = readFileSync(resolve(".github/ISSUE_TEMPLATE", template), "utf8");
			for (const key of issue.searchParams.keys()) {
				if (key !== "template") assert.match(form, new RegExp("^\\s*id: " + key + "$", "m"));
			}
		}
		const toolkitRow = 'article[aria-label="Redux Toolkit"]';
		await checkForm(toolkitRow + " .correction", "incorrect-detection.yml", {
			technology: "Redux Toolkit",
			confidence: await popup.evaluate<string>(
				`document.querySelector('${toolkitRow}').closest("details").querySelector("[data-confidence]").textContent`,
			),
		});
		await checkForm("#extension-bug", "extension-bug.yml");
		await popup.send("Emulation.setEmulatedMedia", {
			features: [{ name: "prefers-reduced-motion", value: "reduce" }],
		});
		assert.equal(
			await popup.evaluate('getComputedStyle(document.querySelector(".category")).animationName'),
			"none",
		);
		await popup.send("Emulation.setEmulatedMedia", { features: [] });
		await popup.send("Emulation.setFocusEmulationEnabled", { enabled: true });
		await popup.evaluate('document.querySelector("#coverage summary").focus()');
		async function pressSpace(target: typeof popup) {
			for (const type of ["rawKeyDown", "keyUp"])
				await target.send("Input.dispatchKeyEvent", {
					type,
					key: " ",
					code: "Space",
					windowsVirtualKeyCode: 32,
				});
		}
		await pressSpace(popup);
		assert.ok(await popup.evaluate('document.querySelector("#coverage").open'));
		assert.ok(
			await popup.evaluate(`(async () => {
        const link = document.querySelector("footer a");
        const url = new URL(link.href);
        return url.origin === location.origin && url.pathname === "/PRIVACY.txt" &&
          (await (await fetch(url)).text()).includes("Fox Dive extension privacy policy");
      })()`),
		);
		assert.equal(await popup.evaluate('!!document.querySelector("#revoke")'), false);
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
		assert.doesNotMatch(report, /scripts? analyzed/);
		await popup.evaluate("Promise.allSettled(document.getAnimations().map(a => a.finished))");
		assert.match(await popup.report(), /1 of 1 script analyzed/);
		await popup.evaluate('document.querySelector("#coverage summary").click()');
		assert.match(report, /Shopify\nLikely/);
		assert.match(report, /Redux Toolkit\nLikely/);
		assert.doesNotMatch(report, /\bRedux\n/);
		assert.ok(report.indexOf("SvelteKit") < report.indexOf("Redux Toolkit"));
		assert.doesNotMatch(report, /private-value/);
		assert.doesNotMatch(report, /Next\.js|Vercel|Cloudflare|Envoy/);
		await popup.evaluate('document.getElementById("deep").click()', true);
		const deep = await popup.report();
		assert.match(deep, /Next\.js\nLikely/);
		assert.match(deep, /Cloudflare\nLikely/);
		assert.match(deep, /Envoy Proxy\nLikely/);
		assert.doesNotMatch(deep, /PRERENDER|DYNAMIC|145782/);
		assert.match(deep, /Vercel\nLikely/);
		assert.match(deep, /Document response headers checked/);
		delivery = {
			Server: "Netlify",
			Via: "1.1 varnish",
			"X-Served-By": "cache-jfk1041-JFK, cache-ord-abcd1720-ORD",
			"X-Cache": "HIT, HIT",
			"X-Cache-Hits": "1, 7",
		};
		await popup.evaluate('document.getElementById("deep").click()', true);
		const layered = await popup.report();
		assert.match(layered, /Fastly\nLikely/);
		assert.match(layered, /Varnish\nLikely/);
		assert.match(layered, /Netlify\nLikely/);
		assert.doesNotMatch(layered, /cache-jfk|cache-ord|Cloudflare|Vercel|Envoy/);
		for (const [banner, provider] of [
			["AkamaiGHost", "Akamai"],
			["railway-edge", "Railway"],
			["Caddy", "Caddy"],
			["Kestrel", "ASP.NET"],
		]) {
			delivery = { Server: banner };
			await popup.evaluate('document.getElementById("deep").click()', true);
			const fresh = await popup.report();
			assert.ok(fresh.includes(provider + "\nLikely"));
			assert.doesNotMatch(fresh, /Fastly|Netlify/);
		}
		delivery = { Server: "Microsoft-IIS/10.0", "X-Powered-By": "ASP.NET" };
		await popup.evaluate('document.getElementById("deep").click()', true);
		const staticPage = await popup.report();
		assert.match(staticPage, /Microsoft IIS\nLikely/);
		assert.doesNotMatch(staticPage, /ASP\.NET/);
		delivery = { Server: "Apache/2.4.58 (Ubuntu)", "X-Powered-By": "PHP/8.1.31" };
		await popup.evaluate('document.getElementById("deep").click()', true);
		const phpPage = await popup.report();
		assert.match(phpPage, /Apache HTTP Server\nLikely/);
		assert.match(phpPage, /PHP\nLikely/);
		assert.doesNotMatch(phpPage, /8\.1\.31|Ubuntu|Microsoft IIS/);
		delivery = { "X-Nf-Request-Id": "hidden-marker", "X-AspNet-Version": "4.0.30319" };
		await popup.evaluate('document.getElementById("deep").click()', true);
		const markers = await popup.report();
		assert.match(markers, /Netlify\nLikely/);
		assert.match(markers, /ASP\.NET\nLikely/);
		assert.doesNotMatch(markers, /hidden-marker|4\.0\.30319|Apache HTTP Server/);
		await popup.evaluate('document.getElementById("again").click()');
		assert.doesNotMatch(
			await popup.report(),
			/ASP\.NET|Netlify|Next\.js|Vercel|Cloudflare|Railway|Apache HTTP Server|PHP/,
		);
		// Stress the packaged layout without changing the scan fixture.
		assert.ok(
			await popup.evaluate(`(async () => {
        const hero = new Image();
        hero.src = getComputedStyle(document.querySelector("header")).backgroundImage.slice(5, -2);
        await hero.decode();
        const header = document.querySelector("header").getBoundingClientRect();
        const panel = document.querySelector("main").getBoundingClientRect();
        if (header.width !== 3 * header.height || panel.top < header.top + header.height * 0.8)
          return false;
        const manifest = chrome.runtime.getManifest();
        const icons = { ...manifest.icons, ...manifest.action.default_icon };
        for (const size of [16, 24, 32, 48, 128]) {
          const icon = new Image();
          icon.src = icons[size];
          await icon.decode();
          if (icon.naturalWidth !== size || icon.naturalHeight !== size) return false;
        }
        const list = document.querySelector("#results");
        const content = document.querySelector("#content");
        const first = list.querySelector("details");
        for (let i = 0; i < 24; i++) list.append(first.cloneNode(true));
        first.open = true;
        if (document.querySelector("#host button")) return false;
        content.scrollTop = content.scrollHeight;
        return content.scrollTop > 0 && content.scrollWidth === content.clientWidth &&
          document.body.scrollWidth === document.body.clientWidth &&
          document.querySelector("footer").getBoundingClientRect().bottom <= 600 &&
          document.querySelector("#deep").getBoundingClientRect().top > 0;
      })()`),
		);
		await page.evaluate(() => {
			document.head.replaceChildren();
			document.body.replaceChildren();
		});
		await popup.evaluate('document.getElementById("again").click()');
		const empty = await popup.report();
		assert.match(empty, /0 technologies/);
		assert.match(empty, /page markup/);
		assert.match(
			await popup.evaluate<string>('document.querySelector("#observations")?.textContent ?? ""'),
			/HTTP\/1\.1/,
		);
		assert.match(empty, /Save your work first/);
		await checkForm("#missing", "missing-technology.yml");
		await page.evaluate(() => {
			document.body.innerHTML = '<meta property="og:title" content="Trail"><script>void 0</script>';
		});
		await popup.evaluate('document.querySelector("#again").click()');
		const observation = await popup.report();
		assert.match(observation, /0 technologies/);
		assert.match(observation, /Implementation details/);
		assert.match(observation, /Rescan .*without reloading/);
		// Hold a local TLS handshake open. Inert markup lets only the extension
		// request this script, and closing the socket simulates an unavailable CDN.
		const sockets = new Set<Socket>();
		const stalled = createSocketServer((socket) => {
			sockets.add(socket);
			socket.on("error", () => socket.destroy());
			socket.on("close", () => sockets.delete(socket));
		});
		await new Promise<void>((ok) => stalled.listen(0, "127.0.0.1", ok));
		try {
			const endpoint = stalled.address();
			assert(endpoint && typeof endpoint === "object");
			await page.evaluate(
				({ port, toolkit }) => {
					document.body.innerHTML = `<meta name="generator" content="SvelteKit"><script>${toolkit}</script><script src="https://127.0.0.1:${port}/slow.js"></script>`;
				},
				{ port: endpoint.port, toolkit },
			);
			// Simulate a pending retry. A provisional report must not consume it.
			await popup.evaluate(`(async () => {
				const [tab] = await chrome.tabs.query({active:true, currentWindow:true});
				localStorage.pendingReload = tab.id + "/" + (Date.now() + 120000);
			})()`);
			const start = performance.now();
			await popup.evaluate('document.querySelector("#again").click()');
			await popup.evaluate(`(async () => {
				for (let i = 0; i < 100 && !document.querySelector("#results summary"); i++)
					await new Promise(resolve => setTimeout(resolve, 30));
			})()`);
			assert.ok(sockets.size);
			assert.ok(
				await popup.evaluate(`(() => {
				const row = document.querySelector('#results article[aria-label="SvelteKit"]')?.closest("details");
				if (!row) return false;
				row.open = true;
				return row.innerText.includes("SvelteKit") && document.querySelector("#again").disabled &&
					document.querySelector("#status").innerText.includes("Early results") &&
					!!localStorage.pendingReload && !document.body.innerText.includes("Redux Toolkit") &&
					!document.querySelector("#coverage");
			})()`),
			);
			console.log("Early page match after", Math.round(performance.now() - start), "ms");
		} finally {
			stalled.close();
			for (const socket of sockets) socket.destroy();
		}
		const completed = await popup.report();
		assert.match(completed, /1 script skipped/);
		assert.ok(
			await popup.evaluate(`(() => {
			document.querySelector(".skipped-link").click();
			return document.querySelector("#coverage").open &&
				document.activeElement.matches("#coverage summary") &&
				!!document.querySelector("#files .error");
		})()`),
		);
		assert.match(completed, /Redux Toolkit/);
		assert.match(completed, /Reload scan interrupted/);
		await page.evaluate(() =>
			document.body.querySelectorAll("script").forEach((node) => node.remove()),
		);
		assert.ok(
			await popup.evaluate(`(async () => {
			document.querySelector("#again").click();
			await Promise.resolve();
			return document.querySelector("#status").innerText.includes("previous results") &&
				document.querySelector('#results article[aria-label="SvelteKit"]')?.closest("details").open && !document.querySelector("#coverage");
		})()`),
		);
		const updated = await popup.report();
		assert.match(updated, /SvelteKit/);
		assert.doesNotMatch(updated, /skipped|Early results|Redux Toolkit|Reload scan interrupted/);
		assert.ok(
			await popup.evaluate(`(() => {
			const row = document.querySelector('#results article[aria-label="SvelteKit"]')?.closest("details");
			return row?.open && row.querySelectorAll("summary img,summary svg").length === 1;
		})()`),
		);
		// A fresh extension document has no saved display settings.
		const url = await popup.evaluate<string>("location.href");
		const fresh = await context.newPage();
		await fresh.goto(url);
		await fresh.locator("main.compact").waitFor();
		assert.deepEqual(await fresh.evaluate(() => Object.keys(localStorage)), []);
		await fresh.close();
		await page.bringToFront();
		const retry = await open();
		await retry.report();
		interrupt = true;
		const dialog = page.waitForEvent("dialog", { timeout: 5000 });
		await retry.evaluate('document.getElementById("deep").click()', true);
		const alert = await dialog;
		assert.equal(alert.message(), "Location unavailable");
		interrupt = false;
		await alert.dismiss();
		await page.waitForLoadState();
		const recovered = await open();
		const ordinary = await recovered.report();
		assert.match(ordinary, /Reload scan interrupted/);
		assert.match(ordinary, /SvelteKit/);
		assert.doesNotMatch(ordinary, /Document response headers checked|Netlify/);
		await recovered.evaluate('document.getElementById("again").click()');
		assert.doesNotMatch(await recovered.report(), /Reload scan interrupted/);
		await recovered.evaluate('document.getElementById("deep").click()', true);
		assert.match(await recovered.report(), /Document response headers checked/);
		assert.equal(await recovered.evaluate('localStorage.getItem("pendingReload")'), null);
		// The page gets a 404. The worker independently skips this HTTP URL.
		// The reference still identifies a product, with a delivery caveat in the row.
		const missing = base + missingScript;
		const response = page.waitForResponse(missing);
		await page.evaluate(
			(src) =>
				new Promise<void>((resolve, reject) => {
					const script = document.createElement("script");
					script.onerror = () => resolve();
					script.onload = () => reject(new Error("Expected a missing script"));
					script.src = src;
					document.head.append(script);
				}),
			missing,
		);
		assert.equal((await response).status(), 404);
		await recovered.evaluate('document.getElementById("again").click()');
		assert.match(await recovered.report(), /WPForms\nLikely/);
		assert.ok(
			await recovered.evaluate(`(() => {
			const caveat = "even if the file failed to load";
			const reason = name => document.querySelector('#results article[aria-label="' + name + '"] .evidence')?.textContent;
			const skipped = document.querySelector("#files .error")?.closest(".file")?.textContent;
			return reason("WPForms")?.includes(caveat) && reason("SvelteKit") && !reason("SvelteKit").includes(caveat) &&
				skipped?.includes("wpforms.js") && skipped.includes("HTTPS required");
		})()`),
		);
		// Use real activeTab grants for lookalike hosts. Include a port and
		// keep the path outside the UI, including the accessible button label.
		await page.route("https://*.example:8443/**", (route) =>
			route.fulfill({ contentType: "text/html", body: "<p>Empty page</p>" }),
		);
		for (const domain of ["demo", "test"]) {
			const host = "preview-1234567890.checkout.staging." + domain + ".example:8443";
			const target = "https://" + host + "/private-path";
			await page.goto(target);
			const openHost = await toolbar(context, page, target);
			const hostPopup = await openHost();
			await hostPopup.report();
			await hostPopup.send("Emulation.setFocusEmulationEnabled", { enabled: true });
			// ResizeObserver decides whether the hostname needs a disclosure.
			await hostPopup.evaluate(`(async () => {
				for (let i = 0; i < 20 && !document.querySelector("#host button"); i++)
					await new Promise(resolve => requestAnimationFrame(resolve));
				document.querySelector("#host button").focus();
			})()`);
			await pressSpace(hostPopup);
			assert.equal(
				await hostPopup.evaluate('document.querySelector("#full-host:not([hidden])")?.innerText'),
				host,
			);
			assert.ok(
				await hostPopup.evaluate(`(() => {
				const button = document.querySelector("#host button");
				return button.ariaExpanded === "true" && button.title === document.querySelector("#full-host").textContent &&
					button.querySelector(".suffix").textContent.trim().endsWith("${domain}.example:8443") &&
					document.body.scrollWidth === document.body.clientWidth;
			})()`),
			);
			await hostPopup.send("Emulation.setFocusEmulationEnabled", { enabled: false });
		}
		console.log(name + " toolbar passed");
	} finally {
		await context.close();
	}
} finally {
	server.close();
}
