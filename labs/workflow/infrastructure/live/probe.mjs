import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { toolbar } from "../../../../tests/toolbar.mjs";
import { technologies } from "../../../../packages/technologies/dist/production.mjs";

const cases = JSON.parse(readFileSync(0, "utf8"));
const targets = JSON.parse(readFileSync(new URL("../validation/snapshot.json", import.meta.url))).ids;
assert.equal(new Set(cases.map((item) => item.name)).size, cases.length);
for (const { expected } of cases) {
  assert.equal(expected.length, new Set(expected).size);
  for (const id of expected) assert(targets.includes(id), id);
}
const names = new Map(Object.entries(technologies).map(([key, t]) => [t.label ?? key, t.id]));
const dir = mkdtempSync(join(tmpdir(), "fox-live-"));
const rows = [];
try {
  cpSync("dist/extension", dir, { recursive: true });
  const path = join(dir, "manifest.json");
  const manifest = JSON.parse(readFileSync(path));
  assert.deepEqual(manifest.optional_permissions, ["webRequest"]);
  manifest.permissions.push(...manifest.optional_permissions);
  delete manifest.optional_permissions;
  writeFileSync(path, JSON.stringify(manifest));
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
    for (const { name, url, expected, status } of cases) {
      assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\//);
      const page = await context.newPage();
      try {
        const loads = [];
        page.on("response", (r) => {
          if (r.request().isNavigationRequest()) loads.push([r.url(), r.status()]);
        });
        await page.goto(url);
        const open = await toolbar(context, page, url);
        const popup = await open();
        async function read() {
          await popup.report();
          assert(await popup.evaluate('!document.querySelector("#content").hidden'), name);
          const matches = await popup.evaluate(
            '[...document.querySelectorAll("#results summary")].map(s=>[s.firstChild.textContent,s.lastChild.textContent])',
          );
          return matches.map(([label, level]) => {
            assert(names.has(label), label);
            return [names.get(label), level];
          });
        }
        const ordinary = await read();
        if (name === "django-admin")
          assert.match(await popup.evaluate('document.querySelector("#results").textContent'), /Django admin stylesheet/);
        await popup.evaluate('document.getElementById("deep").click()', true);
        const message = await popup.report();
        assert.deepEqual(loads, [[url, status], [url, status]], name);
        let reload = null;
        if (status === 200) {
          assert.match(message, /Document response headers checked/);
          reload = await read();
        } else {
          assert.match(message, /Document headers unavailable/);
        }
        await popup.evaluate('document.getElementById("again").click()');
        assert.deepEqual(await read(), ordinary, name);
        assert.equal(loads.length, 2);
        rows.push({ name, status, expected, ordinary, reload });
        console.error(name, ordinary, reload);
      } finally {
        await page.close();
      }
    }
    const modes = {};
    for (const mode of ["ordinary", "reload"]) {
      const hits = [], misses = [], unexpected = [];
      let controls = 0;
      for (const row of rows) {
        if (row.reload === null) continue; // Compare the same successful routes in both modes.
        const found = row[mode].map(([id]) => id);
        for (const id of targets) {
          const pair = row.name + "/" + id;
          if (row.expected.includes(id)) (found.includes(id) ? hits : misses).push(pair);
          else {
            controls++;
            if (found.includes(id)) unexpected.push(pair);
          }
        }
      }
      modes[mode] = { hits: hits.length, misses, controls, unexpected };
    }
    console.log(JSON.stringify({ chromium: context.browser().version(), modes, rows }, null, 2));
  } finally {
    await context.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
