import type { Check } from "../technologies/types.mts";
import type { Finding } from "../engine/types.mts";
import { test } from "vitest";
import assert from "node:assert/strict";
import { responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import { compile } from "../../tools/catalog/compile.mts";
import { snapshot } from "@fox-dive/testing";
import { JSDOM } from "jsdom";

const make = (checks: Omit<Check, "key" | "reason">[]) =>
	compile([
		{
			id: "demo",
			name: "Demo",
			layers: ["server"],
			functions: ["hosting"],
			checks: checks.map((c, i) => ({
				...(c.responseHeader || c.serverTiming ? {} : { specificity: "distinctive" }),
				reason: "test",
				key: "item" + i,
				...c,
			})),
		},
	]).plan;

test("only selected exact header values produce boolean evidence", () => {
	const check = { responseHeader: { name: "x-powered-by", equals: "demo" } };
	const plan = make([check]);
	assert.deepEqual(responseSignals(plan, selectedHeaders({ "X-Powered-By": " DEMO " })), {
		item0: true,
	});
	assert.deepEqual(
		responseSignals(plan, [
			{ name: "server", value: "demo" },
			{ name: "x-powered-by", value: "demonstration" },
		]),
		{},
	);
	assert.deepEqual(
		responseSignals(plan, [
			{ name: "x-powered-by", value: "demo" },
			{ name: "X-Powered-By", value: "other" },
		]),
		{},
	);
	assert.throws(() => selectedHeaders({ cookie: "secret" }));
	assert.throws(() => make([{ responseHeader: { name: "authorization", equals: "demo" } }]));
});

test("comments require real nodes and import maps require an exact CDN package match", () => {
	const plan = make([
		{ probe: { comment: { start: "Begin demo", paired: true, end: "End demo" } } },
		{ probe: { importMap: "demo" } },
		{ package: "demo", distributions: ["unpkg"], assets: ["script"], files: ["index.js"] },
	]);
	const collect = (html: string) => {
		const { window } = new JSDOM(html, { url: "https://example.org/" });
		try {
			return snapshot(window, plan);
		} finally {
			window.close();
		}
	};
	assert.deepEqual(collect("<!-- Begin demo v1 --><title>X</title><!-- End demo -->").page, {
		item0: true,
	});
	assert.deepEqual(collect("<pre><!-- Begin demo --><!-- End demo --></pre>").page, {});
	const input = (url: string) =>
		collect('<script type="importmap">' + JSON.stringify({ imports: { demo: url } }) + "</script>");
	const hit = input("https://unpkg.com/demo@2/index.js");
	assert.deepEqual(hit.page, { item1: true });
	assert.deepEqual(hit.scripts, []);
	assert.deepEqual(input("https://unpkg.com/demo@2?module").page, { item1: true });
	for (const path of ["other/index.js", "demo/other.js", "demo-fork/index.js"])
		assert.deepEqual(input("https://unpkg.com/" + path).page, {});
	assert.deepEqual(collect('<script type="importmap">{</script>').page, {});
});

import {
	beginReload,
	takeInterruption,
	reloadSignals,
} from "../../apps/extension/browser/reload.mts";

test("reload matches one request, returns only booleans and detaches on success or redirect", async () => {
	function event() {
		type Listener = (...args: unknown[]) => void;
		const listeners = new Set<Listener>();
		return {
			listeners,
			addListener: (fn: Listener) => listeners.add(fn),
			removeListener: (fn: Listener) => listeners.delete(fn),
			emit: (...args: unknown[]) => {
				for (const fn of listeners) fn(...args);
			},
		};
	}
	const onBeforeRequest = event(),
		onCompleted = event(),
		onErrorOccurred = event(),
		onUpdated = event();
	const api = {
		webRequest: { onBeforeRequest, onCompleted, onErrorOccurred },
		tabs: { onUpdated, reload: async () => {} },
	};
	const tab = { id: 3, url: "https://example.org/" };
	const nav = { requestId: "1", url: tab.url, method: "GET" };
	const plan = make([{ responseHeader: { name: "server", equals: "demo" } }]);
	for (const redirect of [false, true]) {
		const result = reloadSignals(tab, plan, api as unknown as Parameters<typeof reloadSignals>[2]);
		onBeforeRequest.emit(nav);
		onCompleted.emit({ ...nav, requestId: "2" });
		onUpdated.emit(3, { status: "complete" }, tab);
		onCompleted.emit({
			...nav,
			url: redirect ? tab.url + "other" : tab.url,
			statusCode: 200,
			responseHeaders: [
				{ name: "Server", value: "demo" },
				{ name: "secret", value: "private" },
			],
		});
		if (redirect) await assert.rejects(result);
		else assert.deepEqual(await result, { item0: true });
		for (const e of [onBeforeRequest, onCompleted, onErrorOccurred, onUpdated])
			assert.equal(e.listeners.size, 0);
	}

	// A Firefox port disconnect must stop observing the tab immediately.
	const controller = new AbortController();
	const interrupted = reloadSignals(
		tab,
		plan,
		api as unknown as Parameters<typeof reloadSignals>[2],
		controller.signal,
	);
	controller.abort(Error("Port closed"));
	await assert.rejects(interrupted, /Port closed/);
	for (const e of [onBeforeRequest, onCompleted, onErrorOccurred, onUpdated])
		assert.equal(e.listeners.size, 0);

	// Firefox may deliver both tab updates before the first webRequest callback.
	const granted = {
		...api,
		runtime: { getBrowserInfo() {} },
		permissions: { contains: async () => true },
		tabs: { ...api.tabs, get: async () => ({ ...tab, status: "complete" }) },
	};
	const early = reloadSignals(tab, plan, granted as unknown as Parameters<typeof reloadSignals>[2]);
	await Promise.resolve();
	onUpdated.emit(3, { status: "complete" }, tab);
	onBeforeRequest.emit(nav);
	onCompleted.emit({
		...nav,
		statusCode: 200,
		responseHeaders: [{ name: "Server", value: "demo" }],
	});
	assert.deepEqual(await early, { item0: true });
	for (const e of [onBeforeRequest, onCompleted, onErrorOccurred, onUpdated])
		assert.equal(e.listeners.size, 0);
});

test("Firefox without host access declines before navigating", async () => {
	let reloaded = false;
	const api = {
		runtime: { getBrowserInfo() {} },
		permissions: {
			contains: async (permissions: unknown) => {
				assert.deepEqual(permissions, { origins: ["https://example.org/*"] });
				return false;
			},
		},
		tabs: {
			reload: async () => {
				reloaded = true;
			},
		},
	};
	await assert.rejects(
		reloadSignals(
			{ id: 3, url: "https://example.org:8888/page?private" },
			make([{ responseHeader: { name: "server", equals: "demo" } }]),
			api as unknown as Parameters<typeof reloadSignals>[2],
		),
		/not reloaded/,
	);
	assert.equal(reloaded, false);
});

test("form action checks enforce domain labels, method, path and email field", () => {
	const plan = make([
		{ probe: { postForm: { domain: "vendor.example", path: "/signup", field: "EMAIL" } } },
	]);
	for (const [url, match] of [
		["https://a.vendor.example/signup", true],
		["https://other.example/?u=vendor.example/signup", false],
		["https://notvendor.example/signup", false],
		["https://vendor.example@other.example/signup", false],
	]) {
		const { window } = new JSDOM(
			'<form method="post" action="' + url + '"><input type="email" name="EMAIL"></form>',
		);
		try {
			assert.equal(!!snapshot(window, plan).page.item0, match);
		} finally {
			window.close();
		}
	}
});

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("CLI matches selected response JSON without reporting raw fields", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-header-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "selected.json");
	writeFileSync(file, JSON.stringify({ "X-Powered-By": "Next.js", Server: "private-value" }));
	const output = execFileSync(process.execPath, ["dist/cli/index.mjs", "--headers", file], {
		encoding: "utf8",
	});
	assert(!output.includes("private-value"));
	const hit = JSON.parse(output).findings.find((f: Finding) => f.id === "next-js");
	assert.equal(hit.decision.confidence, "probable");
	assert.deepEqual(hit.signals, [{ key: "nextPowered", channels: ["responseHeaders"] }]);
});

