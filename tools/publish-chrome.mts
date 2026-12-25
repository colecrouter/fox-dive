// Run directly from the tagged checkout. Publishing needs no workspace install
// or build scripts in the job that holds a short-lived store credential.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { extensionArchive, nextVersion, productVersion } from "./version.mts";

type Revision = {
	state: string;
	distributionChannels?: { crxVersion: string }[];
};
type Status = {
	publishedItemRevisionStatus?: Revision;
	submittedItemRevisionStatus?: Revision;
	lastAsyncUploadState?: string;
	takenDown?: boolean;
};

export async function submitChrome(
	version: string,
	zip: Buffer,
	env = process.env,
	request = fetch,
	wait: () => Promise<void> = () => sleep(5000),
) {
	const { CHROME_TOKEN: token, CHROME_PUBLISHER_ID: publisher, CHROME_ITEM_ID: item } = env;
	assert(token && publisher && item, "Configure the chrome-web-store environment first");
	assert(
		/^[a-p]{32}$/.test(item) && /^[a-zA-Z0-9_-]+$/.test(publisher),
		"Invalid Chrome store IDs",
	);
	const api = "https://chromewebstore.googleapis.com/";
	const name = "v2/publishers/" + publisher + "/items/" + item;

	async function call<T>(action: "fetchStatus" | "upload" | "publish"): Promise<T> {
		const upload = action === "upload";
		const path = upload ? "upload/" + name + ":upload?uploadType=media" : name + ":" + action;
		const response = await request(api + path, {
			method: action === "fetchStatus" ? "GET" : "POST",
			headers: {
				Authorization: "Bearer " + token,
				"Content-Type": upload ? "application/zip" : "application/json",
			},
			body: upload
				? new Uint8Array(zip)
				: action === "publish"
					? JSON.stringify({ publishType: "DEFAULT_PUBLISH" })
					: undefined,
			redirect: "error",
			signal: AbortSignal.timeout(60000),
		});
		if (!response.ok)
			throw Error(
				"Chrome " +
					action +
					" failed (HTTP " +
					response.status +
					"). Check the developer dashboard.",
			);
		return response.json() as Promise<T>;
	}

	// A previous run may have reached the store even if its response was lost.
	// Never replace a newer version or cancel someone else's pending submission.
	const status = await call<Status>("fetchStatus");
	assert(!status.takenDown, "Item taken down. Check the developer dashboard.");
	const published = status.publishedItemRevisionStatus;
	const pending = status.submittedItemRevisionStatus;
	for (const channel of published?.distributionChannels ?? []) {
		if (channel.crxVersion !== version) nextVersion(channel.crxVersion, version);
	}
	if (published?.distributionChannels?.some((c) => c.crxVersion === version))
		return published.state;
	if (pending && !["CANCELLED", "REJECTED"].includes(pending.state)) {
		if (
			pending.state === "PENDING_REVIEW" &&
			pending.distributionChannels?.some((c) => c.crxVersion === version)
		)
			return pending.state;
		throw Error(
			"Existing Chrome submission (" + pending.state + "). Check the developer dashboard.",
		);
	}
	assert(
		status.lastAsyncUploadState !== "IN_PROGRESS",
		"Another upload is in progress. Retry later.",
	);
	const upload = await call<{ uploadState: string; crxVersion?: string }>("upload");
	if (upload.crxVersion) assert.equal(upload.crxVersion, version);
	let state: string | undefined = upload.uploadState;
	for (let attempt = 0; state === "IN_PROGRESS" && attempt < 48; attempt++) {
		await wait();
		state = (await call<Status>("fetchStatus")).lastAsyncUploadState;
	}
	assert.equal(state, "SUCCEEDED", "Chrome upload did not complete successfully");
	const result = await call<Revision>("publish");
	assert(
		["PENDING_REVIEW", "PUBLISHED", "PUBLISHED_TO_TESTERS"].includes(result.state),
		"Unexpected Chrome submission state: " + result.state,
	);
	return result.state;
}

if (import.meta.main) {
	const version = productVersion(".");
	assert.equal(process.env.GITHUB_REF, "refs/tags/v" + version);
	const zip = readFileSync("dist/release/" + extensionArchive(version));
	console.log("Chrome Web Store", version, await submitChrome(version, zip));
}
