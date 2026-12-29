import { test } from "vitest";
import assert from "node:assert/strict";
import { inspect, products } from "@fox-dive/engine";
import { plan } from "@fox-dive/technologies";
import { responseSignals, selectedHeaders } from "./headers.mts";

function report(headers: Record<string, string>) {
	const findings = inspect(null, [], responseSignals(plan, selectedHeaders(headers)));
	return { findings, products: products(findings) };
}

test("Header detection keeps delivery and framework declarations independent", () => {
	for (const [server, expected] of [
		["nginx/1.24.0 (Ubuntu)", ["express", "nginx"]],
		["Cloudflare", ["cloudflare", "express"]],
		["Vercel", ["express", "vercel"]],
		["Other", ["express"]],
	] as const) {
		const output = report({ Server: server, "X-Powered-By": "Express" });
		assert.doesNotMatch(JSON.stringify(output), /1\.24\.0|Ubuntu/);
		const { findings } = output;
		assert.deepEqual(findings.map((hit) => hit.id).sort(), expected);
		assert.ok(findings.every((hit) => hit.decision.confidence === "probable"));
	}
});

test("Header detection reports forwarded cache declarations without inferring a hidden platform", () => {
	const scan = (headers: Record<string, string>) => {
		const output = report(headers);
		assert.doesNotMatch(JSON.stringify(output), /PRERENDER|DYNAMIC|Miss from cloudfront/);
		const { findings } = output;
		assert.ok(findings.every((hit) => hit.decision.confidence === "probable"));
		return findings.map((hit) => hit.id).sort();
	};
	const edge = { Server: "Cloudflare", "CF-Cache-Status": "DYNAMIC" };
	assert.deepEqual(scan({ ...edge, "X-Vercel-Cache": "PRERENDER" }), ["cloudflare", "vercel"]);
	assert.deepEqual(scan(edge), ["cloudflare"]);
	assert.deepEqual(scan({ "X-Cache": "Miss from cloudfront" }), ["amazon-cloudfront"]);
	assert.deepEqual(scan({ "X-Cache": "HIT" }), []);
});

test("Header detection reports presence without echoing identifiers or versions", () => {
	for (const [name, id] of Object.entries({
		"x-akamai-request-id": "akamai",
		"x-amz-cf-id": "amazon-cloudfront",
		"x-aspnet-version": "asp-net",
		"x-nf-request-id": "netlify",
		"x-railway-request-id": "railway",
		"x-vercel-id": "vercel",
	})) {
		const output = report({ [name]: "private-marker" });
		assert.doesNotMatch(JSON.stringify(output), /private-marker/);
		assert.deepEqual(
			output.findings.map((hit) => hit.id),
			[id],
		);
	}
});
