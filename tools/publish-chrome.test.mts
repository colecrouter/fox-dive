import assert from "node:assert/strict";
import { test } from "vitest";
import { submitChrome } from "./publish-chrome.mts";

const env = { CHROME_TOKEN: "test", CHROME_PUBLISHER_ID: "sample", CHROME_ITEM_ID: "a".repeat(32) };
const zip = Buffer.from("extension candidate");
const revision = (state: string, crxVersion: string) => ({
	state,
	distributionChannels: [{ crxVersion }],
});
function store(...results: unknown[]) {
	const calls: string[] = [];
	const request: typeof fetch = async (url, init) => {
		assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer test");
		assert(typeof url === "string");
		const action = url.split(":").pop()!;
		calls.push(action);
		if (action.startsWith("upload")) {
			assert.equal(init?.method, "POST");
			assert.deepEqual(init.body, new Uint8Array(zip));
		}
		if (action === "publish") {
			assert(typeof init?.body === "string");
			assert.deepEqual(JSON.parse(init.body), { publishType: "DEFAULT_PUBLISH" });
		}
		assert.ok(results.length, "Unexpected call: " + action);
		const result = results.shift();
		return result instanceof Response ? result : Response.json(result);
	};
	return { calls, run: () => submitChrome("1.0.0", zip, env, request, async () => {}) };
}

test("publish waits for Chrome to finish processing the uploaded package", async () => {
	const client = store(
		{ publishedItemRevisionStatus: revision("PUBLISHED", "0.9.0") },
		{ uploadState: "IN_PROGRESS" },
		{ lastAsyncUploadState: "SUCCEEDED" },
		{ state: "PENDING_REVIEW" },
	);
	assert.equal(await client.run(), "PENDING_REVIEW");
	assert.deepEqual(client.calls, [
		"fetchStatus",
		"upload?uploadType=media",
		"fetchStatus",
		"publish",
	]);
});
test("retry accepts a matching published or pending version without another upload", async () => {
	for (const status of [
		{ publishedItemRevisionStatus: revision("PUBLISHED", "1.0.0") },
		{ submittedItemRevisionStatus: revision("PENDING_REVIEW", "1.0.0") },
	]) {
		const client = store(status);
		await client.run();
		assert.deepEqual(client.calls, ["fetchStatus"]);
	}
});
test("never publish after a conflict, upload failure or unexpected version", async () => {
	for (const results of [
		[{ submittedItemRevisionStatus: revision("PENDING_REVIEW", "0.9.0") }],
		[{ publishedItemRevisionStatus: revision("PUBLISHED", "2.0.0") }],
		[{ lastAsyncUploadState: "IN_PROGRESS" }],
		[{}, new Response(null, { status: 403 })],
		[{}, { uploadState: "FAILED" }],
		[{}, { uploadState: "SUCCEEDED", crxVersion: "1.0.1" }],
	]) {
		const client = store(...results);
		await assert.rejects(client.run);
		assert(!client.calls.includes("publish"));
	}
});
