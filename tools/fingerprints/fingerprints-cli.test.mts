import { capture } from "../../tests/command.mts";
import { runCommand } from "./cli.mts";
import { test } from "vitest";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const run = (...args: string[]) => capture(runCommand(args));

const spawn = (...args: string[]) =>
	spawnSync(process.execPath, ["tools/fingerprints/cli.mts", ...args], { encoding: "utf8" });

test("fingerprint help groups commands and documents flags", async () => {
	const root = await run("--help");
	assert.equal(root.ok, true);
	assert.match(root.stdout, /Authoring:/);
	assert.match(root.stdout, /Review and analysis:/);
	assert.match(root.stdout, /new\s/);
	const inspect = await run("inspect", "--help");
	assert.equal(inspect.ok, true);
	assert.match(inspect.stdout, /--file/);
	assert.match(inspect.stdout, /--watch/);
});

test("invalid invocations fail before loading reference data", async () => {
	for (const args of [["unknown"], ["inspect"], ["collect", "example", "--check"], ["new", "x"]]) {
		const result = await run(...args);
		assert.notEqual(result.ok, true, args.join(" "));
		assert.ok(result.stderr, args.join(" "));
	}
});

test("command errors are presented without a stack trace", () => {
	const result = spawn("new", "INVALID", "pkg", "export");
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /Usage:/);
	assert.doesNotMatch(result.stderr, /\n\s+at /);
});
