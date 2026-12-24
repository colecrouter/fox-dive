import { checkBundledModules, writeNotices } from "./notices.mts";
import { build } from "vite-plus";
import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, chmodSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

// Run stages in order. Later stages import files emitted by earlier commands.
const run = (cmd: string, args: string[], options: ExecFileSyncOptions = {}) =>
	execFileSync(cmd, args, { stdio: "inherit", ...options });

// WXT watches extension sources. Even a dev session needs a fresh catalogue,
// but only a release build runs the full validation and fingerprint receipt check.
const dev = process.argv.includes("--dev");
if (dev) run("node", ["tools/catalog/build.mts"]);
else run("vp", ["run", "validate"]);

// The production catalogue determines which structural detectors can ship.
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

// Build every Rust detector for evaluation first, even if the shell has a filter set.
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

// Both Cargo invocations write the same file. Save the unrestricted build
// before a filtered rebuild can overwrite it.
copyFileSync(wasm, development + "/engine.wasm");
run("node", ["tools/fingerprints/index.mts", "development", development]);

// Reuse the first binary when every structural detector is supported.
const { technologies: full } = await import("@fox-dive/technologies/generated");
if (Object.values(full).some((d) => hasStructure(d) && !structural.includes(d.id)))
	run("cargo", args, { env: { ...process.env, FOX_SUPPORTED_STRUCTURAL: structural.join(",") } });
copyFileSync(wasm, assets + "/engine.wasm");
run("node", ["tools/fingerprints/index.mts", "production", assets]);
await import("./catalog/provenance.mts");
copyFileSync("LICENSE", join(assets, "LICENSE.txt"));
writeNotices(assets, target);

const cwd = "apps/extension";
if (dev) {
	run("wxt", [], { cwd, env: { ...process.env, FOX_COMPACT: "0" } });
	process.exit(0);
}

// Both ZIPs use the production detector set. WXT selects the fingerprint pack.
for (const compact of ["0", "1"])
	run("wxt", ["zip"], { cwd, env: { ...process.env, FOX_COMPACT: compact } });

/** Redirect both catalogue import paths to production. The callers below
 * write one executable or embed one script, so extra chunks would be lost. */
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
			lib: { entry: "apps/" + entry + (cli ? ".mts" : ".mjs"), formats: [format], name: "FoxDive" },
			rolldownOptions: { external: cli ? ["jsdom", /^node:/, /^effect\//, /^@effect\//] : [] },
		},
	});
	const bundles = [result].flat();
	if (bundles.length !== 1 || !("output" in bundles[0]))
		throw Error("Unexpected build output for " + entry);
	const { output } = bundles[0];
	if (output.length !== 1 || output[0].type !== "chunk")
		throw Error("Expected single bundle for " + entry);
	checkBundledModules(output[0].modules);
	return output[0].code;
}

for (const name of ["cli", "playground"]) {
	rmSync("dist/" + name, { recursive: true, force: true });
	mkdirSync("dist/" + name);
}
for (const file of ["LICENSE.txt", "THIRD_PARTY_NOTICES.txt"])
	copyFileSync(join(assets, file), join("dist/cli", file));
const cli = await bundle("cli/index");
writeFileSync("dist/cli/index.mjs", cli);
chmodSync("dist/cli/index.mjs", 0o755);
const playground = await bundle("playground/index", "iife");
const html = readFileSync("apps/playground/index.html", "utf8");
writeFileSync(
	"dist/playground/index.html",
	html
		.replace("<!-- entry -->", () => playground)
		.replace("<!-- license -->", () => "<!--\n" + readFileSync("LICENSE", "utf8") + "-->"),
);
