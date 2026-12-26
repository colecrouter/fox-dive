import type { BrowserContext, Page } from "playwright";
import assert from "node:assert/strict";

export async function toolbar(
	context: BrowserContext,
	page: Page,
	base: string,
	name = "Fox Dive",
	path = "popup.html",
) {
	const instance = context.browser();
	assert(instance, "Expected a Chromium browser for toolbar automation");
	const browser = await instance.newBrowserCDPSession();
	const tab = (
		await browser.send("Target.getTargets", { filter: [{ type: "tab" }] })
	).targetInfos.find((t) => t.type === "tab" && t.url.startsWith(base));
	assert(tab, "Could not find the test tab");
	const { targetId } = tab;
	const { extensions } = await browser.send("Extensions.getExtensions");
	const extension = extensions.find((e) => e.name === name);
	assert(extension, name + " was not loaded");
	const { id } = extension;

	// The sidebar is already open when a popup action launches it.
	async function open(existingPath?: string) {
		if (!existingPath) await browser.send("Extensions.triggerAction", { id, targetId });
		let popup;
		for (let i = 0; i < 50 && !popup; i++) {
			popup = (await browser.send("Target.getTargets")).targetInfos.find(
				(t) => t.url === "chrome-extension://" + id + "/" + (existingPath ?? path),
			);
			if (!popup) await page.waitForTimeout(40);
		}
		assert(popup);
		const { sessionId } = await browser.send("Target.attachToTarget", {
			targetId: popup.targetId,
			flatten: false,
		});

		// Commands share a CDP connection. Match both the popup session and request ID.
		let seq = 0;
		function send<T = unknown>(method: string, params = {}) {
			const req = ++seq;
			return new Promise<T>((ok, fail) => {
				function receive(e: { sessionId: string; message: string }) {
					if (e.sessionId !== sessionId) return;
					const data = JSON.parse(e.message);
					if (data.id !== req) return;
					browser.off("Target.receivedMessageFromTarget", receive);
					if (data.error) fail(Error(data.error.message));
					else ok(data.result);
				}
				browser.on("Target.receivedMessageFromTarget", receive);
				browser
					.send("Target.sendMessageToTarget", {
						sessionId,
						message: JSON.stringify({ id: req, method, params }),
					})
					.catch(fail);
			});
		}
		async function evaluate<T = unknown>(expression: string, userGesture = false) {
			const r = await send<{
				exceptionDetails?: { exception: { description: string } };
				result: { value: T };
			}>("Runtime.evaluate", {
				expression,
				userGesture,
				returnByValue: true,
				awaitPromise: true,
			});
			if (r.exceptionDetails) throw Error(r.exceptionDetails.exception.description);
			return r.result.value;
		}
		async function report() {
			for (let i = 0; i < 150; i++) {
				if (
					await evaluate(
						'document.readyState==="complete" && !document.querySelector("#again").disabled',
					)
				)
					return evaluate<string>("document.body.innerText");
				await page.waitForTimeout(50);
			}
			throw Error("Timeout");
		}
		return { send, evaluate, report };
	}
	return open;
}
