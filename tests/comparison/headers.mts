import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { presenceFields, responseFields } from "@fox-dive/browser/headers";
import { technologies } from "../../packages/technologies/dist/production.mjs";
import fixtures from "../infrastructure/blind.json" with { type: "json" };
import baseline from "../infrastructure/results.json" with { type: "json" };
import { measure, profile } from "./measure.mts";

const output = process.argv[2];
assert(output, "Supply a new output file");
const allowed = new Set([...presenceFields, ...responseFields]);
const cases = baseline.rows.map(({ pattern, id, expected }) => {
	const input = fixtures.find((x) => x.pattern === pattern);
	assert(input && input.expected === expected && input.id === id, pattern);
	const entry = Object.entries(technologies).find(([, meta]) => meta.id === id);
	assert(entry, id);
	const headers = Object.fromEntries(
		Object.entries(input.responseHeaders ?? {}).filter(([name]) => allowed.has(name.toLowerCase())),
	);
	return { pattern, html: input.html, headers, target: entry[1].label ?? entry[0] };
});

// Serve the same successful document for both navigations. Only the explicit
// reload can observe response fields. Block all subresources in these inert cases.
const server = createServer((req, res) => {
	const index = Number(req.url?.slice(1));
	const input = cases[index];
	if (!input || req.url !== "/" + index) {
		res.writeHead(404).end();
		return;
	}
	res.writeHead(200, {
		"Content-Type": "text/html; charset=utf-8",
		"Cache-Control": "no-store",
		"Content-Security-Policy": "default-src 'none'",
		...input.headers,
	});
	res.end(input.html);
});
await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
const address = server.address();
assert(address && typeof address !== "string");
const base = "http://127.0.0.1:" + address.port + "/";
try {
	const browser = await profile([
		"--no-proxy-server",
		"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
	]);
	try {
		const rows = [];
		for (const [index, { pattern, target }] of cases.entries()) {
			const page = await browser.context.newPage();
			try {
				const route = base + index;
				const response = await page.goto(route);
				assert.equal(response?.status(), 200);
				const { cold, warm, reload } = await measure(page, route);
				assert(reload, pattern);
				// Each tab opens a fresh popup. A second ordinary scan controls for the
				// effect of keeping the worker alive before asking for headers.
				assert.deepEqual(cold.names, warm.names, pattern);
				for (const scan of [cold, warm, reload]) assert.equal(scan.candidates, 0, pattern);
				rows.push({
					pattern,
					ordinary: cold.names.includes(target),
					reload: reload.names.includes(target),
				});
				if (rows.length % 10 === 0) console.log(rows.length);
			} finally {
				await page.close();
			}
		}
		writeFileSync(
			output,
			JSON.stringify({ chromium: browser.context.browser()?.version(), rows }),
			{ flag: "wx" },
		);
	} finally {
		await browser.close();
	}
} finally {
	server.close();
}
