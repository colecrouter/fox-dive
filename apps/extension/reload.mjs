import { responseSignals } from "@fox-dive/browser/headers";

// Popup lifetime only. Capture a single same-URL main-frame GET and wait for
// the tab to finish loading before probing its new document.
export function reloadSignals(tab, plan, api = chrome) {
	return new Promise((resolve, reject) => {
		const { webRequest, tabs } = api;
		const filter = { urls: ["http://*/*", "https://*/*"], types: ["main_frame"], tabId: tab.id };
		const expected = tab.url.split("#")[0];
		let request,
			signals,
			loaded = false;
		const timeout = setTimeout(
			() => finish(Error("Reload timed out. Use Rescan for a normal scan.")),
			20000,
		);
		function finish(error) {
			clearTimeout(timeout);
			webRequest.onBeforeRequest.removeListener(begin);
			webRequest.onCompleted.removeListener(complete);
			webRequest.onErrorOccurred.removeListener(failed);
			tabs.onUpdated.removeListener(update);
			if (error) reject(error);
			else resolve(signals);
		}
		function begin(event) {
			if (request !== undefined || event.method !== "GET" || event.url.split("#")[0] !== expected)
				return finish(Error("Navigation changed. Use Rescan on the new page."));
			request = event.requestId;
		}
		function failed(event) {
			if (event.requestId === request) finish(Error("Navigation failed."));
		}
		function complete(event) {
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
		function update(id, change, current) {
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
