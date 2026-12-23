import type { Browser } from "wxt/browser";
import type { Plan } from "../../packages/technologies/types.mts";
import { responseSignals } from "@fox-dive/browser/headers";

declare const chrome: typeof import("wxt/browser").browser;

// Popup lifetime only. Capture a single same-URL main-frame GET and wait for
// the tab to finish loading before probing its new document.
export function reloadSignals(tab: { id: number; url: string }, plan: Plan, api = chrome) {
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
			loaded = false;

		// Tab completion and response headers can arrive in either order.
		const timeout = setTimeout(
			() => finish(Error("Reload timed out. Use Rescan for a normal scan.")),
			20000,
		);

		function finish(error?: Error) {
			clearTimeout(timeout);
			webRequest.onBeforeRequest.removeListener(begin);
			webRequest.onCompleted.removeListener(complete);
			webRequest.onErrorOccurred.removeListener(failed);
			tabs.onUpdated.removeListener(update);
			if (error) reject(error);
			else if (signals) resolve(signals);
		}

		function begin(event: Browser.webRequest.OnBeforeRequestDetails) {
			if (request !== undefined || event.method !== "GET" || event.url.split("#")[0] !== expected)
				return finish(Error("Navigation changed. Use Rescan on the new page."));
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
				return finish(Error("Document headers unavailable. Use Rescan for a normal scan."));
			signals = responseSignals(plan, event.responseHeaders);
			if (loaded) finish();
		}

		function update(id: number, change: { status?: string }, current: Browser.tabs.Tab) {
			if (id !== tab.id || request === undefined || change.status !== "complete") return;
			if (current.url?.split("#")[0] !== expected)
				return finish(Error("Navigation changed. Use Rescan on the new page."));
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
