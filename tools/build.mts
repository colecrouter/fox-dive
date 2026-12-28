import { checkBundledModules, writeNotices } from "./notices.mts";
import { scannerInputs, scannerReceipt } from "./catalog/artifacts.mts";
import { build } from "vite-plus";
import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, chmodSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

// Run stages in order. Later stages import files emitted by earlier commands.
const run = (cmd: string, args: string[], options: ExecFileSyncOptions = {}) =>
	execFileSync(cmd, args, { stdio: "inherit", ...options });

// Vite+ prepares the catalogue for both tasks and validates fingerprints for production.
const dev = process.argv.includes("--dev");

const inputs = scannerInputs();
const { target, assets, development } = await import("./wasm.mts");
run("node", ["tools/fingerprints/index.mts", "development", development]);
writeFileSync(
	join(development, "scanner.json"),
	JSON.stringify(scannerReceipt(development, inputs)) + "\n",
);
run("node", ["tools/fingerprints/index.mts", "production", assets]);
await import("./catalog/provenance.mts");
copyFileSync("LICENSE", join(assets, "LICENSE.txt"));
writeNotices(assets, target);

const cwd = "apps/extension";
if (dev) {
	run("wxt", [], { cwd });
	process.exit(0);
}

run("wxt", ["zip"], { cwd });
run("wxt", ["zip", "-b", "firefox", "-c", "wxt.firefox.config.ts"], { cwd });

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
