import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const training = new URL("../fingerprints/training/", import.meta.url);
const { build } = createRequire(training)("esbuild");
const current = fileURLToPath(new URL("current/", training));

// Re-exporting the selected API gives esbuild a public surface to retain
// while still allowing unrelated parts of the package to be tree-shaken.
export async function bundles(split) {
	const { default: cases } = await import("../../labs/workflow/bundles-" + split + ".mjs");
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
					js: await bundle(source, pkg, id, expected, pattern),
				});
			}
		}
	}
	return results;
}
export async function example(row, target) {
	const { entry, exports } = row.bundle;
	if (
		!target ||
		!/^(@[\w.-]+\/)?[\w-][\w.-]*(\/[\w-][\w.-]*)*$/.test(entry) ||
		!Array.isArray(exports) ||
		!exports.length ||
		!exports.every((k) => /^[a-zA-Z_$][\w$]*( as [a-zA-Z_$][\w$]*)?$/.test(k))
	)
		throw Error("Invalid bundle recipe");
	const source = "export { " + exports.join(", ") + ' } from "' + entry + '";';
	return bundle(source, entry, target, row.expected, row.pattern);
}
async function bundle(source, pkg, id, expected, pattern) {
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
	const [output] = Object.values(result.metafile.outputs);
	const retained = (name) =>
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
	return result.outputFiles[0].text;
}
