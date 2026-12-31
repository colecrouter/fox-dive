import type { Browser, Page, BrowserContextOptions } from "playwright";
import assert from "node:assert/strict";
import { capture } from "../../tests/command.mts";
import { runCommand } from "../catalog/cli.mts";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "vitest";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as ConfigProvider from "effect/ConfigProvider";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import { validator } from "../catalog/entry.mts";
import { catalogReader } from "../catalog/reader.mts";
import { entryDir, loadCatalog } from "../catalog/source.mts";
import { BrowserLauncher, EvaluationError, renderBatch } from "./browser.mts";
import { prepareEvaluation, printSummary, type Input } from "./report.mts";
import { signature } from "./score.mts";
import { prepareRecipe } from "./render.mts";
import evaluationSchema from "../../catalog/schemas/evaluation.schema.json" with { type: "json" };

const recipes = ["one", "two", "three"].map((pattern) => ({ id: "example", pattern }));

type Observe = (
	browser: Browser,
	page: Page,
	recipe: (typeof recipes)[number],
) => Promise<{ pattern: string; signature: string }>;

function batch(observe: Observe, jobs = 2) {
	const events: string[] = [];
	const browser = {
		async newPage(options: BrowserContextOptions) {
			assert.deepEqual(options, { serviceWorkers: "block" });
			events.push("open");
			return {
				async close() {
					events.push("page");
				},
			};
		},
		async close() {
			events.push("browser");
		},
	};
	const program = renderBatch(
		recipes,
		(browser, page, recipe) =>
			Effect.tryPromise({
				try: () => observe(browser, page, recipe),
				catch: (error) =>
					new EvaluationError({
						message: error instanceof Error ? error.message : String(error),
						cause: error,
					}),
			}),
		jobs,
	).pipe(Effect.provideService(BrowserLauncher, { launch: async () => browser as Browser }));
	return { events, program };
}

test("parallel pages are bounded, isolated and reported in recipe order", async () => {
	const first = Promise.withResolvers<void>();
	const { events, program } = batch(async (_, page, { pattern }) => {
		assert.ok(page);
		if (pattern === "one") await first.promise;
		if (pattern === "three") first.resolve();
		return { pattern, signature: pattern };
	});
	const rows = await Effect.runPromise(program);
	assert.deepEqual(
		rows.map((r) => r.pattern),
		recipes.map((r) => r.pattern),
	);
	assert.deepEqual(events, ["open", "open", "page", "open", "page", "page", "browser"]);
});

test("recipe failure interrupts siblings and closes pages before the browser", async () => {
	const { events, program } = batch(async (_, __, { pattern }) => {
		if (pattern === "two") throw Error("broken input");
		return new Promise<never>(() => {});
	});
	await assert.rejects(Effect.runPromise(program), /example \/ two: broken input/);
	assert.deepEqual(events, ["open", "open", "page", "page", "browser"]);
});

test("cancelling evaluation releases the active page and browser", async () => {
	const started = Promise.withResolvers<void>();
	const controller = new AbortController();
	const { events, program } = batch(async () => {
		started.resolve();
		return new Promise<never>(() => {});
	}, 1);
	const run = Effect.runPromise(program, { signal: controller.signal });
	await started.promise;
	controller.abort();
	await assert.rejects(run);
	assert.deepEqual(events, ["open", "page", "browser"]);
});

test("identical browser inputs still fail the run", async () => {
	const { program } = batch(async (_, __, { pattern }) => ({ pattern, signature: "same" }));
	await assert.rejects(Effect.runPromise(program), /Repeated browser input two/);
});

function cli(root: string, ...flags: string[]) {
	return capture(
		runCommand(["evaluate", "demo", "--json", ...flags]).pipe(
			Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({ FOX_CATALOG: root }))),
		),
	);
}

function spawnCli(root: string, ...flags: string[]) {
	const result = spawnSync(
		process.execPath,
		["tools/catalog/cli.mts", "evaluate", "demo", "--json", ...flags],
		{
			encoding: "utf8",
			env: { ...process.env, FOX_CATALOG: root },
			timeout: 30000,
		},
	);
	assert.ifError(result.error);
	return result;
}

test("invalid options stay on stderr and cannot start a holdout render", async () => {
	for (const flags of [
		["--split", "holdout", "--render"],
		["--split", "holdout", "--bundles"],
		["--check-coverage"],
		["--render", "--jobs", "5"],
		["--draft"],
		["--typo"],
	]) {
		const result = await cli("missing-catalog", ...flags);
		assert.equal(result.ok, false);
		assert.equal(result.stdout, "");
		assert.match(result.stderr, /Research flags|--jobs|--draft|--typo|--check-coverage/);
		assert.doesNotMatch(result.stderr, /ENOENT/);
	}
});

