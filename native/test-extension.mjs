import { chromium } from "playwright";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
const expanded = process.argv.includes("--catalog");
const stress = process.argv.includes("--stress");
const dir = resolve(
  stress
    ? "generated/stress-extension"
    : expanded
      ? "catalog/unpacked"
      : "extension/unpacked",
);
const fixture = (name) => read("generated/scale/" + name + ".js", "utf8");
const files = {
  "/app.js": fixture("rxjs5-SWC"),
  "/lazy.js": fixture("toolkit4-SWC"),
  "/broken.js": "const = ;",
  "/external.js": fixture("effect0-esbuild"),
};
const bench = process.argv.includes("--benchmark")
  ? await import("../tools/benchmark/apps.mjs")
  : null;
const fixtures = await bench?.fixtures();
if (bench) Object.assign(files, fixtures.files);
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (bench && url.pathname.startsWith("/bench/")) {
    res.setHeader("Content-Type", "text/html");
    return res.end(
      (stress ? "<div></div>".repeat(1000) : "") +
        '<main id="app"></main><script type="module" src="/' +
        url.pathname.split("/").pop() +
        '.js"></script>',
    );
  }
  if (url.pathname === "/react-probe") {
    res.setHeader("Content-Type", "text/html");
    return res.end(
      `<meta property="og:title" content="Test"><main></main><script>document.querySelector('main')['__reactContainer$fixture']={}</script>`,
    );
  }
  if (
    expanded &&
    (url.pathname === "/kit/" ||
      /^\/kit\/_app\/immutable\/[a-z]+\/[\w.-]+\.(js|css)$/.test(url.pathname))
  ) {
    const path =
      url.pathname === "/kit/" ? "index.html" : url.pathname.slice(5);
    res.setHeader(
      "Content-Type",
      path.endsWith(".js")
        ? "application/javascript"
        : path.endsWith(".css")
          ? "text/css"
          : "text/html",
    );
    res.end(read("catalog/kit/build/" + path));
    return;
  }
  if (url.pathname === "/cors.js") {
    res.setHeader("Content-Type", "application/javascript");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(fixture("solid0-esbuild"));
    return;
  }
  if (files[url.pathname]) {
    res.setHeader("Content-Type", "application/javascript");
    res.end(files[url.pathname]);
    return;
  }
  res.setHeader("Content-Type", "text/html");
  if (url.pathname === "/cdn") {
    res.end(
      '<script src="http://localhost:' +
        server.address().port +
        '/cors.js"></script>',
    );
    return;
  }
  if (url.pathname === "/empty") {
    res.end("<title>Empty</title>");
    return;
  }
  res.end(`<!doctype html><title>Scan fixture</title><script>globalThis.input=6</script>
 <script src="/app.js?private=secret"></script>
 <script type="application/json">{"key":"value"}</script>
 <script>${fixture("zustand0-esbuild")}</script>
 <script src="/broken.js"></script>
 <script src="http://localhost:${server.address().port}/external.js"></script>
 <button onclick="import('/lazy.js')">Load</button>`);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = "http://127.0.0.1:" + server.address().port;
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

  const browser = await context.browser().newBrowserCDPSession();
  const { targetId } = (
    await browser.send("Target.getTargets", { filter: [{ type: "tab" }] })
  ).targetInfos.find((t) => t.type === "tab" && t.url.startsWith(base));
  const { extensions } = await browser.send("Extensions.getExtensions");
  const { id } = extensions.find((e) => e.name === "Fox Dive");
  async function open() {
    await browser.send("Extensions.triggerAction", { id, targetId });
    let popup;
    for (let i = 0; i < 50 && !popup; i++) {
      popup = (await browser.send("Target.getTargets")).targetInfos.find(
        (t) => t.url === "chrome-extension://" + id + "/popup.html",
      );
      if (!popup) await page.waitForTimeout(40);
    }
    assert(popup);
    const { sessionId } = await browser.send("Target.attachToTarget", {
      targetId: popup.targetId,
      flatten: false,
    });
    let seq = 0;
    function send(method, params = {}) {
      const req = ++seq;
      return new Promise((ok, fail) => {
        function receive(e) {
          if (e.sessionId !== sessionId) return;
          const data = JSON.parse(e.message);
          if (data.id !== req) return;
          browser.off("Target.receivedMessageFromTarget", receive);
          if (data.error) fail(Error(data.error.message));
          else ok(data.result);
        }
        browser.on("Target.receivedMessageFromTarget", receive);
        browser
          .send("Target.sendMessageToTarget", {
            sessionId,
            message: JSON.stringify({ id: req, method, params }),
          })
          .catch(fail);
      });
    }
    async function evaluate(expression) {
      const r = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (r.exceptionDetails)
        throw Error(r.exceptionDetails.exception.description);
      return r.result.value;
    }
    async function report() {
      for (let i = 0; i < 150; i++) {
        if (
          await evaluate(
            'document.readyState==="complete" && !document.querySelector("#again").disabled',
          )
        )
          return evaluate("document.body.innerText");
        await page.waitForTimeout(50);
      }
      throw Error("Timeout");
    }
    return { send, evaluate, report };
  }
  if (bench) await bench.measure(fixtures.apps, page, base, open);
  else if (expanded) {
    await page.goto(base + "/kit/");
    await page.waitForFunction(() => document.title === "0");
    const kit = await open();
    const report = await kit.report();
    console.log(report);
    assert.match(report, /SvelteKit\nConfirmed match/);
    assert.match(report, /Svelte\nConfirmed match/);
    await kit.evaluate(
      "document.querySelector('#results details summary').click()",
    );
    assert.match(await kit.report(), /scoped class/);
    assert.match(await kit.report(), /fingerprints/);
    await page.goto(base + "/react-probe");
    await page.waitForTimeout(150);
    const probe = await open();
    const output = await probe.report();
    assert.match(output, /React\nConfirmed match/);
    assert.match(output, /1 finding\n/);
    assert.match(output, /Implementation details \(1\)/);
    assert.doesNotMatch(output, /Open Graph/);
    await probe.evaluate(
      'document.querySelector("#implementationCount").click()',
    );
    assert.match(await probe.report(), /Open Graph\nObserved/);
  } else {
    const p = await open();
    const first = await p.report();
    console.log(first);
    assert.match(first, /2 findings/);
    assert.match(first, /Zustand/);
    assert.match(first, /RxJS/);
    assert.match(first, /3 of 5 scripts/);
    assert.doesNotMatch(first, /Toolkit/);
    const filesText = await p.evaluate(
      "document.querySelector('#files').textContent",
    );
    assert.match(filesText, /JavaScript parse error/);
    assert.match(filesText, /Blocked or unavailable/);
    assert.doesNotMatch(filesText, /secret/);
    await p.evaluate("document.querySelector('details summary').click()");
    assert.match(await p.report(), /fingerprints/);
    assert.match(await p.report(), /Inline script 2/);
    await page.evaluate(() => import("/lazy.js").then(() => true));
    await p.evaluate('document.querySelector("#again").click()');
    const second = await p.report();
    console.log(second);
    assert.match(second, /Redux Toolkit/);
    assert.match(second, /4 of 6 scripts/);
    await p.evaluate(
      "document.querySelector('#results details:nth-child(2) summary').click()",
    );
    await page.waitForTimeout(180);
    const { data } = await p.send("Page.captureScreenshot", { format: "png" });
    const { writeFileSync } = await import("node:fs");
    writeFileSync("generated/popup.png", Buffer.from(data, "base64"));
    await page.goto(base + "/cdn");
    await page.waitForTimeout(150);
    const cdn = await open();
    const result = await cdn.report();
    console.log(result);
    assert.match(result, /@solidjs\/signals/);
    assert.match(result, /Runtime only/);
    assert.match(result, /Solid\nProbable/);
    await page.goto(base + "/empty");
    await page.waitForTimeout(150);
    const empty = await open();
    console.log(await empty.report());
    assert.match(await empty.report(), /No scripts found/);
  }
} finally {
  await context.close();
  server.close();
}
