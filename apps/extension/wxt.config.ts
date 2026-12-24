import { defineConfig } from "wxt";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "node:path";
import { technologies } from "../../packages/technologies/dist/production.mjs";
import { checkBundledModules } from "../../tools/notices.mts";
import { packageIcons } from "../../tools/catalog/icons.mts";

const root = resolve("../..");
const assets = resolve(root, "dist/assets");
const compact = process.env.FOX_COMPACT === "1";
const icons = packageIcons(technologies, resolve(root, "catalog/technologies"), assets);
console.log(icons.unique, "unique technology icons,", icons.bytes, "bytes");
if (icons.bytes > icons.unique * 1024) console.warn("Average icon exceeds 1 KiB");

export default defineConfig({
	imports: false,
	manifestVersion: 3,
	manifest: {
		name: "Fox Dive",
		description:
			"Identify technologies on the active page locally. Scans inspect page content and may request HTTPS scripts again.",
		permissions: ["activeTab", "scripting"],
		optional_permissions: ["webRequest"],
		action: { default_icon: { 16: "icon16.png", 24: "icon24.png", 32: "icon32.png" } },
		content_security_policy: {
			extension_pages:
				"script-src 'self' 'wasm-unsafe-eval'; object-src 'self'; connect-src 'self' https:",
		},
		icons: { 16: "icon16.png", 32: "icon32.png", 48: "icon48.png", 128: "icon128.png" },
	},
	webExt: { disabled: true },
	outDir: resolve(root, "dist"),
	outDirTemplate: compact ? "extension-compact{{modeSuffix}}" : "extension{{modeSuffix}}",
	zip: { artifactTemplate: compact ? "fox-dive.zip" : "fox-dive-100.zip" },
	vite: () => ({
		plugins: [
			svelte({ configFile: false }),
			{
				name: "fox-dive-notices",
				generateBundle(_, bundle) {
					for (const file of Object.values(bundle))
						if (file.type === "chunk") checkBundledModules(file.modules, true);
				},
			},
		],
		build: { target: "chrome120" },
		define: { __TECHNOLOGY_ICONS__: JSON.stringify(icons.icons) },
		resolve: {
			alias: [
				{
					find: /^@fox-dive\/technologies(?:\/generated)?$/,
					replacement: resolve(root, "packages/technologies/dist/production.mjs"),
				},
			],
		},
	}),
	hooks: {
		"build:publicAssets"(_, files) {
			files.push({ relativeDest: "PRIVACY.txt", absoluteSrc: resolve(root, "PRIVACY.md") });
			for (const relativeDest of [
				"LICENSE.txt",
				"engine.wasm",
				"signals.json",
				...new Set(Object.values(icons.icons)),
			]) {
				files.push({ relativeDest, absoluteSrc: resolve(assets, relativeDest) });
			}
			files.push({
				relativeDest: "THIRD_PARTY_NOTICES.txt",
				absoluteSrc: resolve(assets, "extension-notices.txt"),
			});
			files.push({
				relativeDest: "db.bin",
				absoluteSrc: resolve(assets, compact ? "compact.bin" : "catalog.bin"),
			});
		},
	},
});
