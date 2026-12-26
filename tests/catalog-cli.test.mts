import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const catalog = "tools/catalog/cli.mts";

function run(entry: string, ...args: string[]) {
	const result = spawnSync(process.execPath, [entry, ...args], {
		encoding: "utf8",
		timeout: 30000,
	});
	assert.ifError(result.error);
	return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

test("catalog help lists contributor commands and exposes command-specific options", () => {
	const help = run(catalog, "--help");
	assert.equal(help.status, 0, help.stderr);
	for (const command of ["new", "inspect", "evaluate"])
		assert.match(help.stdout, new RegExp(command));
	assert.match(run(catalog, "new", "--help").stdout, /--prefix/);
	assert.match(run(catalog, "evaluate", "--help").stdout, /--freeze/);
});

test("catalog scaffolds and inspects drafts through both entry points", (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-catalog-cli-"));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const id = "test-catalog-cli";
	const draft = join(root, "current example", id);
	const args = [
		id,
		"Test Catalog CLI",
		"scripts.example.org",
		"--prefix",
		"/sdk/",
		"--draft",
		draft,
	];
	const created = run(catalog, "new", ...args);
	assert.equal(created.status, 0, created.stderr);
	const inspected = run(catalog, "inspect", draft);
	assert.equal(inspected.status, 0, inspected.stderr);
	assert.match(inspected.stdout, /positive 2 passed/);
	assert.match(inspected.stdout, /negative 3 passed/);
	assert.deepEqual(run("tools/catalog/inspect.mts", draft), inspected);
	const html = join(root, "sample.html");
	writeFileSync(html, '<script src="https://scripts.example.org/sdk/client.js"></script>');
	const legacy = run(catalog, draft, html);
	assert.equal(legacy.status, 0, legacy.stderr);
	assert.match(legacy.stdout, /"name": "Test Catalog CLI"/);
	const example = JSON.parse(
		legacy.stdout.slice(
			legacy.stdout.indexOf('{\n  "signals"'),
			legacy.stdout.lastIndexOf("}") + 1,
		),
	).hits.find((h: { name: string }) => h.name === "Test Catalog CLI");
	assert.equal(example.decision.confidence, "probable");
	assert.equal(example.level, "Probable");
	assert.equal(example.observations[0].reason, example.why[0]);
	const before = readFileSync(join(draft, "technology.json"), "utf8");
	assert.equal(run(catalog, "new", ...args).status, 1);
	assert.equal(readFileSync(join(draft, "technology.json"), "utf8"), before);
	const old = run("tools/catalog/new.mts", ...args.slice(0, -1), join(root, "legacy", id));
	assert.equal(old.status, 0, old.stderr);
});

test("catalog evaluate reports JSON and returns a nonzero status for invalid flags", () => {
	const report = run(catalog, "evaluate", "jquery", "--json", "--split", "development");
	assert.equal(report.status, 0, report.stderr);
	const output = JSON.parse(report.stdout);
	assert.equal(output.split, "development");
	assert.ok(output.byId.jquery.positives > 0);
	const invalid = run(catalog, "evaluate", "jquery", "--json", "--typo");
	assert.equal(invalid.status, 1);
	assert.equal(invalid.stdout, "");
	assert.match(invalid.stderr, /--typo/);
});
