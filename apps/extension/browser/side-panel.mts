import type { Browser, WxtBrowser } from "wxt/browser";

declare const chrome: WxtBrowser;
const settleMs = 450;
export const accessHint =
	"Auto-rescan paused. Open Fox Dive from the toolbar on this page to resume.";

export async function openSidebar() {
	const { id } = await chrome.windows.getCurrent();
	if (id === undefined) throw Error("No browser window.");
	await chrome.sidePanel.open({ windowId: id });
}

// The toolbar action can restore activeTab access after navigation. Share
// only the tab ID. A closed panel has no receiver, which is expected.
export function notifyPanel(tabId: number) {
	void chrome.runtime.sendMessage({ panelGrant: tabId }).catch(() => {});
}

// Chromium reports loading even for an in-page anchor. Keep hash-router
// paths in the route identity, including transitions into and out of them.
export function routeKey(url: string) {
	const hash = url.indexOf("#");
	return hash < 0 || /^#!?\//.test(url.slice(hash)) ? url : url.slice(0, hash);
}

type PanelEvents = {
	enabled: () => boolean;
	clear: () => void;
	wait: () => void;
	pause: () => void;
	rescan: (tab: Browser.tabs.Tab) => void;
};

// Stay bound to the selected tab. A new origin needs fresh activeTab access
// before the panel can resume, even when it is a sibling subdomain.
export async function panelTarget(signal: AbortSignal, events: PanelEvents) {
	const { id: windowId } = await chrome.windows.getCurrent();
	signal.throwIfAborted();
	if (windowId === undefined) throw Error("No browser window.");
	const tabs = chrome.tabs;
	let id: number | undefined;
	let origin: string | undefined;
	let url: string | undefined;
	let pending = false;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let revision = 0;

	const activated = (info: { windowId: number; tabId: number }) => {
		if (info.windowId === windowId && info.tabId !== id) events.clear();
	};
	const removed = (tabId: number) => {
		if (tabId === id) events.clear();
	};
	const replaced = (_added: number, previous: number) => removed(previous);

	function pause() {
		clearTimeout(timer);
		revision++;
		pending = false;
		url = origin = undefined;
		if (events.enabled()) events.pause();
		else events.clear();
	}

	function matches(tab: Browser.tabs.Tab) {
		return (
			tab.active &&
			tab.windowId === windowId &&
			!!origin &&
			!!tab.url &&
			new URL(tab.url).origin === origin
		);
	}

	// Re-read the pinned tab after the quiet period. Never fall back to the
	// currently active tab: it may have a separate grant from an earlier scan.
	async function refresh(tabId: number, expected: number) {
		const tab = await tabs.get(tabId).catch(() => undefined);
		if (signal.aborted || expected !== revision) return;
		if (!events.enabled() || !tab || !matches(tab) || tab.url !== url || tab.status !== "complete")
			return events.clear();
		pending = false;
		events.rescan(tab);
	}

	const updated = (
		tabId: number,
		change: { status?: string; url?: string },
		tab: Browser.tabs.Tab,
	) => {
		if (tabId !== id || signal.aborted) return;
		if (change.status === "loading" || change.url !== undefined) {
			if (!matches(tab)) return pause();
			const anchor =
				url && change.url && url !== change.url && routeKey(url) === routeKey(change.url);
			url = tab.url;
			if (anchor && !pending) return;
			if (!events.enabled()) return events.clear();
			events.wait();
			pending = true;
			clearTimeout(timer);
			revision++;
		}
		if (
			pending &&
			tab.status === "complete" &&
			(change.status === "complete" || change.url !== undefined)
		) {
			clearTimeout(timer);
			const expected = revision;
			timer = setTimeout(() => void refresh(tabId, expected), settleMs);
		}
	};

	// A message is only a prompt to recheck Chrome's grant. Ignore other
	// windows, superseded documents and tabs with no readable URL.
	function granted(message: unknown) {
		if (
			!id ||
			origin ||
			!events.enabled() ||
			!message ||
			typeof message !== "object" ||
			!("panelGrant" in message) ||
			message.panelGrant !== id
		)
			return;
		void resume(id, revision);
	}

	async function resume(tabId: number, expected: number) {
		const tab = await tabs.get(tabId).catch(() => undefined);
		if (
			signal.aborted ||
			expected !== revision ||
			!events.enabled() ||
			!tab?.active ||
			tab.windowId !== windowId ||
			!tab.url ||
			!/^https?:/.test(tab.url)
		)
			return;
		origin = new URL(tab.url).origin;
		updated(tabId, { url: tab.url }, tab);
	}

	chrome.runtime.onMessage.addListener(granted);
	tabs.onActivated.addListener(activated);
	tabs.onUpdated.addListener(updated);
	tabs.onRemoved.addListener(removed);
	tabs.onDetached.addListener(removed);
	tabs.onReplaced.addListener(replaced);
	signal.addEventListener(
		"abort",
		() => {
			clearTimeout(timer);
			chrome.runtime.onMessage.removeListener(granted);
			tabs.onActivated.removeListener(activated);
			tabs.onUpdated.removeListener(updated);
			tabs.onRemoved.removeListener(removed);
			tabs.onDetached.removeListener(removed);
			tabs.onReplaced.removeListener(replaced);
		},
		{ once: true },
	);

	const [tab] = await tabs.query({ active: true, windowId });
	signal.throwIfAborted();
	id = tab?.id;
	url = tab?.url;
	if (!id || !url)
		throw Error(
			events.enabled()
				? accessHint
				: "Open Fox Dive from the toolbar on this tab to grant access, then scan here.",
		);
	if (/^https?:/.test(url)) origin = new URL(url).origin;
	return tab;
}
