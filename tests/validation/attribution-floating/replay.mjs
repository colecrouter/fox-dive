import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { parse, tokenizer } from "acorn";
import { build, transformSync } from "esbuild";

const [root, mode, buildDirectory, exportDirectory] = process.argv.slice(2);
assert(
	root && ["production", "development"].includes(mode) && buildDirectory,
	"Usage: node replay.mjs HISTORICAL_SEAL production|development SCANNER_ASSETS [BUNDLE_DIRECTORY]",
);
const read = (path) => readFileSync(path);
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const asText = (buffer) =>
	new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(buffer);
const manifestBytes = read(join(root, "manifest.json"));
const seal = sha256(manifestBytes);
assert.equal(seal, "5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f");
const { sources } = JSON.parse(asText(manifestBytes));
function body(alias) {
	const { sha256: expected, bytes } = sources[alias];
	const data = gunzipSync(read(join(root, "corpus", expected + ".gz")), {
		maxOutputLength: bytes,
	});
	assert.equal(data.length, bytes, alias);
	assert.equal(sha256(data), expected, alias);
	return asText(data);
}

const astOptions = { ecmaVersion: "latest", sourceType: "module" };
// First compare complete function bodies. Names are ignored except after member access.
// Compare both untransformed module code and esbuild syntax reductions.
function normalized(code) {
	let previous;
	const result = [];
	for (const token of tokenizer(code, astOptions)) {
		const type = token.type.label;
		if (type !== "`" && type !== ";") {
			if (type === "name" && previous !== "." && previous !== "?.") result.push("ID");
			else if (type === "string" || type === "template") result.push(JSON.stringify(token.value));
			else if (type === "const") result.push("let");
			else if (token.value === "===") result.push("==");
			else if (token.value === "!==") result.push("!=");
			else result.push(String(token.value ?? type));
		}
		previous = type;
	}
	return result;
}

function functions(code) {
	const result = [];
	function walk(node, parent) {
		if (!node?.type) return;
		if (node.type.includes("Function")) {
			const tokens = normalized(code.slice(node.body.start, node.body.end));
			result.push({
				name: node.id?.name ?? parent?.id?.name ?? parent?.key?.name ?? null,
				start: node.start,
				end: node.end,
				tokens,
			});
		}
		for (const value of Object.values(node)) {
			if (Array.isArray(value)) value.forEach((child) => walk(child, node));
			else walk(value, node);
		}
	}
	walk(parse(code, astOptions));
	return result;
}

function windows(tokens, size) {
	return new Set(tokens.slice(size - 1).map((_, end) => tokens.slice(end, end + size).join(" ")));
}

// This near match supplements the strict matches. Preserve member names, strings,
// and token order within each window. Inspect the returned functions before attribution.
function closest(reference, candidates) {
	const origin = windows(reference.tokens, 7);
	return candidates
		.filter((item) => item.tokens.length >= reference.tokens.length / 2)
		.map((item) => {
			const candidate = windows(item.tokens, 7);
			const common = [...candidate].filter((window) => origin.has(window)).length;
			return {
				name: item.name,
				start: item.start,
				end: item.end,
				common,
				origin: origin.size,
				candidate: candidate.size,
				dice: (2 * common) / (origin.size + candidate.size),
			};
		})
		.sort((a, b) => b.dice - a.dice)
		.slice(0, 3);
}

const moduleCode = (name) =>
	asText(
		read(
			new URL(
				"./node_modules/@floating-ui/" + name + "/dist/floating-ui." + name + ".mjs",
				import.meta.url,
			),
		),
	);
