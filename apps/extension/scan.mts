import type { WxtBrowser } from "wxt/browser";
import { firefoxHeaders, ReloadRefused, type ConfirmAccess } from "./firefox.mts";
import type { ScanRequest, ScanResult, WorkerReply } from "./messages.mts";
import { reloadSignals, beginReload, takeInterruption } from "./reload.mts";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
import { popupRows } from "./results.mts";
import { plan } from "@fox-dive/technologies";

declare const chrome: WxtBrowser;
declare const __FOX_FIREFOX__: boolean;
type Notify = (message: string) => void;
type Preview = (rows: ReturnType<typeof popupRows>) => void;
type Events = {
	confirm: ConfirmAccess;
	reopen: () => void;
	warn: (failed: boolean) => void;
	host: Notify;
	status: Notify;
	document: Notify;
	preview: Preview;
};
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

	const target = { id: tab.id, url: tab.url };
	let finish: (() => void) | undefined;
	const capture = async (signal?: AbortSignal) => {
		let headers;
		if (deep) {
			if (!tab.incognito) finish = beginReload(target.id);
			events.status("Reloading to check response headers…");
			headers = await reloadSignals(target, plan, chrome, signal);
			signal?.throwIfAborted();
		}
		return inspectTab(target, headers, events, signal);
	};
	try {
		const firefoxReload = typeof __FOX_FIREFOX__ !== "undefined" && __FOX_FIREFOX__ && deep;
		if (firefoxReload && tab.incognito)
			throw new ReloadRefused("Reload scans are unavailable in Firefox private windows.");
		// Firefox loses script injection access on revocation. Finish both probes
		// first, then drop the grant before the worker fetches external scripts.
		const { scripts, page, overflow, coverage, documentId, probed } = firefoxReload
			? await firefoxHeaders(
					target,
					(answer) => {
						if (answer)
							events.status(
								"Allow access to this site for one reload? Fox Dive removes it after inspecting the page.",
							);
						events.confirm(answer);
						if (!answer) events.status("Checking site access…");
					},
					capture,
					events.reopen,
					events.warn,
				)
			: await capture();
		events.status("Collecting " + scripts.length + " scripts…");
		const discovery = performance.now() - start;
		const analysis = await analyze({ scripts, page }, events);
		const result = summarize(analysis, overflow, discovery, performance.now() - start);
		if (result.missed) result.title += " · " + result.missed + " skipped";
		if (deep) result.title += " · Document response headers checked";
		if (coverage?.css?.unreadable || coverage?.css?.truncated)
			result.title += " · Partial stylesheet coverage";
		if (!probed) result.title += " · Runtime checks unavailable";
		const report = { ...result, documentId };
		// Closing a slow recovery scan must not consume the one-time retry hint.
		const interrupted = !deep && !tab.incognito && takeInterruption(tab.id);
		return { ...report, interrupted };
	} finally {
		finish?.();
	}
}

async function inspectTab(
	tab: { id: number; url: string },
	headers: Record<string, boolean> | undefined,
	events: Events,
	signal?: AbortSignal,
) {
	const deep = !!headers;
	const [frame] = await chrome.scripting
		.executeScript({
			target: { tabId: tab.id },
			func: discover,
			args: [plan],
		})
		.catch(() => {
			throw Error("This page does not allow script inspection.");
		});
	signal?.throwIfAborted();
	// Firefox may resolve an injection with a per-frame error instead of rejecting.
	if (!frame?.result) throw Error("Could not inspect this page. Wait for it to finish loading.");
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
	signal?.throwIfAborted();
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

	return {
		scripts,
		page,
		overflow,
		coverage,
		documentId: frame.documentId,
		probed: !!probe?.result,
	};
}
