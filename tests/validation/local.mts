import { strong, technology, observed } from "@fox-dive/engine/decision";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Page } from "playwright";
import { discover } from "@fox-dive/browser/discover";
import { runtime } from "@fox-dive/browser/runtime";
import { mergePage } from "@fox-dive/engine/rules";
import type { Evidence } from "../../packages/engine/types.mts";
import * as catalog from "../../packages/technologies/dist/production.mjs";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";
import { score } from "../../tools/evaluation/score.mts";
import { profile, readScan, type Scan } from "../comparison/measure.mts";
import { replay } from "../comparison/server.mts";
import { toolbar } from "../toolbar.mts";
import { libraries } from "./libraries.mts";
import { ui } from "./ui.mts";
import { services, stubs } from "./services.mts";
import { report } from "./report.mts";
import type { Asset, Label, Trial } from "./trial.mts";

const groups = { libraries, ui, services };
type Group = keyof typeof groups;
type Case = Trial & { group: Group; url: string };

async function prepare(dir: string) {
	for (const group of ["ui", "libraries"]) {
		assert(
			existsSync(join(import.meta.dirname, group, "node_modules", "react", "package.json")),
			"Run vp run optional install validation first",
		);
	}
	const cache: Record<string, { sha256: string; type: string; cors: string }> = {};
	function store(url: string, { body, contentType }: Asset) {
		assert(!Object.hasOwn(cache, url));
		const sha256 = digest(body);
		writeFileSync(join(dir, sha256), body);
		cache[url] = { sha256, type: contentType, cors: "*" };
	}
	for (const src of stubs) store(src, { body: "/* inert */", contentType: "text/javascript" });
	const cases: Case[] = [];
	for (const group of Object.keys(groups) as Group[]) {
		for await (const trial of groups[group]()) {
			// A unique neutral origin avoids labels leaking into resource URLs.
			const url = "https://case-" + cases.length + ".invalid/";
			for (const [path, asset] of trial.assets) store(new URL(path, url).href, asset);
			cases.push({ ...trial, group, url });
		}
	}
	writeFileSync(join(dir, "cache.json"), JSON.stringify(cache));
	return cases;
}

async function pageEvidence(page: Page, target: string) {
	const { page: signals } = await page.evaluate(discover, catalog.plan);
	const flags = await page.evaluate(runtime, catalog.plan.runtime);
	const hits: Evidence[] = [];
	mergePage(hits, { ...signals, ...flags }, catalog.rules);
	return {
		decision: hits.find((h) => h.name === target)?.decision ?? null,
		page: Object.keys(signals),
		runtime: Object.keys(flags),
	};
}

// Reproduce the separate assessors' capture boundaries. Library cases keep
// relative URLs, UI cases preserve generated CSS, and service inputs are
// measured before any inline loader runs.
async function snapshot(page: Page, trial: Case) {
	if (trial.group === "services") return trial.assets.get("/")!.body.toString();
	return page.evaluate((group) => {
		if (group === "libraries") {
			// Keep Lit's shadow DOM and normalize only its random marker.
			const shadowRoots = Array.from(document.querySelectorAll("*"), (el) => el.shadowRoot).filter(
				(root) => root !== null,
			);
			const content = document.documentElement.getHTML({
				serializableShadowRoots: true,
				shadowRoots,
			});
			const copy = new DOMParser().parseFromString(content, "text/html");
			copy.documentElement.lang = document.documentElement.lang;
			for (const script of copy.querySelectorAll("script")) script.textContent = "";
			return (
				"<!doctype html>\n" +
				copy.documentElement.outerHTML.replace(/<!--\?lit\$[0-9]+\$-->/g, () => "<!--?lit$0$-->")
			);
		}
		const root = document.documentElement.cloneNode(true) as HTMLElement;
		const styles = document.querySelectorAll("style");
		root.querySelectorAll("style").forEach((copy, i) => {
			const sheet = styles[i].sheet;
			if (sheet) copy.textContent = Array.from(sheet.cssRules, (r) => r.cssText).join("\n");
		});
		root.querySelectorAll("script").forEach((s) => s.remove());
		return "<!DOCTYPE html>\n" + root.outerHTML;
	}, trial.group);
}

