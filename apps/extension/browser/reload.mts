import { sitePattern } from "./firefox/permission-cleanup.mts";
import type { Browser, WxtBrowser } from "wxt/browser";
import type { Plan } from "../../../packages/technologies/types.mts";
import { responseSignals } from "@fox-dive/browser/headers";

declare const chrome: WxtBrowser;
declare const __FOX_FIREFOX__: boolean;

// Popup lifetime only. Capture a single same-URL main-frame GET and wait for
// the tab to finish loading before probing its new document.
export async function reloadSignals(
	tab: { id: number; url: string },
	plan: Plan,
	api = chrome,
	signal?: AbortSignal,
) {
	// Firefox needs a host grant for webRequest even when activeTab permits discovery.
	// Fail before navigating. Chrome can observe the main frame with activeTab alone.
	if (
		(typeof __FOX_FIREFOX__ === "undefined" || __FOX_FIREFOX__) &&
		api.runtime &&
		"getBrowserInfo" in api.runtime
	) {
		const origin = sitePattern(tab.url);
		if (!(await api.permissions.contains({ origins: [origin] })))
			throw Error("Firefox needs site access to check headers. The tab was not reloaded.");
	}
	signal?.throwIfAborted();
	return new Promise<Record<string, boolean>>((resolve, reject) => {
		const { webRequest, tabs } = api;
		const filter: Browser.webRequest.RequestFilter = {
			urls: ["http://*/*", "https://*/*"],
			types: ["main_frame"],
			tabId: tab.id,
		};
		const expected = tab.url.split("#")[0];
		let request: string | undefined,
			signals: Record<string, boolean> | undefined,
			loaded = false,
			earlyCompletion = false;

		// Tab completion and response headers can arrive in either order.
		const timeout = setTimeout(() => finish(Error("Reload timed out.")), 20000);

		const abort = () => finish(signal?.reason);
		signal?.addEventListener("abort", abort);
		function finish(error?: Error) {
			signal?.removeEventListener("abort", abort);
			clearTimeout(timeout);
			webRequest.onBeforeRequest.removeListener(begin);
			webRequest.onCompleted.removeListener(complete);
			webRequest.onErrorOccurred.removeListener(failed);
			tabs.onUpdated.removeListener(update);
			if (error) reject(error);
			else if (signals) resolve(signals);
		}

		function begin(event: Browser.webRequest.OnBeforeRequestDetails): undefined {
			if (request !== undefined || event.method !== "GET" || event.url.split("#")[0] !== expected) {
				finish(Error("Navigation changed."));
				return;
			}
			request = event.requestId;
		}

		function failed(event: Browser.webRequest.OnErrorOccurredDetails) {
			if (event.requestId === request) finish(Error("Navigation failed."));
		}

		function complete(event: Browser.webRequest.OnCompletedDetails) {
			if (event.requestId !== request) return;
			if (
				event.url.split("#")[0] !== expected ||
				!event.responseHeaders ||
				event.statusCode < 200 ||
				event.statusCode >= 300
			)
				return finish(Error("Document headers unavailable."));
			signals = responseSignals(plan, event.responseHeaders);
			if (loaded) return finish();

			// On Firefox a fast tab can finish loading before even onBeforeRequest
			// arrives. Recheck only after validating the response for this request.
			if (!earlyCompletion) return;
			tabs.get(tab.id).then(
				(current: Browser.tabs.Tab) => {
					if (current.status === "complete") update(tab.id, { status: "complete" }, current);
				},
				() => finish(Error("Unable to read the reloaded tab.")),
			);
		}

		function update(id: number, change: { status?: string }, current: Browser.tabs.Tab) {
			if (id !== tab.id || change.status !== "complete") return;
			if (request === undefined) {
				earlyCompletion = true;
				return;
			}
			if (current.url?.split("#")[0] !== expected) return finish(Error("Navigation changed."));
			loaded = true;
			if (signals) finish();
		}

		try {
			webRequest.onBeforeRequest.addListener(begin, filter);
			webRequest.onCompleted.addListener(complete, filter, ["responseHeaders"]);
			webRequest.onErrorOccurred.addListener(failed, filter);
			tabs.onUpdated.addListener(update);
			tabs.reload(tab.id).catch(() => finish(Error("Unable to reload this tab.")));
		} catch {
			finish(Error("Unable to observe this reload."));
		}
	});
}

// A page dialog can destroy the entire popup before the reload promise settles.
// Keep at most one retry hint. Never persist the URL, headers or scan results.
// Only the tab that started the reload may consume a recent hint.
const key = "pendingReload";
const retryWindowMs = 120_000;
export function takeInterruption(tabId: number) {
	try {
		const value = localStorage.getItem(key);
		if (!value) return false;
		const [id, until] = value.split("/");
		const remaining = Number(until) - Date.now();
		const recent = remaining > 0 && remaining <= retryWindowMs;
		if (!recent || id === String(tabId)) localStorage.removeItem(key);
		return recent && id === String(tabId);
	} catch {
		return false;
	}
}

export function beginReload(tabId: number) {
	const value = tabId + "/" + (Date.now() + retryWindowMs);
	try {
		localStorage.setItem(key, value);
	} catch {
		// Storage may be blocked. The scan must still run.
		return () => {};
	}
	return () => {
		try {
			if (localStorage.getItem(key) === value) localStorage.removeItem(key);
		} catch {
			// A storage failure must never replace a scan result.
		}
	};
}
