import { vi } from "vitest";
import assert from "node:assert/strict";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "vitest";
import {
	forgetScannerStage,
	installed,
	installKey,
	prepareInstall,
	recordInstall,
	recordScannerStage,
	scannerOutputs,
	scannerStageCurrent,
	scannerStageKey,
} from "./reuse.mts";

function directory(t: TestContext, files: string[]) {
	const root = mkdtempSync(join(tmpdir(), "fox-dive-reuse-"));
	t.onTestFinished(() => rmSync(root, { recursive: true, force: true }));
	for (const file of files) put(root, file);
	return root;
}
function put(root: string, file: string, text = file) {
	mkdirSync(dirname(join(root, file)), { recursive: true });
	writeFileSync(join(root, file), text);
}
const tree = ["package.json", "package-lock.json", "node_modules/a/index.js"];

function recorded(t: TestContext) {
	const root = directory(t, tree);
	const key = installKey(root, "npm 1");
	recordInstall(root, key);
	assert(installed(root, key));
	return { root, key };
}

test("an install without a receipt is not reused", (t) => {
	const root = directory(t, tree);
	assert(!installed(root, installKey(root, "npm 1")));
});

test("changed lock, manifest, npm config or environment misses", (t) => {
	for (const file of ["package-lock.json", "package.json", ".npmrc"]) {
		const { root } = recorded(t);
		put(root, file, "changed");
		assert(!installed(root, installKey(root, "npm 1")), file);
	}
	const { root } = recorded(t);
	assert(!installed(root, installKey(root, "npm 2")));
});

test("edited, added, removed or re-moded installed files miss", (t) => {
	const changes = [
		(root: string) => put(root, "node_modules/a/index.js", "tampered"),
		(root: string) => put(root, "node_modules/b/index.js"),
		(root: string) => rmSync(join(root, "node_modules/a/index.js")),
		(root: string) => chmodSync(join(root, "node_modules/a/index.js"), 0o700),
		(root: string) => put(root, "node_modules/.fox-dive-install.json", "{"),
	];
	for (const change of changes) {
		const { root, key } = recorded(t);
		change(root);
		assert(!installed(root, key));
	}
});

test("a shared node_modules is neither reused nor written through", (t) => {
	const { root: shared, key } = recorded(t);
	const root = directory(t, ["package.json", "package-lock.json"]);
	symlinkSync(join(shared, "node_modules"), join(root, "node_modules"));
	assert(!installed(root, installKey(root, "npm 1")));
	prepareInstall(root);
	assert(installed(shared, key));
});

test("a dependency linked outside the tree is never vouched for", (t) => {
	const root = directory(t, tree);
	symlinkSync(join(root, "package.json"), join(root, "node_modules/outside"));
	const key = installKey(root, "npm 1");
	vi.spyOn(console, "warn").mockImplementation(() => {});
	recordInstall(root, key);
	assert(!installed(root, key));
});

const checkout = [
	"crates/fingerprint/src/lib.rs",
	"packages/technologies/package.json",
	"tools/fingerprints/training/package.json",
	"packages/parser/index.mts",
	"tools/fingerprints/index.mts",
	"catalog/schemas/technology.json",
	"Cargo.lock",
	"package-lock.json",
	...scannerOutputs,
];

test("scanner key follows code, locks and facts but not generated trees", (t) => {
	const root = directory(t, checkout);
	const key = scannerStageKey(root, "rustc 1");
	put(root, "packages/technologies/dist/catalog.mjs");
	put(root, "tools/fingerprints/training/node_modules/a.js");
	assert.equal(scannerStageKey(root, "rustc 1"), key);
	assert.notEqual(scannerStageKey(root, "rustc 2"), key);
	for (const file of checkout.filter((f) => !f.startsWith("dist/"))) {
		const changed = directory(t, checkout);
		const before = scannerStageKey(changed, "rustc 1");
		put(changed, file, "changed");
		assert.notEqual(scannerStageKey(changed, "rustc 1"), before, file);
	}
});

test("stale, altered, missing or linked scanner outputs are rebuilt", (t) => {
	const root = directory(t, checkout);
	assert(!scannerStageCurrent(root, "key"));
	recordScannerStage(root, "key");
	assert(scannerStageCurrent(root, "key"));
	assert(!scannerStageCurrent(root, "other"));
	for (const file of scannerOutputs) {
		put(root, file, "altered");
		assert(!scannerStageCurrent(root, "key"), "altered " + file);
		rmSync(join(root, file));
		assert(!scannerStageCurrent(root, "key"), "missing " + file);
		symlinkSync(join(root, "Cargo.lock"), join(root, file));
		assert(!scannerStageCurrent(root, "key"), "linked " + file);
		rmSync(join(root, file));
		put(root, file);
		assert(scannerStageCurrent(root, "key"));
	}
	forgetScannerStage(root);
	assert(!scannerStageCurrent(root, "key"));
});
