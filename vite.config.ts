import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		ignorePatterns: [
			"labs/**",
			"dist/**",
			"**/dist/**",
			"packages/fingerprints/data/**",
			"tools/fingerprints/training/inputs/**",
			"tests/example.html",
		],
	},
	lint: { ignorePatterns: ["labs/**", "dist/**", "**/dist/**"] },
});
