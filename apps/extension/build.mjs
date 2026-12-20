import "../../tools/catalog/build.mjs";
import { build } from "esbuild";
import { mkdirSync, copyFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const expanded = process.argv.includes("--catalog");
const dir = expanded ? "catalog/unpacked/" : "extension/unpacked/";
mkdirSync(dir, { recursive: true });
// Remove obsolete outputs from pre-workspace builds.
for (const old of ["runtime", "detect", "engine", "rules", "technologies", "discover"]) {
	const file = dir + old + ".mjs";
	if (existsSync(file)) unlinkSync(file);
}
const files = ["popup.mjs", "worker.mjs"];
await build({
	entryPoints: files.map((f) => "apps/extension/" + f),
	bundle: true,
	format: "esm",
	outdir: dir,
	outExtension: { ".js": ".mjs" },
});
for (const [src, dest] of [
	...readdirSync("apps/extension")
		.filter((n) => /\.(html|png|css|json)$/.test(n) && n !== "package.json")
		.map((n) => ["apps/extension/" + n, n]),
	["native/engine.wasm", "engine.wasm"],
	["native/signals.json", "signals.json"],
	[expanded ? "catalog/catalog.bin" : "ownership/reselected.bin", "db.bin"],
]) {
	copyFileSync(src, dir + dest);
	files.push(dest);
}
const zip = expanded ? "catalog/fox-dive-100.zip" : "extension/fox-dive.zip";
if (existsSync(zip)) unlinkSync(zip);
execFileSync("zip", ["-q", "-9", expanded ? "../fox-dive-100.zip" : "../fox-dive.zip", ...files], {
	cwd: dir,
});
