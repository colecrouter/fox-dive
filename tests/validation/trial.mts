import type { Page } from "playwright";
import { build } from "esbuild";
import { join } from "node:path";

export type Asset = { body: string | Buffer; contentType: string };
export type Label = { id: string; pattern: string; expected: boolean };
export type Trial = Label & {
	assets: Map<string, Asset>;
	activate: (page: Page) => Promise<void>;
};

// Give every app an anonymous, minified production entry point. Resolve from
// the respective isolated install so React 18 and 19 never share a bundle.
export async function bundle(group: "libraries" | "ui", contents: string) {
	const result = await build({
		stdin: {
			contents,
			resolveDir: join(import.meta.dirname, group),
			loader: group === "ui" ? "jsx" : "js",
		},
		bundle: true,
		minify: true,
		legalComments: "none",
		write: false,
		define: { "process.env.NODE_ENV": '"production"' },
	});
	return result.outputFiles[0].text;
}
