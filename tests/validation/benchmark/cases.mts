import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { build } from "esbuild";
import type { Page } from "playwright";
import { digest } from "../../../tools/evaluation/deployments/cohort.mts";
import pkg from "./package.json" with { type: "json" };

const modules = join(import.meta.dirname, "node_modules");
const file = (path: string) => readFileSync(join(modules, path));
const require = createRequire(import.meta.url);

export type Case = {
	id: string;
	expected: boolean;
	variant: string;
	phase: string;
	source: string;
	labels?: { id: string; expected: "present" | "absent" | "unknown"; source: string }[];
	head?: string;
	html?: string;
	script?: string | Buffer;
	extra?: Record<string, string | Buffer>;
	error?: string;
	verify?: (page: Page) => Promise<void>;
};

const present = (id: string, source: string) => ({ id, expected: "present" as const, source });
const visible = (text: string) => async (page: Page) => {
	await page.getByText(text, { exact: true }).first().waitFor();
};

async function bundle(contents: string, owner?: string) {
	const result = await build({
		stdin: { contents, resolveDir: import.meta.dirname },
		bundle: true,
		minify: true,
		write: false,
		metafile: true,
		legalComments: "none",
		conditions: ["production"],
		define: { "process.env.NODE_ENV": '"production"' },
	});
	if (!owner)
		assert(
			!Object.keys(Object.values(result.metafile.outputs)[0].inputs).some((p) =>
				p.includes("node_modules/"),
			),
		);
	if (owner)
		assert(
			Object.entries(Object.values(result.metafile.outputs)[0].inputs).some(
				([path, input]) => path.includes("node_modules/" + owner + "/") && input.bytesInOutput > 0,
			),
			owner,
		);
	return result.outputFiles[0].text;
}

function redoc(): Case {
	const path = join(modules, "redoc-2.1.5.tgz");
	assert.equal(
		digest(readFileSync(path)),
		"37bf41c2d864aa515500d630137870c26a7876b601f746c36cecc45fdde3f2dd",
	);
	const extract = (suffix: string) =>
		execFileSync("tar", ["-xOf", path, "package/bundles/redoc.standalone.js" + suffix], {
			maxBuffer: 10_000_000,
		});
	const code = extract("");
	assert.equal(digest(code), "be5c3330c8c35b8fceb29a5b7552ad45bffc2fd9494fe2e1a82fa94179eb5f8f");
	const { sources }: { sources: string[] } = JSON.parse(extract(".map").toString());
	const mapped = (name: string) => sources.some((s) => s.includes("/node_modules/" + name + "/"));
	assert(!mapped("formik"));
	const labels = [
		"react",
		"react-dom",
		"dompurify",
		"mobx",
		"styled-components",
		"marked",
		"core-js",
		"prismjs",
	].map((id) => {
		assert(mapped(id));
		return present(id, "Redoc 2.1.5 standalone source map");
	});
	return {
		id: "formik",
		expected: false,
		variant: "redoc",
		phase: "embedded",
		source: "Redoc 2.1.5 standalone source map lists Babel helpers and no Formik module",
		labels,
		script: code,
		extra: {
			// The standalone application's footer always requests its logo.
			"https://cdn.redoc.ly/redoc/logo-mini.svg":
				'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
			"/start.js":
				'Redoc.init({openapi:"3.0.0",info:{title:"Local API",version:"1"},paths:{}},{disableGoogleFont:true},document.querySelector("aside"))',
		},
		verify: async (page) => {
			await page.locator("aside h1").filter({ hasText: "Local API" }).waitFor();
		},
	};
}