test("versioned product declarations are opt-in and never expose the release", () => {
	const field = { name: "server", equals: "demo" };
	const exact = make([{ responseHeader: field }]);
	const plan = make([{ responseHeader: { ...field, allowVersion: true } }]);
	const banner = { name: "Server", value: "Demo/1.2.3 (Ubuntu)" };
	assert.deepEqual(responseSignals(exact, [banner]), {});
	assert.deepEqual(responseSignals(plan, [banner]), { item0: true });
	assert.deepEqual(responseSignals(plan, [banner, banner]), {});
	for (const value of ["demo/", "demo/1.x", "demo/1.2 proxy", "demo/1.2, other", "x-demo/1.2"])
		assert.deepEqual(responseSignals(plan, [{ ...banner, value }]), {});
	const powered = make([
		{ responseHeader: { ...field, name: "x-powered-by", allowVersion: true } },
	]);
	assert.deepEqual(responseSignals(powered, selectedHeaders({ "X-Powered-By": "Demo/8.2.1" })), {
		item0: true,
	});
	assert.deepEqual(responseSignals(powered, [banner]), {});
	assert.deepEqual(
		responseSignals(powered, selectedHeaders({ "X-Powered-By": "Demo/8.2 extra" })),
		{},
	);
	assert.throws(() =>
		make([{ responseHeader: { ...field, name: "x-cache", allowVersion: true } }]),
	);
});

