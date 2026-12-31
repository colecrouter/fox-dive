import { plan } from "@fox-dive/technologies/generated";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { JSDOM, VirtualConsole } from "jsdom";
import { test } from "vitest";
import { shareSelectors } from "./selectors.mts";

const body =
	'<main id="App" class="Root"><a id="one" href="/x">x</a><input type="EMAIL" name="a" autofocus>' +
	'<svg viewBox="0 0 1 1"><linearGradient id="g"/></svg><p lang="en"></p><p></p></main>';
const pages = [
	["<!doctype html>" + body, "https://fixture.invalid/#one"],
	["<!doctype html>" + body, "https://fixture.invalid/#g"],
	// Quirks mode ignores the case of classes and IDs.
	[body, "https://fixture.invalid/"],
	["", "https://fixture.invalid/"],
];
const selectors = [
	...new Set(Object.values(plan.selectors)),
	":target",
	":root",
	":scope",
	":scope > body",
	".root",
	"#app",
	".Root",
	"lineargradient",
	'[type="email"]',
	'[type="email" s]',
	"p:not([lang]):last-child",
	"main:has(> svg) a, p",
	"*|svg",
	":is(a, :bad)",
	"body p:nth-of-type(2)",
	// Invalid selectors must keep throwing, including on the second document.
	"a[",
	"::",
	"missing|a",
	"",
];

function results() {
	return pages.map(([html, url]) => {
		const { window } = new JSDOM(html, { url, virtualConsole: new VirtualConsole() });
		const { document } = window;
		const nodes = [...document.querySelectorAll("*")];
		const detached = document.implementation.createHTMLDocument();
		detached.body.innerHTML = html;
		const query = (root: Document, selector: string) => {
			const all = [...root.getElementsByTagName("*")];
			try {
				return [...root.querySelectorAll(selector)].map((node) => all.indexOf(node));
			} catch (error) {
				assert(error instanceof window.DOMException, "Errors belong to the queried page");
				return error.name;
			}
		};
		assert(nodes.length);
		const found = selectors.map((s) => [s, query(document, s), query(detached, s)]);
		window.close();
		return found;
	});
}

test("shared selector parses match the same elements as separate ones", (t) => {
	const separate = results();
	const restore = shareSelectors();
	assert(restore, "jsdom moved its selector parser. Fixtures still work but parse repeatedly");
	t.onTestFinished(restore);
	assert.deepEqual(results(), separate);
	// Page state differs between documents, so a leaked match would change these.
	const at = (page: number, selector: string) =>
		separate[page].find(([name]) => name === selector)?.[1];
	assert.notDeepEqual(at(0, ":target"), at(1, ":target"));
	assert.notDeepEqual(at(0, ".root"), at(2, ".root"));
	assert.equal(at(0, "a["), "SyntaxError");
});

test("each selector is parsed once across documents", (t) => {
	const parser = createRequire(import.meta.url)("jsdom/lib/jsdom/living/css/parse/parser.js");
	const original = parser.parseGrammar;
	let parses = 0;
	parser.parseGrammar = function (...args: unknown[]) {
		if (args[1] === "<selector-list>") parses++;
		return original.apply(this, args);
	};
	t.onTestFinished(() => {
		parser.parseGrammar = original;
	});
	const restore = shareSelectors();
	assert(restore);
	for (let i = 0; i < 3; i++) {
		const { window } = new JSDOM("<main></main>");
		assert(window.document.querySelector("main:not(.shared-once)"));
		window.close();
	}
	restore();
	assert.equal(parses, 1);
});
