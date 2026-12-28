import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, globSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { digest } from "../evaluation/summary.mts";

const hash = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");

/** Identify the same draft across authoring, review, replay and integration.
 * Include artwork and metadata. Never follow a link into another tree. */
export function artifactDigest(path: string): string {
	const stat = lstatSync(path);
	if (stat.isFile()) return hash(readFileSync(path));
	assert(stat.isDirectory(), "Expected regular file or directory: " + path);
	return digest(
		readdirSync(path)
			.sort()
			.map((name) => [name, artifactDigest(join(path, name))]),
	);
}

// Cargo's structural registry consumes technology metadata as well as source.
// A plan digest alone does not describe the WASM or fingerprint tables.
export const scannerSource = (dir: string) =>
	digest([artifactDigest(join(dir, "technology.json")), artifactDigest(join(dir, "javascript"))]);

export function scannerInputs() {
	const entries = Object.fromEntries(
		globSync("catalog/technologies/*/*/javascript")
			.sort()
			.map((path) => {
				const dir = dirname(path);
				return [basename(dir), scannerSource(dir)];
			}),
	);
	const paths = [
		"Cargo.toml",
		"Cargo.lock",
		"crates/fingerprint",
		"packages/parser/index.mts",
		"tools/wasm.mts",
		"tools/fingerprints/snapshot.json",
		"tools/fingerprints/observations",
		...globSync("tools/fingerprints/*.mts")
			.filter((x) => !x.endsWith(".test.mts"))
			.sort(),
	];
	const shared = digest(paths.map((file) => [file, artifactDigest(file)]));
	return { entries, shared };
}

const rebuild =
	"Install the reviewed JavaScript sources in the build checkout and run vp run build";
export function scannerReceipt(directory: string, inputs: ReturnType<typeof scannerInputs>) {
	assert.deepEqual(scannerInputs(), inputs, "Scanner sources changed during the build");
	const bytes = (file: string) => readFileSync(join(directory, file));
	return {
		...inputs,
		assets: digest([
			bytes("engine.wasm").toString("base64"),
			bytes("catalog.bin").toString("base64"),
			JSON.parse(bytes("signals.json").toString("utf8")),
		]),
	};
}

export function checkScanner(assets: string, draft?: string) {
	const path = "dist/development/scanner.json";
	assert(existsSync(path), "Missing scanner receipt. " + rebuild);
	const receipt: ReturnType<typeof scannerReceipt> = JSON.parse(readFileSync(path, "utf8"));
	assert(receipt.assets === assets, "Different scanner assets. " + rebuild);
	const inputs = scannerInputs();
	assert(
		digest(inputs) === digest({ entries: receipt.entries, shared: receipt.shared }),
		"Stale scanner. " + rebuild,
	);
	if (!draft) return;
	const expected = inputs.entries[basename(draft)];
	const actual = existsSync(join(draft, "javascript")) ? scannerSource(draft) : undefined;
	assert(actual === expected, "Draft differs from the compiled scanner. " + rebuild);
	return actual;
}
