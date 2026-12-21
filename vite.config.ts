import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		ignorePatterns: ["labs/**", "dist/**", "**/dist/**", "**/data/provenance.json"],
	},
	lint: { ignorePatterns: ["labs/**", "dist/**", "**/dist/**"] },
});
