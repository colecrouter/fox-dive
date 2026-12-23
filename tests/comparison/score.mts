import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { digest, routes, type Judgment } from "../../tools/evaluation/deployments/cohort.mts";

type Prediction = { key: string; names: string[]; possible?: string[] };
type Report = {
	name: string;
	version: string;
	chromium: string;
	settled?: boolean;
	cache: string;
	rows: Prediction[];
};

// Load both complete prediction sets before opening either set of judgments.
// No missing popup, missing asset or changed input can silently become a miss.
const [dir, left, right, extra] = process.argv.slice(2);
assert(dir && left && right, "Supply cache and two completed reports");
const bytes = readFileSync(join(dir, "cache.json"));
const cache = JSON.parse(bytes.toString());
// The archived follow-up stores only the additional module URLs. A fresh
// capture already includes these in its own cache manifest.
if (extra) {
	const additions = JSON.parse(readFileSync(extra, "utf8"));
	for (const url of Object.keys(additions)) {
		assert(!Object.hasOwn(cache, url), "Cannot replace a reference input");
		cache[url] = additions[url];
	}
}
const expected = [...routes("development"), ...routes("blind")];
const reports = [left, right].map((file) => {
	const report: Report = JSON.parse(readFileSync(file, "utf8"));
	assert.equal(report.cache, digest(JSON.stringify(cache)), "Replay cache mismatch");
	assert.deepEqual(
		report.rows.map((r) => r.key),
		expected.map((r) => r.key),
	);
	for (const row of report.rows) {
		assert(
			Array.isArray(row.names) &&
				row.names.every((name) => typeof name === "string" && name.trim()),
			row.key,
		);
		for (const name of row.possible ?? []) assert(row.names.includes(name), row.key);
	}
	return report;
});
assert.equal(reports[0].chromium, reports[1].chromium);
assert.equal(
	reports[0].settled ?? false,
	reports[1].settled ?? false,
	"Mismatched timing settings",
);
assert.notEqual(reports[0].name, reports[1].name, "Expected two different extensions");

// Match product spellings, never infer a parent from a child framework.
const canonical = (name: string) =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9]/g, "")
		.replace(/^(vue|nuxt)js$/, "$1");
for (const split of ["development", "blind"] as const) {
	const judgments: Record<string, Judgment> = (
		await import("../../tools/evaluation/deployments/" + split + ".json", {
			with: { type: "json" },
		})
	).default;
	// Validate all inputs for this split before printing either result.
	const cases = routes(split);
	for (const { key, route, sha256 } of cases) {
		assert.equal(cache[route]?.sha256, sha256, key);
		for (const asset of judgments[key].assets)
			assert.equal(cache[new URL(asset.src, route).href]?.sha256, asset.sha256, key);
	}

	for (const report of reports) {
		const outcomes = {
			hits: 0,
			positives: 0,
			falsePositives: 0,
			controls: 0,
			errors: [] as string[],
		};
		for (const { key } of cases) {
			const { labels } = judgments[key];
			const row = report.rows.find((r) => r.key === key)!;
			const names = new Set(row.names.filter((n) => !row.possible?.includes(n)).map(canonical));
			for (const [id, present] of Object.entries(labels)) {
				const found = names.has(canonical(id));
				if (present) {
					outcomes.positives++;
					if (found) outcomes.hits++;
				} else {
					outcomes.controls++;
					if (found) outcomes.falsePositives++;
				}
				if (found !== present)
					outcomes.errors.push(key + " " + id + (present ? " missed" : " false positive"));
			}
		}
		console.log(JSON.stringify({ split, name: report.name, ...outcomes }));
	}
}
