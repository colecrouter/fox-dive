import assert from "node:assert/strict";
import { after, test } from "node:test";
import { Script } from "node:vm";
import { JSDOM } from "jsdom";
import { discover } from "@fox-dive/browser/discover";

const { window } = new JSDOM("", { url: "https://fixture.invalid/" });
after(() => window.close());
const script = window.document.createElement("script");
window.document.body.append(script);
const plan = {
	selectors: {},
	hosts: {},
	paths: [],
	probes: [
		{ key: "ace", probe: { inlineAny: ["ace.edit("] } },
		{ key: "mixpanel", probe: { inlineAny: ["mixpanel.init("] } },
		{ key: "next", probe: { inlineAny: ["self.__next_f.push("] } },
		{ key: "queue", probe: { inlineAll: ["_hsq", "push(["] } },
		{ key: "pair", probe: { inlineAll: ["Demo.start(", "Demo.render("] } },
		{ key: "config", probe: { inlineAll: ["gtm.start", "//demo.invalid/", "GTM-"] } },
	],
};

function scan(source: string) {
	// Validate the fixture without executing page code.
	new Script(source);
	script.text = source;
	const result = discover(plan, window.document, window.location, { getEntriesByType: () => [] });
	assert.equal(result.scripts[0].code, source);
	return result.page;
}

test("division after postfix updates, calls and groups leaves following declarations visible", () => {
	for (const source of [
		"let n=0; n++ / 10; self.__next_f.push([])",
		"let n=0; n-- /* count */ / 10; self.__next_f.push([])",
		"obj.if(x) / 2; self.__next_f.push([])",
		"obj.return / 2; self.__next_f.push([])",
		"if (ok) (num + 2) / 3; self.__next_f.push([])",
		"const n = (get(x) / 2) / 3; self.__next_f.push([])",
	])
		assert.deepEqual(scan(source), { next: true }, source);
	for (const source of [
		"let pos=0; const x=pos++ / 100; mixpanel.init('token')",
		"const x = counts[i]-- / total; mixpanel.init('token')",
		"let n=1; ++n / 10; mixpanel.init('token')",
		"const s = `ratio ${n++ / 10} ${mixpanel.init('token')}`",
	])
		assert.deepEqual(scan(source), { mixpanel: true }, source);
});

test("statement bodies can start with a regex after a nested control condition", () => {
	for (const source of [
		"if(x) /mixpanel.init()/.test(x)",
		"if /* condition */ (ok && test((x))) /* body */ /mixpanel.init()/.test(x)",
		"if (x) run(); else /mixpanel.init()/.test(x)",
		"while (check(x)) /mixpanel.init()/.exec(x)",
		"for (const x of items) /mixpanel.init()/.test(x)",
		"async function f(){for await (const x of items) /mixpanel.init()/.test(x)}",
		"do /mixpanel.init()/.test(x); while(false)",
		"let n=0; n+++ /mixpanel.init()/.test(x)",
		"const text = `match ${/mixpanel.init()/.test(x)}`",
		"const text = `${(() => { if (x) /mixpanel.init()/.test(x) })()}`",
	])
		assert.deepEqual(scan(source), {}, source);
	const mixed = "if (ok()) /['\"]mixpanel.init()/.test(x); ace.edit('box')";
	assert.deepEqual(scan(mixed), { ace: true });
});

test("contextual of and statement blocks distinguish division from regex literals", () => {
	for (const source of [
		"const of = 3; let n = of / 2; // mixpanel.init()",
		"for (const x of /mixpanel.init()/.exec(input)) use(x)",
		"for (const x of /* source */ /mixpanel.init()/.exec(input)) use(x)",
		"if (ready) {} /mixpanel.init()/.test(input)",
		"if (ready) { while (x) { x-- } } /* done */ /mixpanel.init()/.test(input)",
		"if (ready) {} else {} /mixpanel.init()/.test(input)",
		"try { run() } catch (err) {} /mixpanel.init()/.test(input)",
	])
		assert.deepEqual(scan(source), {}, source);
	for (const source of [
		"const of=1; let count=of / 2; mixpanel.init('token')",
		"for (let of=4; of / 2; of--) mixpanel.init()",
		"const ratio = { value: 1 } / 2; mixpanel.init()",
		"if (x) {} /ace.edit()/.test(x); mixpanel.init()",
	])
		assert.deepEqual(scan(source), { mixpanel: true }, source);
});

test("directives and legacy comments leave subsequent code visible", () => {
	for (const prefix of [
		"#! /usr/bin/env node mixpanel.init()\n",
		"//# sourceURL=mixpanel.init()\u2028",
		"<!-- mixpanel.init()\r\n",
		"  --> mixpanel.init()\n",
		"/* old */ --> mixpanel.init()\n",
		'"mixpanel.init()"; "use strict"; ',
	])
		assert.deepEqual(scan(prefix + "ace.edit()"), { ace: true }, prefix);
	assert.deepEqual(scan("let n=2; while(n-->0) ace.edit()"), { ace: true });
});

test("a source fragment starts at an identifier boundary", () => {
	for (const source of [
		"workspace.edit('invoice')",
		"trace.edit()",
		"window.$ace.edit()",
		"_ace.edit()",
		"πace.edit()",
		"𐐀ace.edit()",
		"app2mixpanel.init()",
		"myself.__next_f.push([])",
		"window.other_hsq.push([0])",
		"window._hsqBackup.push([0])",
	])
		assert.deepEqual(scan(source), {}, source);
	for (const source of [
		"window.ace.edit('invoice')",
		"trace.edit();ace.edit()",
		"'use strict'; ace.edit()",
		"const s = `before ${ace.edit()} after`",
	])
		assert.deepEqual(scan(source), { ace: true }, source);
});

test("a second code fragment cannot promote quoted tutorial text to a declaration", () => {
	for (const source of [
		"const rows=[]; rows.push(['_hsq.push([0])'])",
		"rows.push([`_hsq.push([0])`])",
		"rows.push(['_hsq'])",
		"function example(){ return ['_hsq'] } rows.push([0])",
		"const _hsq = []; const note = 'push([0])'",
		"Demo.start(); log('Demo.render()')",
		"Demo.start(); const example = `x ${1} Demo.render()`",
		"const u = '//demo.invalid/GTM-X'; const message = ok ? 'gtm.start' : 'x'",
	])
		assert.deepEqual(scan(source), {}, source);
	for (const source of [
		"var _hsq = window._hsq || []; _hsq.push(['trackPageView'])",
		"window['_hsq'].push([0])",
		"const s = `before ${_hsq.push([0])} after`",
		"rows.push(['_hsq.push([0])']); window._hsq.push([0])",
	])
		assert.deepEqual(scan(source), { queue: true }, source);
	assert.deepEqual(scan("Demo.start(); Demo.render()"), { pair: true });
	for (const source of [
		"send({'gtm.start':Date.now()},'https://demo.invalid/GTM-SHOP')",
		'const c = {x:1, "gtm.start" /* field */ :42}; load("//demo.invalid/" + "GTM-X")',
	])
		assert.deepEqual(scan(source), { config: true }, source);
});
