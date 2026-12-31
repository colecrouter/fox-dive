import assert from "node:assert/strict";
import { test } from "vitest";
import { setImmediate as settle } from "node:timers/promises";
import { installCleanup, sitePattern } from "./browser/firefox/permission-cleanup.mts";

const origin = "https://example.org/*";
const key = "reload:" + origin;

function event<T = void>() {
	const listeners: ((value: T) => void)[] = [];
	return {
		addListener: (listener: (value: T) => void) => listeners.push(listener),
		emit: (value: T) => listeners.forEach((listener) => listener(value)),
	};
}

function fixture(createAlarm = async () => {}) {
	const records: Record<string, number | "pending"> = {};
	const grants = new Set<string>();
	const blocked = new Set<string>();
	const onConnect = event<unknown>(),
		onAlarm = event<{ name: string }>(),
		onAdded = event(),
		onStartup = event();
	const api = {
		runtime: { onConnect, onStartup },
		alarms: { onAlarm, create: createAlarm, clear() {} },
		permissions: {
			onAdded,
			getAll: async () => ({ origins: [...grants] }),
			contains: async ({ origins }: { origins: string[] }) =>
				grants.has(origins[0]) || grants.has("https://*/*"),
			remove: async ({ origins }: { origins: string[] }) =>
				!blocked.has(origins[0]) && grants.delete(origins[0]),
		},
		storage: {
			local: {
				get: async () => ({ ...records }),
				set: async (values: Record<string, number | "pending">) => Object.assign(records, values),
				remove: async (k: string) => delete records[k],
			},
		},
	};
	function connect(site = origin) {
		const onMessage = event<string>(),
			onDisconnect = event();
		const replies: unknown[] = [];
		const disconnect = () => onDisconnect.emit();
		onConnect.emit({
			name: "fox-dive-reload",
			onMessage,
			onDisconnect,
			postMessage: (reply: unknown) => replies.push(reply),
			disconnect,
		});
		onMessage.emit(site);
		return {
			replies,
			disconnect,
			request: () => onMessage.emit("requesting"),
			release: () => onMessage.emit("release"),
		};
	}
	return {
		records,
		blocked,
		grants,
		connect,
		start: () => installCleanup(api as unknown as Parameters<typeof installCleanup>[0]),
		added: () => onAdded.emit(),
		startup: () => onStartup.emit(),
		tick: () => onAlarm.emit({ name: "fox-dive-cleanup" }),
	};
}

test("Firefox scopes requests to the scheme and hostname", () => {
	assert.equal(sitePattern("https://example.org:8443/path?a=b"), origin);
	assert.throws(() => sitePattern("https://*.example.org/"));
	assert.throws(() => sitePattern("file:///local"));
});

test("Firefox does not offer temporary access until the cleanup alarm is armed", async () => {
	let attempts = 0;
	const f = fixture(async () => {
		if (++attempts === 1) throw Error("Alarm unavailable");
	});
	f.start();
	const first = f.connect();
	await settle();
	assert.deepEqual(first.replies, [{ error: "Alarm unavailable" }]);
	assert.deepEqual(f.records, {});
	const retry = f.connect();
	await settle();
	assert.deepEqual(retry.replies, ["prompt"]);
	assert.equal(f.records[key], "pending");
});

test("pre-existing access stays untouched, including on disconnect", async () => {
	const f = fixture();
	f.grants.add(origin);
	f.start();
	const port = f.connect();
	await settle();
	assert.deepEqual(port.replies, ["existing"]);
	port.disconnect();
	await settle();
	assert.deepEqual(f.records, {});
	assert.ok(f.grants.has(origin));
});

test("release after success, denial or probe failure clears only this request", async () => {
	for (const allowed of [true, false]) {
		const f = fixture();
		f.start();
		const port = f.connect(),
			other = f.connect();
		await settle();
		assert.deepEqual(port.replies, ["prompt"]);
		assert.ok(f.records[key]);
		assert.match((other.replies[0] as { error: string }).error, /Another window/);
		other.disconnect();
		port.request();
		if (allowed) f.grants.add(origin);
		f.added();
		await settle();
		assert.equal(f.grants.has(origin), allowed);
		port.release();
		await settle();
		assert.deepEqual(port.replies, ["prompt", "done"]);
		assert.deepEqual(f.records, {});
		assert.equal(f.grants.size, 0);
	}
});

test("closing a popup releases grants including delayed approvals", async () => {
	for (const late of [true, false]) {
		const f = fixture();
		f.start();
		const port = f.connect();
		await settle();
		port.request();
		if (!late) f.grants.add(origin);
		port.disconnect();
		await settle();
		if (late) {
			f.tick();
			const retry = f.connect();
			await settle();
			assert.match((retry.replies[0] as { error: string }).error, /unresolved/);
			retry.disconnect();
			f.grants.add(origin);
			f.added();
			await settle();
		}
		assert.deepEqual(f.records, {});
		assert.equal(f.grants.size, 0);
	}
});

test("restart and expiry clean up orphaned grants and preserve unrelated sites", async () => {
	for (const restart of [true, false]) {
		const f = fixture();
		if (!restart) {
			f.start();
			f.connect();
			await settle();
		}
		f.records[key] = restart ? Date.now() + 10000 : Date.now() - 1;
		f.grants.add(origin);
		f.grants.add("https://unrelated.org/*");
		if (restart) f.start();
		else f.tick();
		await settle();
		assert.deepEqual(f.records, {});
		assert.deepEqual([...f.grants], ["https://unrelated.org/*"]);
	}
});

test("the watchdog starts on grant and only releases the exact pattern", async () => {
	const f = fixture();
	f.start();
	const port = f.connect();
	await settle();
	port.request();
	f.tick();
	await settle();
	assert.equal(f.records[key], "pending");
	f.grants.add(origin);
	f.added();
	await settle();
	assert.ok(Number(f.records[key]) > Date.now());
	assert.ok(f.grants.has(origin));
	f.grants.add("https://*/*");
	port.release();
	await settle();
	assert.deepEqual([...f.grants], ["https://*/*"]);
	assert.deepEqual(f.records, {});
});

test("only a native prompt can outlive its popup, until browser startup", async () => {
	const f = fixture();
	f.start();
	const first = f.connect();
	await settle();
	first.disconnect();
	await settle();
	assert.deepEqual(f.records, {});
	const second = f.connect();
	await settle();
	second.request();
	second.disconnect();
	await settle();
	assert.equal(f.records[key], "pending");
	f.startup();
	await settle();
	assert.deepEqual(f.records, {});
});

test("a failed removal stays queued without blocking other origins", async () => {
	const f = fixture();
	const other = "http://example.org/*";
	f.blocked.add(origin);
	for (const site of [origin, other]) {
		f.records["reload:" + site] = Date.now() - 1;
		f.grants.add(site);
	}
	f.start();
	await settle();
	assert.deepEqual([...f.grants], [origin]);
	assert.deepEqual(Object.keys(f.records), [key]);
	f.blocked.clear();
	f.tick();
	await settle();
	assert.equal(f.grants.size, 0);
	assert.deepEqual(f.records, {});
});
