import { build } from "esbuild";
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { cases } from "./cases.mjs";
const dir = "../generated/pilot";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch();
const manifest = [];
try {
  for (const [i, [id, pkg, markup, source]] of cases.entries()) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    try {
      const { metafile, outputFiles } = await build({
        stdin: {
          contents: "const root=document.getElementById('root');" + source,
          resolveDir: process.cwd(),
        },
        outfile: "app.js",
        bundle: true,
        alias: pkg === "element-ui" ? { vue: "vue2" } : {},
        write: false,
        minify: true,
        metafile: true,
        loader: { ".ttf": "dataurl" },
        logLevel: "silent",
        define: {
          "process.env": "{}",
          "process.env.NODE_ENV": '"production"',
          __QUASAR_VERSION__: '"test"',
          __QUASAR_SSR_SERVER__: "false",
          __QUASAR_SSR_CLIENT__: "false",
          __QUASAR_SSR__: "false",
          __QUASAR_SSR_PWA__: "false",
          __QUASAR_CLIENT__: "true",
          __QUASAR_SERVER__: "false",
          __QUASAR_DEV__: "false",
        },
      });
      if (pkg)
        assert(
          Object.entries(metafile.outputs["app.js"].inputs).some(
            ([k, v]) =>
              k.includes("node_modules/" + pkg + "/") && v.bytesInOutput,
          ),
        );
      const js = outputFiles.find((f) => f.path.endsWith(".js")).text;
      const html =
        '<!doctype html><html><body><div id="root" style="height:400px">' +
        markup +
        '</div><script src="/app.js"></script></body></html>';
      await page.route("**/*", (r) =>
        r.request().url() === "https://fixture.invalid/"
          ? r.fulfill({ contentType: "text/html", body: html })
          : r.request().url() === "https://fixture.invalid/app.js"
            ? r.fulfill({ contentType: "text/javascript", body: js })
            : r.abort(),
      );
      await page.goto("https://fixture.invalid/");
      await page.waitForTimeout(200);
      assert.deepEqual(errors, []);
      const dom = await page.content();
      writeFileSync(dir + "/" + i + ".html", dom);
      writeFileSync(dir + "/" + i + ".js", js);
      manifest.push({ i, id, pkg, bytes: js.length });
      console.log(id, dom.length, js.length);
    } catch (e) {
      console.log("ERROR", id, e.message.slice(0, 300));
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
writeFileSync(dir + "/manifest.json", JSON.stringify(manifest));
