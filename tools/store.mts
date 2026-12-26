// Generate listing materials separately from the release ZIPs. Only the bundled
// extension sees the fixture. No public website or personal browser profile is used.
import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { toolbar } from "../tests/toolbar.mts";

const dir = resolve("dist/extension");
const output = resolve("dist/store");
mkdirSync(output, { recursive: true });
const hero = readFileSync("apps/extension/hero.svg").toString("base64");
const icon = readFileSync(resolve(dir, "icon128.png")).toString("base64");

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
	await page.route("**/*", (route) =>
		route.fulfill({
			contentType: "text/html",
			body: `<meta name="generator" content="SvelteKit">
      <section data-bs-toggle="modal"></section>
      <script>window.Popper={createPopper(){}};
      function slice(name,actions,caseReducers){let r;return {name,actions,caseReducers,reducer:function(s,a){return r(s,a)},getInitialState:function(){return r.getInitialState()}}}</script>`,
		}),
	);
	await page.goto(base);
	const open = await toolbar(context, page, base);
	const popup = await open();
	const report = await popup.report();
	assert.match(report, /Redux Toolkit/);
	assert.match(report, /SvelteKit/);
	assert.match(report, /Bootstrap/);
	// The popup deliberately falls back to outlines on missing or broken icons.
	// Catch that here, where every example should have reviewed artwork.
	const missing = await popup.evaluate<string[]>(`(async()=>{
    const rows=[...document.querySelectorAll("#results summary")];
    await Promise.allSettled(rows.map(row=>row.querySelector("img")?.decode()));
    return rows.filter(row=>!row.querySelector("img")?.naturalWidth).map(row=>row.innerText);
  })()`);
	assert.deepEqual(missing, [], "Missing store artwork for " + missing.join(", "));

	// Capture all states before opening a design canvas, which would close the popup.
	async function capture(surface = popup) {
		const bounds = await surface.evaluate<{ width: number; height: number }>(`(async()=>{
      await document.fonts.ready;
      await Promise.all([...document.images].map(image=>image.decode()));
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      await Promise.allSettled(document.getAnimations().map(a=>a.finished));
      return {width:document.body.offsetWidth,height:document.body.offsetHeight};
    })()`);
		const shot = await surface.send<{ data: string }>("Page.captureScreenshot", {
			format: "png",
			captureBeyondViewport: true,
			clip: { x: 0, y: 0, ...bounds, scale: 2 },
		});
		return shot.data;
	}
	const list = await capture();
	await popup.evaluate(
		`[...document.querySelectorAll("#results summary")].find(row=>row.textContent.includes("SvelteKit")).click()`,
	);
	const detail = await capture();
	await popup.evaluate(`document.querySelector("#results details[open] summary").click();
    const library = [...document.querySelectorAll("#results summary")].find(row=>row.textContent.includes("Redux Toolkit"));
    library.click()`);

	// Align the category boundary after the disclosure finishes expanding.
	await popup.evaluate(`(async () => {
		await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
		await Promise.allSettled(document.getAnimations().map(animation => animation.finished));
		const list = document.querySelector("#content");
		const section = document.querySelector("#heading-library").parentElement;
		list.scrollTop += section.getBoundingClientRect().top - list.getBoundingClientRect().top;
	})()`);
	const library = await capture();

	// Keep the original tab active while the real panel exercises activeTab.
	await popup.evaluate('document.querySelector("#open-panel").click()', true);
	const panel = await open("popup.html?sidebar");
	await panel.send("Emulation.setDeviceMetricsOverride", {
		width: 376,
		height: 750,
		deviceScaleFactor: 1,
		mobile: false,
	});
	async function waitForPanel(selector: string) {
		for (let i = 0; i < 150; i++) {
			if (await panel.evaluate(`!!document.querySelector("${selector}")`)) return;
			await page.waitForTimeout(50);
		}
		assert.fail("Panel did not render " + selector);
	}
	await waitForPanel("#auto-rescan");
	await panel.evaluate('document.querySelector("#auto-rescan").click()');
	await waitForPanel(".snapshot");
	assert.ok(
		await panel.evaluate(
			'document.querySelector(".snapshot")?.textContent.includes("Following navigation")',
		),
	);
	await panel.evaluate(
		`[...document.querySelectorAll("#results summary")].find(row=>row.textContent.includes("SvelteKit")).click()`,
	);
	const sidebar = await capture(panel);

	const canvas = await context.newPage();
	async function render(name: string, width: number, height: number, html: string) {
		await canvas.setViewportSize({ width, height });
		await canvas.setContent(`<!doctype html><style>
      body{margin:0;overflow:hidden;font:700 40px Arial,sans-serif;letter-spacing:-.05em;color:white}
      </style>${html}`);
		await canvas.evaluate(async () => {
			await document.fonts.ready;
			await Promise.all([...document.images].map((image) => image.decode()));
		});
		const image = await canvas.screenshot({ path: resolve(output, name + ".png") });
		assert.equal(image.readUInt32BE(16), width);
		assert.equal(image.readUInt32BE(20), height);
		assert.equal(image[25], 2, "Expected RGB without alpha");
		console.log(name, width, height, image.length);
	}

	for (const [width, height] of [
		[440, 280],
		[1400, 560],
	]) {
		await render(
			width === 440 ? "small" : "marquee",
			width,
			height,
			`
      <img style="width:100%;height:100vh;object-fit:cover;object-position:67% center" src="data:image/svg+xml;base64,${hero}">
      <div style="position:absolute;left:8%;top:25%;font-size:11vw">Fox Dive</div>`,
		);
	}

	async function screenshot(name: string, shot: string, title: string, copy: string) {
		await render(
			name,
			1280,
			800,
			`
      <style>
        body{height:100vh;background:linear-gradient(125deg,#f5fcff,#d5eeff 60%,#8dcaff);color:#09346b}
        svg{position:absolute;bottom:0}
        main{position:absolute;top:146px;left:96px;width:550px}
        header{display:flex;gap:14px;align-items:center}
        h1{font-size:78px;line-height:1.02;letter-spacing:-.06em;margin:56px 0 32px}
        span{color:#0067b9}
        p{font:normal 31px/1.38 Arial;letter-spacing:-.02em;width:490px;margin:0}
        aside{position:absolute;inset:0 52px 0 auto;width:550px;display:grid;place-items:center}
        aside img{max-width:470px;max-height:720px;width:auto;height:auto;border-radius:16px;box-shadow:0 18px 54px #08468738}
      </style>
      <svg width="1280" height="270" viewBox="0 0 1280 270">
        <path fill="#ffffff77" d="M0 146Q170 98 395 159T970 87T1280 38V270H0Z"/>
        <path fill="white" d="M0 169C390 107 450 295 892 185Q1120 123 1280 151V270H0Z"/>
      </svg>
      <main><header><img width="54" src="data:image/png;base64,${icon}">Fox Dive</header>
      <h1>${title}</h1><p>${copy}</p></main>
      <aside><img src="data:image/png;base64,${shot}"></aside>`,
		);
	}
	await screenshot(
		"01-results",
		list,
		"What powers<br><span>this page?</span>",
		"See the frameworks and libraries behind a page in one click.",
	);
	await screenshot(
		"02-evidence",
		detail,
		"Why did<br><span>it match?</span>",
		"Expand a result to see the clues behind its confidence label.",
	);
	await screenshot(
		"03-libraries",
		library,
		"Look inside<br><span>JavaScript.</span>",
		"Find libraries by their code, even when the script name gives nothing away.",
	);
	await screenshot(
		"04-side-panel",
		sidebar,
		"Explore with<br><span>the side panel.</span>",
		"Keep results in view and follow navigation with Auto-rescan.",
	);

	// A single comparison for the repository front page.
	await render(
		"overview",
		1360,
		1120,
		`
		<style>
			body{height:100vh;background:linear-gradient(130deg,#f0fbff,#badfff 72%,#87c6ff);display:flex;align-items:center;justify-content:center;gap:68px}
			img{width:544px;border-radius:20px;box-shadow:0 18px 48px #08468733}
			figure{margin:0;text-align:center}
			figcaption{margin-bottom:20px;color:#09346b;font-size:30px;letter-spacing:-.03em}
			figure+figure img{width:486px}
		</style>
		<figure><figcaption>Toolbar popup</figcaption><img src="data:image/png;base64,${list}"></figure>
		<figure><figcaption>Side panel</figcaption><img src="data:image/png;base64,${sidebar}"></figure>
	`,
	);
	rmSync(resolve(output, "03-settings.png"), { force: true });
	copyFileSync(resolve(dir, "icon128.png"), resolve(output, "icon128.png"));
} finally {
	await context.close();
}