test("freeze never overwrites, and regression returns both JSON and failure status", async (t) => {
	const root = mkdtempSync(join(tmpdir(), "fox-eval-"));
	t.onTestFinished(() => rmSync(root, { recursive: true, force: true }));
	const dir = join(root, "technologies/d/demo");
	mkdirSync(dir, { recursive: true });
	const save = (name: string, value: unknown) =>
		writeFileSync(join(dir, name + ".json"), JSON.stringify(value));
	save("technology", { name: "Demo", layers: ["client"], functions: ["ui"], status: "supported" });
	save("fixtures", { positive: ['<div class="demo"></div>'], negative: ["<div></div>"] });
	const rule = (selector: string) =>
		save("dom", [{ key: "demo", selector, reason: "Demo marker.", specificity: "identifying" }]);
	rule(".demo");
	const file = join(root, "snapshot.json");
	const before = await cli(root, "--render", "--freeze", file);
	assert.equal(before.ok, true, before.stderr);
	assert.deepEqual(JSON.parse(before.stdout).unrendered, ["demo"]);
	const diff = await cli(root, "--runtime-diff", "--freeze", file + ".runtime");
	assert.equal(diff.ok, false);
	assert.match(diff.stderr, /No browser.json recipes/);
	assert.equal(JSON.parse(before.stdout).summary.hits, 1);
	const saved = readFileSync(file, "utf8");
	const snapshot = JSON.parse(saved);
	assert.equal(snapshot.format, 2);
	assert(snapshot.rows.some((r: { decision: unknown }) => r.decision));
	assert(snapshot.rows.every((r: object) => !("level" in r)));
	rule(".other");
	const overwrite = await cli(root, "--freeze", file);
	assert.equal(overwrite.ok, false);
	assert.match(overwrite.stderr, /AlreadyExists/);
	assert.equal(readFileSync(file, "utf8"), saved);
	const after = spawnCli(root, "--render", "--compare", file);
	assert.equal(after.status, 1);
	assert.match(after.stderr, /Regression/);
	assert.equal(JSON.parse(after.stdout).comparison.changes[0].outcome, "regression");
});

test("Effect and synchronous readers decode the same catalogue", async () => {
	const catalog = await Effect.runPromise(
		Effect.gen(function* () {
			const reader = yield* catalogReader;
			return yield* reader.loadCatalog();
		}).pipe(
			Effect.provide([ConfigProvider.layer(ConfigProvider.fromUnknown({})), NodeServices.layer]),
		),
	);
	assert.deepEqual(catalog, loadCatalog());
});

test("development rows accept exactly one of page, raw JavaScript or bundle input", () => {
	const validate = validator(() => evaluationSchema);
	const row = { pattern: "Example", expected: true, source: "Original fixture" };
	const js = { js: "function example() {}" };
	const html = { html: "<div></div>" };
	const bundle = { bundle: { entry: "example", exports: ["example"] } };
	const check = (input: object) =>
		validate("evaluation", "evaluation.json", [{ ...row, ...input }]);
	for (const input of [js, html, bundle]) check(input);
	for (const input of [
		{},
		{ js: "" },
		{ js: "  " },
		{ ...js, ...html },
		{ ...js, ...bundle },
		{ ...html, ...bundle },
		{ ...js, requests: [] },
	]) {
		assert.throws(() => check(input), /evaluation\.json/);
	}
});

