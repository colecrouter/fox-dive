import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { headers, summarize } from "./summary.mts";

const [pagePath, headerPath] = process.argv.slice(2);
assert(pagePath && headerPath, "Supply the page and header reports");
const pages = JSON.parse(readFileSync(pagePath, "utf8"));
const infrastructure = JSON.parse(readFileSync(headerPath, "utf8"));
assert.equal(pages.chromium, infrastructure.chromium, "Different browser versions");
console.log(
	JSON.stringify(
		{
			chromium: pages.chromium,
			pages: summarize(pages.rows),
			infrastructure: headers(infrastructure.rows),
		},
		null,
		2,
	),
);
