// Opt-in ownership check. Sealed applications are parsed without running their code.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { gunzipSync } from "node:zlib";

const [root, laboratory, mode] = process.argv.slice(2);
assert(root && laboratory && (mode === "TS3" || mode === "EX1"));
const require = createRequire(resolve(laboratory, "package.json"));
const { parse, tokenizer }: typeof import("acorn") = require("acorn");
const { transformSync, buildSync }: typeof import("esbuild") = require("esbuild");
const digest = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");
const manifest = readFileSync(join(root, "manifest.json"));
assert.equal(digest(manifest), "5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f");
const { sources } = JSON.parse(manifest.toString());
const alias = mode === "TS3" ? "js-tanbts-00" : "js-expoup-00";
const { sha256, bytes } = sources[alias];
const sealed = gunzipSync(readFileSync(join(root, "corpus", sha256 + ".gz")), {
	maxOutputLength: bytes,
});
assert.equal(sealed.length, bytes);
assert.equal(digest(sealed), sha256);
const body = sealed.toString("utf8");

const btsLock = readFileSync(join(laboratory, "bts.lock"), "utf8");
const expoLock = readFileSync(join(laboratory, "expo.lock"), "utf8");
assert.equal(digest(btsLock), "64fedc91c77b50dfca0850a902ec4ed53d8a88765e53f08bee940ffa9e4cf199");
assert.equal(digest(expoLock), "4637cbc658ca1916cc9ab4f0fcde05733472e36c7e96a29a674c0145a9035a6a");
const labLock = JSON.parse(readFileSync(join(laboratory, "package-lock.json"), "utf8")).packages;
assert.equal(
	labLock["node_modules/victory-vendor"].integrity,
	JSON.parse(expoLock).packages["node_modules/victory-vendor"].integrity,
);

const output = join(laboratory, "builds");
mkdirSync(output, { recursive: true });
const competing = buildSync({
	stdin: {
		contents:
			"import Chart from 'chart.js/auto'; globalThis.renderChart = el => new Chart(el, {type:'line',data:{labels:['a','b'],datasets:[{data:[1,3]}]}});",
		resolveDir: resolve(laboratory),
	},
	bundle: true,
	minify: true,
	metafile: true,
	write: false,
});
assert(
	Object.keys(competing.metafile.inputs).some((file) => file.includes("chart.js/dist/chart.js")),
);
assert(Object.keys(competing.metafile.inputs).every((file) => !file.includes("/d3-")));
writeFileSync(join(output, "chartjs.js"), competing.outputFiles[0].text);
const size = 24;
function toks(code: string) {
	const out = [];
	let last = "";
	for (const token of tokenizer(code, { ecmaVersion: "latest", sourceType: "module" })) {
		if (token.type.label === "eof") break;
		const {
			type: { label },
			value,
			start,
			end,
		} = token as typeof token & { value?: unknown };
		out.push({
			key: JSON.stringify([label, label === "name" && last !== "." ? null : value]),
			start,
			end,
		});
		last = label;
	}
	return out;
}
// A rolling hash indexes candidate windows. Exact normalized tokens verify each match.
const base = 16777619;
let power = 1;
for (let i = 1; i < size; i++) power = Math.imul(power, base);
function* sigs(tokens: ReturnType<typeof toks>) {
	const keys = tokens.map(({ key }) => {
		let hash = 0;
		for (let i = 0; i < key.length; i++) hash = (Math.imul(hash, 31) + key.charCodeAt(i)) | 0;
		return hash;
	});
	let rolling = 0;
	for (let i = 0; i < keys.length; i++) {
		if (i >= size) rolling -= Math.imul(keys[i - size], power);
		rolling = (Math.imul(rolling, base) + keys[i]) | 0;
		if (i + 1 >= size) yield [rolling, i + 1 - size] as const;
	}
}
const names =
	mode === "TS3"
		? ["color", "format", "interpolate", "path", "scale", "shape", "time"]
		: ["array", "color", "ease", "format", "interpolate", "scale", "shape", "time"];
const modules = resolve(laboratory, "node_modules");
assert.deepEqual(
	readFileSync(join(modules, "d3-format-bts", "src", "formatGroup.js")),
	readFileSync(join(modules, "d3-format", "src", "formatGroup.js")),
	"the TS3 format witness survives both locked releases",
);
const groups = names.map((name) => {
	const pkg = "d3-" + name;
	const installed = pkg === "d3-format" ? "d3-format-bts" : pkg;
	if (mode === "TS3") assert(btsLock.includes(labLock["node_modules/" + installed].integrity), pkg);
	return [
		pkg,
		mode === "EX1"
			? join(modules, "victory-vendor", "lib-vendor", pkg, "src")
			: join(modules, installed, "src"),
	];
});