const dom = functions(moduleCode("dom"));
const core = functions(moduleCode("core"));
const minified = (code) => transformSync(code, { minifySyntax: true, format: "esm" }).code;
const domMin = functions(minified(moduleCode("dom")));
const coreMin = functions(minified(moduleCode("core")));
const aliases = ["js-tan-00", "js-tanbts-00"];
const historical = aliases.map((alias) => {
	const code = body(alias);
	const candidates = functions(code);
	const domBySignature = new Map(
		[...dom, ...domMin]
			.filter((item) => item.tokens.length >= 50)
			.map((item) => [item.tokens.join(" "), item.name]),
	);
	const exact = candidates.flatMap((candidate) => {
		const signature = candidate.tokens.join(" ");
		if (!domBySignature.has(signature)) return [];
		return [
			{
				upstream: domBySignature.get(signature),
				start: candidate.start,
				end: candidate.end,
				normalizedSha256: sha256(signature),
			},
		];
	});
	const coreComparison = [core, coreMin].flatMap((reference) =>
		["computePosition", "computeCoordsFromPlacement"].map((name) => ({
			name,
			matches: closest(
				reference.find((item) => item.name === name),
				candidates,
			),
		})),
	);
	return { alias, url: sources[alias].final, sha256: sources[alias].sha256, exact, coreComparison };
});

// Use the same pack aliases as the production extension build.
if (mode === "production") {
	const url = new URL("../../../packages/technologies/dist/production.mjs", import.meta.url).href;
	registerHooks({
		resolve(specifier, context, next) {
			if (/^@fox-dive\/technologies(?:\/generated)?$/.test(specifier)) {
				return { url, shortCircuit: true };
			}
			return next(specifier, context);
		},
	});
}
const { inspect } = await import("@fox-dive/engine");
const { engine } = await import("@fox-dive/parser");
const { version } = await import("@fox-dive/technologies");
const binary = read(join(buildDirectory, "catalog.bin"));
const wasm = read(join(buildDirectory, "engine.wasm"));
const signals = read(join(buildDirectory, "signals.json"));
const scanner = await engine(wasm, binary, JSON.parse(asText(signals)));
function scan(code) {
	const scripts = [{ code }];
	const qualifications = [];
	const hits = inspect(scanner, scripts, {}, qualifications);
	assert(!scripts[0].error, scripts[0].error);
	return {
		hits: hits.filter((hit) => hit.name.startsWith("@floating-ui/")),
		qualifications: qualifications.filter((hit) => hit.name.startsWith("@floating-ui/")),
	};
}

const entries = {
	base18: 'export { Tooltip } from "@base-ui/react/tooltip"',
	base19: 'export { Tooltip } from "base-ui-19/tooltip"',
	baseButton: 'export { Button } from "base-ui-19/button"',
	dom: 'export { computePosition, autoUpdate, flip, shift } from "@floating-ui/dom"',
	core: 'export { computePosition, flip, shift } from "@floating-ui/core"',
	popper: 'export { createPopper } from "@popperjs/core"',
};
const differential = [];
if (exportDirectory) mkdirSync(exportDirectory, { recursive: true });
for (const [id, contents] of Object.entries(entries)) {
	const output = await build({
		stdin: { contents, resolveDir: fileURLToPath(new URL(".", import.meta.url)) },
		format: "esm",
		bundle: true,
		minify: true,
		write: false,
		metafile: true,
		external: ["react", "react-dom", "react/jsx-runtime"],
	});
	const code = output.outputFiles[0].text;
	if (exportDirectory) writeFileSync(join(exportDirectory, id + ".js"), code);
	const [file] = Object.values(output.metafile.outputs);
	const ownership = Object.entries(file.inputs)
		.filter(([, input]) => input.bytesInOutput > 0)
		.map(([path, input]) => ({ path: path.slice(path.lastIndexOf("node_modules/")), ...input }));
	differential.push({ id, sha256: sha256(code), ownership, ...scan(code) });
}
console.log(
	JSON.stringify(
		{
			seal,
			mode,
			version,
			node: process.version,
			scanner: { binary: sha256(binary), wasm: sha256(wasm), signals: sha256(signals) },
			historical: historical.map((row) => ({ ...row, ...scan(body(row.alias)) })),
			differential,
		},
		null,
		2,
	),
);
