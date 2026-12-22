import { technologyIcon } from "./icons.mts";
import { reloadSignals } from "./reload.mjs";
import { runtime } from "@fox-dive/browser/runtime";
import { discover } from "@fox-dive/browser/discover";
const el = (id) => document.getElementById(id);
const node = (tag, text, cls = "") => {
	const n = document.createElement(tag);
	n.textContent = text;
	n.className = cls;
	return n;
};
const ms = (n) => Math.round(n) + " ms";
const bytes = (n) =>
	n < 1000 ? n + " B" : n < 1e6 ? (n / 1e3).toFixed(1) + " kB" : (n / 1e6).toFixed(1) + " MB";
import { popupRows } from "./results.mjs";
import { plan } from "@fox-dive/technologies";
let worker;
function analyze(scripts, page) {
	return new Promise((resolve, reject) => {
		worker ??= new Worker("worker.mjs", { type: "module" });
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
				el("status").textContent = data.stage + "…";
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
function render({ findings, scripts, acquisition, analysis }, overflow, discovery, total) {
	const rows = popupRows(findings);
	const scanned = scripts.filter((s) => !s.error);
	const missed = scripts.length - scanned.length + overflow;
	const observations = rows.filter(({ finding: f }) => f.kind === "implementation");
	const count = rows.length - observations.length;
	el("implementation").hidden = !observations.length;
	el("implementation").open = false;
	el("implementationCount").textContent = "Implementation details (" + observations.length + ")";
	el("observations").replaceChildren();
	el("status").textContent = count
		? count + (count === 1 ? " technology" : " technologies")
		: observations.length
			? "No stack matches"
			: scanned.length
				? "No matches"
				: missed
					? "No readable scripts"
					: "No scripts found";
	el("metrics").replaceChildren(
		...[
			["Total", total],
			["Acquisition", discovery + acquisition],
			["Analysis", analysis],
		].map(([label, n]) => {
			const box = node("div", label);
			box.append(node("b", ms(n)));
			return box;
		}),
	);
	el("results").replaceChildren();

	for (const row of rows) {
		const { finding: f, info, name, confidence } = row;
		const detail = node("details", ""),
			summary = node("summary", name);
		summary.prepend(technologyIcon(row, __TECHNOLOGY_ICONS__[f.id]));
		summary.append(node("span", confidence, "tag " + confidence.toLowerCase()));
		detail.append(
			summary,
			...f.why.map((line) => node("p", line)),
			...f.files.map((i) => node("div", "#" + (i + 1) + " " + scripts[i].label, "source")),
		);
		if (info?.website) {
			const link = node("a", "Official site ↗");
			link.href = info.website;
			link.target = "_blank";
			link.rel = "noopener noreferrer";
			const line = node("p", info.description ? info.description + " " : "");
			line.append(link);
			detail.append(line);
		}
		el(f.kind === "implementation" ? "observations" : "results").append(detail);
	}
	el("note").textContent =
		(missed ? missed + " skipped. " : "") +
		(rows.length
			? "Page and code matches don’t establish active use or an exact version."
			: "No recognizable page or script evidence. Unreadable scripts may hide matches.");
	el("count").textContent =
		scanned.length +
		" of " +
		(scripts.length + overflow) +
		" scripts analyzed · " +
		bytes(scanned.reduce((s, x) => s + x.bytes, 0));
	el("files").replaceChildren(
		...scripts.map((s, i) => {
			const row = node("div", "", "file");
			row.append(
				node("span", "#" + (i + 1) + " " + s.label),
				node("span", s.error || bytes(s.bytes), s.error ? "error" : ""),
			);
			return row;
		}),
	);
	if (overflow) el("files").append(node("p", overflow + " beyond the 300-script limit."));
	el("coverage").open = false;
	if (missed) el("status").textContent += " · " + missed + " skipped";
	el("content").scrollTop = 0;
	el("content").hidden = false;
}
async function scan(deep = false) {
	const start = performance.now();
	el("deep").disabled = el("again").disabled = true;
	el("content").hidden = true;
	el("host").textContent = "Current tab";
	el("status").textContent = "Reading this tab…";
	try {
		if (deep && !(await chrome.permissions.request({ permissions: ["webRequest"] })))
			throw Error("Header access declined. Rescan still works.");
		const [tab] = await chrome.tabs.query({
			active: true,
			currentWindow: true,
		});
		if (!tab?.id || !/^https?:/.test(tab.url ?? ""))
			throw Error("Open an HTTP or HTTPS page to scan.");
		el("host").textContent = new URL(tab.url).host;
		let headers;
		if (deep) {
			el("status").textContent = "Reloading to check response headers…";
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
		el("host").textContent = host;
		el("status").textContent = "Collecting " + scripts.length + " scripts…";
		const discovery = performance.now() - start;
		const report = await analyze(scripts, page);
		render(report, overflow, discovery, performance.now() - start);
		if (deep) el("status").textContent += " · Document response headers checked";
		if (coverage?.css?.unreadable || coverage?.css?.truncated)
			el("status").textContent += " · Partial stylesheet coverage";
		if (!probe?.result) el("status").textContent += " · Runtime checks unavailable";
	} catch (e) {
		el("status").textContent = e.message;
	} finally {
		el("deep").disabled = el("again").disabled = false;
	}
}
el("again").onclick = () => scan();
el("deep").onclick = () => scan(true);
scan();