function indexTokens(code: string) {
	const tokens = toks(code);
	const index = new Map<number, number[]>();
	for (const [key, i] of sigs(tokens)) {
		const values = index.get(key);
		if (values) values.push(i);
		else index.set(key, [i]);
	}
	return { tokens, index };
}
const original = indexTokens(body);
const control = indexTokens(competing.outputFiles[0].text);
type Match = { label: string; n: number; src: [number, number]; dest: [number, number] };
function compare(
	source: string,
	label: string,
	candidate: ReturnType<typeof indexTokens>,
): Match[] {
	const { tokens: targets, index } = candidate;
	const ts = toks(source);
	const matches: Match[] = [];
	for (const [key, i] of sigs(ts)) {
		for (const pos of index.get(key) ?? []) {
			if (i && pos && ts[i - 1].key === targets[pos - 1].key) continue;
			let n = 0;
			while (ts[i + n] && ts[i + n].key === targets[pos + n]?.key) n++;
			if (n < size) continue;
			matches.push({
				label,
				n,
				src: [ts[i].start, ts[i + n - 1].end],
				dest: [targets[pos].start, targets[pos + n - 1].end],
			});
		}
	}
	return matches;
}
type MetroModule = { id: number; start: number; end: number; dependencies: number[] };
const metro: MetroModule[] =
	mode === "EX1"
		? parse(body, { ecmaVersion: "latest" }).body.flatMap((node) => {
				if (node.type !== "ExpressionStatement" || node.expression.type !== "CallExpression")
					return [];
				const { callee, arguments: args } = node.expression;
				if (callee.type !== "Identifier" || callee.name !== "__d") return [];
				const [, id, dependencies] = args;
				if (
					id?.type !== "Literal" ||
					typeof id.value !== "number" ||
					dependencies?.type !== "ArrayExpression"
				)
					return [];
				return [
					{
						id: id.value,
						start: node.start,
						end: node.end,
						dependencies: dependencies.elements.map((edge) => {
							assert(edge?.type === "Literal" && typeof edge.value === "number");
							return edge.value;
						}),
					},
				];
			})
		: [];
const byId = new Map(metro.map((entry) => [entry.id, entry]));
if (mode === "EX1") {
	const chart = byId.get(2980);
	assert(chart && body.slice(chart.start, chart.end).includes('"VictoryChart"'));
}
function pathFromVictory(to: number) {
	const queue = [[2980]]; // Original Metro module exporting VictoryChart.
	const seen = new Set([2980]);
	for (const path of queue) {
		const current = path.at(-1)!;
		if (current === to) return path;
		for (const edge of byId.get(current)?.dependencies ?? []) {
			if (seen.has(edge)) continue;
			seen.add(edge);
			queue.push([...path, edge]);
		}
	}
	return null;
}

const rows = [];
const exports: string[] = [];
for (const [pkg, directory] of groups) {
	const ranked: (Match & { representation: string })[] = [];
	for (const file of readdirSync(directory, { recursive: true, encoding: "utf8" }).sort()) {
		if (!file.endsWith(".js") || file.endsWith("index.js")) continue;
		const source = readFileSync(join(directory, file), "utf8");
		const representation: string =
			mode === "TS3"
				? transformSync(source, { minify: true, format: "esm", target: "es2022" }).code
				: source;
		for (const match of compare(representation, file, original)) {
			ranked.push({ ...match, representation });
		}
	}
	ranked.sort((a, b) => b.n - a.n);
	const best: Match & { representation: string } = ranked[0];
	assert(best?.n > 60, pkg);
	const opposing = Math.max(
		0,
		...compare(best.representation, best.label, control).map(({ n }) => n),
	);
	assert(best.n > opposing, pkg);
	const module = metro.find(({ start, end }) => start <= best.dest[0] && end >= best.dest[1]);
	const victoryPath = module ? pathFromVictory(module.id) : null;
	if (mode === "EX1") assert(module && victoryPath, pkg);
	rows.push({
		pkg,
		file: best.label,
		tokens: best.n,
		sourceOffsets: best.src,
		offsets: best.dest,
		witness: digest(body.slice(best.dest[0], best.dest[1])),
		chartJsTokens: opposing,
		metroModule: module ?? null,
		victoryPath,
	});
	exports.push(
		"export * as " + pkg.slice(3) + " from " + JSON.stringify(join(directory, "index.js")) + ";",
	);
}

const positive = buildSync({
	stdin: {
		contents: exports.join("\n"),
		resolveDir: resolve(laboratory),
		sourcefile: mode + ".js",
	},
	bundle: true,
	minify: true,
	format: "esm",
	metafile: true,
	write: false,
});
for (const { pkg } of rows) {
	assert(
		Object.keys(positive.metafile.inputs).some((file) => file.includes(pkg)),
		pkg,
	);
}
writeFileSync(join(output, mode + ".js"), positive.outputFiles[0].text);
writeFileSync(join(output, mode + ".inputs.json"), JSON.stringify(positive.metafile, null, 2));
console.log(
	JSON.stringify(
		{ mode, alias, sha256, rows, control: digest(competing.outputFiles[0].text) },
		null,
		2,
	),
);