export async function cases(): Promise<Case[]> {
	for (const [name, pin] of Object.entries(pkg.dependencies)) {
		assert.equal(
			JSON.parse(file(name + "/package.json").toString()).version,
			pin.split("@").at(-1),
			name,
		);
	}
	const riot = { id: "riot", expected: true };
	const legacy = {
		...riot,
		variant: "legacy",
		source: "riot 3.13.2 browser compiler",
		html: '<weather-card></weather-card><script type="riot/tag"><weather-card><p>Sunny</p></weather-card></script>',
	};
	const dataSrc = {
		...legacy,
		variant: "legacy-data-src",
		html: '<weather-card></weather-card><script type="riot/tag" data-src="/card.tag"></script>',
	};
	const modern = {
		...riot,
		variant: "external",
		source: "riot 9.4.11 browser compiler",
		html: '<weather-card></weather-card><script type="riot" src="/card.riot"></script>',
	};
	const effect = {
		id: "effect-ui",
		expected: true,
		source: "effect 4.2.2",
		labels: [present("effect", "Retained effect modules")],
	};
	const component = `import { Html } from "effect/ui/html";
 import { Schema } from "effect";
 const Card=Html.component({name:"Weather",model:Schema.Struct({}),message:Schema.Never}).make({
 init:()=>({}),update:($)=>$.model,view:h=>h.h1("Sunny")});`;
	const mount = `import { BrowserHost } from "effect/ui/html";
 import { Effect,Layer } from "effect";
 Effect.runFork(Layer.launch(BrowserHost.mount(Card,{},document.querySelector("aside"))))`;
	const react = {
		id: "react",
		expected: true,
		variant: "menu",
		source: "react and react-dom 18.3.1 server renderer",
	};
	const { createElement } = require("react");
	const { renderToString } = require("react-dom/server");
	const html = renderToString(createElement("button", null, "Home"));
	const client = await bundle(
		`import {createElement,useState,useEffect} from "react";
 import {hydrateRoot} from "react-dom/client";
 const root=document.querySelector("aside"), original=root.firstChild;
 function Menu(){
 const [name,set]=useState("Home");useEffect(()=>{window.original=original},[]);
 return createElement("button",{onClick:()=>{history.pushState(null,"","/next");set("Next")}},name);
 }
 hydrateRoot(root,createElement(Menu),{onRecoverableError:e=>{throw e}});
 `,
		"react-dom",
	);
	const optional = {
		...effect,
		variant: "optional",
		html: "<button>Load</button>",
		script: await bundle(
			`import { Effect } from "effect";
 document.querySelector("button").onclick=()=>Effect.runSync(Effect.sync(()=>import(window.location.origin+"/widget.js")))`,
			"effect",
		),
	};
	const helper = {
		variant: "babel",
		phase: "executed",
		expected: false,
	};
	return [
		{ ...legacy, phase: "declaration" },
		{
			...legacy,
			phase: "mounted",
			script: file("riot-legacy/riot+compiler.min.js"),
			extra: { "/start.js": 'riot.mount("*")' },
			verify: visible("Sunny"),
		},
		{ ...dataSrc, phase: "declaration" },
		{
			...dataSrc,
			phase: "mounted",
			script: file("riot-legacy/riot+compiler.min.js"),
			extra: {
				"/card.tag": "<weather-card><p>Sunny</p></weather-card>",
				"/start.js": 'riot.mount("*")',
			},
			verify: visible("Sunny"),
		},
		{
			...dataSrc,
			source: "Inert template with the same .tag path",
			expected: false,
			phase: "template",
			html: dataSrc.html.replace("riot/tag", "text/x-template"),
		},
		{ ...modern, phase: "declaration" },
		{
			...modern,
			phase: "mounted",
			script: file("riot/riot+compiler.min.js"),
			extra: {
				"/card.riot": "<weather-card><p>Sunny</p></weather-card>",
				"/start.js": 'riot.compile().then(()=>riot.mount("weather-card"))',
			},
			verify: visible("Sunny"),
		},
		{
			...riot,
			variant: "private",
			source: "riot 9.4.11 ESM component",
			phase: "embedded",
			script: await bundle(
				`import { component } from "riot";
 component({name:"weather-card",template:t=>t("<p>Sunny</p>",[])})(document.querySelector("aside"))`,
				"riot",
			),
			verify: async (page) => {
				await visible("Sunny")(page);
				assert(await page.evaluate(() => !("riot" in window)));
			},
		},
		{
			...riot,
			expected: false,
			phase: "getter",
			variant: "custom-element",
			source: "native element and throwing accessor",
			html: "<weather-card>Sunny</weather-card>",
			script:
				'Object.defineProperty(window,"riot",{get(){document.body.dataset.read="1";throw Error("accessed")}})',
		},
		{ ...optional, phase: "idle", expected: false },
		{
			...optional,
			phase: "loaded",
			extra: { "/widget.js": await bundle(component + mount, "effect") },
			verify: async (page) => {
				await page.getByRole("button").click();
				await visible("Sunny")(page);
			},
		},
		{
			...effect,
			phase: "executed",
			variant: "core",
			expected: false,
			script: await bundle(
				'import { Effect } from "effect"; document.querySelector("aside").textContent=Effect.runSync(Effect.succeed("Sunny"))',
				"effect",
			),
			verify: visible("Sunny"),
		},
		{
			...effect,
			phase: "declaration",
			variant: "unmounted",
			script: await bundle(component + "window.widget=Card", "effect"),
			verify: async (page) => {
				assert(
					await page.evaluate(
						() => "widget" in window && !document.querySelector("aside")!.childNodes.length,
					),
				);
			},
		},
		{
			...effect,
			phase: "embedded",
			variant: "mounted",
			script: await bundle(component + mount, "effect"),
			verify: visible("Sunny"),
		},
		{
			...effect,
			phase: "failed-startup",
			variant: "retained",
			script: await bundle(
				component +
					'if(!document.querySelector("#config")) throw Error("missing configuration");' +
					mount,
				"effect",
			),
			error: "missing configuration",
		},
		{
			...effect,
			phase: "removed",
			variant: "tree-shaken",
			expected: false,
			labels: [],
			script: await bundle(
				'import { BrowserHost } from "effect/ui/html"; if(false) window.host=BrowserHost.mount;',
			),
		},
		{ ...react, phase: "ssr", html },
		...["hydrated", "navigation"].map((phase) => ({
			...react,
			phase,
			html,
			labels: [present("react-dom", "react-dom 18.3.1 hydrateRoot")],
			script: client,
			verify: async (page: Page) => {
				await page.waitForFunction(() => "original" in window);
				if (phase === "navigation") {
					await page.getByRole("button").click();
					await visible("Next")(page);
					assert.equal(new URL(page.url()).pathname, "/next");
				}
				assert(
					await page.evaluate(
						() => document.querySelector("button") === Reflect.get(window, "original"),
					),
				);
			},
		})),
		{
			id: "formik",
			expected: true,
			variant: "hook",
			phase: "mounted",
			source: "formik 2.4.9 useFormik",
			labels: [
				present("react", "React 18.3.1 component"),
				present("react-dom", "react-dom 18.3.1 createRoot"),
			],
			script: await bundle(
				`import {createElement} from "react";import {createRoot} from "react-dom/client";import {useFormik} from "formik";
 function Form(){const form=useFormik({initialValues:{name:"Sunny"},onSubmit:()=>{}});return createElement("input",form.getFieldProps("name"))}
 createRoot(document.querySelector("aside")).render(createElement(Form))`,
				"formik",
			),
			verify: async (page) => assert.equal(await page.locator("input").inputValue(), "Sunny"),
		},
		{
			id: "dompurify",
			expected: true,
			phase: "executed",
			variant: "sanitize",
			source: "dompurify 3.5.2",
			script: await bundle(
				`import purify from "dompurify";document.querySelector("aside").innerHTML=purify.sanitize('<b onclick="bad()">Sunny</b>')`,
				"dompurify",
			),
			verify: async (page) => assert.equal(await page.locator("aside").innerHTML(), "<b>Sunny</b>"),
		},
		{
			...helper,
			source: "@babel/runtime 7.12.5 helper pair",
			id: "formik",
			script: await bundle(
				`import merge from "helpers-old/helpers/esm/extends";import omit from "helpers-old/helpers/esm/objectWithoutPropertiesLoose";
 document.querySelector("aside").textContent=omit(merge({}, {title:"Sunny",extra:1}),["extra"]).title`,
				"helpers-old",
			),
			verify: visible("Sunny"),
		},
		{
			...helper,
			source: "@babel/runtime 8.1.8 slicedToArray",
			id: "dompurify",
			script: await bundle(
				`import split from "@babel/runtime/helpers/slicedToArray";document.querySelector("aside").textContent=split(new Set(["Sunny"]),1)[0]`,
				"@babel/runtime",
			),
			verify: visible("Sunny"),
		},
		redoc(),
	];
}
