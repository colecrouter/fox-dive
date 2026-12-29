import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import { Argument, Command, Flag, CliError } from "effect/cli";
import pkg from "../../package.json" with { type: "json" };
import { presenter } from "../cli-output.mts";

const required = (name: string) => Argument.String(name);
const optional = (name: string) =>
	Argument.String(name).pipe(Argument.optional, Argument.map(Option.getOrUndefined));
const optionalFlag = (name: string) =>
	Flag.String(name).pipe(Flag.optional, Flag.map(Option.getOrUndefined));
const toggle = (name: string) => Flag.Boolean(name).pipe(Flag.withDefault(false));
const run = (action: string, args: (string | undefined | false)[]) =>
	Effect.tryPromise({
		try: async () => {
			const values = args.filter((x): x is string => typeof x === "string");
			if (action === "new") (await import("./new.mts")).newFingerprint(values);
			else await (await import("./index.mts")).runFingerprints([action, ...values]);
		},
		catch: (cause) =>
			new CliError.UserError({
				cause,
				userMessage: cause instanceof Error ? cause.message : String(cause),
			}),
	});
const noArgs = (name: string, description: string) =>
	Command.make(name, {}, () => run(name, [])).pipe(Command.withDescription(description));
const one = (name: string, arg: string, description: string) =>
	Command.make(name, { value: required(arg) }, ({ value }) => run(name, [value])).pipe(
		Command.withDescription(description),
	);
const maybe = (name: string, arg: string, description: string) =>
	Command.make(name, { value: optional(arg) }, ({ value }) => run(name, [value])).pipe(
		Command.withDescription(description),
	);
const inspect = Command.make(
	"inspect",
	{ id: required("id"), file: optionalFlag("file"), watch: toggle("watch") },
	({ id, file, watch }) => run("inspect", [id, file && "--file", file, watch && "--watch"]),
).pipe(Command.withDescription("Inspect a reference or watch edits to its source."));
const collect = Command.make(
	"collect",
	{ id: optional("id"), check: toggle("check") },
	({ id, check }) =>
		check && id
			? Effect.fail(
					new CliError.UserError({
						cause: "Choose an ID or --check",
						userMessage: "Choose an ID or --check",
					}),
				)
			: run("collect", [check ? "--check" : id]),
).pipe(Command.withDescription("Collect observations, or check comparison drift."));
const comparisons = Command.make(
	"comparisons",
	{ id: optional("id"), check: toggle("check") },
	({ id, check }) =>
		check && id
			? Effect.fail(
					new CliError.UserError({
						cause: "Choose an ID or --check",
						userMessage: "Choose an ID or --check",
					}),
				)
			: run("comparisons", [check ? "--check" : id]),
).pipe(Command.withDescription("Build or check comparison keys."));
const shortlist = Command.make(
	"shortlist",
	{ id: required("id"), manifest: required("manifest"), replay: optionalFlag("replay") },
	({ id, manifest, replay }) => run("shortlist", [id, manifest, replay && "--replay", replay]),
).pipe(Command.withDescription("Propose a shortlist from a manifest."));
const create = Command.make(
	"new",
	{
		id: required("id"),
		package: required("package"),
		exports: required("exports"),
		name: optional("name"),
	},
	(args) => run("new", [args.id, args.package, args.exports, args.name]),
).pipe(Command.withDescription("Create a reference entry and attribution template."));
const command = Command.make("fingerprints").pipe(
	Command.withDescription("Author, inspect, and build fingerprint references."),
	Command.withSubcommands([
		{
			group: "Authoring",
			commands: [
				create,
				collect,
				comparisons,
				inspect,
				one("sources", "id", "Show selected source functions."),
				one("explain", "hash", "Explain a fingerprint key."),
				shortlist,
			],
		},
		{
			group: "Review and analysis",
			commands: [
				noArgs("lock", "Refresh reference locks."),
				noArgs("verify", "Verify the review receipt."),
				noArgs("review", "Update the review receipt."),
				one("diff", "directory", "Compare generated assets with a directory."),
				maybe("scoring", "manifest", "Score the catalogue."),
				maybe("utility", "module-cache", "Audit runtime pack utility."),
			],
		},
		{
			group: "Build",
			commands: [
				one("generate", "directory", "Generate reference assets in a new directory."),
				one("train", "directory", "Train and write assets to a new directory."),
			],
		},
	]),
);
const options = { version: pkg.version };
const provideServices = Effect.provide([NodeServices.layer, presenter]);
export const runCommand = (args: string[]) =>
	Command.runWith(command, options)(args).pipe(provideServices);

if (import.meta.main) NodeRuntime.runMain(Command.run(command, options).pipe(provideServices));
