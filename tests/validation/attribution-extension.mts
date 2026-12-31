// Packaged production reasons for inert sealed assets and optional differential bundles.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";
import { profile, readScan, type Scan } from "../comparison/measure.mts";
import { replay } from "../comparison/server.mts";
import { toolbar } from "../toolbar.mts";
import { completeScan } from "./full-result.mts";

const [root, ...local] = process.argv.slice(2);
assert(root, "Usage: node tests/validation/attribution-extension.mts SEAL_ROOT [NAME=FILE ...]");
const seal = "5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f";
const raw = readFileSync(join(root, "manifest.json"));
assert.equal(digest(raw), seal);
const manifest = JSON.parse(raw.toString()) as {
	cases: { id: string; assets: string[] }[];
	sources: Record<string, { sha256: string; bytes: number }>;
};
const ledger = readFileSync(join(root, "results/secondary.tsv"));
assert.equal(digest(ledger), "6255304d73eaaaa2b891e9bc0390994eb277eb921f3c18f101a5d8f846f296cc");
const history = ledger
	.toString()
	.split("\n")
	.map((line) => line.split("\t"))
	.filter((row) => row[6] === "unresolved")
	.map(([id, , name, , confidence, catalog]) => ({ id, name, confidence, catalog }));
assert.equal(history.length, 28);
const ids = new Set(history.map(({ id }) => id));
const trials = manifest.cases
	.filter((entry) => ids.has(entry.id))
	.map(({ id, assets }) => ({
		id,
		scripts: assets.map((asset) => {
			const { sha256, bytes } = manifest.sources[asset];
			const script = gunzipSync(readFileSync(join(root, "corpus", sha256 + ".gz")), {
				maxOutputLength: bytes,
			});
			assert.equal(script.length, bytes);
			assert.equal(digest(script), sha256);
			return { asset, script };
		}),
	}));
assert.equal(trials.length, ids.size);
for (const option of local) {
	const split = option.indexOf("=");
	assert(split > 0);
	const id = option.slice(0, split);
	trials.push({ id, scripts: [{ asset: id, script: readFileSync(option.slice(split + 1)) }] });
}
assert.equal(new Set(trials.map((trial) => trial.id)).size, trials.length);

function evidence() {
	return Array.from(
		document.querySelectorAll("#results .technology, #observations .technology"),
		(item) => ({
			name: item.querySelector("article")!.getAttribute("aria-label"),
			confidence: item.querySelector("summary .tag")!.textContent,
			reasons: Array.from(item.querySelectorAll(".evidence li"), (li) => li.textContent),
			files: Array.from(item.querySelectorAll(".source .index"), (index) => index.textContent),
		}),
	);
}

const extension = "dist/extension";
const packageDigest = digest(
	JSON.stringify(
		readdirSync(extension, { recursive: true, withFileTypes: true })
			.filter((file) => file.isFile())
			.map((file) => {
				const path = join(file.parentPath, file.name);
				return [path, digest(readFileSync(path))];
			})
			.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
	),
);
const scratch = mkdtempSync(join(tmpdir(), "fox-attribution-extension-"));
try {
	const cache: Record<string, { sha256: string; type: string; cors: null }> = {};
	function stage(url: string, script: string | Buffer, type: string) {
		const sha256 = digest(script);
		cache[url] = { sha256, type, cors: null };
		writeFileSync(join(scratch, sha256), script);
		return sha256;
	}
	const pages = trials.map(({ id, scripts }, index) => {
		const url = "https://attribution-" + index + ".invalid/";
		stage(url, '<!doctype html><link rel="icon" href="data:,"><main></main>', "text/html");
		const files = scripts.map(({ asset, script }, i) => {
			const path = "asset-" + i + ".js";
			return { asset, path, sha256: stage(url + path, script, "text/javascript") };
		});
		return { id, url, files };
	});
	writeFileSync(join(scratch, "cache.json"), JSON.stringify(cache));
	const allowed = new Set<string>();
	const server = await replay(scratch, "benchmark", allowed);
	const results: {
		id: string;
		files: (typeof pages)[number]["files"];
		scan: Scan;
		findings: ReturnType<typeof evidence>;
	}[] = [];
	try {
		for (const { id, url, files } of pages) {
			allowed.clear();
			server.served.clear();
			allowed.add(url);
			for (const { path } of files) allowed.add(url + path);
			const browser = await profile(server.args);
			try {
				const page = browser.context.pages()[0];
				const pageErrors: string[] = [],
					failedRequests: string[] = [];
				const httpErrors: number[] = [],
					consoleErrors: string[] = [];
				const pageScriptRequests: string[] = [];
				page.on("pageerror", (error) => pageErrors.push(error.message));
				page.on("requestfailed", (request) => failedRequests.push(request.url()));
				page.on("request", (request) => {
					if (request.resourceType() === "script") pageScriptRequests.push(request.url());
				});
				page.on("response", (response) => {
					if (response.status() >= 400) httpErrors.push(response.status());
				});
				page.on("console", (message) => {
					if (message.type() === "error") consoleErrors.push(message.text());
				});
				await page.goto(url);
				// Scripts inserted with innerHTML are inert. Extension acquisition still sees src.
				await page.locator("main").evaluate(
					(element, paths) => {
						element.innerHTML = paths
							.map((path) => '<script src="' + path + '"></script>')
							.join("");
					},
					files.map(({ path }) => path),
				);
				const popup = await (await toolbar(browser.context, page, url))();
				await popup.report();
				const scan = await popup.evaluate<Scan>("(" + readScan.toString() + ")(false)");
				const findings = await popup.evaluate<ReturnType<typeof evidence>>(
					"(" + evidence.toString() + ")()",
				);
				assert.deepEqual(pageErrors, []);
				assert.deepEqual(pageScriptRequests, []);
				assert(
					completeScan({ scan, failedRequests, httpErrors, consoleErrors }),
					id + " " + JSON.stringify(scan),
				);
				assert.deepEqual([...server.served].sort(), [...allowed].sort(), id);
				assert.equal(scan.analyzed, files.length, id);
				results.push({ id, files, scan, findings });
			} finally {
				await browser.close();
			}
		}
	} finally {
		server.close();
	}
	const displayNames = new Map([
		["Query", "@tanstack/query-core"],
		["Lodash family", "Lodash"],
		["formik", "Formik"],
	]);
	const confidenceLabels = new Map([
		["confirmed", "Confirmed"],
		["probable", "Likely"],
	]);
	const comparisons = history.map((row) => {
		const name = displayNames.get(row.name) ?? row.name;
		const finding = results
			.find(({ id }) => id === row.id)
			?.findings.find((hit) => hit.name === name);
		const confidence = row.catalog === "both" ? confidenceLabels.get(row.confidence) : undefined;
		assert.equal(finding?.confidence, confidence, row.id + " " + name);
		return { ...row, finding: finding ?? null };
	});
	console.log(JSON.stringify({ seal, packageDigest, comparisons, results }, null, 2));
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
