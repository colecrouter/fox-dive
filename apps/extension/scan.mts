import type { ScanRequest, ScanResult, WorkerReply } from "./messages.mts";
import { reloadSignals, beginReload, takeInterruption } from "./reload.mts";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
import { popupRows } from "./results.mts";
import { plan } from "@fox-dive/technologies";

declare const chrome: typeof import("wxt/browser").browser;
type Notify = (message: string) => void;
let worker: Worker | undefined;

// The popup runs one scan at a time. Each request replaces the worker's
// handlers. Keep the warm worker on success and discard it on timeout or error.
function analyze(request: ScanRequest, status: Notify) {
	return new Promise<ScanResult>((resolve, reject) => {
		worker ??= new Worker("worker.js", { type: "module" });
		const timer = setTimeout(() => fail("Scan timed out."), 30000);

		function fail(message: string) {
			clearTimeout(timer);
			worker?.terminate();
			worker = undefined;
			reject(Error(message));
		}

		worker.onerror = () => fail("Local worker failed to start.");
		worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
			if ("stage" in data) {
				status(data.stage + "…");
				return;
			}
			if ("error" in data) {
				fail(data.error);
				return;
			}
			clearTimeout(timer);
			resolve(data);
		};
		worker.postMessage(request);
	});
}

/** Count visible technologies separately from implementation observations.
 * Skipped scripts include both failed entries and overflow that never reached
 * the worker. Only successfully analyzed entries contribute to the byte total. */
function summarize(
	{ findings, scripts, acquisition, analysis }: ScanResult,
	overflow: number,
	discovery: number,
	total: number,
) {
	const rows = popupRows(findings);
	const scanned = scripts.filter((s) => !s.error);
	const missed = scripts.length - scanned.length + overflow;
	const observations = rows.filter(({ finding: f }) => f.kind === "implementation");
	const count = rows.length - observations.length;
	const title = count
		? count + (count === 1 ? " technology" : " technologies")
		: observations.length
			? "No stack matches"
			: scanned.length
				? "No matches"
				: missed
					? "No readable scripts"
					: "No scripts found";
	return {
		title,
		rows: rows.filter(({ finding }) => finding.kind !== "implementation"),
		observations,
		scripts,
		missed,
		overflow,
		scanned: scanned.length,
		size: scanned.reduce((sum, script) => sum + script.bytes, 0),
		total,
		acquisition: discovery + acquisition,
		analysis,
	};
}

/**
 * Scan the active tab once. Request optional access while the click is still
 * active, then collect the document after any reload. Discovery time includes
 * the permission prompt and navigation, which can dominate a reload scan.
 */
export async function scan(deep: boolean, hostChanged: Notify, status: Notify) {
	const start = performance.now();
	if (deep && !(await chrome.permissions.request({ permissions: ["webRequest"] })))
		throw Error("Header access declined. Rescan still works.");

	const [tab] = await chrome.tabs.query({
		active: true,
		currentWindow: true,
	});
	if (!tab?.id || !tab.url || !/^https?:/.test(tab.url))
		throw Error("Open an HTTP or HTTPS page to scan.");
	hostChanged(new URL(tab.url).host);

	const interrupted = !deep && !tab.incognito && takeInterruption(tab.id);
	const finish = deep && !tab.incognito ? beginReload(tab.id) : undefined;
	try {
		const report = await inspectTab({ id: tab.id, url: tab.url }, deep, hostChanged, status, start);
		return { ...report, interrupted };
	} finally {
		finish?.();
	}
}

async function inspectTab(
	tab: { id: number; url: string },
	deep: boolean,
	hostChanged: Notify,
	status: Notify,
	start: number,
) {
	let headers;
	if (deep) {
		status("Reloading to check response headers…");
		headers = await reloadSignals(tab, plan);
	}

	const [frame] = await chrome.scripting
		.executeScript({
			target: { tabId: tab.id },
			func: discover,
			args: [plan],
		})
		.catch(() => {
			throw Error("This page does not allow script inspection.");
		});
	const { host, scripts, overflow, page, coverage } = frame.result;

	// Avoid merging headers into a different URL if navigation raced discovery.
	if (deep) {
		const current = await chrome.tabs.get(tab.id);
		if (current.url !== tab.url || current.status !== "complete")
			throw Error("Page changed during reload. Try again.");
		Object.assign(page, headers);
	}

	// Bind the page-world probe to the document we inspected, even if the tab navigates.
	const [probe] = await chrome.scripting
		.executeScript({
			target: { tabId: tab.id, documentIds: [frame.documentId] },
			world: "MAIN",
			func: runtime,
			args: [plan.runtime ?? []],
		})
		.catch(() => []);
	// The page world is untrusted. Accept only requested boolean signals.
	for (const { key } of plan.runtime ?? []) if (probe?.result?.[key] === true) page[key] = true;

	hostChanged(host);
	status("Collecting " + scripts.length + " scripts…");
	const discovery = performance.now() - start;
	const report = await analyze({ scripts, page }, status);
	const result = summarize(report, overflow, discovery, performance.now() - start);
	if (result.missed) result.title += " · " + result.missed + " skipped";
	if (deep) result.title += " · Document response headers checked";
	if (coverage?.css?.unreadable || coverage?.css?.truncated)
		result.title += " · Partial stylesheet coverage";
	if (!probe?.result) result.title += " · Runtime checks unavailable";
	return result;
}

// This checks the grant only. Observers exist solely during an explicit reload.
export async function headerAccess(remove = false) {
	const grant = { permissions: ["webRequest"] };
	if (remove) await chrome.permissions.remove(grant);
	return chrome.permissions.contains(grant);
}
