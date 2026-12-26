import { readFile } from "node:fs/promises";
import { bundle, type Asset, type Label, type Trial } from "./trial.mts";

type File = { path: string; type: string };
type Mount = Label & {
	body: string;
	scripts?: File[];
	css?: File[];
	app?: string;
	bundle?: string;
	fill?: string;
} & ({ selector: string; want?: never } | { want: string; selector?: never });

const root = new URL("./libraries/node_modules/", import.meta.url);
const script = (path: string) => ({ path, type: "text/javascript" });
const style = (path: string) => ({ path, type: "text/css" });
const cart = '<button id="action">Pack order</button> <output id="result">Pending</output>';
const filter =
	'<button id="action">Show available</button><ul><li>Apricots</li><li id="sold">Pears</li></ul><output id="result">2</output>';
const disclosure =
	'<details><summary id="action">Shipping details</summary><p>Ships tomorrow</p></details>';
const collapse = (attributes: string) =>
	`<button id="action" class="btn btn-primary" ${attributes} aria-expanded="false" aria-controls="result">Shipping details</button><div class="collapse" id="result"><p>Ships tomorrow</p></div>`;
const counter = (updates: string) =>
	`<button id="action" ${updates}>Add one</button> <output id="result">{{ n }}</output>`;
const vueForm =
	'<label>Recipient <input id="action" v-model="name"></label> <output id="result">{{ name }}</output>';
const alpineForm =
	'<div x-data="{name: \'\'}"><label>Recipient <input id="action" x-model="name"></label> <output id="result" x-text="name"></output></div>';
const html = (body: string, scripts: string[], css: string[]) =>
	`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Workshop</title>${css.map((url) => `<link rel="stylesheet" href="${url}">`).join("")}<style>main { margin: 2rem auto; max-width: 36rem; padding: 0 1rem; }</style></head><body><main><h1>Workshop</h1><div id="mount">${body}</div></main>${scripts.map((url) => `<script src="${url}"></script>`).join("")}</body></html>`;