test("CLI keeps delivery and framework declarations independent", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-layers-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "response.json");
	for (const [server, expected] of [
		["nginx/1.24.0 (Ubuntu)", ["express", "nginx"]],
		["Cloudflare", ["cloudflare", "express"]],
		["Vercel", ["express", "vercel"]],
		["Other", ["express"]],
	]) {
		writeFileSync(file, JSON.stringify({ Server: server, "X-Powered-By": "Express" }));
		const output = execFileSync(process.execPath, ["dist/cli/index.mjs", "--headers", file], {
			encoding: "utf8",
		});
		assert.doesNotMatch(output, /1\.24\.0|Ubuntu/);
		const { findings } = JSON.parse(output);
		assert.deepEqual(findings.map((hit: Finding) => hit.id).sort(), expected);
		assert.ok(findings.every((hit: Finding) => hit.decision.confidence === "probable"));
	}
});

test("cache alternatives share one signal and reject ambiguous or overlapping values", () => {
	const field = (equals: string | string[]) => ({ responseHeader: { name: "x-cache", equals } });
	const plan = make([field(["hit from demo", "miss from demo"])]);
	for (const value of [" HIT from Demo ", "Miss from demo"])
		assert.deepEqual(responseSignals(plan, selectedHeaders({ "X-Cache": value })), { item0: true });
	for (const value of ["HIT", "hit from demo2", "hit from demo, miss from demo"])
		assert.deepEqual(responseSignals(plan, selectedHeaders({ "x-cache": value })), {});
	assert.deepEqual(
		responseSignals(
			plan,
			selectedHeaders({ "x-cache": "hit from demo", "X-Cache": "miss from demo" }),
		),
		{},
	);
	for (const values of [[], ["hit"], ["hit", "hit"], ["hit", "bad "]])
		assert.throws(() => make([field(values)]));
	// @ts-expect-error Non-string header alternatives must fail runtime validation.
	assert.throws(() => make([field(["hit", 2])]));
	assert.throws(() => make([field(["hit", "miss"]), field("hit")]));
	assert.throws(() => selectedHeaders({ "cf-ray": "opaque" }));
	assert.throws(() => selectedHeaders({ "x-request-id": "opaque" }));
});

