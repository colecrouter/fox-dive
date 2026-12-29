import { vi } from "vitest";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { JSDOM } from "jsdom";
import { discover } from "@fox-dive/browser/discover";
import { analyze } from "../apps/extension/scan/worker.mts";
import type { ScanRequest, WorkerReply } from "../apps/extension/scan/messages.mts";

test("scan requests omit credentials and referrers and keep script data out of replies", async (t) => {
	const { window } = new JSDOM(
		`
    <script src="https://cdn.example/app.js?key=private#fragment"></script>
    <script src="http://other.example/clear.js?key=private"></script>
    <script src="https://user:password@cdn.example/blocked.js"></script>
  `,
		{ url: "https://page.example/?secret" },
	);
	t.onTestFinished(() => window.close());
	const { scripts, page } = discover(
		{ selectors: {}, hosts: {}, paths: [] },
		window.document,
		window.location,
		{ getEntriesByType: () => [] },
	);

	const replies: WorkerReply[] = [];
	const original = Object.getOwnPropertyDescriptor(globalThis, "self");
	t.onTestFinished(() => {
		if (original) Object.defineProperty(globalThis, "self", original);
		else Reflect.deleteProperty(globalThis, "self");
	});
	Object.defineProperty(globalThis, "self", {
		configurable: true,
		value: {
			location: { href: "chrome-extension://test/worker.js" },
			postMessage: (message: WorkerReply) => replies.push(message),
		},
	});
	const requests: [string, RequestInit | undefined][] = [];
	vi.stubGlobal("fetch", async (input: string | URL, options?: RequestInit) => {
		const url = new URL(input);
		if (url.protocol === "chrome-extension:")
			return new Response(readFileSync("dist/extension" + url.pathname));
		requests.push([url.href, options]);
		return new Response('throw new Error("script must never execute")', {
			headers: { "Content-Type": "application/javascript" },
		});
	});
	await analyze(new MessageEvent<ScanRequest>("message", { data: { scripts, page } }));
	assert.equal(requests.length, 1);
	const [url, options] = requests[0];
	assert.equal(url, "https://cdn.example/app.js?key=private");
	assert.equal(options?.credentials, "omit");
	assert.equal(options?.referrerPolicy, "no-referrer");
	assert.equal(options?.redirect, "error");
	assert.equal(options?.cache, "force-cache");
	assert.equal(options?.body, undefined);
	const result = replies.at(-1);
	assert.ok(result && "scripts" in result);
	assert.ok(result.scripts[0].bytes > 0);
	assert.equal(result.scripts[1].error, "HTTPS required");
	assert.equal(result.scripts[2].error, "Unsupported URL");
	assert.doesNotMatch(JSON.stringify(replies), /secret|private|password|fragment|never execute/);
});
