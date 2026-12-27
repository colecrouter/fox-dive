import type { Browser } from "wxt/browser";
import { ReloadRefused } from "../browser/firefox/permissions.mts";
import { scan, type ScanReport as Report } from "../scan/scan.mts";
import { accessHint, panelTarget } from "../browser/side-panel.mts";
import type { ResultRow as Row } from "./results.mts";

declare const __FOX_FIREFOX__: boolean;
declare const __FOX_SIDEBAR__: boolean;

export function createScanSession(sidebar: boolean) {
	let host = $state("Current tab");
	let watch: AbortController | undefined;
	let request: AbortController | undefined;
	let auto = $state(false);
	let automatic = $state(false);
	let captured = $state("");
	let status = $state(sidebar ? "Scan when you’re ready." : "Reading this tab…");
	let answer = $state.raw<(allow: boolean) => void>();
	let cleanupWarning = $state(false);
	let reopen = $state(false);
	let busy = $state(!sidebar);
	let report = $state.raw<Report>();
	let preview = $state.raw<Row[]>([]);
	// The checkbox is a panel preference. Ending a page's scan must not
	// undo it, even when Chrome withdraws access on an origin change.
	function clearPanel(state: "idle" | "waiting" | "access" = "idle") {
		const waiting = state === "waiting";
		request?.abort();
		if (state === "idle") watch?.abort();
		if (!waiting) host = "Current tab";
		report = undefined;
		preview = [];
		automatic = waiting;
		busy = waiting;
		status =
			state === "access"
				? accessHint
				: waiting
					? "Waiting for the page to settle…"
					: "Page changed. Scan this tab for fresh results.";
	}

	function setAuto(enabled: boolean) {
		auto = enabled;
		if (enabled && !report && !busy) void run(false, undefined, true);
		if (!enabled && (automatic || (!report && !busy))) clearPanel();
	}

	async function run(deep = false, tab?: Browser.tabs.Tab, autoStart = false) {
		if (sidebar) {
			request?.abort();
			request = new AbortController();
			automatic = autoStart || !!tab;
		}
		const signal = request?.signal;
		busy = true;
		const previous = __FOX_FIREFOX__ && deep ? report : undefined;
		if (deep || !report?.rows.length) report = undefined;
		preview = [];
		status = "Reading this tab…";
		try {
			if (__FOX_SIDEBAR__ && signal && !tab) {
				watch?.abort();
				watch = new AbortController();
				tab = await panelTarget(watch.signal, {
					enabled: () => auto,
					clear: () => clearPanel(),
					wait: () => clearPanel("waiting"),
					pause: () => clearPanel("access"),
					rescan: (next) => void run(false, next),
				});
			}
			const target = signal && tab ? { signal, tab } : undefined;
			const next = await scan(
				deep,
				{
					reopen: () => (reopen = true),
					warn: (failed) => (cleanupWarning = failed),
					confirm: (callback) => (answer = callback),
					host: (value) => {
						host = value;
					},
					status: (value) => (status = value),
					document: (id) => {
						if (!id || report?.documentId !== id) report = undefined;
					},
					preview: (value) => {
						if (!report) preview = value;
					},
				},
				target,
			);
			if (signal?.aborted) return;
			if (sidebar) captured = new Date().toLocaleTimeString();
			report = next;
			status = report.title;
		} catch (error) {
			if (signal?.aborted) return;
			// Keep listening after denied access so the hint clears on tab change.
			report = __FOX_FIREFOX__ && error instanceof ReloadRefused ? previous : undefined;
			status = error instanceof Error ? error.message : String(error);
		} finally {
			if (!signal?.aborted) {
				preview = [];
				busy = false;
				automatic = false;
			}
		}
	}
	function start() {
		if (sidebar) {
			const hide = () => {
				if (document.hidden) clearPanel();
			};
			document.addEventListener("visibilitychange", hide);
			return () => {
				document.removeEventListener("visibilitychange", hide);
				watch?.abort();
				request?.abort();
			};
		}
		void run();
	}
	return {
		start,
		run,
		setAuto,
		get host() {
			return host;
		},
		get auto() {
			return auto;
		},
		get captured() {
			return captured;
		},
		get status() {
			return status;
		},
		get answer() {
			return answer;
		},
		get cleanupWarning() {
			return cleanupWarning;
		},
		get reopen() {
			return reopen;
		},
		get busy() {
			return busy;
		},
		get report() {
			return report;
		},
		get preview() {
			return preview;
		},
	};
}
