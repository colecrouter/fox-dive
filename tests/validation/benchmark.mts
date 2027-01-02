import { displayName } from "../../apps/extension/display-name.mts";
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { explain } from "@fox-dive/engine/observations";
import { technologies, version } from "@fox-dive/technologies/production";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";
import { profile, readScan, type Scan } from "../comparison/measure.mts";
import { replay } from "../comparison/server.mts";
import { toolbar } from "../toolbar.mts";
import { completeScan, scoreFullResults } from "./full-result.mts";
import { releases } from "./benchmark/releases.mts";
import { platformCases } from "./benchmark/platform/index.mts";
import { cases, type Case } from "./benchmark/cases.mts";

function prepare(dir: string, inputs: Case[]) {
	const cache: Record<string, { sha256: string; type: string; cors: string | null }> = {};
	const trials = inputs.map(({ head = "", html = "", script, extra = {}, ...trial }, index) => {
		const url = "https://case-" + index + ".invalid/";
		const body =
			'<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,">' +
			head +
			"<main>Forecast</main><aside>" +
			html +
			"</aside>" +
			(script ? '<script src="/app.js"></script>' : "") +
			(extra["/start.js"] ? '<script src="/start.js"></script>' : "");
		const files: Record<string, string | Buffer> = {
			"/": body,
			...(script ? { "/app.js": script } : {}),
			...extra,
		};
		for (const [path, bytes] of Object.entries(files)) {
			const sha256 = digest(bytes);
			writeFileSync(join(dir, sha256), bytes);
			cache[new URL(path, url).href] = {
				sha256,
				type: path.endsWith(".svg")
					? "image/svg+xml"
					: path === "/"
						? "text/html"
						: new URL(path, url).pathname.endsWith(".js")
							? "text/javascript"
							: "text/plain",
				cors: path.startsWith("https:") ? "*" : null,
			};
		}
		return {
			...trial,
			resources: Object.keys(files).map((path) => new URL(path, url).href),
			url,
			pattern: [trial.id, trial.variant, trial.phase].join("/"),
		};
	});
	assert.equal(new Set(trials.map((t) => t.pattern)).size, trials.length);
	writeFileSync(join(dir, "cache.json"), JSON.stringify(cache));
	return trials;
}

function readFindings() {
	return Array.from(
		document.querySelectorAll("#results .technology, #observations .technology"),
		(item) => ({
			name: item.querySelector("article")!.getAttribute("aria-label")!,
			confidence: item.querySelector("summary .tag")!.textContent!,
			why: Array.from(item.querySelectorAll(".evidence li"), (li) => li.textContent!),
			files: Array.from(item.querySelectorAll(".source .index"), (n) => n.textContent!),
		}),
	);
}

const entries = Object.entries(technologies);
const parents = new Set(
	Object.values(technologies).flatMap((t) => t.relationships.componentOf ?? []),
);
function identify(item: ReturnType<typeof readFindings>[number]) {
	const { name, confidence, why } = item;
	assert(
		confidence === "Confirmed" ||
			confidence === "Likely" ||
			confidence === "Possible" ||
			confidence === "Observed",
	);
	for (const scope of ["family", "runtime"] as const) {
		if (why.includes(explain([{ type: "shared", scope }])[0]))
			return { ...item, confidence, scope, id: scope + ":" + name };
	}
	const matches = entries.filter(
		([key, info]) => displayName(key, info, parents.has(info.id)) === name,
	);
	assert(matches.length <= 1, "Ambiguous popup label " + name);
	return {
		...item,
		confidence,
		scope: confidence === "Observed" ? ("implementation" as const) : ("technology" as const),
		id: matches[0]?.[1].id ?? "npm:" + name,
	};
}

type Diagnostics = {
	errors: string[];
	httpErrors: { url: string; status: number }[];
	failedRequests: { url: string; error: string | undefined }[];
	consoleErrors: string[];
};