const filterJS = (alias: string) => `${alias}('#action').on('click', function () {
  ${alias}('#sold').attr('hidden', 'hidden');
  ${alias}('#result').text('1');
});`;
const reactCounter = `
function Counter() {
  const [n, setN] = useState(0);
  return h('div', null, h('button', {id: 'action', onClick: () => setN(n + 1)}, 'Add one'),
    ' ', h('output', {id: 'result'}, n));
}
`;
const mounts: Mount[] = [
	{
		id: "jquery",
		pattern: "library-01 jquery-old@1.12.4",
		expected: true,
		body: filter,
		scripts: [script("jquery-old/dist/jquery.min.js")],
		app: filterJS("$"),
		want: "1",
	},
	{
		id: "jquery",
		pattern: "library-02 jquery@3.7.1",
		expected: true,
		body: cart,
		bundle: `import $ from 'jquery';
    $('#mount').on('click', '#action', () => $('#result').text('Packed'));`,
		want: "Packed",
	},
	{
		id: "jquery",
		pattern: "library-03 cash-dom@8.1.5",
		expected: false,
		body: filter,
		bundle: `import $ from 'cash-dom'; ${filterJS("$")}`,
		want: "1",
	},
	{
		id: "jquery",
		pattern: "library-04 umbrellajs@3.3.3",
		expected: false,
		body: cart,
		bundle: `import u from 'umbrellajs';
    u('#mount').on('click', '#action', () => u('#result').text('Packed'));`,
		want: "Packed",
	},
	{
		id: "bootstrap",
		pattern: "library-05 bootstrap-old@3.4.1 + jquery-old@1.12.4",
		expected: true,
		body: collapse('data-toggle="collapse" data-target="#result"'),
		scripts: [
			script("jquery-old/dist/jquery.min.js"),
			script("bootstrap-old/dist/js/bootstrap.min.js"),
		],
		css: [style("bootstrap-old/dist/css/bootstrap.min.css")],
		selector: "#result.in",
	},
	{
		id: "bootstrap",
		pattern: "library-06 bootstrap@5.3.8",
		expected: true,
		body: collapse('data-bs-toggle="collapse" data-bs-target="#result"'),
		bundle: `import 'bootstrap/js/dist/collapse';`,
		css: [style("bootstrap/dist/css/bootstrap.min.css")],
		selector: "#result.show",
	},
	{
		id: "bootstrap",
		pattern: "library-07 bulma@1.0.4",
		expected: false,
		body: disclosure,
		css: [style("bulma/css/bulma.min.css")],
		selector: "details[open]",
	},
	{
		id: "bootstrap",
		pattern: "library-08 @picocss/pico@2.1.1",
		expected: false,
		body: disclosure,
		css: [style("@picocss/pico/css/pico.min.css")],
		selector: "details[open]",
	},
	{
		id: "vue",
		pattern: "library-09 vue-old@2.7.16",
		expected: true,
		body: vueForm,
		scripts: [script("vue-old/dist/vue.min.js")],
		app: `new Vue({el: '#mount', data: {name: ''}});`,
		fill: "Avery",
		want: "Avery",
	},
	{
		id: "vue",
		pattern: "library-10 vue@3.5.26",
		expected: true,
		body: "",
		bundle: `import {createApp, h, ref} from 'vue';
    createApp({setup() {
      const n = ref(0);
      return () => h('div', [h('button', {id:'action', onClick: () => n.value++}, 'Add one'),
        ' ', h('output', {id:'result'}, n.value)]);
    }}).mount('#mount');`,
		want: "1",
	},
	{
		id: "vue",
		pattern: "library-11 petite-vue@0.4.1",
		expected: false,
		body: counter('@click="n++"'),
		bundle: `import {createApp} from 'petite-vue';
    createApp({n: 0}).mount('#mount');`,
		want: "1",
	},
	{
		id: "vue",
		pattern: "library-12 alpinejs@3.15.3",
		expected: false,
		body: alpineForm,
		bundle: `import Alpine from 'alpinejs'; window.Alpine = Alpine; Alpine.start();`,
		fill: "Avery",
		want: "Avery",
	},
	{
		id: "react",
		pattern: "library-13 react-old@17.0.2 + react-dom-old@17.0.2",
		expected: true,
		body: "",
		scripts: [
			script("react-old/umd/react.production.min.js"),
			script("react-dom-old/umd/react-dom.production.min.js"),
		],
		app: `const h = React.createElement;
    function Cart() {
      const [label, setLabel] = React.useState('Pending');
      return h('div', null, h('button', {id:'action', onClick: () => setLabel('Packed')}, 'Pack order'),
        ' ', h('output', {id:'result'}, label));
    }
    ReactDOM.render(h(Cart), document.getElementById('mount'));`,
		want: "Packed",
	},
	{
		id: "react",
		pattern: "library-14 react@19.2.3 + react-dom@19.2.3",
		expected: true,
		body: "",
		bundle: `import {createElement as h, useState} from 'react';
    import {createRoot} from 'react-dom/client'; ${reactCounter}
    createRoot(document.getElementById('mount')).render(h(Counter));`,
		want: "1",
	},
	{
		id: "react",
		pattern: "library-15 preact@10.28.1",
		expected: false,
		body: "",
		bundle: `import {h, render} from 'preact'; import {useState} from 'preact/hooks';
    ${reactCounter} render(h(Counter), document.getElementById('mount'));`,
		want: "1",
	},
	{
		id: "react",
		pattern: "library-16 lit@3.3.2",
		expected: false,
		body: "<order-counter></order-counter>",
		bundle: `import {LitElement, html} from 'lit';
    class OrderCounter extends LitElement {
      static properties = {n: {state: true}};
      constructor() { super(); this.n = 0; }
      render() {
        return html\`<button id="action" @click=\${() => this.n++}>Add one</button>
          <output id="result">\${this.n}</output>\`;
      }
    }
    customElements.define('order-counter', OrderCounter);`,
		want: "1",
	},
];

async function resources(mount: Mount) {
	const assets = new Map<string, Asset>();
	async function register(items: File[] = [], extension: string) {
		// Keep the asset manifest independent of file read completion order.
		const paths = [];
		for (const [i, { path, type }] of items.entries()) {
			const url = `/assets/${i + 1}.${extension}`;
			assets.set(url, { body: await readFile(new URL(path, root)), contentType: type });
			paths.push(url);
		}
		return paths;
	}
	const scripts = await register(mount.scripts, "js");
	const css = await register(mount.css, "css");
	const body = mount.bundle ? await bundle("libraries", mount.bundle) : mount.app;
	if (body) {
		assets.set("/assets/main.js", { body, contentType: "text/javascript" });
		scripts.push("/assets/main.js");
	}
	assets.set("/", { body: html(mount.body, scripts, css), contentType: "text/html" });
	return assets;
}

export async function* libraries(): AsyncGenerator<Trial> {
	for (const mount of mounts) {
		const { id, pattern, expected, selector, want, fill } = mount;
		yield {
			id,
			pattern,
			expected,
			assets: await resources(mount),
			async activate(page) {
				const action = page.locator("#action");
				if (fill) await action.fill(fill);
				else await action.click();
				if (selector) await page.locator(selector).waitFor();
				else
					await page
						.locator("#result")
						.filter({ hasText: new RegExp("^" + want + "$") })
						.waitFor();
			},
		};
	}
}
