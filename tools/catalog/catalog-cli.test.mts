import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "vitest";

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
	for (const command of ["new", "inspect", "evaluate", "batch", "digest"])
		assert.match(help.stdout, new RegExp(command));
	assert.match(run(catalog, "new", "--help").stdout, /--prefix/);
	const evaluate = run(catalog, "evaluate", "--help").stdout;
	for (const flag of ["--freeze", "--bundles", "--check-coverage"])
		assert.ok(evaluate.includes(flag));
	for (const args of [
		["all", "--draft", "ignored"],
		["all", "--check-coverage"],
		["all", "--render", "--check-coverage"],
		["all", "--split", "baseline"],
	]) {
		const invalid = run(catalog, "evaluate", ...args);
		assert.equal(invalid.status, 1);
		assert.match(invalid.stderr, /Research flags|Drafts require|--check-coverage/);
	}
});

test("catalog scaffolds and inspects drafts through explicit subcommands", (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-catalog-cli-"));
	t.onTestFinished(() => rmSync(root, { recursive: true, force: true }));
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
	assert.match(inspected.stdout, /No collision controls supplied/);
	const receipt = JSON.parse(run(catalog, "inspect", draft, "--json").stdout);
	const revision = run(catalog, "digest", draft).stdout.trim();
	assert.equal(receipt.revision, revision);
	assert.equal(receipt.positive, 2);
	const path = join(root, "before.json");
	const evaluated = run(catalog, "evaluate", id, "--draft", draft, "--freeze", path, "--json");
	assert.equal(evaluated.status, 0, evaluated.stderr);
	const after = run(catalog, "evaluate", id, "--draft", draft, "--compare", path, "--json");
	assert.equal(after.status, 0, after.stderr);
	const report = JSON.parse(after.stdout);
	assert.equal(report.version, receipt.plan);
	assert.equal(report.draftDigest, revision);
	assert.equal(JSON.parse(readFileSync(path, "utf8")).draftDigest, revision);
	assert.equal(report.comparison.baselineDigest, JSON.parse(readFileSync(path, "utf8")).digest);
	const html = join(root, "sample.html");
	writeFileSync(html, '<script src="https://scripts.example.org/sdk/client.js"></script>');
	assert.notEqual(run(catalog, draft).status, 0);
	const result = run(catalog, "inspect", draft, html);
	assert.equal(result.status, 0, result.stderr);
	assert.match(result.stdout, /"name": "Test Catalog CLI"/);
	const example = JSON.parse(
		result.stdout.slice(
			result.stdout.indexOf('{\n  "signals"'),
			result.stdout.lastIndexOf("}") + 1,
		),
	).hits.find((h: { name: string }) => h.name === "Test Catalog CLI");
	assert.equal(example.decision.confidence, "probable");
	assert(!("level" in example));
	assert.ok(example.observations[0].reason);
	const before = readFileSync(join(draft, "technology.json"), "utf8");
	assert.equal(run(catalog, "new", ...args).status, 1);
	assert.equal(readFileSync(join(draft, "technology.json"), "utf8"), before);
});

test("catalog evaluate reports JSON and returns a nonzero status for invalid flags", () => {
	const report = run(catalog, "evaluate", "jquery", "--json", "--split", "development");
	assert.equal(report.status, 0, report.stderr);
	const output = JSON.parse(report.stdout);
	assert.equal(output.split, "development");
	assert.ok(output.byId.jquery.positives > 0);
	assert.deepEqual(output.coverage.gaps.skippedBrowser, ["jquery"]);
	assert.deepEqual(output.coverage.gaps.skippedBundles, ["jquery"]);
	const invalid = run(catalog, "evaluate", "jquery", "--json", "--typo");
	assert.equal(invalid.status, 1);
	assert.equal(invalid.stdout, "");
	assert.match(invalid.stderr, /--typo/);
});
