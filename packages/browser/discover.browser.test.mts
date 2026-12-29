import { assert, test } from "vitest";
import type { Plan } from "../technologies/types.mts";
import { discover } from "./discover.mts";

const requests = [
	{ key: "metric", hosts: ["metrics.example.org"], prefix: "/ping/", initiator: "fetch" },
];
function collect(
	plan: Partial<Plan>,
	html = "",
	entries: { name: string; initiatorType: string }[] = [],
	configure: (doc: Document) => void = () => {},
) {
	const doc = new DOMParser().parseFromString(html, "text/html");
	configure(doc);
	return discover({ selectors: {}, hosts: {}, paths: [], ...plan }, doc, location, {
		getEntriesByType(type) {
			assert.strictEqual(type, "resource");
			return entries;
		},
	});
}

test("noscript fragments share one bounded raw block and never enter acquisition", () => {
	const plan = { probes: [{ key: "fallback", probe: { noscriptAll: ["<img", "/pixel?"] } }] };
	function scan(...texts: string[]) {
		return collect(plan, "", [], (doc) => {
			for (const text of texts) {
				const el = doc.createElement("noscript");
				el.textContent = text;
				doc.body.append(el);
			}
		});
	}
	const html = '<img src="/pixel?id=1">';
	const result = scan(html);
	assert.deepEqual(result.page, { fallback: true });
	assert.strictEqual(result.scripts.length, 0);
	assert.deepEqual(scan("<img", "/pixel?").page, {});
	for (const limited of [scan(" ".repeat(8192) + html), scan(...Array(32).fill("x"), html)]) {
		assert.deepEqual(limited.page, {});
		assert.strictEqual(limited.coverage.noscript?.truncated, true);
	}
});

test("Passive requests match host, path and initiator without retaining beacon URLs", () => {
	const entries = [
		"https://metrics.example.org.invalid/ping/a",
		"https://metrics.example.org/?target=/ping/a",
		"ftp://metrics.example.org/ping/a",
		"invalid",
	].map((name) => ({ name, initiatorType: "fetch" }));
	const name = "https://metrics.example.org/ping/a?secret";
	entries.push({ name, initiatorType: "img" });
	assert.strictEqual(
		collect({ requests }, '<script src="' + name + '"></script>', entries).page.metric,
		undefined,
	);
	entries.push({ name, initiatorType: "fetch" });
	const result = collect({ requests }, "", entries);
	assert.strictEqual(result.page.metric, true);
	assert.deepEqual(result.scripts, []);
	assert.strictEqual(JSON.stringify(result).includes("secret"), false);
});

test("long timing queries do not suppress passive host observations", () => {
	const name = "https://metrics.example.org/ping/submit?data=" + "x".repeat(9000);
	const result = collect({ requests }, "", [{ name, initiatorType: "fetch" }]);
	assert.deepEqual(result.page, { metric: true });
	assert.deepEqual(result.scripts, []);
});

test("DOM selectors skip inactive external scripts and keep non-executable data blocks", () => {
	const selectors = {
		loader: 'script[src$="/loader.js"]',
		embedded: 'script[type="application/json"][data-config]',
	};
	const data = '<script type="application/json" data-config>{}</script>';
	const active = '<script src="/loader.js"></script>';
	for (const inert of [
		'<script type="text/plain" src="/loader.js"></script>',
		'<script nomodule src="/loader.js"></script>',
		'<script src="data:text/plain,/loader.js"></script>',
		'<script src="https://user@cdn.test/loader.js"></script>',
	]) {
		assert.deepEqual(collect({ selectors }, inert + data).page, { embedded: true });
		assert.deepEqual(collect({ selectors }, inert + active).page, { loader: true });
	}
});
