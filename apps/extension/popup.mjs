import { runtime } from "../../packages/browser/runtime.mjs";
import { discover } from "../../packages/browser/discover.mjs";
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
import { technologies, plan } from "../../packages/technologies/index.mjs";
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
	const scanned = scripts.filter((s) => !s.error);
	const missed = scripts.length - scanned.length + overflow;
	const observations = findings.filter((f) => f.kind === "implementation");
	const count = findings.length - observations.length;
	el("implementation").hidden = !observations.length;
	el("implementation").open = false;
	el("implementationCount").textContent = "Implementation details (" + observations.length + ")";
	el("observations").replaceChildren();
	el("status").textContent = count
		? count + (count === 1 ? " finding" : " findings")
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
	for (const f of findings) {
		const info = Object.hasOwn(technologies, f.name) ? technologies[f.name] : {};
		const detail = node("details", ""),
			summary = node("summary", info.label ?? f.name);
		summary.append(node("span", f.level, "tag " + f.level.split(" ")[0].toLowerCase()));
		detail.append(
			summary,
			...f.why.map((line) => node("p", line)),
			...f.files.map((i) => node("div", "#" + (i + 1) + " " + scripts[i].label, "source")),
		);
		if (info.website) {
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
		(findings.length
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
	el("coverage").open = !!missed && !scanned.length;
	el("content").hidden = false;
}
async function scan() {
	const start = performance.now();
	el("again").disabled = true;
	el("content").hidden = true;
	el("status").textContent = "Reading this tab…";
	try {
		const [tab] = await chrome.tabs.query({
			active: true,
			currentWindow: true,
		});
		if (!tab?.id || !/^https?:/.test(tab.url ?? ""))
			throw Error("Open an HTTP or HTTPS page to scan.");
		const [frame] = await chrome.scripting
			.executeScript({
				target: { tabId: tab.id },
				func: discover,
				args: [plan],
			})
			.catch(() => {
				throw Error("This page does not allow script inspection.");
			});
		const { host, scripts, overflow, page } = frame.result;
		const [probe] = await chrome.scripting
			.executeScript({
				target: { tabId: tab.id, documentIds: [frame.documentId] },
				world: "MAIN",
				func: runtime,
			})
			.catch(() => []);
		for (const key of [
			"reactMount",
			"vueMount",
			"angularContext",
			"shopifyGlobal",
			"jqueryGlobal",
			"solidBootstrap",
			"solidDelegation",
			"solidHandler",
		])
			if (probe?.result?.[key] === true) page[key] = true;
		el("host").textContent = host;
		el("status").textContent = "Collecting " + scripts.length + " scripts…";
		const discovery = performance.now() - start;
		const report = await analyze(scripts, page);
		render(report, overflow, discovery, performance.now() - start);
		if (!probe?.result) el("status").textContent += " · Runtime checks unavailable";
	} catch (e) {
		el("status").textContent = e.message;
	} finally {
		el("again").disabled = false;
	}
}
el("again").onclick = scan;
scan();