function readFindings() {
	return Array.from(document.querySelectorAll("#results .technology"), (item) => ({
		name: item.querySelector("article")!.getAttribute("aria-label"),
		confidence: item.querySelector("summary .tag")!.textContent,
		why: Array.from(item.querySelectorAll(".evidence li"), (li) => li.textContent),
	}));
}

async function observe(trial: Case, args: string[]) {
	const { url, group, id, pattern, expected } = trial;
	const product = Object.entries(catalog.technologies).find(([, info]) => info.id === id);
	assert(product, id);
	const [target, info] = product;
	const browser = await profile(args);
	try {
		const page = browser.context.pages()[0];
		const errors: string[] = [];
		page.on("pageerror", (e) => errors.push(e.message));
		page.setDefaultTimeout(8000);
		await page.goto(url);
		const before = group === "services" ? await pageEvidence(page, target) : undefined;
		await trial.activate(page);
		const html = await snapshot(page, trial);
		const inert = score({ id, pattern, expected, source: group, html }, catalog);
		const mounted = await pageEvidence(page, target);

		const popup = await (await toolbar(browser.context, page, url))();
		await popup.report();
		const scan = await popup.evaluate<Scan>("(" + readScan.toString() + ")(false)");
		const findings = await popup.evaluate<ReturnType<typeof readFindings>>(
			"(" + readFindings.toString() + ")()",
		);
		const hit = findings.find((f) => f.name === (info.label ?? target));
		const decision =
			hit?.confidence === "Confirmed"
				? technology("confirmed")
				: hit?.confidence === "Likely"
					? technology("probable")
					: hit?.confidence === "Possible"
						? technology("possible")
						: hit?.confidence === "Observed"
							? observed
							: null;
		assert.equal(scan.names.includes(info.label ?? target), strong(decision ?? undefined));
		assert.deepEqual(errors, [], pattern);
		return {
			group,
			id,
			pattern,
			expected,
			decision,
			why: hit?.why ?? [],
			other: findings.filter((f) => f !== hit),
			inert: inert.decision,
			signature: inert.signature,
			before,
			mounted,
			scan,
		};
	} finally {
		await browser.close();
	}
}

const dir = mkdtempSync(join(tmpdir(), "fox-validation-"));
try {
	const cases = await prepare(dir);
	const session = await replay(dir, "benchmark");
	try {
		const rows: Awaited<ReturnType<typeof observe>>[] = [];
		const interrupted: (Label & { group: Group; error: string })[] = [];
		for (const trial of cases) {
			try {
				const row = await observe(trial, session.args);
				rows.push(row);
				console.error(row.id, row.pattern, row.decision?.confidence ?? "–");
			} catch (cause) {
				const { group, id, pattern, expected } = trial;
				const error = String(cause);
				interrupted.push({ group, id, pattern, expected, error });
				console.error(id, pattern, error);
			}
		}
		const unserved = Object.keys(session.cache).filter((url) => !session.served.has(url));
		const results = Object.keys(groups).map((group) => ({
			group,
			...report(
				rows.filter((r) => r.group === group),
				interrupted.filter((r) => r.group === group),
			),
		}));
		const assets = digest(JSON.stringify(session.cache));
		console.log(
			JSON.stringify(
				{ version: catalog.version, assets, results, interrupted, unserved, rows },
				null,
				2,
			),
		);
		if (
			interrupted.length ||
			unserved.length ||
			results.some(
				({ coverage: c }) => c.analyzed !== c.candidates || c.partialCSS || c.runtimeUnavailable,
			)
		)
			process.exitCode = 1;
	} finally {
		session.close();
	}
} finally {
	rmSync(dir, { recursive: true, force: true });
}
