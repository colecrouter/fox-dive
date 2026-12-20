import { readFileSync as read, writeFileSync as save } from "node:fs";
import { createHash } from "node:crypto";
import { version } from "../../packages/technologies/generated.mjs";
const digest = (file) => createHash("sha256").update(read(file)).digest("hex");
const sources = ["hundred/current", "hundred/older", "catalog/inputs"].flatMap((input) => {
	const { packages } = JSON.parse(read(input + "/package-lock.json"));
	return Object.keys(packages[""].dependencies).map((alias) => {
		const {
			name = alias,
			version,
			license,
			resolved,
			integrity,
		} = packages["node_modules/" + alias];
		return {
			input,
			alias,
			name,
			version,
			license: license ?? null,
			resolved,
			integrity,
		};
	});
});
const assets = Object.fromEntries(
	[
		"catalog/catalog.bin",
		"native/engine.wasm",
		"native/signals.json",
		"ownership/reselected.bin",
		"pipeline/Cargo.lock",
	].map((path) => [path, digest(path)]),
);
save(
	"catalog/provenance.json",
	JSON.stringify({ pageCatalog: version, assets, sources }, null, 2) + "\n",
);
