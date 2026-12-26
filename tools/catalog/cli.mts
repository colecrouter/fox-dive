import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import { Argument, CliError, Command, Flag } from "effect/cli";
import pkg from "../../package.json" with { type: "json" };
import { presenter } from "../cli-output.mts";
import { chromiumLayer } from "../evaluation/browser.mts";
import { evaluate } from "../evaluation/cli.mts";

const userError = (cause: unknown) =>
	new CliError.UserError({
		cause,
		userMessage: cause instanceof Error ? cause.message : String(cause),
	});

const build = () => import("./build.mts");

const inspect = Command.make(
	"inspect",
	{
		target: Argument.String("id-or-draft-directory"),
		file: Argument.String("file.html").pipe(Argument.optional),
	},
	({ target, file }) =>
		Effect.tryPromise({
			try: async () => {
				await build();
				const { inspectEntry } = await import("./inspect.mts");
				await inspectEntry(target, Option.getOrUndefined(file));
			},
			catch: userError,
		}),
).pipe(
	Command.withDescription(
		"Inspect a catalog entry and run its page fixtures or a local HTML file.",
	),
);

const create = Command.make(
	"new",
	{
		id: Argument.String("id"),
		name: Argument.String("display-name"),
		host: Argument.String("script-host"),
		draft: Flag.String("draft").pipe(
			Flag.optional,
			Flag.withDescription("Create an isolated draft directory"),
		),
		prefix: Flag.String("prefix").pipe(
			Flag.optional,
			Flag.withDescription("Constrain the script pathname"),
		),
	},
	({ id, name, host, draft, prefix }) =>
		Effect.tryPromise({
			try: async () => {
				const { createEntry } = await import("./new.mts");
				createEntry(id, name, host, Option.getOrUndefined(draft), Option.getOrUndefined(prefix));
			},
			catch: userError,
		}),
).pipe(Command.withDescription("Scaffold a detector entry with synthetic examples."));

const catalog = Command.make("catalog").pipe(
	Command.withDescription("Catalog contributor tools."),
	Command.withSubcommands([create, inspect, evaluate(build)]),
);

export function runCatalog(args: readonly string[]) {
	const [first] = args;
	const legacy =
		first &&
		!first.startsWith("-") &&
		first !== "inspect" &&
		first !== "new" &&
		first !== "evaluate";
	NodeRuntime.runMain(
		Command.runWith(catalog, { version: pkg.version })(legacy ? ["inspect", ...args] : args).pipe(
			Effect.provide([NodeServices.layer, chromiumLayer, presenter]),
		),
	);
}

if (import.meta.main) runCatalog(process.argv.slice(2));
