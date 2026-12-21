import { readFileSync as read, writeFileSync as save } from "node:fs";
import { createHash } from "node:crypto";
import { version } from "@fox-dive/technologies/generated";
const { sources } = JSON.parse(read("packages/fingerprints/data/provenance.json"));
const assets = Object.fromEntries(
	[
		"dist/assets/catalog.bin",
		"dist/assets/compact.bin",
		"dist/assets/engine.wasm",
		"dist/assets/signals.json",
		"Cargo.lock",
	].map((path) => [path, createHash("sha256").update(read(path)).digest("hex")]),
);
save(
	"dist/provenance.json",
	JSON.stringify({ pageCatalog: version, assets, sources }, null, 2) + "\n",
);