test("disclosed observations retain labels, channels and technology scope in development", async () => {
	const path = "tools/evaluation/fixtures/development/observations.json";
	const observations: Input[] = JSON.parse(readFileSync(path, "utf8"));
	const validate = validator(() => evaluationSchema);
	const ids = new Set(loadCatalog().entries.map((entry) => entry.id));
	const seen = new Set<string>();
	for (const observation of observations) {
		const { id, ...input } = observation;
		assert.ok(ids.has(id), id);
		validate("evaluation", path, [input]);
		const key = signature(observation);
		assert.ok(!seen.has(key), observation.pattern);
		seen.add(key);
	}

	// The reader deduplicates identical inputs. A published example would silently
	// take precedence over the observation, hiding its provenance and pattern.
	for (const id of new Set(observations.map((row) => row.id))) {
		const dir = entryDir(id);
		const evaluation = join(dir, "evaluation.json");
		if (existsSync(evaluation)) {
			for (const row of JSON.parse(readFileSync(evaluation, "utf8")))
				assert.ok(!seen.has(signature({ ...row, id })), id + " " + row.pattern);
		}
		const fixtures = join(dir, "fixtures.json");
		if (existsSync(fixtures)) {
			const { positive, negative } = JSON.parse(readFileSync(fixtures, "utf8"));
			for (const html of [...positive, ...negative])
				if (typeof html === "string")
					assert.ok(
						!seen.has(signature({ id, html, pattern: "", source: "", expected: true })),
						id,
					);
		}
	}

	// Inspect a real multichannel case independently of the current detection result.
	const timed = observations.find((row) => row.requests);
	assert.ok(timed);
	const report = await Effect.runPromise(
		Effect.gen(function* () {
			const { finish } = yield* prepareEvaluation({ id: timed.id, split: "development" });
			return yield* finish([], { live: false });
		}).pipe(Effect.provide(NodeServices.layer)),
	);
	assert.ok(report.rows.every((row) => row.id === timed.id));
	const replay = report.rows.find((row) => row.signature === signature(timed));
	assert.ok(replay);
	assert.equal(replay.expected, timed.expected);
	assert.equal(replay.pattern, timed.pattern);
	assert.equal(replay.environment, "resource timing");
});

test("injected configuration, files and console drive a complete evaluation", async () => {
	const root = join(tmpdir(), "fox-virtual");
	const dir = join(root, "technologies", "d", "demo");
	const files = new Map<string, unknown>([
		[
			"technology.json",
			{ name: "Demo", layers: ["client"], functions: ["ui"], status: "supported" },
		],
		[
			"dom.json",
			[{ key: "demo", selector: ".demo", reason: "Demo marker.", specificity: "identifying" }],
		],
		["fixtures.json", { positive: ['<div class="demo"></div>'], negative: ["<div></div>"] }],
	]);
	const lines: string[] = [];
	const writes: [string, { rows: unknown[] }, string | undefined][] = [];
	const run = Effect.gen(function* () {
		const { finish } = yield* prepareEvaluation({ id: "demo", split: "development" });
		const report = yield* finish([], { live: false, save: "virtual.json" });
		yield* printSummary(report, false);
		return report;
	});
	await Effect.runPromise(
		Effect.gen(function* () {
			const fs = yield* FileSystem.FileSystem;
			const output: Console.Console = Object.create(yield* Console.Console);
			output.log = (...args) => lines.push(args.join(" "));
			const metadata = yield* fs.stat(import.meta.filename);
			const memory = FileSystem.makeNoop({
				readDirectory: (file) =>
					Effect.succeed(
						file === dir ? [...files.keys()] : file.endsWith("technologies") ? ["d"] : ["demo"],
					),
				stat: (file) =>
					Effect.succeed({ ...metadata, type: file.endsWith(".json") ? "File" : "Directory" }),
				exists: (file) => Effect.succeed(files.has(file.slice(dir.length + 1))),
				readFileString: (file) =>
					file.startsWith(dir)
						? Effect.succeed(JSON.stringify(files.get(file.slice(dir.length + 1))))
						: fs.readFileString(file),
				writeFileString: (file, text, options) =>
					Effect.sync(() => {
						writes.push([file, JSON.parse(text), options?.flag]);
					}),
			});
			yield* run.pipe(
				Effect.provideService(FileSystem.FileSystem, memory),
				Effect.provideService(Console.Console, output),
				Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({ FOX_CATALOG: root }))),
			);
		}).pipe(Effect.provide(NodeServices.layer)),
	);
	assert.equal(writes.length, 1);
	assert.equal(writes[0][0], "virtual.json");
	assert.equal(writes[0][1].rows.length, 2);
	assert.equal(writes[0][2], "wx");
	assert.ok(lines.some((line) => line.includes("demo 1/1 positives")));
});

test("stylesheet recipes load the package version and CSS from the injected filesystem", async () => {
	const result = await Effect.runPromise(
		prepareRecipe({
			id: "virtual",
			pattern: "cdn stylesheet",
			expected: true,
			ready: ".test",
			package: "virtual",
			stylesheet: { file: "style.css", cdn: true },
			html: "",
		}).pipe(
			Effect.provideService(
				FileSystem.FileSystem,
				FileSystem.makeNoop({
					readFileString: (file) =>
						Effect.succeed(file.endsWith("package.json") ? '{"version":"1.2.3"}' : ".test{}"),
				}),
			),
			Effect.provide(NodeServices.layer),
		),
	);
	assert.equal(result.css, "https://cdn.jsdelivr.net/npm/virtual@1.2.3/style.css");
	assert.deepEqual(result.assets.get(result.css), ["text/css", ".test{}"]);
});
