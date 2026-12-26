import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const run = (...args: string[]) =>
	spawnSync(process.execPath, ["tools/fingerprints/cli.mts", ...args], { encoding: "utf8" });

test("fingerprint help groups commands and documents flags", () => {
	const root = run("--help");
	assert.equal(root.status, 0);
	assert.match(root.stdout, /Authoring:/);
	assert.match(root.stdout, /Review and analysis:/);
	assert.match(root.stdout, /new\s/);
	const inspect = run("inspect", "--help");
	assert.equal(inspect.status, 0);
	assert.match(inspect.stdout, /--file/);
	assert.match(inspect.stdout, /--watch/);
});

test("invalid invocations fail before loading reference data", () => {
	for (const args of [["unknown"], ["inspect"], ["collect", "example", "--check"], ["new", "x"]]) {
		const result = run(...args);
		assert.notEqual(result.status, 0, args.join(" "));
		assert.ok(result.stderr, args.join(" "));
	}
});

test("command errors are presented without a stack trace", () => {
	const result = run("new", "INVALID", "pkg", "export");
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /Usage:/);
	assert.doesNotMatch(result.stderr, /\n\s+at /);
});
