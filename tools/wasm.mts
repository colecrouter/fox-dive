import { execFileSync } from "node:child_process";
import { copyFileSync, globSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The production catalogue determines which structural detectors can ship.
export const target = "wasm32-unknown-unknown";
// The generated registry imports structural detectors by absolute path. Rust
// retains some source locations even in stripped builds. Remap the checkout
// for this crate so an evaluator in another worktree can reproduce the bytes.
const args = [
	"rustc",
	"--locked",
	"--release",
	"--features",
	"native",
	"--target",
	target,
	"--package",
	"fingerprint",
	"--lib",
	"--",
	"--remap-path-prefix=" + process.cwd() + "=fox-dive",
];
export const development = "dist/development";
const { technologies } = await import("../packages/technologies/dist/production.mjs");

function hasStructure(d: { observability: { javascript: readonly string[] } }) {
	return d.observability.javascript.includes("structural");
}
const structural = Object.values(technologies)
	.filter(hasStructure)
	.map((d) => d.id);

// Cargo tracks the imported Rust sources. Give build.rs the sorted membership
// separately so adding or removing a detector invalidates the generated registry.
const env = {
	...process.env,
	FOX_STRUCTURAL_FILES: JSON.stringify(
		globSync("catalog/technologies/*/*/javascript/structural.rs").sort(),
	),
};

// Build every Rust detector for evaluation first, even if the shell has a filter set.
execFileSync("cargo", args, {
	stdio: "inherit",
	env: { ...env, FOX_SUPPORTED_STRUCTURAL: undefined },
});
const { target_directory } = JSON.parse(
	execFileSync("cargo", ["metadata", "--format-version=1", "--no-deps", "--locked"], {
		encoding: "utf8",
	}),
);

export const assets = "dist/assets";
mkdirSync(assets, { recursive: true });
mkdirSync(development, { recursive: true });
const wasm = join(target_directory, target, "release/fingerprint.wasm");

// Both Cargo invocations write the same file. Save the unrestricted build
// before a filtered rebuild can overwrite it.
copyFileSync(wasm, development + "/engine.wasm");

// Reuse the first binary when every structural detector is supported.
const { technologies: full } = await import("@fox-dive/technologies/generated");
if (Object.values(full).some((d) => hasStructure(d) && !structural.includes(d.id)))
	execFileSync("cargo", args, {
		stdio: "inherit",
		env: { ...env, FOX_SUPPORTED_STRUCTURAL: structural.join(",") },
	});
copyFileSync(wasm, assets + "/engine.wasm");
