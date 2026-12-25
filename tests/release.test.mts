import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkTag, compareArtifacts } from "../tools/release.mts";
import { nextVersion, productVersion } from "../tools/version.mts";

test("release versions increase within the Chrome and npm formats", () => {
	assert.equal(nextVersion("1.2.3", "major"), "2.0.0");
	assert.equal(nextVersion("1.2.3", "minor"), "1.3.0");
	assert.equal(nextVersion("1.2.3", "patch"), "1.2.4");
	assert.equal(nextVersion("1.2.3", "1.10.0"), "1.10.0");
	for (const input of [
		"1.2.3",
		"1.2.2",
		"1.3.0-beta",
		"1.03.0",
		"1.3.0.0",
		"2.0.65536",
		"0.0.0",
		"v2.0.0",
	])
		assert.throws(() => nextVersion("1.2.3", input));
	assert.throws(() => nextVersion("1.2.65535", "patch"));
	checkTag("v1.2.3", "1.2.3");
	assert.throws(() => checkTag("v1.2.4", "1.2.3"));
});

test("version bump synchronizes product manifests and lock entries only", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-versions-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	for (const part of ["", "apps/extension", "apps/cli"]) {
		mkdirSync(join(dir, part), { recursive: true });
		copyFileSync(join(part, "package.json"), join(dir, part, "package.json"));
	}
	copyFileSync("package-lock.json", join(dir, "package-lock.json"));
	const lock = () => JSON.parse(readFileSync(join(dir, "package-lock.json"), "utf8"));
	const before = lock();
	const expected = nextVersion(productVersion(dir), "minor");
	assert.equal(productVersion(dir, "minor"), expected);
	assert.equal(productVersion(dir), expected);
	before.version = expected;
	for (const key of ["", "apps/extension", "apps/cli"]) before.packages[key].version = expected;
	assert.deepEqual(lock(), before);
	copyFileSync("apps/extension/package.json", join(dir, "apps/extension/package.json"));
	assert.throws(() => productVersion(dir, "patch"), /mismatch/);
	assert.deepEqual(lock(), before);
});

test("a candidate cannot change bytes or add or lose files between builds", () => {
	const files = new Map([["extension.zip", Buffer.from("one")]]);
	compareArtifacts(files, new Map(files));
	assert.throws(() => compareArtifacts(files, new Map()), /file set/);
	assert.throws(
		() => compareArtifacts(files, new Map(files).set("old.zip", Buffer.alloc(0))),
		/file set/,
	);
	assert.throws(
		() => compareArtifacts(files, new Map(files).set("extension.zip", Buffer.from("two"))),
		/extension.zip/,
	);
});
