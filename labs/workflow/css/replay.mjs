// Compare the shipped collector with and without CSS patterns on identical CSSOMs.
import { candidates } from "./candidates.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { plan } from "../../../packages/technologies/dist/production.mjs";

const modules = process.argv[2];
assert(modules, "Pass the directory containing the alternate node_modules installation.");
const cases = [
  ["bootstrap", "4.6.2", "dist/css/bootstrap.css", ["bootstrapComponents"]],
  ["bootstrap", "4.6.2", "dist/css/bootstrap.min.css", ["bootstrapComponents"]],
  ["bootstrap", "4.6.2", "dist/css/bootstrap-grid.min.css", []],
  ["bootstrap", "4.6.2", "dist/css/bootstrap-reboot.min.css", []],
  ["element-plus", "2.9.7", "dist/index.css", ["elRateTheme", "elSwitchTheme"]],
  ["element-plus", "2.9.7", "theme-chalk/el-rate.css", ["elRateTheme"]],
  ["element-plus", "2.9.7", "theme-chalk/el-switch.css", ["elSwitchTheme"]],
  ["element-plus", "2.9.7", "theme-chalk/el-button.css", []],
];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  await page.route("**/*", (route) => route.abort());
  const pilot = "labs/pilot/node_modules/";
  const controls = [
    "element-ui/lib/theme-chalk/index.css",
    "quasar/dist/quasar.css",
    "uikit/dist/css/uikit.min.css",
    "vuetify/dist/vuetify.css",
  ].map((path) => pilot + path);
  const bootstrap = "bootstrap/dist/css/bootstrap.min.css";
  const element = "element-plus/dist/index.css";
  for (const [id, file, other] of [
    ["bootstrap", bootstrap, element],
    ["element-plus", element, bootstrap],
  ]) {
    const { stable, removed, patterns } = await candidates(
      page,
      [pilot + file, join(modules, file)],
      [...controls, pilot + other],
    );
    console.log(id, { stable, removed });
    const checks = JSON.parse(
      readFileSync("catalog/technologies/" + id[0] + "/" + id + "/css.json"),
    );
    for (const check of checks)
      for (const pattern of check.cssPatterns ?? [])
        assert(
          patterns.some(
            (p) =>
              p.selector === pattern.selector &&
              p.property === pattern.property &&
              p.value === pattern.value,
          ),
          JSON.stringify(pattern),
        );
  }
  await page.addScriptTag({ content: "globalThis.collect=" + discover.toString() });
  for (const [pkg, version, file, expected] of cases) {
    const base = join(modules, pkg);
    assert.equal(JSON.parse(readFileSync(join(base, "package.json"))).version, version);
    const sheet = await page.addStyleTag({ content: readFileSync(join(base, file), "utf8") });
    const results = await page.evaluate((config) => {
      function scan(p) {
        const { page, coverage } = globalThis.collect(p);
        return { keys: Object.keys(page).sort(), css: coverage.css };
      }
      return [scan({ ...config, cssPatterns: undefined }), scan(config)];
    }, plan);
    await sheet.evaluate((el) => el.remove());
    const [before, after] = results;
    console.log(pkg, version, file, before.keys, after.keys);
    assert.deepEqual(before.keys, []);
    assert.deepEqual(after.keys, expected);
    assert.deepEqual(after.css, { truncated: false, unreadable: 0 });
  }
} finally {
  await browser.close();
}
