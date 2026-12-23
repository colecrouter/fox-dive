import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { routes } from "../../tools/evaluation/deployments/cohort.mts";
import direct from "../../tools/evaluation/deployments/comparison/cache.json" with { type: "json" };
import extra from "../../tools/evaluation/deployments/comparison/modules/extra.json" with { type: "json" };
import { replay } from "./server.mts";
import { profile, measure } from "./measure.mts";
const [dir, output, only] = process.argv.slice(2);
assert(dir && output, "Supply the module cache and a new output path");
const session = await replay(dir, "benchmark");
try {
	assert.deepEqual(session.cache, { ...direct, ...extra }, "Replay inputs changed");
	const cases = [...routes("development"), ...routes("blind")].filter(
		(row) => !only || row.key === only,
	);
	assert(cases.length);
	const rows = [];
	let chromium;
	// Reverse the second pass to vary position. Never overlap timed profiles.
	for (const pass of [1, 2]) {
		for (const { key, route } of pass === 1 ? cases : cases.toReversed()) {
			const browser = await profile(session.args);
			try {
				chromium = browser.context.browser()?.version();
				const page = browser.context.pages()[0];
				let dialogs = 0;
				page.on("dialog", async (dialog) => {
					dialogs++;
					await dialog.dismiss();
				});
				const response = await page.goto(route, { waitUntil: "load" });
				assert(response?.status() === 200 && response.url() === route);
				await page.waitForTimeout(1000);
				assert.equal(page.url().split("#")[0], route);
				const scans = await measure(page, route);
				rows.push({ key, pass, dialogs, ...scans });
				console.log(pass, key, scans.cold.ms, scans.warm.ms, scans.reload?.ms);
			} finally {
				await browser.close();
			}
		}
	}
	writeFileSync(output, JSON.stringify({ chromium, rows }), { flag: "wx" });
} finally {
	session.close();
}
