import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite-plus";

const nodeProject = (name: string, ...include: string[]) => ({
	test: { name, include, environment: "node" as const },
});

export default defineConfig({
	test: {
		projects: [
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
			build: { dependsOn: ["validate"], command: "node tools/build.mts" },
			dev: { dependsOn: ["prepare", "catalog:build"], command: "node tools/build.mts --dev" },
			"benchmark:collector": {
				dependsOn: ["catalog:build"],
				command: "node tests/comparison/collector.mts",
			},
			"validation:local": { dependsOn: ["build"], command: "node tests/validation/local.mts" },
			"test:sidebar": { dependsOn: ["build"], command: "node tests/sidebar.mts" },
			scan: "node dist/cli/index.mjs",

			lint: [
				"vp lint apps packages tools tests",
				"rsvelte lint -c apps/extension/rsvelte-lint.json apps/extension",
			],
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
				command: [
					"vp test run",
					"node --test tools/catalog/catalog.test.mts tools/fingerprints/index.test.mts tests/*.test.mts",
				],
			},
			"test:fixtures": {
				dependsOn: ["catalog:build"],
				command: "node --test tests/browser/*.test.mts",
			},
			verify: [
				"vp run lint",
				"vp run format:check",
				"cargo fmt --all --check",
				"node tools/check-structural.mts",
				"cargo test --locked --features native",
				"vp run test",
				"node --test tests/browser/*.test.mts",
				"node tests/smoke.mts",
				"node tests/sidebar.mts",
			],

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
		overrides: [
			{
				files: [
					"tools/evaluation/**/*.mts",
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
