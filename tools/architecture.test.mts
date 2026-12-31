import { readFileSync } from "node:fs";
import { posix } from "node:path";
import { all, allExcept, anyOf, globalApi, loadProject, pkg, rule } from "archrules";
import { test } from "vitest";

// The root config excludes WXT and optional training code. The playground is plain JS.
const project = loadProject(
	[
		"tsconfig.json",
		"apps/extension/tsconfig.json",
		"apps/playground",
		"tools/fingerprints/training/tsconfig.json",
	],
	{ components: [".svelte"], testFiles: true, readDependencies: true },
);

// Derive the entry files from package exports. Generated catalog declarations
// only appear in the graph when TypeScript loads them from an existing build.
const entries = project.files
	.filter((file) => /^packages\/[^/]+\/package\.json$/.test(file))
	.flatMap((file) => {
		const { exports }: { exports: string | Record<string, string> } = JSON.parse(
			readFileSync(file, "utf8"),
		);
		const targets = typeof exports === "string" ? [exports] : Object.values(exports);
		return targets
			.map((target) => posix.join(posix.dirname(file), target.replace(/\.mjs$/, ".d.mts")))
			.filter((entry) => !entry.endsWith(".d.mts") || project.files.includes(entry));
	});

const boundaries = [
	rule("consumers enter shared packages through their public exports")
		.files(allExcept("**/package.json"))
		.mustOnlyBeEnteredThrough(anyOf("packages/*"), anyOf(...entries)),

	rule("production imports use runtime dependencies")
		.files(anyOf("apps/**", "packages/**").except("apps/extension/wxt*.config.ts"))
		.mustNotImportDevDependencies()
		.ignoringTypeImports()
		.exceptInTestCode(),

	rule("the scan worker stays independent of UI and browser management")
		.files(anyOf("apps/extension/entrypoints/worker.ts", "apps/extension/scan/worker.mts"))
		.mustNotReach(anyOf("apps/extension/ui/**", "apps/extension/browser/**", pkg("svelte"))),

	rule("browser permissions and lifecycle do not depend on presentation")
		.files(anyOf("apps/extension/browser/**"))
		.mustNotReach(anyOf("apps/extension/ui/**", pkg("svelte"))),

	rule("scoring uses no host APIs")
		.files(anyOf("packages/engine/**"))
		.mustNotReach(anyOf(globalApi("*")))
		.ignoringTypeImports()
		.exceptInTestCode(),

	rule("runtime imports are acyclic").files(all()).mustBeAcyclic().ignoringTypeImports(),

	rule("shared packages form no dependency cycles")
		.files(anyOf("packages/**"))
		.mustBeAcyclicBetween(anyOf("packages/*"))
		.exceptInTestCode(),

	rule("apps and shared packages declare their package imports")
		.files(anyOf("apps/**", "packages/**"))
		.mustOnlyImportDeclaredPackages()
		.exceptInTestCode(),

	rule("apps are independent")
		.files(anyOf("apps/**"))
		.mustBeIndependentBetween(anyOf("apps/*"))
		.exceptInTestCode(),

	rule("shared packages do not depend on apps, tools or tests")
		.files(anyOf("packages/**"))
		.mustNotImport(anyOf("apps/**", "tools/**", "tests/**", "**/*.test.*"))
		.exceptInTestCode(),

	rule("browser code stays independent of Node, Effect and test adapters")
		.files(
			anyOf("packages/**", "apps/extension/**", "apps/playground/**").except(
				"packages/testing/**",
				"apps/extension/wxt*.config.ts",
				"**/package.json",
			),
		)
		.mustNotReach(
			anyOf(
				"packages/testing/**",
				"tools/**",
				"tests/**",
				pkg("node:*"),
				pkg("effect"),
				pkg("@effect/*"),
				pkg("jsdom"),
			),
		)
		.ignoringTypeImports()
		.exceptInTestCode(),

	rule("the engine scores evidence without loading collectors or the parser")
		.files(anyOf("packages/engine/**"))
		.mustNotReach(anyOf("packages/browser/**", "packages/parser/**", "packages/fingerprints/**"))
		.ignoringTypeImports()
		.ignoringKinds("dev-dependency", "transitive-dev-dependency")
		.exceptInTestCode(),

	rule("injected probes have no runtime imports")
		.files(anyOf("packages/browser/discover.mts", "packages/browser/runtime.mts"))
		.mustNotImport(anyOf("**", pkg("*")))
		.ignoringKinds("global")
		.ignoringTypeImports()
		.because("The extension serializes each function without its module scope."),
];

for (const boundary of boundaries) test(boundary.name, () => boundary.check(project));
