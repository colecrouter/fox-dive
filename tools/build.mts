import { build } from "vite-plus";
import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, chmodSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
const run = (cmd: string, args: string[], options: ExecFileSyncOptions = {}) =>
	execFileSync(cmd, args, { stdio: "inherit", ...options });
const dev = process.argv.includes("--dev");
if (dev) run("node", ["tools/catalog/build.mjs"]);
else run("vp", ["run", "validate"]);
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

const cwd = "apps/extension";
if (dev) {
	run("wxt", [], { cwd, env: { ...process.env, FOX_COMPACT: "0" } });
	process.exit(0);
}
for (const compact of ["0", "1"])
	run("wxt", ["zip"], { cwd, env: { ...process.env, FOX_COMPACT: compact } });

async function bundle(entry: string, format: "es" | "iife" = "es") {
	const cli = entry === "cli/index";
	const result = await build({
		configFile: false,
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
			minify: false,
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
for (const name of ["cli", "playground"]) {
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
