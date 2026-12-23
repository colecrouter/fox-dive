import { defineConfig } from "wxt";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "node:path";
import source from "../../apps/extension/manifest.json";
import { technologies } from "../../packages/technologies/dist/production.mjs";
import { packageIcons } from "../../tools/catalog/icons.mts";

const { manifest_version: manifestVersion, ...manifest } = source;
const root = resolve("../..");
const { icons } = packageIcons(
  technologies,
  resolve(root, "catalog/technologies"),
  resolve("dist/icons-cache"),
);
const compact = process.env.FOX_COMPACT === "1";
const variant = compact ? "extension-compact" : "extension";
const built = resolve(root, "dist", variant);

export default defineConfig({
  imports: false,
  manifest,
  manifestVersion,
  webExt: { disabled: true },
  outDirTemplate: variant + "{{modeSuffix}}",
  zip: { artifactTemplate: variant + ".zip" },
  vite: () => ({
    plugins: [svelte({ configFile: false })],
    server: { fs: { allow: [root] } },
    define: { __TECHNOLOGY_ICONS__: JSON.stringify(icons) },
    resolve: {
      dedupe: ["svelte"],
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
      for (const relativeDest of [
        "engine.wasm",
        "signals.json",
        "db.bin",
        "worker.mjs",
        ...new Set([
          ...Object.values(icons),
          ...Object.values(manifest.icons),
          ...Object.values(manifest.action.default_icon),
        ]),
      ]) {
        files.push({
          relativeDest,
          absoluteSrc: resolve(
            relativeDest.startsWith("icons/") ? "dist/icons-cache" : built,
            relativeDest,
          ),
        });
      }
    },
  },
});
