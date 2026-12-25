import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep product releases separate from internal workspace dependency versions.
// Chrome permits four components, but npm and our release tags use three.
function components(value: string) {
	const parts = value.split(".");
	assert(
		parts.length === 3 &&
			parts.every((p) => /^(0|[1-9]\d{0,4})$/.test(p) && Number(p) <= 65535) &&
			value !== "0.0.0",
		"Expected a nonzero Chrome-compatible major.minor.patch version",
	);
	return parts.map(Number);
}

export function nextVersion(current: string, change: string) {
	const values = components(current);
	const index = ["major", "minor", "patch"].indexOf(change);
	if (index !== -1) {
		values[index]++;
		values.fill(0, index + 1);
		change = values.join(".");
	}
	const proposed = components(change);
	const prior = components(current);
	const first = proposed.findIndex((part, i) => part !== prior[i]);
	assert(first !== -1 && proposed[first] > prior[first], "Release version must increase");
	return change;
}

export function productVersion(root: string, change?: string) {
	const read = (file: string) => JSON.parse(readFileSync(join(root, file), "utf8"));
	const lock = read("package-lock.json");
	const packages = ["", "apps/extension", "apps/cli"].map((dir) => {
		const path = join(dir, "package.json");
		return { path, manifest: read(path), locked: lock.packages[dir] };
	});
	const current: string = packages[0].manifest.version;
	components(current);
	assert.equal(lock.version, current, "Root lock version mismatch");
	for (const { path, manifest, locked } of packages) {
		assert.equal(manifest.version, current, path + " version mismatch");
		assert.equal(locked.version, current, path + " lock version mismatch");
	}

	if (change === undefined) return current;
	const version = nextVersion(current, change);
	const save = (file: string, value: unknown) =>
		writeFileSync(join(root, file), JSON.stringify(value, null, 2) + "\n");
	for (const { path, manifest, locked } of packages) {
		manifest.version = locked.version = version;
		save(path, manifest);
	}
	lock.version = version;
	save("package-lock.json", lock);
	return version;
}

export function extensionArchive(version: string) {
	return "fox-dive-" + version + ".zip";
}

if (import.meta.main) {
	assert(process.argv.length === 3, "Usage: vp run release:bump patch|minor|major|X.Y.Z");
	console.log("Fox Dive", productVersion(".", process.argv[2]));
}
