import { reloadSignals } from "./reload.mjs";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
import { popupRows } from "./results.mjs";
import { plan } from "@fox-dive/technologies";
let worker;
function analyze(scripts, page, status) {
	return new Promise((resolve, reject) => {
		worker ??= new Worker("worker.js", { type: "module" });
		const timer = setTimeout(() => fail("Scan timed out."), 30000);
		function fail(message) {
			clearTimeout(timer);
			worker.terminate();
			worker = null;
			reject(Error(message));
		}
		worker.onerror = () => fail("Local worker failed to start.");
		worker.onmessage = ({ data }) => {
			if (data.stage) {
				status(data.stage + "…");
				return;
			}
			if (data.error) {
				fail(data.error);
				return;
			}
			clearTimeout(timer);
			resolve(data);
		};
		worker.postMessage({ scripts, page });
	});
}
function summarize({ findings, scripts, acquisition, analysis }, overflow, discovery, total) {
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

export async function scan(deep, hostChanged, status) {
	const start = performance.now();
	if (deep && !(await chrome.permissions.request({ permissions: ["webRequest"] })))
		throw Error("Header access declined. Rescan still works.");
	const [tab] = await chrome.tabs.query({
		active: true,
		currentWindow: true,
	});
	if (!tab?.id || !/^https?:/.test(tab.url ?? ""))
		throw Error("Open an HTTP or HTTPS page to scan.");
	hostChanged(new URL(tab.url).host);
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
	if (deep) {
		const current = await chrome.tabs.get(tab.id);
		if (current.url !== tab.url || current.status !== "complete")
			throw Error("Page changed during reload. Try again.");
		Object.assign(page, headers);
	}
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
	const report = await analyze(scripts, page, status);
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
