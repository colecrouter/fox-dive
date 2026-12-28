import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Config from "effect/Config";
import * as Console from "effect/Console";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { Argument, Command, CliError, Flag } from "effect/cli";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import pkg from "../package.json" with { type: "json" };
import { presenter } from "./cli-output.mts";
import { installed, installKey, prepareInstall, recordInstall } from "./reuse.mts";

// Only these isolated lockfiles own optional installs. Never take a directory from argv.
const training = "tools/fingerprints/training";
const fingerprints = [
	training,
	training + "/current",
	training + "/inputs",
	training + "/development",
];
const rendered = ["tools/evaluation/rendered"];
const validation = ["tests/validation/libraries", "tests/validation/ui"];
const targets = {
	fingerprints,
	rendered,
	validation,
	all: [...fingerprints, ...rendered, ...validation],
};

class InstallError extends Data.TaggedError("InstallError")<{ message: string }> {}

const command = Command.make(
	"optional",
	{
		action: Argument.Literals("action", ["install", "clean"]),
		group: Argument.Literals("group", ["fingerprints", "rendered", "validation", "all"]),
		fresh: Flag.Boolean("fresh").pipe(
			Flag.withDefault(false),
			Flag.withDescription("Reinstall even when the existing tree verifies. Implied by CI."),
		),
	},
	({ action, group, fresh }) =>
		Effect.gen(function* () {
			const fs = yield* FileSystem.FileSystem;
			const path = yield* Path.Path;
			const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
			// Any CI value other than an explicit "false" asks for a clean install.
			const ci = yield* Config.String("CI").pipe(Config.withDefault(""));
			const clean = fresh || (ci !== "" && ci !== "false");
			const flags = ["--ignore-scripts", "--legacy-peer-deps", "--no-audit", "--no-fund"];
			// npm settings below change which packages a lockfile installs.
			const environment =
				action === "clean"
					? undefined
					: [
							process.version,
							process.platform,
							process.arch,
							flags,
							yield* spawner.string(ChildProcess.make("npm", ["--version"])),
							yield* spawner.string(
								ChildProcess.make("npm", [
									"config",
									"get",
									"omit",
									"include",
									"install-strategy",
									"os",
									"cpu",
									"libc",
								]),
							),
						];
			for (const target of targets[group]) {
				const cwd = path.join(import.meta.dirname, "..", target);
				if (action === "clean") {
					yield* fs.remove(path.join(cwd, "node_modules"), { recursive: true, force: true });
					continue;
				}
				const key = installKey(cwd, environment);
				if (!clean && installed(cwd, key)) {
					yield* Console.log("Reusing verified install: " + target);
					continue;
				}
				prepareInstall(cwd);
				const status = yield* spawner.exitCode(
					ChildProcess.make("npm", ["ci", "--prefix", cwd, ...flags], {
						stdout: "inherit",
						stderr: "inherit",
					}),
				);
				if (status !== 0)
					return yield* new InstallError({
						message: `npm ci failed for ${target} (exit ${status})`,
					});
				// Do not vouch for a tree if the lockfile changed while npm was running.
				if (installKey(cwd, environment) === key) recordInstall(cwd, key);
			}
		}).pipe(
			Effect.mapError((cause) => new CliError.UserError({ cause, userMessage: cause.message })),
		),
).pipe(
	Command.withDescription(
		"Manage optional dependencies for evaluation and fingerprint extraction.",
	),
);

NodeRuntime.runMain(
	Command.run(command, { version: pkg.version }).pipe(
		Effect.provide([NodeServices.layer, presenter]),
	),
);
