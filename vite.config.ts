import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite-plus";

const lint = [
	"vp lint apps packages tools tests",
	"rsvelte lint -c apps/extension/rsvelte-lint.json apps/extension",
];
// Verification tasks already depend on the generated catalog, so they lint directly.
const checks = [
	...lint,
	"vp run format:check",
	"cargo fmt --all --check",
	"node tools/check-structural.mts",
];
const nativeChecks = [
	"cargo clippy --locked --workspace --all-targets --all-features -- -D warnings",
	"cargo test --locked --features native",
];
const browserChecks = [
	"node --test tests/browser/*.test.mts",
	"node tests/smoke.mts",
	"node tests/sidebar.mts",
];
const build = ["node tools/build.mts"];
const test = ["vp test run", "node --test tests/archives.test.mts"];
const builtProjects = ["catalog", "evaluation", "fingerprints", "parser", "integration"];
const integrationChecks = [
	"vp test run " + builtProjects.map((name) => "--project=" + name).join(" "),
	"node --test tests/archives.test.mts",
	...browserChecks,
];
const cliTests = [
	"packages/engine/source-map.test.mts",
	"packages/browser/headers-reload.test.mts",
];

const nodeProject = (name: string, ...include: string[]) => ({
	test: {
		name,
		include,
		environment: "node" as const,
		exclude: [
			...(name === "integration" ? [] : cliTests),
			"**/*.browser.test.mts",
			"tests/archives.test.mts",
			"apps/extension/browser-types.test.mts",
		],
		restoreMocks: true,
		unstubGlobals: true,
		testTimeout: 120_000,
	},
});

