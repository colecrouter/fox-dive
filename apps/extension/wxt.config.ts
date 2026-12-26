import { defineConfig } from "wxt";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "node:path";
import { technologies } from "../../packages/technologies/dist/production.mjs";
import { checkBundledModules } from "../../tools/notices.mts";
import { packageIcons } from "../../tools/catalog/icons.mts";

const root = resolve("../..");
const assets = resolve(root, "dist/assets");
const icons = packageIcons(technologies, resolve(root, "catalog/technologies"), assets);
console.log(icons.unique, "unique technology icons,", icons.bytes, "bytes");
if (icons.bytes > icons.unique * 1.5 * 1024) console.warn("Average icon exceeds 1.5 KiB");

export function extensionConfig(firefox: boolean) {
	return defineConfig({
		imports: false,
		manifestVersion: 3,
		manifest: ({ browser }) => {
			if ((browser === "firefox") !== firefox)
				throw Error("Use the matching WXT browser and config.");
			return {
				...(firefox
					? {
							browser_specific_settings: {
								gecko: {
									id: "{15f76de5-f901-4572-ac2d-7252615605ef}",
									strict_min_version: "153.0",
									data_collection_permissions: { required: ["browsingActivity"] },
								},
							},
							optional_host_permissions: ["http://*/*", "https://*/*"],
						}
					: { side_panel: { default_path: "popup.html?sidebar" } }),
				name: "Fox Dive",
				description:
					"Identify technologies on the active page locally. Scans inspect page content and may request HTTPS scripts again.",
				permissions: [
					"activeTab",
					"scripting",
					"webRequest",
					...(firefox ? ["storage" as const, "alarms" as const] : ["sidePanel" as const]),
				],
				action: { default_icon: { 16: "icon16.png", 24: "icon24.png", 32: "icon32.png" } },
				content_security_policy: {
					extension_pages:
						"script-src 'self' 'wasm-unsafe-eval'; object-src 'self'; connect-src 'self' https:",
				},
				icons: { 16: "icon16.png", 32: "icon32.png", 48: "icon48.png", 128: "icon128.png" },
			};
		},
		webExt: { disabled: true },
		outDir: resolve(root, "dist"),
		outDirTemplate: firefox ? "extension-firefox{{modeSuffix}}" : "extension{{modeSuffix}}",
		zip: { zipSources: false, artifactTemplate: firefox ? "fox-dive-firefox.zip" : "fox-dive.zip" },
		vite: () => ({
			plugins: [
				svelte({ configFile: false }),
				{
					name: "fox-dive-notices",
					generateBundle(_, bundle) {
						for (const file of Object.values(bundle))
							if (file.type === "chunk") checkBundledModules(file.modules, true, firefox);
					},
				},
			],
			build: { target: firefox ? "firefox153" : "chrome120" },
			define: {
				__FOX_FIREFOX__: JSON.stringify(firefox),
				__FOX_SIDEBAR__: JSON.stringify(!firefox),
				__TECHNOLOGY_ICONS__: JSON.stringify(icons.icons),
			},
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
					absoluteSrc: resolve(assets, firefox ? "firefox-notices.txt" : "extension-notices.txt"),
				});
				files.push({
					relativeDest: "db.bin",
					absoluteSrc: resolve(assets, "catalog.bin"),
				});
			},
		},
	});
}
export default extensionConfig(false);
