import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  existsSync,
} from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { JSDOM, VirtualConsole } from "jsdom";
import { engine } from "../native/engine.mjs";
import { snapshot as snapshotPage } from "../../packages/testing/index.mjs";
import { inspect } from "../extension/src/detect.mjs";
const scan = await engine(
  read("native/engine.wasm"),
  new Uint8Array(read("catalog/catalog.bin")),
  JSON.parse(read("native/signals.json")),
);
const cohort = process.argv.includes("--apps") ? "applications" : "sample";
const sites = JSON.parse(read("frameworks/" + cohort + ".json"));
const cache = "generated/site-sample/";
mkdirSync(cache, { recursive: true });
const hash = (s) => createHash("sha256").update(s).digest("hex");
async function get(url, html = false) {
  const key = cache + hash(url);
  if (!existsSync(key + ".meta")) {
    const { stdout } = await promisify(execFile)("curl", [
      "-sS",
      "--compressed",
      "--proto",
      "=https",
      "--max-time",
      "16",
      "--max-filesize",
      "12582912",
      ...(html ? ["-L", "--max-redirs", "4"] : []),
      "-o",
      key,
      "-w",
      "%{http_code} %{url_effective} %{content_type}",
      url,
    ]);
    write(key + ".meta", stdout);
  }
  const [status, final, type] = read(key + ".meta", "utf8").split(" ");
  if (
    status !== "200" ||
    (html ? !type?.includes("html") : /html|json|image|xml/.test(type))
  )
    throw Error(status + " " + type);
  return [read(key, "utf8"), final];
}
async function run(site) {
  const { repo, name } = site;
  try {
    const [html, url] = await get(
      site.landing ?? site.url.replace("http:", "https:"),
      true,
    );
    const dom = new JSDOM(html, { url, virtualConsole: new VirtualConsole() });
    const w = dom.window;
    const { scripts, page } = snapshotPage(w);
    const title = w.document.title.slice(0, 90);
    w.close();
    const summary = (fs) =>
      Object.fromEntries(
        fs.filter((f) => f.kind === "technology").map((f) => [f.name, f.level]),
      );
    const markup = summary(inspect(scan, [], page));
    let bytes = 0;
    for (const s of scripts) {
      if (s.url) {
        if (
          new URL(s.url).origin !== new URL(url).origin ||
          bytes >= 32 * 1024 * 1024
        ) {
          s.error = "Skipped";
          continue;
        }
        try {
          [s.code] = await get(s.url);
        } catch {
          s.error = "Unavailable";
          continue;
        }
      }
      if (s.code) bytes += Buffer.byteLength(s.code);
    }
    const findings = inspect(scan, scripts, page);
    const combined = summary(findings);
    const row = {
      repo,
      url,
      title,

      hash: hash(html),
      name,
      markup,
      combined,
      signals: Object.keys(page).filter((k) => page[k]),
      read: scripts.filter((s) => !s.error).length,
      total: scripts.length,
    };
    console.log(
      repo,
      title.slice(0, 26),
      name,
      markup[name],
      combined[name],
      row.read + "/" + row.total,
      Object.keys(combined).join(","),
    );
    return row;
  } catch (e) {
    console.log(repo, e.message);
    return { repo, error: e.message };
  }
}
let i = 0;
const results = [];
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (i < sites.length) {
      const n = i++;
      results[n] = await run(sites[n]);
    }
  }),
);
write(
  "frameworks/" + cohort + "-results.json",
  JSON.stringify(results, null, 2) + "\n",
);

const valid = results.filter((r) => !r.error);
const count = (fn) => valid.filter(fn).length;
console.log({
  sites: valid.length,
  stacks: new Set(valid.map((r) => r.name)).size,
  markup: count((r) => r.markup[r.name]),
  combined: count((r) => r.combined[r.name]),
});
if (valid.length !== sites.length) process.exitCode = 1;
