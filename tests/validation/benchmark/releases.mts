import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { digest } from "../../../tools/evaluation/deployments/cohort.mts";
import type { Case } from "./cases.mts";

export function releases(): Case[] {
	const file = (name: string) => readFileSync(new URL("./node_modules/" + name, import.meta.url));
	const header = file("header.tpl");
	assert.equal(digest(header), "da27bd878cab252c6384f24d89eb0ed0211cafa0f1d7d8822ccdc860caa4a075");
	const meta = header.toString().match(/<meta name="generator" [^>]*>/)?.[0];
	assert(meta);
	const core = file("ui5-dbg.js");
	assert.equal(digest(core), "64a43bda04897710caa2ed35485d2efd79405a0b218b3f2919ff08064694b3ed");
	const url = "https://sdk.openui5.org/1.154.1/resources/sap-ui-core-dbg.js?preview=1";
	return [
		{
			id: "prestashop",
			expected: true,
			phase: "declaration",
			variant: "default-bootstrap",
			source: "PrestaShop 1.6.1.24 default-bootstrap header.tpl generator only",
			head: meta,
		},
		{
			id: "prestashop",
			expected: false,
			phase: "declaration",
			variant: "other-shop",
			source: "Original WooCommerce generator control",
			labels: [
				{
					id: "woocommerce",
					expected: "present",
					source: "Explicit WooCommerce generator declaration",
				},
			],
			head: '<meta name="generator" content="WooCommerce 9.6.0">',
		},
		{
			id: "ui5",
			expected: true,
			phase: "declaration",
			variant: "debug",
			source: "OpenUI5 1.154.1 debug bootstrap, inserted without executing",
			script: `document.querySelector("aside").innerHTML='<script src="${url}"></script>'`,
			extra: { [url]: core },
			verify: async (page) => {
				assert.equal(await page.locator("aside script").getAttribute("src"), url);
				assert(await page.evaluate(() => !("sap" in window)));
			},
		},
		{
			id: "ui5",
			expected: false,
			phase: "declaration",
			variant: "other-component",
			source: "Independent custom element with a local script",
			html: "<shop-card></shop-card>",
			script: 'customElements.define("shop-card", class extends HTMLElement {})',
		},
	];
}
