import { readFileSync as read, writeFileSync as save } from "node:fs";
import { execFileSync } from "node:child_process";
import { productVersion } from "../version.mts";
import { createHash } from "node:crypto";
import { version } from "../../packages/technologies/dist/production.mjs";
const { sources } = JSON.parse(read("dist/assets/provenance.json", "utf8"));
const assets = Object.fromEntries(
	[
		"dist/assets/catalog.bin",
		"dist/assets/compact.bin",
		"dist/assets/engine.wasm",
		"dist/assets/signals.json",
		"Cargo.lock",
		"package-lock.json",
	].map((path) => [path, createHash("sha256").update(read(path)).digest("hex")]),
);
// Leave out timestamps and checkout paths so a second build can reproduce this file.
const toolchain = {
	node: process.version,
	rust: execFileSync("rustc", ["--version"], { encoding: "utf8" }).trim(),
	platform: process.platform,
	arch: process.arch,
};
save(
	"dist/provenance.json",
	JSON.stringify(
		{ product: productVersion("."), toolchain, pageCatalog: version, assets, sources },
		null,
		2,
	) + "\n",
);
