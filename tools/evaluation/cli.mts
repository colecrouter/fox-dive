import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import { Argument, Command, Flag, CliOutput, CliError } from "effect/cli";
import { EvaluationError, chromiumLayer, failure } from "./browser.mts";
import pkg from "../../package.json" with { type: "json" };

const optional = (name: string, description: string) =>
	Flag.String(name).pipe(
		Flag.withDescription(description),
		Flag.optional,
		Flag.map(Option.getOrUndefined),
	);
const toggle = (name: string, description: string) =>
	Flag.Boolean(name).pipe(Flag.withDefault(false), Flag.withDescription(description));

const command = Command.make(
	"evaluate",
	{
		id: Argument.String("id").pipe(Argument.withDescription("Technology ID or trial")),
		split: Flag.Literals("split", ["development", "baseline", "holdout"]).pipe(
			Flag.withDefault("development"),
		),
		draft: optional("draft", "Substitute a draft entry directory"),
		save: optional("freeze", "Create a new snapshot at this path"),
		prior: optional("compare", "Compare with a saved snapshot"),
		render: toggle("render", "Run trusted Chromium recipes"),
		runtime: toggle("runtime-diff", "Compare runtime state before and after initialization"),
		watch: optional("watch", "Comma-separated runtime keys"),
		values: toggle("values", "Include runtime values in the diff"),
		jobs: Flag.Int("jobs").pipe(
			Flag.withDescription("Concurrent Chromium pages (1–4)"),
			Flag.optional,
			Flag.map(Option.getOrUndefined),
		),
		jsonOutput: toggle("json", "Write the complete report as JSON"),
	},
	(options) =>
		Effect.gen(function* () {
			const { id, split, draft, save, prior, runtime, watch, values, jobs, jsonOutput } = options;
			const live = options.render || runtime;
			const invalid = (message: string) => new EvaluationError({ message });
			if (save && prior) return yield* invalid("Choose --freeze or --compare");
			if (split !== "development" && (live || save || prior))
				return yield* invalid("Research flags apply only to development cases");
			if (draft && (split !== "development" || id === "trial"))
				return yield* invalid("Drafts require a development ID and a directory");
			if ((watch || values) && !runtime)
				return yield* invalid("--watch and --values require --runtime-diff");
			if (jobs !== undefined && (!live || jobs < 1 || jobs > 4))
				return yield* invalid("Use --jobs 1–4 with --render or --runtime-diff");
			const diff = runtime ? { watch: watch?.split(",") ?? [], values } : undefined;
			const { prepareEvaluation, printSummary } = yield* Effect.tryPromise({
				try: () => import("./report.mjs"),
				catch: failure("Loading evaluator"),
			});
			const { ids, compiled, finish } = yield* Effect.tryPromise({
				try: () => prepareEvaluation({ id, split, draft }),
				catch: failure("Evaluating " + id),
			});
			const rendered = live
				? yield* Effect.gen(function* () {
						const { renderEffect } = yield* Effect.tryPromise({
							try: () => import("./render.mjs"),
							catch: failure("Loading renderer"),
						});
						return yield* renderEffect(ids, compiled, draft, diff, jobs ?? 1);
					})
				: [];
			const report = yield* Effect.try({
				try: () => finish(rendered, { live, save, prior }),
				catch: failure("Reporting " + id),
			});
			if (jsonOutput) yield* Console.log(JSON.stringify(report, null, 2));
			else printSummary(report, diff);
			if (report.comparison?.changes.some((c) => c.outcome === "regression"))
				return yield* invalid("Regression against saved snapshot");
		}).pipe(
			Effect.mapError((cause) => new CliError.UserError({ cause, userMessage: cause.message })),
		),
).pipe(Command.withDescription("Evaluate a technology or the trial cohort against local cases."));

// Keep help text out of stdout on invalid JSON invocations.
const presenter = CliOutput.layerPresenter({
	present: (event) =>
		event._tag === "InvalidInvocation"
			? Effect.gen(function* () {
					const formatter = yield* CliOutput.Formatter;
					yield* Console.error(formatter.formatErrors(event.errors));
				})
			: CliOutput.defaultPresenter.present(event),
});

export const program = Command.run(command, { version: pkg.version }).pipe(
	Effect.provide([chromiumLayer, presenter]),
);