test("CLI reports forwarded cache declarations without inferring a hidden platform", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-cache-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "response.json");
	const scan = (headers: Record<string, string>) => {
		writeFileSync(file, JSON.stringify(headers));
		const output = execFileSync(process.execPath, ["dist/cli/index.mjs", "--headers", file], {
			encoding: "utf8",
		});
		assert.doesNotMatch(output, /PRERENDER|DYNAMIC|Miss from cloudfront/);
		const { findings } = JSON.parse(output);
		assert.ok(findings.every((hit: Finding) => hit.decision.confidence === "probable"));
		return findings.map((hit: Finding) => hit.id).sort();
	};
	const edge = { Server: "Cloudflare", "CF-Cache-Status": "DYNAMIC" };
	assert.deepEqual(scan({ ...edge, "X-Vercel-Cache": "PRERENDER" }), ["cloudflare", "vercel"]);
	assert.deepEqual(scan(edge), ["cloudflare"]);
	assert.deepEqual(scan({ "X-Cache": "Miss from cloudfront" }), ["amazon-cloudfront"]);
	assert.deepEqual(scan({ "X-Cache": "HIT" }), []);
});

test("Fastly cache chains require aligned fields and expose only a boolean", () => {
	const field = { responseHeader: { cacheChain: "fastly" } };
	const plan = make([field]);
	const data: Record<string, string> = {
		"X-Served-By": "cache-jfk1041-JFK, cache-ord1720-ORD",
		"X-Cache": "HIT, MISS",
		"X-Cache-Hits": "2, 0",
	};
	const check = (changes: Record<string, string>) =>
		responseSignals(plan, selectedHeaders({ ...data, ...changes }));
	assert.deepEqual(check({}), { item0: true });
	for (const key of Object.keys(data)) {
		assert.deepEqual(check({ [key]: "" }), {});
		assert.deepEqual(check({ [key.toLowerCase()]: data[key] }), {});
	}
	assert.deepEqual(check({ "X-Served-By": "cache-jfk1041-LAX, cache-ord1720-ORD" }), {});
	assert.deepEqual(check({ "X-Cache": "HIT" }), {});
	assert.deepEqual(check({ "X-Cache-Hits": "2, -1" }), {});
	assert.throws(() => make([field, field]));
	assert.throws(() => make([{ ...field, specificity: "identifying" }]));
	assert.throws(() => make([{ responseHeader: { cacheChain: "unknown" } }]));
});

test("CLI identifies shielded delivery without emitting cache identifiers", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-shield-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "response.json");
	writeFileSync(
		file,
		JSON.stringify({
			Server: "Netlify",
			"X-Served-By": "cache-jfk1041-JFK, cache-ord1720-ORD",
			"X-Cache": "HIT, HIT",
			"X-Cache-Hits": "1, 7",
		}),
	);
	const report = execFileSync(process.execPath, ["dist/cli/index.mjs", "--headers", file], {
		encoding: "utf8",
	});
	assert.doesNotMatch(report, /cache-jfk|cache-ord|HIT, HIT/);
	assert.deepEqual(
		JSON.parse(report)
			.findings.map((hit: Finding) => hit.id)
			.sort(),
		["fastly", "netlify"],
	);
});

test("CLI distinguishes static IIS headers from Web Forms markup", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-iis-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "headers.json");
	const page = join(dir, "form.html");
	writeFileSync(file, JSON.stringify({ Server: "Microsoft-IIS/10.0", "X-Powered-By": "ASP.NET" }));
	const scan = (...files: string[]) => {
		const report = execFileSync(
			process.execPath,
			["dist/cli/index.mjs", "--headers", file, ...files],
			{
				encoding: "utf8",
			},
		);
		assert.doesNotMatch(report, /10\.0|private-state/);
		return JSON.parse(report)
			.findings.map((hit: Finding) => hit.id)
			.sort();
	};
	assert.deepEqual(scan(), ["iis"]);
	writeFileSync(
		page,
		'<form method="POST"><input type="hidden" name="__VIEWSTATE" value="private-state"><input type="hidden" name="__EVENTVALIDATION"></form>',
	);
	assert.deepEqual(scan(page), ["asp-net", "iis"]);
});

