import { packageIcons } from "./catalog/icons.mts";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { build } from "vite-plus";
import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import {
	readFileSync,
	readdirSync,
	writeFileSync,
	copyFileSync,
	mkdirSync,
	chmodSync,
	rmSync,
	cpSync,
} from "node:fs";
import { createZipArchiveSync, ZipEntry } from "node:zlib";
import { join, resolve, relative, sep } from "node:path";
const run = (cmd: string, args: string[], options: ExecFileSyncOptions = {}) =>
	execFileSync(cmd, args, { stdio: "inherit", ...options });
run("vp", ["run", "validate"]);
const target = "wasm32-unknown-unknown";
const args = ["build", "--locked", "--release", "--features", "native", "--target", target];
const development = "dist/development";
const { technologies } = await import("../packages/technologies/dist/production.mjs");
function hasStructure(d: { observability: { javascript: readonly string[] } }) {
	return d.observability.javascript.includes("structural");
}
const structural = Object.values(technologies)
	.filter(hasStructure)
	.map((d) => d.id);
run("cargo", args, { env: { ...process.env, FOX_SUPPORTED_STRUCTURAL: undefined } });
const { target_directory } = JSON.parse(
	execFileSync("cargo", ["metadata", "--format-version=1", "--no-deps", "--locked"], {
		encoding: "utf8",
	}),
);
const assets = "dist/assets";
mkdirSync(assets, { recursive: true });
mkdirSync(development, { recursive: true });
const wasm = join(target_directory, target, "release/fingerprint.wasm");
copyFileSync(wasm, development + "/engine.wasm");
for (const file of ["catalog.bin", "compact.bin", "signals.json"])
	copyFileSync("packages/fingerprints/data/" + file, development + "/" + file);
const { technologies: full } = await import("@fox-dive/technologies/generated");
if (Object.values(full).some((d) => hasStructure(d) && !structural.includes(d.id)))
	run("cargo", args, { env: { ...process.env, FOX_SUPPORTED_STRUCTURAL: structural.join(",") } });
copyFileSync(wasm, assets + "/engine.wasm");
run("node", ["tools/fingerprints/index.mjs", "production", assets]);
await import("./catalog/provenance.mjs");

// One bundle per entry keeps injected functions self-contained and the popup independent of the worker.
async function bundle(entry: string, format: "es" | "iife" = "es") {
	const popup = entry === "extension/popup";
	const cli = entry === "cli/index";
	const result = await build({
		configFile: false,
		plugins: popup ? [svelte({ configFile: false })] : [],
		define: popup ? { __TECHNOLOGY_ICONS__: JSON.stringify(assetsById.icons) } : {},
		publicDir: false,
		resolve: {
			alias: [
				{
					find: /^@fox-dive\/technologies(?:\/generated)?$/,
					replacement: resolve("packages/technologies/dist/production.mjs"),
				},
			],
		},
		build: {
			write: false,
			target: cli ? "node24" : "chrome120",
			minify: popup,
			lib: { entry: "apps/" + entry + ".mjs", formats: [format], name: "FoxDive" },
			rolldownOptions: { external: cli ? ["jsdom", /^node:/] : [] },
		},
	});
	const bundles = [result].flat();
	if (bundles.length !== 1 || !("output" in bundles[0]))
		throw Error("Unexpected build output for " + entry);
	const { output } = bundles[0];
	if (output.length !== 1 || output[0].type !== "chunk")
		throw Error("Expected single bundle for " + entry);
	return output[0].code;
}
for (const name of ["extension", "extension-compact", "cli", "playground"]) {
	rmSync("dist/" + name, { recursive: true, force: true });
	mkdirSync("dist/" + name);
}
const cli = await bundle("cli/index");
writeFileSync("dist/cli/index.mjs", cli);
chmodSync("dist/cli/index.mjs", 0o755);
const playground = await bundle("playground/index", "iife");
const html = readFileSync("apps/playground/index.html", "utf8");
writeFileSync(
	"dist/playground/index.html",
	html.replace("<!-- entry -->", () => playground),
);
const dir = "dist/extension";
const assetsById = packageIcons(technologies, "catalog/technologies", dir);
console.log(assetsById.unique, "unique technology icons,", assetsById.bytes, "bytes");
if (assetsById.bytes > assetsById.unique * 1024) console.warn("Average icon exceeds 1 KiB");
for (const entry of ["popup", "worker"])
	writeFileSync(dir + "/" + entry + ".mjs", await bundle("extension/" + entry));
for (const file of [
	"popup.html",
	"popup.css",
	"hero.svg",
	"manifest.json",
	"icon16.png",
	"icon24.png",
	"icon32.png",
	"icon48.png",
	"icon128.png",
])
	copyFileSync("apps/extension/" + file, dir + "/" + file);
for (const file of ["engine.wasm", "signals.json"])
	copyFileSync(assets + "/" + file, dir + "/" + file);
cpSync(dir, dir + "-compact", { recursive: true });
for (const [out, db, zip] of [
	[dir, "catalog", "fox-dive-100.zip"],
	[dir + "-compact", "compact", "fox-dive.zip"],
]) {
	copyFileSync(assets + "/" + db + ".bin", out + "/db.bin");
	rmSync("dist/" + zip, { force: true });
	const entries = readdirSync(out, { recursive: true, withFileTypes: true })
		.filter((file) => file.isFile())
		.map((file) => relative(out, join(file.parentPath, file.name)).split(sep).join("/"))
		.sort()
		.map((name) => ZipEntry.createSync(name, readFileSync(join(out, name))));
	const archive = Buffer.concat([...createZipArchiveSync(entries)]);
	writeFileSync("dist/" + zip, archive);
	console.log(zip, archive.length, "bytes");
}
