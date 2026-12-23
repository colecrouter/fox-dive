import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		ignorePatterns: [
			"apps/extension/.wxt/**",
			"apps/extension/**/*.svelte",
			"labs/**",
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
			"labs/**",
			"dist/**",
			"**/dist/**",
		],
	},
});