test("presence-only fields are reduced to one vote without exposing values", () => {
	const field = { responseHeader: { present: "x-vercel-id" } };
	const plan = make([field]);
	const headers = selectedHeaders({ "X-Vercel-Id": "private-marker" });
	assert(!JSON.stringify(headers).includes("private-marker"));
	assert.deepEqual(responseSignals(plan, headers), { item0: true });
	assert.deepEqual(responseSignals(plan, [...headers, ...headers]), {});
	for (const value of ["", "  ", "a,b", "a b", "a".repeat(257), undefined])
		assert.deepEqual(responseSignals(plan, [{ name: "X-Vercel-ID", value }]), {});
	assert.throws(() => make([field, field]));
	assert.throws(() => make([{ ...field, specificity: "identifying" }]));
	assert.throws(() => make([{ responseHeader: { present: "cookie" } }]));
	assert.throws(() => make([{ responseHeader: { name: "x-vercel-id", equals: "present" } }]));
});

test("module suffixes require a versioned server and explicit opt-in", () => {
	const field = { name: "server", equals: "demo", allowVersion: true };
	const plan = make([{ responseHeader: { ...field, allowModules: true } }]);
	const banner = selectedHeaders({ Server: "Demo/2.4 (Unix) mod_ssl/2.4 OpenSSL/3.0.1" });
	assert.deepEqual(responseSignals(plan, banner), { item0: true });
	assert.deepEqual(responseSignals(make([{ responseHeader: field }]), banner), {});
	for (const server of ["demo/2.4 evil/1.0", "demo/2.4, PHP/7.4", "demo PHP/7.4"])
		assert.deepEqual(responseSignals(plan, selectedHeaders({ server })), {});
	assert.throws(() =>
		make([{ responseHeader: { ...field, name: "x-powered-by", allowModules: true } }]),
	);
});

test("CLI reports presence without echoing identifiers or versions", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-markers-"));
	t.onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "headers.json");
	for (const [name, id] of Object.entries({
		"x-akamai-request-id": "akamai",
		"x-amz-cf-id": "amazon-cloudfront",
		"x-aspnet-version": "asp-net",
		"x-nf-request-id": "netlify",
		"x-railway-request-id": "railway",
		"x-vercel-id": "vercel",
	})) {
		writeFileSync(file, JSON.stringify({ [name]: "private-marker" }));
		const report = execFileSync(process.execPath, ["dist/cli/index.mjs", "--headers", file], {
			encoding: "utf8",
		});
		assert.doesNotMatch(report, /private-marker/);
		assert.deepEqual(
			JSON.parse(report).findings.map((hit: Finding) => hit.id),
			[id],
		);
	}
});

test("reload hints are tab-scoped, single-use and expire even after an abrupt close", (t) => {
	const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
	const dom = new JSDOM("", { url: "https://example.invalid" });
	t.onTestFinished(() => {
		dom.window.close();
		if (original) Object.defineProperty(globalThis, "localStorage", original);
		else Reflect.deleteProperty(globalThis, "localStorage");
	});
	const storage = dom.window.localStorage;
	Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
	const finish = beginReload(1);
	beginReload(2);
	finish();
	assert.equal(takeInterruption(1), false);
	assert.equal(takeInterruption(2), true);
	assert.equal(takeInterruption(2), false);

	storage.setItem("pendingReload", "2/" + (Date.now() - 1));
	assert.equal(takeInterruption(2), false);
	assert.equal(storage.length, 0);
	Object.defineProperty(globalThis, "localStorage", {
		get() {
			throw Error("blocked");
		},
	});
	beginReload(3)();
	assert.equal(takeInterruption(3), false);
});
