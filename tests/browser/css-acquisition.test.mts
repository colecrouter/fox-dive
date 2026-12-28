import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium, type Browser } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { compile } from "../../tools/catalog/compile.mts";

const origin = "https://fixture.invalid/";
const pieces = [".a{color:red;--ui-a:1}", ".b{color:red}", ".c{color:red;--ui-b:2}"];
const { plan } = compile([
	{
		id: "demo",
		name: "Demo",
		layers: ["client"],
		functions: ["ui"],
		checks: [
			{
				key: "theme",
				customPropertyPrefix: "--ui-",
				minimum: 2,
				specificity: "distinctive",
				reason: "Theme",
			},
			{
				key: "widgets",
				cssPatterns: [".a", ".b", ".c"].map((selector) => ({
					selector,
					property: "color",
					value: "red",
				})),
				minimum: 3,
				specificity: "identifying",
				reason: "Widgets",
			},
			{ key: "part", customPropertyPrefix: "--part-", specificity: "supporting", reason: "Part" },
			{
				key: "other",
				customPropertyPrefix: "--other-",
				specificity: "distinctive",
				reason: "Other",
			},
			{ key: "marker", selector: "[data-widget]", specificity: "supporting", reason: "Marker" },
			{
				key: "declared",
				hosts: ["fixture.invalid"],
				tag: "stylesheet",
				path: "/styles/theme.css",
				specificity: "distinctive",
				reason: "Declaration",
			},
		],
		combinations: [{ allOf: ["part", "other"], specificity: "identifying" }],
	},
]);

let browser: Browser;
before(async () => {
	browser = await chromium.launch();
});
after(async () => browser?.close());

async function fixture(html: string, css: Record<string, string> = {}) {
	const page = await browser.newPage({ serviceWorkers: "block" });
	await page.route("**/*", (route) => {
		const url = new URL(route.request().url());
		if (url.href === origin)
			return route.fulfill({ contentType: "text/html", body: "<!doctype html>" + html });
		const body = css[url.pathname];
		return body === undefined ? route.abort() : route.fulfill({ contentType: "text/css", body });
	});
	await page.goto(origin);
	return page;
}

test("nested same-origin imports share their tree, retain URL evidence and stop at cycles", async (t) => {
	const page = await fixture('<link rel="stylesheet" href="/styles/main.css">', {
		"/styles/main.css": '@import "theme.css?private";' + pieces[0],
		"/styles/theme.css": '@import "nested/child.css";' + pieces[1],
		"/styles/nested/child.css": '@import "../theme.css?private"; @media print {' + pieces[2] + "}",
	});
	t.after(() => page.close());
	const requests: string[] = [];
	page.on("request", (request) => requests.push(request.url()));
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, { declared: true, theme: true, widgets: true });
	assert.deepEqual(result.coverage.css, { unreadable: 0, truncated: false });
	assert.deepEqual(result.scripts, []);
	assert(!JSON.stringify(result).includes("private"));
	assert.deepEqual(requests, []);

	// An opaque child leaves the declaration intact.
	await page.evaluate(() => {
		Object.defineProperty(document.styleSheets[0].cssRules[0], "styleSheet", {
			get() {
				throw new DOMException("Blocked", "SecurityError");
			},
		});
	});
	const opaque = await page.evaluate(discover, plan);
	assert.deepEqual(opaque.page, { declared: true });
	assert.deepEqual(opaque.coverage.css, { unreadable: 1, truncated: false });

	// A URL-only plan must never access imported rules or enumerate shadow hosts.
	await page.evaluate(() => {
		(Object.getPrototypeOf(document) as Document).createTreeWalker = () => {
			throw Error("unexpected shadow traversal");
		};
	});
	const urlOnly = await page.evaluate(discover, { selectors: {}, paths: [], hosts: plan.hosts });
	assert.deepEqual(urlOnly.page, { declared: true });
	assert.deepEqual(urlOnly.coverage.css, { unreadable: 0, truncated: false });
});

test("each open root needs its own complete fingerprint, including shared adopted sheets", async (t) => {
	assert.deepEqual(plan.shadowCSS, ["theme", "widgets"]);
	const page = await fixture(
		`<style>${pieces[0]}p{--part-x:1}</style><main></main><aside></aside>`,
	);
	t.after(() => page.close());
	await page.evaluate(([a, b, c]) => {
		const common = new CSSStyleSheet();
		common.replaceSync(b);
		const outer = document.querySelector("main")!.attachShadow({ mode: "open" });
		outer.innerHTML = `<style>${a}p{--other-y:1}</style><div data-widget></div><script src="/private.js"></script>`;
		outer.adoptedStyleSheets = [common, common];
		const inner = outer.querySelector("div")!.attachShadow({ mode: "open" });
		inner.innerHTML = `<style>${c}</style>`;
		inner.adoptedStyleSheets = [common];
		const closed = document.querySelector("aside")!.attachShadow({ mode: "closed" });
		closed.innerHTML = `<style>${a + b + c}</style>`;
	}, pieces);
	const split = await page.evaluate(discover, plan);
	assert.deepEqual(split.page, { part: true });
	assert.deepEqual(split.scripts, []);
	assert.deepEqual(split.coverage.css, { unreadable: 0, truncated: false });
	await page.evaluate((a) => {
		const inner = document.querySelector("main")!.shadowRoot!.querySelector("div")!.shadowRoot!;
		inner.querySelector("style")!.textContent += a;
	}, pieces[0]);
	const combined = await page.evaluate(discover, plan);
	assert.deepEqual(combined.page, { part: true, widgets: true, theme: true });
});

