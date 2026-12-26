#!/usr/bin/env node
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Data from "effect/Data";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Option from "effect/Option";
import { Argument, Command, Flag, CliError } from "effect/cli";
import { JSDOM, VirtualConsole } from "jsdom";
import { engine } from "@fox-dive/parser";
import { sourceMapPackages } from "@fox-dive/engine/source-map";
import { inspect, products, addPackageObservations } from "@fox-dive/engine";
import { serialize } from "@fox-dive/engine/legacy";
import { snapshot } from "@fox-dive/testing";
import { responseSignals, selectedHeaders } from "@fox-dive/browser/headers";
import { version, plan } from "@fox-dive/technologies";
import pkg from "./package.json" with { type: "json" };
import { presenter } from "../../tools/cli-output.mts";

class InputError extends Data.TaggedError("InputError")<{ message: string }> {}
const invalid = (message: string) => new InputError({ message });
type Script = { label: string; code?: string; url?: string; error?: string };

/** Parse local markup in an inert DOM. External scripts are reported, never fetched. */
function markup(code: string) {
	const { window } = new JSDOM(code, {
		url: "https://example.invalid/",
		virtualConsole: new VirtualConsole(),
	});
	try {
		const data = snapshot(window);
		for (const item of data.scripts as Script[])
			if (item.url) item.error = "External script omitted";
		return data;
	} finally {
		window.close();
	}
}

const scan = Effect.fn("cli.scan")(function* (files: readonly string[], headersFile?: string) {
	if (!files.length && !headersFile)
		return yield* invalid("Provide local HTML, JavaScript, .map files or --headers.");
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	// The build places the database and parser beside the CLI directory.
	const assets = path.join(import.meta.dirname, "..", "assets");
	const wasm = yield* fs.readFile(path.join(assets, "engine.wasm"));
	const database = yield* fs.readFile(path.join(assets, "catalog.bin"));
	const signals = yield* fs.readFileString(path.join(assets, "signals.json"));
	const analyze = yield* Effect.tryPromise(() => engine(wasm, database, JSON.parse(signals)));
	const scripts: Script[] = [];
	const observations: { package: string; channel: string; input: number }[] = [];
	let maps = 0;
	let page: Record<string, boolean> | undefined;
	let headers;
	if (headersFile) {
		const stat = yield* fs.stat(headersFile);
		if (stat.type !== "File" || stat.size > 16384n)
			return yield* invalid("Supply one selected response JSON file up to 16 KiB.");
		const raw = yield* fs.readFileString(headersFile);
		headers = yield* Effect.try({
			try: () => selectedHeaders(JSON.parse(raw)),
			catch: () =>
				invalid("Invalid selected response headers. Check supported fields and JSON format."),
		});
	}
	for (const file of files) {
		if (/\.map$/i.test(file)) {
			const stat = yield* fs.stat(file);
			if (stat.type !== "File" || stat.size > 33554432n)
				return yield* invalid("Expected a regular source map file up to 32 MiB");
			const raw = yield* fs.readFileString(file);
			const packages = yield* Effect.try({
				try: () => sourceMapPackages(raw),
				catch: () => invalid("Invalid source map."),
			});
			maps++;
			for (const name of packages)
				observations.push({ package: name, channel: "sourceMap", input: maps });
			continue;
		}
		const code = yield* fs.readFileString(file);
		if (!/\.html?$/i.test(file)) {
			scripts.push({ label: file, code });
			continue;
		}
		if (page) return yield* invalid("Scan one HTML page at a time");
		const data = yield* Effect.try(() => markup(code));
		page = data.page;
		scripts.push(...data.scripts);
	}
	if (headers) page = { ...page, ...responseSignals(plan, headers) };
	const findings = inspect(analyze, scripts, page);
	if (maps) addPackageObservations(findings, observations);
	return {
		version,
		...(maps ? { sourceMaps: maps } : {}),
		schemaVersion: 2,
		findings: findings.map(serialize),
		products: products(findings).map(serialize),
		scripts: scripts.map(({ label, error }) => ({ label, error })),
	};
});

const command = Command.make(
	"fox-dive",
	{
		files: Argument.String("files").pipe(
			Argument.variadic(),
			Argument.withDescription("Local JavaScript, HTML or source map files"),
		),
		headers: Flag.String("headers").pipe(
			Flag.withDescription("Selected response headers in a local JSON file (16 KiB maximum)"),
			Flag.optional,
		),
	},
	({ files, headers }) =>
		scan(files, Option.getOrUndefined(headers)).pipe(
			Effect.mapError((cause) => new CliError.UserError({ cause, userMessage: cause.message })),
			Effect.flatMap((report) => Console.log(JSON.stringify(report, null, 2))),
		),
).pipe(Command.withDescription("Identify technologies in local files and write a JSON report."));

NodeRuntime.runMain(
	Command.run(command, { version: pkg.version }).pipe(
		Effect.provide([NodeServices.layer, presenter]),
	),
);
