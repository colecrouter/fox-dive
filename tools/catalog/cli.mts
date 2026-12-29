import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import * as Console from "effect/Console";
import * as FileSystem from "effect/FileSystem";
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
		json: Flag.Boolean("json").pipe(
			Flag.withDefault(false),
			Flag.withDescription("Return a fixture receipt bound to the draft and compiled plan"),
		),
		file: Argument.String("file.html").pipe(Argument.optional),
	},
	({ target, file, json }) =>
		Effect.tryPromise({
			try: async () => {
				await build();
				const { inspectEntry } = await import("./inspect.mts");
				await inspectEntry(target, Option.getOrUndefined(file), json);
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

const digest = Command.make("digest", { path: Argument.String("path") }, ({ path }) =>
	Effect.tryPromise({
		try: async () => (await import("./handoff.mts")).artifactDigest(path),
		catch: userError,
	}).pipe(Effect.flatMap(Console.log)),
).pipe(
	Command.withDescription(
		"Hash a frozen manifest or an entire draft entry including metadata and artwork.",
	),
);

const batch = Command.make(
	"batch",
	{
		file: Argument.String("file"),
		integrated: Flag.Boolean("integrated").pipe(Flag.withDefault(false)),
	},
	({ file, integrated }) =>
		Effect.gen(function* () {
			const fs = yield* FileSystem.FileSystem;
			const contents = yield* fs.readFileString(file).pipe(Effect.mapError(userError));
			const data = yield* Effect.tryPromise({
				try: async () => {
					const { nextAssignments, integrationReceipt } = await import("./batch.mts");
					const input = JSON.parse(contents);
					if (!integrated) return nextAssignments(input);
					return integrationReceipt(input, "catalog/technologies");
				},
				catch: userError,
			});
			yield* Console.log(JSON.stringify(data, null, 2));
		}),
).pipe(
	Command.withDescription(
		"Verify coordinator evidence and route assignments or check integrated entry digests.",
	),
);

const handoff = (action: "prepare" | "submit") =>
	Command.make(
		action,
		{
			draft: Argument.String("draft-directory"),
			work: Argument.String("work-directory"),
		},
		({ draft, work }) =>
			Effect.tryPromise({
				try: async () => (await import("./submission.mts")).handoff(action, draft, work),
				catch: userError,
			}).pipe(Effect.flatMap((result) => Console.log(JSON.stringify(result, null, 2)))),
	).pipe(
		Command.withDescription(
			action === "prepare"
				? "Freeze a trusted isolated draft with browser and bundle cases."
				: "Compare a trusted draft, check fixtures and publish a review packet.",
		),
	);

const catalog = Command.make("catalog").pipe(
	Command.withDescription("Catalog contributor tools."),
	Command.withSubcommands([
		create,
		inspect,
		evaluate(build),
		digest,
		batch,
		handoff("prepare"),
		handoff("submit"),
	]),
);

const options = { version: pkg.version };
const provideServices = Effect.provide([NodeServices.layer, chromiumLayer, presenter]);
export const runCommand = (args: string[]) =>
	Command.runWith(catalog, options)(args).pipe(provideServices);

if (import.meta.main) NodeRuntime.runMain(Command.run(catalog, options).pipe(provideServices));
