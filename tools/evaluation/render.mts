import { markupEvidence } from "./markup.mts";
import { loadScanner } from "./scanner.mts";
import { createRequire } from "node:module";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { catalogReader, readJson } from "../catalog/reader.mts";
import { renderBatch, EvaluationError } from "./browser.mts";
import { observe } from "./observe.mts";
import type { compile } from "../catalog/compile.mts";

export type Recipe = {
	id: string;
	pattern: string;
	expected: boolean;
	html: string;
	package?: string;
	stylesheet?: { file: string; cdn?: boolean; remove?: boolean };
	entry?: string;
	alias?: Record<string, string>;
	ready: string;
	click?: string;
	serverTiming?: string[];
};
export type Diff = { watch: string[]; values: boolean };
const origin = "https://fixture.invalid/";
const initialHtml = (recipe: Recipe) => '<!doctype html><div id="root">' + recipe.html + "</div>";
export const prepareRecipe = Effect.fn("evaluate.prepareRecipe")(function* (recipe: Recipe) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const root = path.resolve("tools/evaluation/rendered");
	const { package: pkg, entry, stylesheet } = recipe;
	const dependency = (file: string) => path.join(root, "node_modules", pkg ?? "", file);
	const version = pkg
		? (yield* readJson<{ version: string }>(dependency("package.json"))).version
		: undefined;
	const assets = new Map<string, [string, string]>();
	assets.set(origin, ["text/html", initialHtml(recipe)]);
	const js = origin + "app.js";
	if (entry) {
		const result = yield* Effect.tryPromise(async () => {
			// Resolve the isolated renderer install from its own package boundary.
			const { build } = createRequire(path.join(root, "package.json"))("esbuild");
			return build({
				absWorkingDir: root,
				stdin: {
					contents: "const root=document.getElementById('root');" + entry,
					resolveDir: root,
				},
				bundle: true,
				minify: true,
				metafile: true,
				write: false,
				alias: recipe.alias,
				define: { "process.env.NODE_ENV": '"production"' },
			});
		});
		const outputs: { inputs: Record<string, { bytesInOutput: number }> }[] = Object.values(
			result.metafile.outputs,
		);
		if (
			!Object.entries(outputs[0].inputs).some(
				([name, file]) => name.includes("node_modules/" + pkg + "/") && file.bytesInOutput,
			)
		)
			return yield* new EvaluationError({ message: recipe.pattern + " removed its package" });
		assets.set(js, ["application/javascript", result.outputFiles[0].text]);
	}
	let css;
	if (stylesheet) {
		css = stylesheet.cdn
			? "https://cdn.jsdelivr.net/npm/" + pkg + "@" + version + "/" + stylesheet.file
			: origin + "app.css";
		assets.set(css, ["text/css", yield* fs.readFileString(dependency(stylesheet.file))]);
	}
	return { assets, css, js: entry ? js : null, source: pkg ? pkg + "@" + version : "control" };
});

const defaultScanner = loadScanner.pipe(Effect.map((loaded) => loaded.scan));
export const renderEffect = Effect.fn("evaluate.render")(function* (
	ids: string[],
	compiled: ReturnType<typeof compile>,
	draft?: string,
	diff?: Diff,
	jobs = 1,
	scanner?: typeof defaultScanner,
) {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const { entryDir, checked } = yield* catalogReader;
	const recipes: Recipe[] = [];
	for (const id of ids) {
		const file = path.join(draft ?? entryDir(id), "browser.json");
		if (yield* fs.exists(file)) {
			for (const recipe of (yield* checked("browser", file)) as Recipe[])
				recipes.push({ ...recipe, id });
		}
	}
	const scan = recipes.some((r) => r.entry) ? yield* scanner ?? defaultScanner : undefined;
	let baselines: ReturnType<typeof markupEvidence> | undefined;
	return yield* renderBatch(
		recipes,
		(browser, page, recipe) =>
			Effect.gen(function* () {
				const prepared = yield* prepareRecipe(recipe);
				const rows = yield* Effect.tryPromise(
					() => (baselines ??= markupEvidence(browser, compiled.plan, recipes.map(initialHtml))),
				);
				const baseline = rows[recipes.indexOf(recipe)];
				return yield* Effect.tryPromise(() =>
					observe(browser, page, recipe, compiled, diff, prepared, scan, baseline),
				);
			}),
		jobs,
	);
});
