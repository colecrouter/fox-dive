import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { extensionArchive, productVersion } from "./version.mts";

const version = productVersion(".");
const destination = "dist/release";
const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const run = (task: string, env = process.env) =>
	execFileSync("vp", ["run", task], { stdio: "inherit", env });

export function checkTag(tag: string | undefined, release: string) {
	if (tag !== undefined) assert.equal(tag, "v" + release, "Tag must match the product version");
}

// Use a fixed set, never a glob over dist that could include an older archive.
// Run after the archive tests have checked the unpacked contents and production index.
function artifacts() {
	const files = new Map<string, Buffer>();
	const prefix = "fox-dive-" + version;
	files.set(extensionArchive(version), readFileSync("dist/fox-dive.zip"));
	files.set(prefix + "-firefox.zip", readFileSync("dist/fox-dive-firefox.zip"));
	files.set(
		prefix + "-firefox-source.zip",
		execFileSync("git", ["archive", "--format=zip", "HEAD"], { maxBuffer: 128 * 1024 * 1024 }),
	);
	for (const [name, source] of [
		["playground.html", "playground/index.html"],
		["provenance.json", "provenance.json"],
	])
		files.set(prefix + "-" + name, readFileSync(join("dist", source)));

	const sums = [...files].map(([file, data]) => digest(data) + "  " + file + "\n").join("");
	files.set("SHA256SUMS", Buffer.from(sums));
	return files;
}

export function compareArtifacts(expected: Map<string, Buffer>, actual: Map<string, Buffer>) {
	assert.deepEqual(
		[...actual.keys()].sort(),
		[...expected.keys()].sort(),
		"Unexpected release file set",
	);
	for (const [file, data] of expected)
		assert(actual.get(file)?.equals(data), "Release artifact differs: " + file);
}

function checkOutput(expected: Map<string, Buffer>) {
	compareArtifacts(
		expected,
		new Map(readdirSync(destination).map((file) => [file, readFileSync(join(destination, file))])),
	);
}

function release() {
	const args = process.argv.slice(2);
	checkTag(
		process.env.GITHUB_REF_TYPE === "tag" ? process.env.GITHUB_REF_NAME : undefined,
		version,
	);
	if (args.length === 1 && args[0] === "--check") {
		execFileSync(process.execPath, ["--test", "tests/archives.test.mts"], { stdio: "inherit" });
		checkOutput(artifacts());
		return;
	}
	assert(!args.length, "Expected no arguments or --check");
	run("verify");
	const verified = artifacts();

	// Force a fresh parser compilation and remove the first WXT outputs so a
	// missing second archive cannot pass as a reproducible build.
	const target = mkdtempSync(join(tmpdir(), "fox-dive-release-"));
	try {
		for (const file of [
			"fox-dive.zip",
			"fox-dive-firefox.zip",
			"provenance.json",
			"playground/index.html",
		])
			rmSync(join("dist", file));
		run("build", { ...process.env, CARGO_TARGET_DIR: target });
		compareArtifacts(verified, artifacts());
	} finally {
		rmSync(target, { recursive: true, force: true });
	}
	rmSync(destination, { recursive: true, force: true });
	mkdirSync(destination);
	for (const [file, data] of verified) writeFileSync(join(destination, file), data);
	checkOutput(verified);
}

if (import.meta.main) {
	release();
	console.log("Verified Fox Dive " + version + " in " + destination);
}
