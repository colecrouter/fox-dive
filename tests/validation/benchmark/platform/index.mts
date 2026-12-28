import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks, createRequire } from "node:module";
import type { Case } from "../cases.mts";
import pkg from "./package.json" with { type: "json" };

const require = createRequire(import.meta.url);
const pins = pkg.dependencies;

async function nextPage(name: "next" | "@blitzjs/next", suppress: boolean): Promise<Case> {
	const { createElement } = require("react");
	const { renderToHTML } = require(name + "/dist/server/render");
	const Component = () =>
		createElement(
			"main",
			null,
			suppress && name !== "next"
				? createElement(require("@blitzjs/next/dist/stdlib/blitz-app-root").NoPageFlicker)
				: null,
			"Shop",
		);
	const result = await renderToHTML(
		{ url: "/", headers: {} },
		{},
		"/",
		{},
		{
			App: require(name + "/app").default,
			Document: require(name + "/document").default,
			Component,
			buildId: "local",
			buildManifest: {
				pages: { "/": [], "/_app": [] },
				polyfillFiles: [],
				devFiles: [],
				lowPriorityFiles: [],
			},
			reactLoadableManifest: {},
		},
	);
	const expected = name !== "next";
	const document: string = (await require(name + "/dist/server/utils").resultToChunks(result)).join(
		"",
	);
	assert.match(document, /id="__NEXT_DATA__"/);
	assert.equal(document.includes("superjsonProps"), expected);
	assert.equal(document.includes("blitz-first-render-complete"), expected && suppress);
	return {
		id: "blitz",
		labels: [
			{ id: "react", expected: "present", source: "React 18.3.1 server renderer" },
			{
				id: "next-js",
				expected: "present",
				source: name + " " + pins[name] + " Next.js renderer and serialized page data",
			},
		],
		expected,
		variant: expected ? (suppress ? "legacy-flicker" : "legacy-default") : "plain-next",
		phase: "ssr",
		source: `${name} ${pins[name]} renderToHTML, NoPageFlicker=${suppress}`,
		html: document.slice(document.indexOf("<head>")).replace(/<\/?(head|body|html)>/g, ""),
	};
}

function expo(hydrate: boolean): Case {
	const { injectAssetsIntoHtml } = require("@expo/router-server/build/utils/html");
	const path = "/_expo/static/js/web/entry.js";
	const document = injectAssetsIntoHtml("<head></head><body></body>", {
		assets: { css: [], js: [path] },
		hydrate,
	});
	assert.equal(document.includes("__EXPO_ROUTER_HYDRATE__"), hydrate);
	assert(document.includes(path));
	return {
		id: "expo-router",
		expected: hydrate,
		variant: hydrate ? "hydration" : "expo-spa",
		phase: "declaration",
		source: `@expo/router-server ${pins["@expo/router-server"]} injectAssetsIntoHtml, hydrate=${hydrate}`,
		html: document.replace(/<\/?(head|body)>/g, ""),
		extra: { [path]: "/* local entry */" },
		verify: async (page) => {
			assert.equal(
				await page.evaluate(() => Reflect.get(globalThis, "__EXPO_ROUTER_HYDRATE__")),
				hydrate || undefined,
			);
		},
	};
}

function shopify(variant: "perf-kit" | "optional-modules" | "shopify-admin"): Case {
	const expected = variant !== "shopify-admin";
	const optional = variant === "optional-modules";
	let scripts: string;
	let source: string;
	if (expected) {
		const { renderShopifyScriptTags } = require("@shopify/hydrogen");
		const tags: string[] = renderShopifyScriptTags({
			shop: { shopId: "123", storefrontId: "456", myshopifyDomain: "local.myshopify.com" },
			account: optional,
			inbox: optional,
			shopifyAnalytics: false,
		});
		scripts = tags.filter((tag) => tag.startsWith("<script") && tag.includes(' src="')).join("");
		assert.match(scripts, /data-application="hydrogen"/);
		assert.match(scripts, /shopify-perf-kit-spa/);
		for (const module of ["shopify-account", "shopify-inbox"]) {
			assert.equal(scripts.includes(module), optional);
		}
		source = `@shopify/hydrogen ${pins["@shopify/hydrogen"]} renderShopifyScriptTags, account and inbox=${optional}`;
	} else {
		const { createElement } = require("react");
		const { renderToStaticMarkup } = require("react-dom/server");
		const { StaticRouter } = require("react-router");
		const { AppProvider } = require("@shopify/shopify-app-react-router/react");
		scripts = renderToStaticMarkup(
			createElement(
				StaticRouter,
				{ location: "/" },
				createElement(AppProvider, { apiKey: "local" }),
			),
		);
		assert.match(scripts, /shopifycloud\/app-bridge.js/);
		source = `@shopify/shopify-app-react-router ${pins["@shopify/shopify-app-react-router"]} AppProvider`;
	}
	const extra: Record<string, string> = {};
	const html = scripts;
	for (const [, url] of html.matchAll(/src="([^"]+)"/g)) {
		assert.equal(new URL(url).origin, "https://cdn.shopify.com");
		extra[url.replaceAll("&amp;", "&")] = "/* local stub */";
	}
	return { id: "hydrogen", expected, variant, phase: "declaration", html, extra, source };
}

export async function platformCases(): Promise<Case[]> {
	for (const [name, version] of Object.entries(pins)) {
		const path = new URL(`node_modules/${name}/package.json`, import.meta.url);
		assert.equal(JSON.parse(readFileSync(path, "utf8")).version, version, name);
	}
	const cases = [
		shopify("perf-kit"),
		shopify("optional-modules"),
		shopify("shopify-admin"),
		expo(true),
		expo(false),
		await nextPage("next", false),
	];
	const hooks = registerHooks({
		resolve(specifier, context, resolve) {
			if (specifier === ".blitz" && context.parentURL?.includes("/node_modules/@blitzjs/next/"))
				return resolve(require.resolve("./routes.cjs"), context);
			if (
				context.parentURL?.includes("/node_modules/@blitzjs/next/") &&
				specifier.startsWith("next/")
			) {
				return resolve("@blitzjs/" + specifier, context);
			}
			return resolve(specifier, context);
		},
	});
	try {
		cases.push(await nextPage("@blitzjs/next", true), await nextPage("@blitzjs/next", false));
	} finally {
		hooks.deregister();
	}
	return cases;
}