export default defineConfig({
	test: {
		projects: [
			nodeProject("catalog", "tools/catalog/*.test.mts"),
			nodeProject("evaluation", "tools/evaluation/*.test.mts"),
			nodeProject("fingerprints", "tools/fingerprints/*.test.mts"),
			nodeProject("tooling", "tools/*.test.mts"),
			nodeProject("extension", "apps/extension/*.test.mts"),
			nodeProject("parser", "packages/parser/*.test.mts"),
			nodeProject("collector", "packages/browser/*.test.mts"),
			nodeProject("integration", "tests/*.test.mts", ...cliTests),
			nodeProject("engine", "packages/engine/*.test.mts"),
			{
				test: {
					name: "browser",
					include: ["packages/browser/*.browser.test.mts"],
					browser: {
						enabled: true,
						headless: true,
						provider: playwright(),
						instances: [{ browser: "chromium" }],
					},
				},
			},
		],
	},
	run: {
		// Builds share generated files, and release checks must inspect the current artifacts.
		cache: false,
		tasks: {
			prepare: "effect-tsgo patch --typescript --tsrs",
			"catalog:build": "node tools/catalog/build.mts",
			typecheck: {
				dependsOn: ["prepare", "catalog:build"],
				// WXT declarations use bundler resolution. Keep NodeNext for executable scripts.
				command: [
					"tsrs --noEmit",
					"cd apps/extension && wxt prepare && tsrs --noEmit && rsvelte typecheck",
				],
			},
			validate: {
				dependsOn: ["typecheck"],
				command: "node tools/fingerprints/cli.mts verify",
			},
			build: { dependsOn: ["typecheck"], command: build },
			dev: { dependsOn: ["prepare", "catalog:build"], command: "node tools/build.mts --dev" },
			"benchmark:collector": {
				dependsOn: ["catalog:build"],
				command: "node tests/comparison/collector.mts",
			},
			"validation:local": { dependsOn: ["build"], command: "node tests/validation/local.mts" },
			"test:sidebar": { dependsOn: ["build"], command: "node tests/sidebar.mts" },
			scan: "node dist/cli/index.mjs",

			lint: {
				// Type-aware rules need the generated catalog declarations on a fresh checkout.
				dependsOn: ["catalog:build"],
				command: lint,
			},
			format: [
				"vp fmt package.json tsconfig.json vite.config.ts apps catalog/schemas packages tools tests",
				"cargo fmt --all",
				'rsvelte format -c apps/extension/rsvelte-format.json "apps/extension/**/*.svelte"',
			],
			"format:check": [
				"vp fmt --check package.json tsconfig.json vite.config.ts apps catalog/schemas packages tools tests",
				'rsvelte format -c apps/extension/rsvelte-format.json --check "apps/extension/**/*.svelte"',
			],
			test: {
				dependsOn: ["build"],
				command: test,
			},
			"test:architecture": [
				"vp test run tools/architecture.test.mts",
				"cargo test --locked --features native --test architecture",
			],
			"test:fixtures": {
				dependsOn: ["catalog:build"],
				command: "node --test tests/browser/*.test.mts",
			},
			"verify:fast": {
				dependsOn: ["typecheck"],
				command: [
					...checks,
					"vp test run " + builtProjects.map((name) => `--project='!${name}'`).join(" "),
				],
			},
			"verify:build": {
				dependsOn: ["build"],
				command: [...nativeChecks, ...integrationChecks],
			},
			"verify:integration": integrationChecks,
			"verify:references": [
				"vp run optional install fingerprints",
				"vp exec tsrs --noEmit -p tools/fingerprints/training",
				"vp run fingerprints collect --check",
			],
			"verify:catalog": [
				"vp run optional install fingerprints",
				"vp run optional install rendered",
				"node tools/catalog/cli.mts evaluate all --render --bundles --jobs 2 --check-coverage --json > dist/development-coverage.json",
			],
			verify: {
				dependsOn: ["typecheck"],
				command: [...checks, ...nativeChecks, ...build, ...test, ...browserChecks],
			},
			// The same checks. Skips scanner compilation when its receipt still matches.
			"verify:local": {
				dependsOn: ["typecheck"],
				command: [
					...checks,
					...nativeChecks,
					"node tools/build.mts --reuse-scanner",
					...test,
					...browserChecks,
				],
			},

			optional: "node tools/optional.mts",
			catalog: "node tools/catalog/cli.mts",
			fingerprints: "node tools/fingerprints/cli.mts",
			backlog: "node tools/catalog/backlog.mts",

			store: "node tools/store.mts",
			"release:bump": "node tools/version.mts",
			release: "node tools/release.mts",
			"release:check": "node tools/release.mts --check",
			"release:browser": {
				dependsOn: ["release:check"],
				command: "node tests/release-browser.mts",
			},
		},
	},
	fmt: {
		useTabs: true,
		ignorePatterns: [
			"apps/extension/.wxt/**",
			"apps/extension/**/*.svelte",
			"dist/**",
			"**/dist/**",
			"tools/fingerprints/training/inputs/**",
			"tests/example.html",
		],
	},
	lint: {
		options: { typeAware: true },
		rules: {
			"typescript/no-floating-promises": [
				"error",
				{
					// Node owns scheduling and reporting for top-level test registrations.
					allowForKnownSafeCalls: [{ from: "package", package: "node:test", name: "test" }],
				},
			],
			"typescript/no-misused-promises": "error",
			"typescript/await-thenable": "error",
		},
		overrides: [
			{
				files: [
					"tools/evaluation/**/!(*.test).mts",
					"apps/cli/**/*.mts",
					"tools/cli-output.mts",
					"tools/catalog/reader.mts",
					"tools/catalog/entry.mts",
				],
				rules: {
					"no-console": "error",
					"no-restricted-globals": [
						"error",
						{ name: "process", message: "Use Effect Config or a platform service." },
					],
					"no-restricted-imports": [
						"error",
						{
							patterns: [
								{
									regex:
										"^(node:)?(fs|path|process|console|child_process|os|url|readline|tty|worker_threads)(/|$)",
									message: "Use Effect services for platform I/O.",
								},
							],
						},
					],
				},
			},
		],
		ignorePatterns: [
			"apps/extension/.wxt/**",
			"apps/extension/**/*.svelte",
			"dist/**",
			"**/dist/**",
		],
	},
});
