import type { WxtBrowser } from "wxt/browser";
import { sitePattern, type CleanupReply } from "./permission-cleanup.mts";

declare const browser: WxtBrowser;
export class ReloadRefused extends Error {}
export type ConfirmAccess = (answer?: (allow: boolean) => void) => void;

/** Keep the port open through page inspection. A disappearing popup
 * cannot run a finally block, so the other end handles disconnect too. */
export async function firefoxHeaders<T>(
	tab: { id: number; url: string },
	confirm: ConfirmAccess,
	capture: (signal: AbortSignal) => Promise<T>,
	reopen: () => void,
	warn: (failed: boolean) => void,
) {
	const origin = sitePattern(tab.url);
	const port = browser.runtime.connect({ name: "fox-dive-reload" });
	let interrupt: (error: Error) => void;
	const disconnected = new Promise<never>((_, reject) => {
		interrupt = reject;
	});
	const controller = new AbortController();
	function interrupted() {
		const reason = Error("Site access interrupted. Try again.");
		controller.abort(reason);
		interrupt(reason);
	}
	port.onDisconnect.addListener(interrupted);
	// A silent port alone does not keep a Firefox event page alive at either prompt.
	const heartbeat = setInterval(() => {
		if (!controller.signal.aborted)
			try {
				port.postMessage("keepalive");
			} catch {
				interrupted();
			}
	}, 15000);
	function send(message: string) {
		return new Promise<Extract<CleanupReply, string>>((resolve, reject) => {
			function receive(reply: CleanupReply) {
				port.onMessage.removeListener(receive);
				if (typeof reply === "string") resolve(reply);
				else reject(new ReloadRefused(reply.error));
			}
			port.onMessage.addListener(receive);
			port.postMessage(message);
		});
	}
	try {
		const state = await Promise.race([send(origin), disconnected]);
		try {
			if (state === "prompt") {
				const permission = new Promise<boolean>((resolve, reject) => {
					// Firefox requires this call directly inside a trusted button event.
					confirm((allow) => {
						confirm();
						if (allow) {
							try {
								port.postMessage("requesting");
								browser.permissions.request({ origins: [origin] }).then(resolve, reject);
							} catch (error) {
								reject(error);
							}
						} else resolve(false);
					});
				});
				if (!(await Promise.race([permission, disconnected])))
					throw new ReloadRefused("Site access declined. The tab was not reloaded.");
			}
			const current = await Promise.race([browser.tabs.get(tab.id), disconnected]);
			if (!current.active || current.url !== tab.url) throw Error("Tab changed. Try again.");
			return await Promise.race([capture(controller.signal), disconnected]);
		} finally {
			confirm();
			if (state === "prompt") {
				// Cleanup failure must not replace either the page result or its original error.
				if (controller.signal.aborted) warn(true);
				else
					await Promise.race([send("release"), disconnected]).then(
						() => warn(false),
						() => warn(true),
					);
				// Revoking the site can also clear activeTab until the next toolbar click.
				const tabAfter = await browser.tabs.get(tab.id).catch(() => undefined);
				if (!tabAfter?.url) reopen();
			}
		}
	} finally {
		clearInterval(heartbeat);
		if (!controller.signal.aborted) port.disconnect();
	}
}
