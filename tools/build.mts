import { scannerInputs, scannerReceipt } from "./catalog/artifacts.mts";
import {
	forgetScannerStage,
	recordScannerStage,
	scannerStageCurrent,
	scannerStageKey,
} from "./reuse.mts";
import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Run stages in order. Later stages import files emitted by earlier commands.
const run = (cmd: string, args: string[], options: ExecFileSyncOptions = {}) =>
	execFileSync(cmd, args, { stdio: "inherit", ...options });

// Vite+ prepares the catalogue for both tasks before scanner compilation.
const dev = process.argv.includes("--dev");

// Reuse is opt-in. CI and release builds regenerate the scanner from source.
const reuse = process.argv.includes("--reuse-scanner") && !process.env.CI;

const inputs = scannerInputs();
const assets = "dist/assets";
const development = "dist/development";

const version = (cmd: string, args: string[]) => execFileSync(cmd, args, { encoding: "utf8" });
const stageKey = async () => {
	const { technologies } = await import("@fox-dive/technologies/production");
	return scannerStageKey(".", {
		inputs,
		// Production selection is the only catalogue fact outside the JavaScript entries.
		structural: Object.values(technologies)
			.filter((d) => (d.observability.javascript as readonly string[]).includes("structural"))
			.map((d) => d.id),
		node: [process.version, process.platform, process.arch],
		rust: [version("rustc", ["-vV"]), version("cargo", ["-V"])],
		environment: Object.entries(process.env)
			.filter(([name]) => /^(CARGO|RUST)/.test(name))
			.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
	});
};

// CI receives both WASM files from the same workflow run.
const packsOnly = process.argv.includes("--packs-only");
const key = packsOnly || dev ? undefined : await stageKey();
if (key && reuse && scannerStageCurrent(".", key)) console.log("Reusing verified scanner assets");
else {
	forgetScannerStage(".");
	if (!packsOnly) await import("./wasm.mts");
	run("node", ["tools/fingerprints/index.mts", dev ? "dev" : "build", development, assets]);
	// Leave no receipt if any input moved while the stages ran.
	if (key && (await stageKey()) === key) recordScannerStage(".", key);
}
// Also rejects scanner sources that changed since this build started.
writeFileSync(
	join(development, "scanner.json"),
	JSON.stringify(scannerReceipt(development, inputs)) + "\n",
);
if (!packsOnly) await import("./package.mts");
