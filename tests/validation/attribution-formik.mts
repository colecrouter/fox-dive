// Opt-in comparison. The benchmark lock pins the original package inputs.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import type { Qualification } from "@fox-dive/engine";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";
import { profile, readScan, type Scan } from "../comparison/measure.mts";
import { replay } from "../comparison/server.mts";
import { toolbar } from "../toolbar.mts";
import { completeScan } from "./full-result.mts";

const mode = process.argv[2];
assert(mode === "production" || mode === "development");
if (mode === "production") {
	const url = new URL("../../packages/technologies/dist/production.mjs", import.meta.url).href;
	registerHooks({
		resolve(specifier, context, next) {
			return /^@fox-dive\/technologies(?:\/generated)?$/.test(specifier)
				? { url, shortCircuit: true }
				: next(specifier, context);
		},
	});
}
const { inspect } = await import("@fox-dive/engine");
const { engine } = await import("@fox-dive/parser");
const { version } = await import("@fox-dive/technologies");
const pack = mode === "production" ? "assets" : "development";
const scannerFiles = ["engine.wasm", "catalog.bin", "signals.json"] as const;
const [wasm, catalog, signals] = scannerFiles.map((name) =>
	readFileSync("dist/" + pack + "/" + name),
);
const scanner = await engine(wasm, catalog, JSON.parse(signals.toString()));
const source = fileURLToPath(new URL("./benchmark/", import.meta.url));

// Both apps start with the same React UI and end with an edited, rendered value.
const ui = `import {createElement, useState} from "react";
import {createRoot} from "react-dom/client";`;
const mount = `createRoot(document.querySelector("main")).render(createElement(App));`;
const implementations = {
	formik: `${ui}
import {useFormik} from "formik";
function App() {
	const form = useFormik({initialValues:{name:"Sunny"},onSubmit:()=>{}});
	return createElement("input", form.getFieldProps("name"));
}
${mount}`,
	babel: `${ui}
import merge from "helpers-old/helpers/esm/extends";
import omit from "helpers-old/helpers/esm/objectWithoutPropertiesLoose";
const data = merge({}, {name:"Sunny", internal:"metadata"});
function App() {
	const [value, set] = useState(omit(data, ["internal"]).name);
	return createElement("input", {value, onChange:e=>set(e.target.value)});
}
${mount}`,
	react: `${ui}
function App() {
	const [value, set] = useState("Sunny");
	return createElement("input", {value, onChange:e=>set(e.target.value)});
}
${mount}`,
};

function popupReasons() {
	return Array.from(document.querySelectorAll("article[aria-label]"), (article) => ({
		name: article.getAttribute("aria-label"),
		reasons: Array.from(article.querySelectorAll(".evidence li"), (li) => li.textContent),
	}));
}

const rows = [];
const scratch = mkdtempSync(join(tmpdir(), "fox-attribution-formik-"));
try {
	const cache: Record<string, { sha256: string; type: string; cors: null }> = {};
	for (const [id, contents] of Object.entries(implementations)) {
		for (const minify of [false, true]) {
			const { outputFiles, metafile } = await build({
				stdin: { contents, resolveDir: source, sourcefile: id + ".js" },
				bundle: true,
				define: { "process.env.NODE_ENV": '"production"' },
				platform: "browser",
				metafile: true,
				minify,
				write: false,
			});
			const code = outputFiles[0].text;
			const sha256 = digest(code);
			const inputs = Object.values(metafile.outputs)[0].inputs;
			const owners = Object.keys(inputs).filter((path) => inputs[path].bytesInOutput > 0);
			assert.equal(
				owners.some((path) => path.includes("/node_modules/formik/")),
				id === "formik",
			);
			assert.equal(
				owners.some((path) => path.includes("/node_modules/helpers-old/")),
				id === "babel",
			);
			const scripts: { code: string; error?: string }[] = [{ code }];
			const qualifications: Qualification[] = [];
			const findings = inspect(scanner, scripts, {}, qualifications);
			assert(!scripts[0].error, scripts[0].error);
			const formik = findings.find((hit) => hit.name === "formik") ?? null;
			const qualification = qualifications.find((q) => q.name === "formik") ?? null;
			const confirms: boolean = mode === "development" && id !== "react";
			assert.equal(formik?.decision?.confidence ?? null, confirms ? "confirmed" : null);
			if (mode === "development" && id === "babel") {
				assert.deepEqual(
					[...new Set(qualification?.votes.map((vote) => vote.base))].sort(),
					[17, 18],
				);
			}
			const url = "https://" + id + "-" + minify + ".invalid/";
			const html =
				'<!doctype html><link rel="icon" href="data:,"><main></main><script src="/app.js"></script>';
			cache[url] = { sha256: digest(html), type: "text/html", cors: null };
			cache[url + "app.js"] = { sha256, type: "text/javascript", cors: null };
			writeFileSync(join(scratch, digest(html)), html);
			writeFileSync(join(scratch, sha256), code);
			rows.push({
				id,
				minify,
				url,
				sha256,
				owners,
				formik,
				qualification,
			});
		}
	}
	writeFileSync(join(scratch, "cache.json"), JSON.stringify(cache));
	const browserRows = [];
	if (mode === "production") {
		const allowed = new Set<string>();
		const server = await replay(scratch, "benchmark", allowed);
		try {
			for (const { url } of rows) {
				allowed.clear();
				server.served.clear();
				allowed.add(url);
				allowed.add(url + "app.js");
				const browser = await profile(server.args);
				try {
					const page = browser.context.pages()[0];
					const pageErrors: string[] = [],
						failedRequests: string[] = [];
					const httpErrors: number[] = [],
						consoleErrors: string[] = [];
					page.on("pageerror", (error) => pageErrors.push(error.message));
					page.on("requestfailed", (request) => failedRequests.push(request.url()));
					page.on("response", (response) => {
						if (response.status() >= 400) httpErrors.push(response.status());
					});
					page.on("console", (message) => {
						if (message.type() === "error") consoleErrors.push(message.text());
					});
					await page.goto(url);
					const input = page.locator("input");
					assert.equal(await input.inputValue(), "Sunny");
					await input.fill("Windy");
					assert.equal(await input.inputValue(), "Windy");
					const popup = await (await toolbar(browser.context, page, url))();
					await popup.report();
					const scan = await popup.evaluate<Scan>("(" + readScan.toString() + ")(false)");
					const reasons = await popup.evaluate<ReturnType<typeof popupReasons>>(
						"(" + popupReasons.toString() + ")()",
					);
					assert(!reasons.some(({ name }) => name?.toLowerCase() === "formik"));
					assert.deepEqual(pageErrors, []);
					assert(
						completeScan({ scan, failedRequests, httpErrors, consoleErrors }),
						JSON.stringify(scan),
					);
					assert.deepEqual([...server.served].sort(), [...allowed].sort());
					browserRows.push({ url, scan, reasons });
				} finally {
					await browser.close();
				}
			}
		} finally {
			server.close();
		}
	}
	console.log(
		JSON.stringify(
			{
				mode,
				version,
				scanner: Object.fromEntries(
					scannerFiles.map((name, i) => [name, digest([wasm, catalog, signals][i])]),
				),
				rows,
				browserRows,
			},
			null,
			2,
		),
	);
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
