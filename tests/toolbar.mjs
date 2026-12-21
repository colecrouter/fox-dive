import assert from "node:assert/strict";
export async function toolbar(context, page, base) {
	const browser = await context.browser().newBrowserCDPSession();
	const { targetId } = (
		await browser.send("Target.getTargets", { filter: [{ type: "tab" }] })
	).targetInfos.find((t) => t.type === "tab" && t.url.startsWith(base));
	const { extensions } = await browser.send("Extensions.getExtensions");
	const { id } = extensions.find((e) => e.name === "Fox Dive");
	async function open() {
		await browser.send("Extensions.triggerAction", { id, targetId });
		let popup;
		for (let i = 0; i < 50 && !popup; i++) {
			popup = (await browser.send("Target.getTargets")).targetInfos.find(
				(t) => t.url === "chrome-extension://" + id + "/popup.html",
			);
			if (!popup) await page.waitForTimeout(40);
		}
		assert(popup);
		const { sessionId } = await browser.send("Target.attachToTarget", {
			targetId: popup.targetId,
			flatten: false,
		});
		let seq = 0;
		function send(method, params = {}) {
			const req = ++seq;
			return new Promise((ok, fail) => {
				function receive(e) {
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
		async function evaluate(expression, userGesture = false) {
			const r = await send("Runtime.evaluate", {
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
					return evaluate("document.body.innerText");
				await page.waitForTimeout(50);
			}
			throw Error("Timeout");
		}
		return { send, evaluate, report };
	}
	return open;
}