async function observe(
	{ url, verify, error, ...trial }: ReturnType<typeof prepare>[number],
	args: string[],
	diagnostics: Diagnostics,
) {
	const browser = await profile(args);
	try {
		const page = browser.context.pages()[0];
		const { errors, httpErrors, failedRequests, consoleErrors } = diagnostics;
		page.on("pageerror", (e) => errors.push(e.message));
		page.on("response", (response) => {
			if (response.status() >= 400)
				httpErrors.push({ url: response.url(), status: response.status() });
		});
		page.on("requestfailed", (request) =>
			failedRequests.push({ url: request.url(), error: request.failure()?.errorText }),
		);
		page.on("console", (message) => {
			if (message.type() === "error") consoleErrors.push(message.text());
		});
		page.setDefaultTimeout(8000);
		await page.goto(url);
		await verify?.(page);
		const popup = await (await toolbar(browser.context, page, url))();
		await popup.report();
		const scan = await popup.evaluate<Scan>("(" + readScan.toString() + ")(false)");
		const findings = (
			await popup.evaluate<ReturnType<typeof readFindings>>("(" + readFindings.toString() + ")()")
		).map(identify);
		assert.deepEqual(errors, error ? [error] : []);
		assert.equal(await page.locator("body").getAttribute("data-read"), null, "getter was accessed");
		return {
			...trial,
			productionTarget: entries.some(([, info]) => info.id === trial.id),
			errors,
			httpErrors,
			failedRequests,
			consoleErrors,
			findings,
			scan,
		};
	} finally {
		await browser.close();
	}
}

function extensionDigest() {
	return digest(
		JSON.stringify(
			readdirSync("dist/extension", { recursive: true, withFileTypes: true })
				.filter((f) => f.isFile())
				.map((f) => {
					const path = join(f.parentPath, f.name);
					return [path, digest(readFileSync(path))];
				})
				.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
		),
	);
}

const extension = extensionDigest();
const dir = mkdtempSync(join(tmpdir(), "fox-benchmark-"));
try {
	const trials = prepare(dir, [...(await cases()), ...(await platformCases()), ...releases()]);
	const allowed = new Set<string>();
	const session = await replay(dir, "benchmark", allowed);
	try {
		const rows: Awaited<ReturnType<typeof observe>>[] = [];
		const unserved: { pattern: string; url: string }[] = [];
		const invalid: typeof rows = [];
		const interrupted: (Diagnostics & { pattern: string; error: string })[] = [];
		for (const trial of trials) {
			allowed.clear();
			session.served.clear();
			for (const url of trial.resources) allowed.add(url);
			const diagnostics: Diagnostics = {
				errors: [],
				httpErrors: [],
				failedRequests: [],
				consoleErrors: [],
			};
			try {
				const row = await observe(trial, session.args, diagnostics);
				const missing = trial.resources.filter((url) => !session.served.has(url));
				unserved.push(...missing.map((url) => ({ pattern: trial.pattern, url })));
				if (missing.length || !completeScan(row)) invalid.push(row);
				else rows.push(row);
				console.error(
					row.pattern,
					row.findings.map((f) => f.id),
				);
			} catch (error) {
				interrupted.push({ ...diagnostics, pattern: trial.pattern, error: String(error) });
				console.error(trial.pattern, error);
			}
		}

		const assets = digest(JSON.stringify(session.cache));
		const labels = digest(
			JSON.stringify(
				trials.map(({ pattern, expected, source, labels }) => ({
					pattern,
					expected,
					source,
					labels,
				})),
			),
		);
		assert.equal(extensionDigest(), extension, "Extension changed during replay");
		console.log(
			JSON.stringify(
				{
					version,
					assets,
					labels,
					extension,
					score: scoreFullResults(rows),
					invalid,
					rows,
					interrupted,
					unserved,
				},
				null,
				2,
			),
		);
		if (interrupted.length || invalid.length) process.exitCode = 1;
	} finally {
		session.close();
	}
} finally {
	rmSync(dir, { recursive: true, force: true });
}
