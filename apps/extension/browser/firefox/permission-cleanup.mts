import type { Browser, WxtBrowser } from "wxt/browser";

type Port = Browser.runtime.Port;
export type CleanupReply = "prompt" | "existing" | "done" | { error: string };
const prefix = "reload:";
const alarm = "fox-dive-cleanup";
const lifetime = 120000;

export function sitePattern(address: string) {
	const url = new URL(address);
	if (!/^https?:$/.test(url.protocol) || url.hostname.includes("*"))
		throw Error("Unsupported site.");
	return url.protocol + "//" + url.hostname + "/*";
}

/** Firefox event pages can disappear between events. Record responsibility
 * before offering the prompt, and serialize changes across popup windows. */
export function installCleanup(api: WxtBrowser) {
	const active = new Map<string, Port>();
	let queue = Promise.resolve();
	function enqueue(task: () => Promise<void>) {
		queue = queue
			.then(task)
			.catch(() => console.warn("Firefox site cleanup failed. Check extension permissions."));
	}

	// contains() includes broader grants. Only an exact entry belongs to this scan.
	const granted = async (origin: string) =>
		(await api.permissions.getAll()).origins?.includes(origin);
	async function release(origin: string, pending = false) {
		const key = prefix + origin;
		const record = (await api.storage.local.get(key))[key];
		if (record === undefined) return;
		if (await granted(origin)) {
			await api.permissions.remove({ origins: [origin] });
			if (await granted(origin)) throw Error("Could not release temporary site access.");
		} else if (pending && record === "pending") return;
		await api.storage.local.remove(key);
	}

	async function sweep(recover = false) {
		const records = await api.storage.local.get(null);
		const keys = Object.keys(records).filter((key) => key.startsWith(prefix));
		let retry = false;
		for (const key of keys) {
			const origin = key.slice(prefix.length);
			const port = active.get(origin);
			try {
				if (port) {
					// Only start the watchdog once Firefox has actually granted access.
					if (records[key] === "pending") {
						if (await granted(origin))
							await api.storage.local.set({ [key]: Date.now() + lifetime });
						continue;
					}
					if (Number(records[key]) > Date.now()) continue;
					active.delete(origin);
					port.disconnect();
				}
				await release(origin, !recover);
			} catch {
				retry = true;
				console.warn("Firefox site access removal will retry.");
			}
		}
		// A disconnected native prompt needs only onAdded and onStartup.
		if (retry || active.size) await api.alarms.create(alarm, { periodInMinutes: 1 });
		else await api.alarms.clear(alarm);
	}

	// Startup also covers a browser crash. Firefox clears alarms on shutdown.
	enqueue(() => sweep());
	api.runtime.onStartup.addListener(() => enqueue(() => sweep(true)));
	api.alarms.onAlarm.addListener((a: Browser.alarms.Alarm) => {
		if (a.name === alarm) enqueue(() => sweep());
	});
	api.permissions.onAdded.addListener(() => enqueue(() => sweep()));
	api.runtime.onConnect.addListener((port: Port) => {
		if (port.name !== "fox-dive-reload") return;
		// WebExtension ports accept arbitrary payloads. Keep both ends on the same protocol.
		const reply = (message: CleanupReply) => port.postMessage(message);
		let origin = "";
		let closed = false;
		let requesting = false;
		async function finish(disconnected: boolean) {
			active.delete(origin);
			// Only a native prompt can outlive its popup.
			if (requesting) await release(origin, disconnected);
			else await api.storage.local.remove(prefix + origin);
			if (!active.size) await sweep();
		}
		port.onDisconnect.addListener(() => {
			closed = true;
			enqueue(async () => {
				if (active.get(origin) === port) await finish(true);
			});
		});
		port.onMessage.addListener((message: unknown) => {
			if (message === "keepalive") return;
			if (message === "requesting") {
				requesting = true;
				return;
			}
			enqueue(async () => {
				if (closed) return;
				try {
					if (message === "release") {
						if (active.get(origin) !== port) return;
						await finish(false);
						if (!closed) reply("done");
						return;
					}
					if (origin || typeof message !== "string" || sitePattern(message) !== message)
						throw Error("Invalid site request.");
					origin = message;
					if (active.has(origin))
						throw Error("Another window is checking this site. Try again shortly.");
					const key = prefix + origin;
					// An abandoned Firefox dialog can still resolve after another popup opens.
					if (key in (await api.storage.local.get(key))) {
						await release(origin, true);
						if (key in (await api.storage.local.get(key)))
							throw Error("A previous Firefox prompt is unresolved. Finish it or restart Firefox.");
					}
					if (await api.permissions.contains({ origins: [origin] })) {
						if (!closed) reply("existing");
						return;
					}
					if (closed) return;
					await api.alarms.create(alarm, { periodInMinutes: 1 });
					await api.storage.local.set({ [key]: "pending" });
					active.set(origin, port);
					if (!closed) reply("prompt");
				} catch (error) {
					if (!closed)
						reply({
							error: error instanceof Error ? error.message : "Check Firefox site permissions.",
						});
				}
			});
		});
	});
}
