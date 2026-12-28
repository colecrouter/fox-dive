// Opt-in historical replay. Only the local build is imported. Corpus bodies are parser inputs.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import type { Qualification } from "@fox-dive/engine";

const [root, mode] = process.argv.slice(2);
assert(
	root && (mode === "production" || mode === "development"),
	"Usage: node tests/validation/secondary-replay.mts ROOT production|development",
);

function digest(data: string | Buffer) {
	return createHash("sha256").update(data).digest("hex");
}
function sealed(file: string, expected: string) {
	const bytes = readFileSync(join(root, file));
	assert.equal(digest(bytes), expected, file);
	return bytes.toString("utf8");
}
const seal = "5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f";
const manifest: {
	sources: Record<string, { sha256: string; bytes: number }>;
	cases: { id: string; assets: string[] }[];
} = JSON.parse(sealed("manifest.json", seal));
const ledger = sealed(
	"results/secondary.tsv",
	"6255304d73eaaaa2b891e9bc0390994eb277eb921f3c18f101a5d8f846f296cc",
);
const history = ledger
	.trimEnd()
	.split("\n")
	.slice(1)
	.map((line) => {
		const [id, view, name, scope, confidence, catalog, assessment, asset, rationale] =
			line.split("\t");
		return { id, view, name, scope, confidence, catalog, assessment, asset, rationale };
	})
	.filter((row) => row.assessment !== "supported");
assert.equal(history.filter((row) => row.assessment === "unresolved").length, 28);
assert.equal(history.filter((row) => row.assessment === "collision").length, 4);
const collisions: {
	rows: {
		source: string;
		parentSha256: string;
		target: string;
		units: { index: number; origin: string; sha256: string }[];
	}[];
} = JSON.parse(
	sealed(
		"results/collisions.json",
		"460166abc0638e2031c5ccc34e03a916b3a2a5095a3418a41fc0c6257e62262b",
	),
);

function body(alias: string) {
	const { sha256, bytes } = manifest.sources[alias];
	const data = gunzipSync(readFileSync(join(root, "corpus", sha256 + ".gz")), {
		maxOutputLength: bytes,
	});
	assert.equal(data.length, bytes, alias);
	assert.equal(digest(data), sha256, alias);
	return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(data);
}

// Use a fresh process per mode so engine imports see the same aliases as tools/build.mts.
if (mode === "production") {
	const url = new URL("../../packages/technologies/dist/production.mjs", import.meta.url).href;
	registerHooks({
		resolve(specifier, context, next) {
			if (/^@fox-dive\/technologies(?:\/generated)?$/.test(specifier))
				return { url, shortCircuit: true };
			return next(specifier, context);
		},
	});
}
const { inspect } = await import("@fox-dive/engine");
const { engine } = await import("@fox-dive/parser");
const { version } = await import("@fox-dive/technologies");
assert.equal((await import("@fox-dive/technologies/generated")).version, version);
const pack = mode === "production" ? "assets" : "development";
const hashes: Record<string, string> = {};
function built(file: string) {
	const data = readFileSync(new URL("../../dist/" + pack + "/" + file, import.meta.url));
	hashes[file] = digest(data);
	return data;
}
const scan = await engine(
	built("engine.wasm"),
	built("catalog.bin"),
	JSON.parse(built("signals.json").toString()),
);
function run(codes: string[]) {
	const scripts: { code: string; error?: string }[] = codes.map((code) => ({ code }));
	const qualifications: Qualification[] = [];
	const hits = inspect(scan, scripts, {}, qualifications);
	for (const [index, script] of scripts.entries())
		assert(!script.error, "Parse error at input " + index);
	return (name: string) => {
		const hit = hits.find((h) => h.name === name);
		const key = name.endsWith(" family") ? "family:" + name.slice(0, -7) : name;
		const qualification = qualifications.find((q) => q.name === key) ?? null;
		return {
			decision: hit?.decision ?? null,
			files: hit?.files ?? [],
			observations: hit?.observations ?? [],
			qualification,
		};
	};
}
const rows = [...new Set(history.map((row) => row.id))].flatMap((id) => {
	const entry = manifest.cases.find((c) => c.id === id);
	assert(entry, id);
	const assets = entry.assets;
	const result = run(assets.map(body));
	return history
		.filter((row) => row.id === id)
		.map((row) => {
			assert(row.view === "javascript" && assets.includes(row.asset));
			const current = result(row.name);
			const expected = mode === "development" || row.catalog === "both";
			const unchanged = expected
				? current.decision?.scope === row.scope && current.decision.confidence === row.confidence
				: current.decision === null;
			return { historical: row, assets, current, unchanged };
		});
});

const controls = collisions.rows.map(({ source, parentSha256, target, units }) => {
	assert.equal(parentSha256, manifest.sources[source].sha256);
	const code = body(source);
	const map: { sourcesContent: string[] } | undefined = source.startsWith("map-")
		? JSON.parse(code)
		: undefined;
	const inputs = units.map(({ index, origin, sha256 }) => {
		const offsets = /^Metro (\d+) at UTF-16 offsets (\d+)\.\.(\d+)$/.exec(origin);
		assert(map || (offsets && Number(offsets[1]) === index));
		const text = map
			? map.sourcesContent[index]
			: code.slice(Number(offsets![2]), Number(offsets![3]));
		assert.equal(digest(text), sha256, source);
		return text;
	});
	return {
		source,
		target,
		units: units.map(({ index, sha256 }) => ({ index, sha256 })),
		current: run(inputs)(target),
	};
});

// One witness per base vote in each additional Formik asset. Offsets are UTF-16,
// end exclusive. Parentheses allow anonymous functions in expression position.
const helpers: Record<string, [number, number][]> = {
	"js-rwblog-00": [
		[145910, 146118],
		[146118, 146252],
	],
	"js-blitz-03": [
		[202471, 202678],
		[51891, 52023],
	],
	"js-blitztwo-03": [
		[27878, 28086],
		[54826, 54958],
	],
	"js-expoup-00": [
		[4942670, 4942878],
		[4004087, 4004221],
	],
	"js-expo-01": [
		[48974, 49185],
		[50212, 50344],
	],
};
const additional = Object.entries(helpers).map(([source, ranges]) => {
	const code = body(source);
	const inputs = ranges.map(([start, end]) => "(" + code.slice(start, end) + ")");
	return { source, ranges, target: "formik", current: run(inputs)("formik") };
});
// Individual enclosing functions can clear the threshold through nested votes.
const probes = [
	{
		source: "js-tanbts-00",
		target: "Lodash family",
		role: "debounce",
		start: 1114912,
		end: 1115772,
	},
	{
		source: "js-exporouter-00",
		target: "Lodash family",
		role: "debounce",
		start: 3779328,
		end: 3780188,
	},
	{ source: "js-rwnovu-00", target: "Query", role: "key hashing", start: 753945, end: 754054 },
	{
		source: "js-rwnovu-00",
		target: "Query",
		role: "notification batching",
		start: 758310,
		end: 758659,
	},
].map((probe) => {
	const { source, target, start, end } = probe;
	const input = "(" + body(source).slice(start, end) + ")";
	return { ...probe, current: run([input])(target) };
});
console.log(
	JSON.stringify({ seal, mode, version, hashes, rows, controls, additional, probes }, null, 2),
);
