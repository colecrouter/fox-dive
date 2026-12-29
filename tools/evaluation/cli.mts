import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import { Argument, Command, Flag, CliError } from "effect/cli";
import { BrowserLauncher, EvaluationError, failure } from "./browser.mts";

const optional = (name: string, description: string) =>
	Flag.String(name).pipe(
		Flag.withDescription(description),
		Flag.optional,
		Flag.map(Option.getOrUndefined),
	);
const toggle = (name: string, description: string) =>
	Flag.Boolean(name).pipe(Flag.withDefault(false), Flag.withDescription(description));

export const evaluate = (prepare: () => Promise<unknown>) =>
	Command.make(
		"evaluate",
		{
			id: Argument.String("id").pipe(
				Argument.withDescription("Technology ID, trial or all (development only)"),
			),
			bundles: toggle("bundles", "Include additional pinned JavaScript development cases"),
			checkCoverage: toggle(
				"check-coverage",
				"Check for missing cases, control hits, unclassified misses or stale dispositions",
			),
			split: Flag.Literals("split", ["development", "baseline", "holdout"]).pipe(
				Flag.withDefault("development"),
			),
			draft: optional("draft", "Substitute a draft entry directory"),
			save: optional("freeze", "Create a new snapshot at this path"),
			prior: optional("compare", "Compare with a saved snapshot"),
			render: toggle("render", "Evaluate trusted Chromium recipes and their application bundles"),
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
				if (split !== "development" && (live || save || prior || options.bundles || id === "all"))
					return yield* invalid("Research flags apply only to development cases");
				if (options.checkCoverage && (id !== "all" || !live || !options.bundles))
					return yield* invalid("Use --check-coverage with all --render --bundles");
				if (draft && (split !== "development" || id === "trial" || id === "all"))
					return yield* invalid("Drafts require a development ID and a directory");
				if ((watch || values) && !runtime)
					return yield* invalid("--watch and --values require --runtime-diff");
				if (jobs !== undefined && (!live || jobs < 1 || jobs > 4))
					return yield* invalid("Use --jobs 1–4 with --render or --runtime-diff");
				const diff = runtime ? { watch: watch?.split(",") ?? [], values } : undefined;
				const { prepareEvaluation, printSummary } = yield* Effect.tryPromise({
					try: async () => {
						await prepare();
						return import("./report.mts");
					},
					catch: failure("Loading evaluator"),
				});
				const draftDigest = draft
					? yield* Effect.tryPromise({
							try: async () => (await import("../catalog/handoff.mts")).artifactDigest(draft),
							catch: failure("Hashing draft"),
						})
					: undefined;
				const { ids, compiled, scanner, finish, hasBrowserRecipes } = yield* prepareEvaluation({
					id,
					split,
					draft,
					draftDigest,
					bundles: options.bundles,
					browserMarkup: live && id === "all" ? (yield* BrowserLauncher).launch : undefined,
				});
				// A draft can add its first browser case after the original freeze.
				// Still fail an explicit runtime investigation with no recipes.
				const staticSnapshot = (save || prior) && !runtime && !hasBrowserRecipes;
				const rendered =
					live && !staticSnapshot
						? yield* Effect.gen(function* () {
								const { renderEffect } = yield* Effect.tryPromise({
									try: () => import("./render.mts"),
									catch: failure("Loading renderer"),
								});
								return yield* renderEffect(ids, compiled, draft, diff, jobs ?? 1, scanner);
							})
						: [];
				const report = yield* finish(rendered, { live, save, prior, audit: options.checkCoverage });
				if (jsonOutput) yield* Console.log(JSON.stringify(report, null, 2));
				else yield* printSummary(report, Boolean(diff));
				if (
					report.comparison?.viewRegressions.length ||
					report.comparison?.implementationRegressions.length ||
					report.comparison?.changes.some((c) => c.outcome === "regression")
				)
					return yield* invalid("Regression against saved snapshot");
				if (report.audit?.errors.length) return yield* invalid(report.audit.errors.join("\n"));
			}).pipe(
				Effect.mapError((cause) => new CliError.UserError({ cause, userMessage: cause.message })),
			),
	).pipe(Command.withDescription("Evaluate a technology or the trial cohort against local cases."));
