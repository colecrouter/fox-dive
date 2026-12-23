import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { chromium, type Page } from "playwright";
import { toolbar } from "../toolbar.mts";

/** Model an existing grant in a disposable copy, as in the smoke test.
 * Keep the production popup, worker, WASM and database untouched. */
export async function profile(args: string[]) {
	const dir = mkdtempSync(join(tmpdir(), "fox-measure-"));
	try {
		cpSync("dist/extension", dir, { recursive: true });
		const file = join(dir, "manifest.json");
		const manifest = JSON.parse(readFileSync(file, "utf8"));
		assert.deepEqual(manifest.optional_permissions, ["webRequest"]);
		manifest.permissions.push("webRequest");
		delete manifest.optional_permissions;
		writeFileSync(file, JSON.stringify(manifest));
		const context = await chromium.launchPersistentContext("", {
			channel: "chromium",
			headless: true,
			args: [
				"--enable-unsafe-extension-debugging",
				"--disable-extensions-except=" + dir,
				"--load-extension=" + dir,
				...args,
			],
		});
		return {
			context,
			close: async () => {
				try {
					await context.close();
				} finally {
					rmSync(dir, { recursive: true, force: true });
				}
			},
		};
	} catch (error) {
		rmSync(dir, { recursive: true, force: true });
		throw error;
	}
}

export type Scan = {
	ms: [number, number, number];
	analyzed: number;
	candidates: number;
	failures: [number, string][];
	overflow: number;
	names: string[];
	partialCSS: boolean;
	runtimeUnavailable: boolean;
};

/** Serialized into the extension popup. Keep only file indexes and reasons,
 * never script URLs or source. Timings are the popup's rounded milliseconds,
 * excluding the CDP polling interval and the time to open the popup. */
function readScan(deep: boolean): Scan {
	const status = document.querySelector("#status")!.textContent!;
	if (
		!document.querySelector("#coverage") ||
		status.includes("Document response headers checked") !== deep
	)
		throw Error(status);
	const [analyzed, candidates] = document
		.querySelector("#count")!
		.textContent!.match(/[0-9]+/g)!
		.map(Number);
	const files = Array.from(document.querySelectorAll("#files .file"));
	const failures: Scan["failures"] = [];
	for (const [i, file] of files.entries()) {
		const reason = file.querySelector(".error")?.textContent;
		if (reason) failures.push([i + 1, reason]);
	}

	// Keep the same threshold and display names as the paired comparison.
	const names = Array.from(document.querySelectorAll("#results .category summary"))
		.filter((s) => !s.querySelector(".possible"))
		.map((s) =>
			Array.from(s.childNodes)
				.filter((n) => n.nodeType === 3)
				.map((n) => n.textContent)
				.join("")
				.trim(),
		)
		.sort();
	const [total, acquisition, analysis] = Array.from(document.querySelectorAll("#metrics b"), (n) =>
		parseInt(n.textContent!),
	);
	return {
		ms: [total, acquisition, analysis],
		analyzed,
		candidates,
		overflow: candidates - files.length,
		failures,
		names,
		partialCSS: status.includes("Partial stylesheet coverage"),
		runtimeUnavailable: status.includes("Runtime checks unavailable"),
	};
}

export async function measure(page: Page, route: string) {
	const open = await toolbar(page.context(), page, route);
	const popup = await open();

	async function scan(action?: "again" | "deep") {
		if (action) await popup.evaluate('document.getElementById("' + action + '").click()', true);
		await popup.report();
		const data = await popup.evaluate<Scan>(
			"(" + readScan.toString() + ")(" + (action === "deep") + ")",
		);
		assert(data.ms.every(Number.isFinite));
		assert.equal(data.analyzed + data.failures.length + data.overflow, data.candidates);
		return data;
	}

	const cold = await scan();
	const warm = await scan("again");
	// A navigation can dismiss the toolbar popup. Retain both ordinary
	// observations and count the interruption separately from negative labels.
	const reload = await scan("deep").catch((error: unknown) => {
		if (
			error instanceof Error &&
			/No session with given id|Target closed|Session closed/.test(error.message)
		)
			return null;
		throw error;
	});
	return { cold, warm, reload };
}
