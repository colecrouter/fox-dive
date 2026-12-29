import type { MarkupEvidence } from "./markup.mts";
import * as Context from "effect/Context";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type { Browser, Page } from "playwright";

export class BrowserLauncher extends Context.Service<
	BrowserLauncher,
	{
		launch: () => Promise<Browser>;
	}
>()("fox/evaluation/BrowserLauncher") {}

export const chromiumLayer = Layer.succeed(BrowserLauncher, {
	launch: async () => (await import("playwright")).chromium.launch(),
});

export class EvaluationError extends Data.TaggedError("EvaluationError")<{
	message: string;
	cause?: unknown;
}> {}

export function failure(stage: string) {
	return (cause: unknown) =>
		new EvaluationError({
			cause,
			message:
				stage + ": " + (cause instanceof Error ? cause.message : String(cause)).slice(0, 500),
		});
}

function close(stage: string) {
	return (resource: Browser | Page) =>
		Effect.tryPromise({ try: () => resource.close(), catch: failure(stage) });
}

type Recipe = { id: string; pattern: string };
type Row = { signature: string; pattern: string };

export function renderBatch<A extends Recipe, B extends Row, E, R>(
	recipes: A[],
	observe: (
		browser: Browser,
		page: Page,
		recipe: A,
		baseline: MarkupEvidence | undefined,
	) => Effect.Effect<B, E, R>,
	jobs: number,
	prepare?: (browser: Browser) => Promise<MarkupEvidence[]>,
) {
	return Effect.gen(function* () {
		if (!recipes.length)
			return yield* new EvaluationError({ message: "No browser.json recipes for this selection" });
		const launcher = yield* BrowserLauncher;
		const rows = yield* Effect.acquireUseRelease(
			Effect.tryPromise({ try: launcher.launch, catch: failure("Launching Chromium") }),
			(browser) =>
				Effect.gen(function* () {
					const baselines =
						prepare &&
						(yield* Effect.tryPromise({
							try: () => prepare(browser),
							catch: failure("Preparing browser baselines"),
						}));
					return yield* Effect.forEach(
						recipes,
						(recipe, index) => {
							const context = failure(recipe.id + " / " + recipe.pattern);
							return Effect.acquireUseRelease(
								Effect.tryPromise({
									try: () => browser.newPage({ serviceWorkers: "block" }),
									catch: context,
								}),
								(page) =>
									observe(browser, page, recipe, baselines?.[index]).pipe(Effect.mapError(context)),
								close("Closing page"),
							);
						},
						{ concurrency: jobs },
					);
				}),
			close("Closing Chromium"),
		);
		// forEach preserves recipe order even when pages finish out of order.
		const seen = new Set<string>();
		for (const row of rows) {
			if (seen.has(row.signature))
				return yield* new EvaluationError({ message: "Repeated browser input " + row.pattern });
			seen.add(row.signature);
		}
		return rows;
	});
}
