import { createRequire } from "node:module";

const training = new URL("../fingerprints/training/", import.meta.url);
const { build } = createRequire(training)("esbuild");

// Re-exporting the selected API gives esbuild a public surface to retain
// while still allowing unrelated parts of the package to be tree-shaken.
export async function bundles(split: string, current: string) {
	const { default: cases }: { default: Record<string, Record<string, [string, string][]>> } =
		await import("./fixtures/bundles-" + split + ".json", { with: { type: "json" } });
	const results = [];
	for (const [id, sides] of Object.entries(cases)) {
		for (const [side, pairs] of Object.entries(sides)) {
			for (const [pkg, names] of pairs) {
				const pattern = pkg + " (" + names + ")";
				const source = "export { " + names + ' } from "' + pkg + '";';
				const expected = side === "positive";
				results.push({
					id,
					expected,
					pattern,
					source,
					js: await bundle(source, pkg, id, expected, pattern, current),
				});
			}
		}
	}
	return results;
}
export async function example(
	row: import("./report.mts").Input,
	target: string | undefined,
	current: string,
	developmentRecipe = false,
) {
	const { entry, exports, sideEffect, install, owner } = row.bundle!;
	const packagePath = /^(@[\w.-]+\/)?[\w-][\w.-]*(\/[\w-][\w.-]*)*$/;
	if (developmentRecipe) {
		// Structural targets can be emitted by a compiler or a subdirectory
		// of a larger package. Require the claimed owner to retain bytes.
		if (target && owner && owner !== target) throw Error("Cannot override package ownership");
		target ??= owner;
		if (install !== undefined) {
			if (install !== "rendered" && install !== "inputs" && install !== "development")
				throw Error("Unknown install");
		}
	} else if (owner !== undefined || sideEffect !== undefined || install !== undefined) {
		throw Error("Expected a development bundle recipe");
	}
	if (
		!target ||
		!packagePath.test(target) ||
		!packagePath.test(entry) ||
		!Array.isArray(exports) ||
		(sideEffect === true ? exports.length !== 0 : !exports.length) ||
		!exports.every((k) => /^[a-zA-Z_$][\w$]*( as [a-zA-Z_$][\w$]*)?$/.test(k))
	)
		throw Error("Invalid bundle recipe");
	const source =
		sideEffect === true
			? 'import "' + entry + '";'
			: "export { " + exports.join(", ") + ' } from "' + entry + '";';
	return bundle(source, entry, target, row.expected, row.pattern, current);
}
async function bundle(
	source: string,
	pkg: string,
	id: string,
	expected: boolean,
	pattern: string,
	current: string,
) {
	const result = await build({
		stdin: { contents: source, resolveDir: current },
		absWorkingDir: current,
		format: "esm",
		bundle: true,
		minify: true,
		legalComments: "none",
		write: false,
		metafile: true,
	});
	const [output] = Object.values<{ inputs: Record<string, { bytesInOutput: number }> }>(
		result.metafile.outputs,
	);
	const retained = (name: string) =>
		Object.entries(output.inputs).some(
			([path, info]) => path.includes(`node_modules/${name}/`) && info.bytesInOutput > 0,
		);
	const dependency = pkg
		.split("/")
		.slice(0, pkg.startsWith("@") ? 2 : 1)
		.join("/");
	if (!retained(dependency) || retained(id) !== expected) {
		throw new Error(`Unexpected retained dependencies for ${id}: ${pattern}`);
	}
	return result.outputFiles[0].text as string;
}