test("an unreadable shadow sheet cannot block unrelated imports or promote their URLs", async (t) => {
	const page = await fixture(
		'<main><template shadowrootmode="open"><link rel="stylesheet" href="https://other.invalid/opaque.css"><style>@import "/styles/theme.css";</style></template></main>',
		{ "/opaque.css": "p{--other-x:1}", "/styles/theme.css": pieces.join("") },
	);
	t.after(() => page.close());
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, { theme: true, widgets: true });
	assert.deepEqual(result.coverage.css, { unreadable: 1, truncated: false });
});

test("repeated widgets leave budget for a root that adds to their shared sheet", async (t) => {
	// A named form can mask the document method in the main world and offline DOMs.
	const page = await fixture('<form name="createTreeWalker"></form>');
	t.after(() => page.close());
	await page.evaluate(([a, b, c]) => {
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(a + ".filler{color:red}".repeat(1000));
		for (let i = 0; i < 64; i++) {
			const host = document.createElement("section");
			document.body.append(host);
			const root = host.attachShadow({ mode: "open" });
			root.adoptedStyleSheets = [sheet];
			if (i === 63) root.innerHTML = `<style>${b + c}</style>`;
		}
	}, pieces);
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, { theme: true, widgets: true });
	assert.deepEqual(result.coverage.css, { unreadable: 0, truncated: false });
});

test("direct evidence has priority over large imports, and the shadow search is bounded", async (t) => {
	const page = await fixture(
		'<style>@import "/large.css"; @import "/styles/theme.css";</style><style>p{--part-x:1}</style>',
		{ "/large.css": ".filler{display:block}".repeat(50000), "/styles/theme.css": pieces.join("") },
	);
	t.after(() => page.close());
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, { declared: true, part: true });
	assert.equal(result.coverage.css?.truncated, true);
	await page.evaluate((css) => {
		document.head.replaceChildren();
		document.body.innerHTML = "<!-- gap -->".repeat(8192) + "<main></main>";
		const root = document.querySelector("main")!.attachShadow({ mode: "open" });
		root.innerHTML = `<style>${css}</style>`;
	}, pieces.join(""));
	const limited = await page.evaluate(discover, plan);
	assert.deepEqual(limited.page, {});
	assert.equal(limited.coverage.css?.truncated, true);
});

test("cross-origin imports leave an explicit gap without probing the child", async (t) => {
	const page = await fixture('<style>@import "https://other.invalid/theme.css";</style>', {
		"/theme.css": pieces.join(""),
	});
	t.after(() => page.close());
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, {});
	assert.deepEqual(result.coverage.css, { unreadable: 0, truncated: false, skippedImports: 1 });
});

test("a pending import reports partial coverage until the browser supplies its rules", async (t) => {
	const page = await fixture("<main></main>");
	const release = Promise.withResolvers<void>();
	t.after(async () => {
		release.resolve();
		await page.close();
	});
	const url = origin + "styles/theme.css";
	await page.route(url, async (route) => {
		await release.promise;
		await route.fulfill({ contentType: "text/css", body: pieces.join("") });
	});
	const request = page.waitForRequest(url, { timeout: 5000 });
	await page.evaluate(() => {
		const style = document.createElement("style");
		style.textContent = '@import "/styles/theme.css";';
		document.head.append(style);
	});
	await request;
	const pending = await page.evaluate(discover, plan);
	assert.deepEqual(pending.page, { declared: true });
	assert.deepEqual(pending.coverage.css, { unreadable: 0, truncated: false, skippedImports: 1 });
	release.resolve();
	await page.waitForFunction(
		() => (document.styleSheets[0].cssRules[0] as CSSImportRule).styleSheet?.cssRules.length,
		undefined,
		{ timeout: 5000 },
	);
	const loaded = await page.evaluate(discover, plan);
	assert.deepEqual(loaded.page, { declared: true, theme: true, widgets: true });
	assert.deepEqual(loaded.coverage.css, { unreadable: 0, truncated: false });
});

test("refused and oversized imports report partial coverage even when the browser applies them", async (t) => {
	const path = "/" + "x".repeat(8200) + ".css";
	const page = await fixture(
		'<style>@import "data:text/css,:root%7B--part-data:1%7D";@import "' + path + '";</style>',
		{ [path]: ":root{--other-long:1}" },
	);
	t.after(() => page.close());
	assert.deepEqual(
		await page.evaluate(() =>
			["--part-data", "--other-long"].map((k) =>
				getComputedStyle(document.documentElement).getPropertyValue(k),
			),
		),
		["1", "1"],
	);
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, {});
	assert.deepEqual(result.coverage.css, { unreadable: 0, truncated: true, skippedImports: 1 });
});

test("forms named after stylesheet lists and the base URI cannot hide readable imports", async (t) => {
	const page = await fixture(
		'<base href="/styles/"><style>@import "theme.css";:root{--ui-a:1}</style><form name="baseURI"></form><form name="styleSheets"></form><form name="adoptedStyleSheets"></form>',
		{ "/styles/theme.css": ":root{--ui-b:1}" },
	);
	t.after(() => page.close());
	await page.evaluate(() => {
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(":root{--other-x:1}");
		Reflect.set(Document.prototype, "adoptedStyleSheets", [sheet], document);
	});
	const result = await page.evaluate(discover, plan);
	assert.deepEqual(result.page, { declared: true, theme: true, other: true });
	assert.deepEqual(result.coverage.css, { unreadable: 0, truncated: false });
});
