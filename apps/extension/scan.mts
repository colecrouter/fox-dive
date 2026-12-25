import type { ScanRequest, ScanResult, WorkerReply } from "./messages.mts";
import { reloadSignals, beginReload, takeInterruption } from "./reload.mts";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
import { popupRows } from "./results.mts";
import { plan } from "@fox-dive/technologies";

declare const chrome: typeof import("wxt/browser").browser;
type Notify = (message: string) => void;
type Preview = (rows: ReturnType<typeof popupRows>) => void;
type Events = { host: Notify; status: Notify; document: Notify; preview: Preview };
let worker: Worker | undefined;

// The popup runs one scan at a time. Each request replaces the worker's
// handlers. Keep the warm worker on success and discard it on timeout or error.
function analyze(request: ScanRequest, { status, preview }: Events) {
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
			if ("preview" in data) {
				preview(popupRows(data.preview).filter(({ finding }) => finding.kind !== "implementation"));
				return;
			}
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

/** Discovery time includes navigation only when the user requests a reload. */
export async function scan(deep: boolean, events: Events) {
	const start = performance.now();
	const [tab] = await chrome.tabs.query({
		active: true,
		currentWindow: true,
	});
	if (!tab?.id || !tab.url || !/^https?:/.test(tab.url))
		throw Error("Open an HTTP or HTTPS page to scan.");
	events.host(new URL(tab.url).host);

	const finish = deep && !tab.incognito ? beginReload(tab.id) : undefined;
	try {
		const report = await inspectTab({ id: tab.id, url: tab.url }, deep, events, start);
		// Closing a slow recovery scan must not consume the one-time retry hint.
		const interrupted = !deep && !tab.incognito && takeInterruption(tab.id);
		return { ...report, interrupted };
	} finally {
		finish?.();
	}
}

async function inspectTab(
	tab: { id: number; url: string },
	deep: boolean,
	events: Events,
	start: number,
) {
	let headers;
	if (deep) {
		events.status("Reloading to check response headers…");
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
	// Firefox may resolve an injection with a per-frame error instead of rejecting.
	if (!frame?.result)
		throw Error("Could not inspect this page. Try Rescan after it finishes loading.");
	const { host, scripts, overflow, page, coverage } = frame.result;
	events.document(frame.documentId);
	events.host(host);

	// Avoid merging headers into a different URL if navigation raced discovery.
	if (deep) {
		const current = await chrome.tabs.get(tab.id);
		if (current.url !== tab.url || current.status !== "complete")
			throw Error("Page changed during reload. Try again.");
		Object.assign(page, headers);
	}

	// Bind the page-world probe to the document we inspected, even if the tab navigates.
	const [probe] = frame.documentId
		? await chrome.scripting
				.executeScript({
					target: { tabId: tab.id, documentIds: [frame.documentId] },
					world: "MAIN",
					func: runtime,
					args: [plan.runtime ?? []],
				})
				.catch(() => [])
		: [];
	// The page world is untrusted. Accept only requested boolean signals.
	for (const { key } of plan.runtime ?? []) if (probe?.result?.[key] === true) page[key] = true;

	events.status("Collecting " + scripts.length + " scripts…");
	const discovery = performance.now() - start;
	const report = await analyze({ scripts, page }, events);
	const result = summarize(report, overflow, discovery, performance.now() - start);
	if (result.missed) result.title += " · " + result.missed + " skipped";
	if (deep) result.title += " · Document response headers checked";
	if (coverage?.css?.unreadable || coverage?.css?.truncated)
		result.title += " · Partial stylesheet coverage";
	if (!probe?.result) result.title += " · Runtime checks unavailable";
	return { ...result, documentId: frame.documentId };
}
