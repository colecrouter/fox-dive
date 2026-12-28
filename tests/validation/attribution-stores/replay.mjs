// Historical scripts are parsed and scanned as data. The comparison snippets
// and publisher modules are bundled without running the resulting applications.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";
import { parse } from "acorn";
import { build } from "esbuild";
import { minify } from "terser";

const [root, mode, lockDirectory, scannerDirectory, bundleDirectory] = process.argv.slice(2);
assert(
	root && lockDirectory && ["production", "development"].includes(mode),
	"Usage: node replay.mjs HISTORICAL_ROOT production|development LOCK_DIRECTORY [SCANNER_DIST [BUNDLE_DIRECTORY]]",
);
const cwd = dirname(fileURLToPath(import.meta.url));
const sha = (data) => createHash("sha256").update(data).digest("hex");
const read = (file) => readFileSync(file, "utf8");
function verified(bytes, digest, name) {
	assert.equal(sha(bytes), digest, name);
	return bytes.toString("utf8");
}
const manifest = JSON.parse(
	verified(
		readFileSync(join(root, "manifest.json")),
		"5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f",
		"seal",
	),
);
function historical(alias) {
	const { sha256, bytes } = manifest.sources[alias];
	const buffer = gunzipSync(readFileSync(join(root, "corpus", sha256 + ".gz")), {
		maxOutputLength: bytes,
	});
	assert.equal(buffer.length, bytes);
	return verified(buffer, sha256, alias);
}
const bts = historical("js-tanbts-00");
const expo = historical("js-exporouter-00");
const novu = historical("js-rwnovu-00");
const btsLock = verified(
	readFileSync(join(lockDirectory, "bts-bun.lock")),
	"64fedc91c77b50dfca0850a902ec4ed53d8a88765e53f08bee940ffa9e4cf199",
	"Better T Stack lock",
);
const novuLock = verified(
	readFileSync(join(lockDirectory, "novu-yarn.lock")),
	"660b1c61020e82c85468dfc131081be2ffe98d01091f178e9822dc3d34391cc2",
	"Novu lock",
);
assert.match(
	btsLock,
	/"@visx\/responsive": \["@visx\/responsive@4\.0\.1-alpha\.0".*"lodash": "\^4\.17\.21"/,
);
assert.match(btsLock, /"lodash": \["lodash@4\.18\.1"/);
assert.match(
	novuLock,
	/resolution: "@novu\/notification-center@npm:0\.19\.0"[\s\S]{0,1000}"@tanstack\/react-query": \^4\.20\.4/,
);
assert.match(
	novuLock,
	/resolution: "@tanstack\/react-query@npm:4\.35\.3"[\s\S]{0,200}"@tanstack\/query-core": 4\.35\.3/,
);

const dep = (path) => read(join(cwd, "node_modules", path));
const normalized = async (source) =>
	(
		await minify("globalThis.witness=" + source, {
			compress: { global_defs: { "process.env.NODE_ENV": "production" } },
			mangle: true,
			format: { comments: false },
		})
	).code;

const modules = new Map();
for (const statement of parse(expo, { ecmaVersion: "latest" }).body) {
	const call = statement.expression;
	if (call?.callee?.name !== "__d") continue;
	const [factory, moduleId, imports] = call.arguments;
	modules.set(moduleId.value, {
		factory: expo.slice(factory.start, factory.end),
		imports: imports.elements.map((node) => node.value),
	});
}
function edge(from, to) {
	assert(modules.get(from).imports.includes(to), from + " imports " + to);
}
function witness(id, tokens) {
	const { factory } = modules.get(id);
	for (const token of tokens) assert(factory.includes(token), id + " contains " + token);
	return sha(factory);
}
edge(813, 814);
edge(814, 816);
edge(816, 817);
edge(2395, 2396);
const metro = {
	500: witness(500, ["expo-router-example", "hr-app", "sdkVersion", "51.0.0"]),
	813: witness(813, ["useGroupItem", "GroupFrame"]),
	814: witness(814, ["prerenderedTreeIds", "useIndexedChildren", "arrayToTree"]),
	816: witness(816, ["useSyncExternalStoreWithSelector", "createStore"]),
	817: witness(817, ["destroy", "getInitialState", "Object.is"]),
	2395: witness(2395, ["usehooks-ts-ternary-dark-mode", "useCopyToClipboard"]),
	2396: witness(2396, ["Expected a function", "maxWait", ".cancel=", ".flush=", "parseInt"]),
};
assert.match(dep("reforest/dist/esm/index.js"), /from "zustand"/);
assert.equal(JSON.parse(dep("usehooks-ts/package.json")).dependencies["lodash.debounce"], "^4.0.8");
const standalone = dep("lodash.debounce/index.js");
for (const token of [
	"Expected a function",
	"maxWait",
	"debounced.cancel",
	"debounced.flush",
	"parseInt",
]) {
	assert(standalone.includes(token), token);
}

function metroFactory(file, dependencies) {
	const contents = dep(file).replaceAll(/require\('([^']+)'\)/g, (_, specifier) => {
		const index = dependencies.indexOf(specifier);
		assert(index >= 0, specifier);
		return "r(d[" + index + "])";
	});
	return "(function(g,r,i,a,module,exports,d){" + contents + "})";
}
for (const directory of ["zustand", "zustand-latest-four"]) {
	for (const [id, file, dependencies] of [
		[816, "index.js", ["zustand/vanilla", "react", "use-sync-external-store/shim/with-selector"]],
		[817, "vanilla.js", []],
	]) {
		assert.equal(
			await normalized(modules.get(id).factory),
			await normalized(metroFactory(directory + "/" + file, dependencies)),
			directory + " matches Metro factory " + id,
		);
	}
}
assert.notEqual(
	await normalized(modules.get(817).factory),
	await normalized(metroFactory("zustand-five/vanilla.js", [])),
);

const queryWitnesses = [
	["utils", "hashQueryKey", 753945, 754054, "isPlainObject", "vS", "plain"],
	["notifyManager", "createNotifyManager", 758310, 758659, "scheduleMicrotask", "R9", "microtask"],
];
for (const [file, name, start, end, sourceBinding, historicalBinding, external] of queryWitnesses) {
	const source = dep("@tanstack/query-core/build/lib/" + file + ".mjs");
	const body = parse(source, { ecmaVersion: "latest", sourceType: "module" }).body;
	const candidate = body.find(
		(node) => node.type === "FunctionDeclaration" && node.id.name === name,
	);
	const candidateText = source
		.slice(candidate.start, candidate.end)
		.replaceAll(sourceBinding, external);
	const originalText = novu.slice(start, end).replaceAll(historicalBinding, external);
	assert.equal(await normalized(candidateText), await normalized(originalText), name);
}
assert(novu.includes("refetchOnMount:!1,refetchOnWindowFocus:!1"));
assert(
	novu.includes(
		"fetchUnseenCount:!0,fetchOrganization:!0,fetchNotifications:!1,fetchUserPreferences:!1",
	),
);
const visxHook = dep("@visx/responsive/lib/hooks/useParentSize.js");
assert(visxHook.includes('require("lodash/debounce")'));
const resize = bts.slice(1114821, 1118100);
for (const token of [
	"initialSize",
	"ignoreDimensions",
	"enableDebounceLeadingCall",
	"resizeObserverPolyfill",
]) {
	assert(visxHook.includes(token) && resize.includes(token), token);
}
assert.match(resize, /Mde\.default\)/);

if (mode === "production") {
	const url = new URL("../../../packages/technologies/dist/production.mjs", import.meta.url).href;
	registerHooks({
		resolve(specifier, context, next) {
			if (/^@fox-dive\/technologies(?:\/generated)?$/.test(specifier))
				return { url, shortCircuit: true };
			return next(specifier, context);
		},
	});
}
const { inspect } = await import("@fox-dive/engine");
const { explain } = await import("../../../packages/engine/observations.mts");
const { engine } = await import("@fox-dive/parser");
const { version } = await import("@fox-dive/technologies");
const dist = scannerDirectory
	? pathToFileURL(resolve(scannerDirectory) + "/")
	: new URL("../../../dist/", import.meta.url);
const base = new URL(mode === "production" ? "assets/" : "development/", dist);
const buildFiles = Object.fromEntries(
	["engine.wasm", "catalog.bin", "signals.json"].map((file) => [
		file,
		readFileSync(new URL(file, base)),
	]),
);
const scan = await engine(
	buildFiles["engine.wasm"],
	buildFiles["catalog.bin"],
	JSON.parse(buildFiles["signals.json"].toString("utf8")),
);
const targets = ["Lodash family", "Query", "Zustand"];
function evidence(code) {
	const script = { code };
	const qualifications = [];
	const hits = inspect(scan, [script], {}, qualifications);
	assert(!script.error, script.error);
	return Object.fromEntries(
		targets.map((name) => {
			const hit = hits.find((item) => item.name === name);
			const qualification = qualifications.find(
				(item) => item.name === (name === "Lodash family" ? "family:Lodash" : name),
			);
			return [
				name,
				{
					decision: hit?.decision ?? null,
					reasons: hit ? explain(hit.observations) : [],
					qualification: qualification ?? null,
				},
			];
		}),
	);
}

const debounce = (path) =>
	`import debounce from "${path}"; globalThis.start = (fn) => debounce(fn, 200, {maxWait: 600, leading: true});`;
const apollo =
	'import {ApolloClient, InMemoryCache} from "@apollo/client/core"; globalThis.apollo = new ApolloClient({cache: new InMemoryCache(), uri:"/graphql"});';
const minimalStore = `
	let state = {value: 0};
	const handlers = new Set();
	const getState = () => state;
	const setState = (patch, replace) => {
		const previous = state;
		if (Object.is(patch, state)) return;
		state = replace ? patch : Object.assign({},state,patch);
		handlers.forEach((listener) => listener(state,previous));
	};
	const subscribe = (listener) => {
		handlers.add(listener);
		return () => handlers.delete(listener);
	};
	globalThis.demo = {getState,setState,subscribe};
`;
const cases = {
	"visx-resize":
		'import {useParentSize} from "@visx/responsive";globalThis.useSize = useParentSize;',
	"lodash-subpath": debounce("lodash/debounce"),
	"standalone-debounce": debounce("lodash.debounce"),
	usehooks:
		'import {useDebounceCallback} from "usehooks-ts";globalThis.useDebounce = useDebounceCallback;',
	"es-toolkit-compat": debounce("es-toolkit/compat"),
	"query-apollo":
		apollo +
		'import {QueryClient} from "@tanstack/react-query";globalThis.query = new QueryClient();',
	"apollo-only": apollo,
	"zustand-vanilla":
		'import {createStore} from "zustand/vanilla";globalThis.demo = createStore(()=>({value:0}));',
	"zustand-five":
		'import {createStore} from "zustand-five/vanilla";globalThis.demo = createStore(()=>({value:0}));',
	reforest: 'import {useTree} from "reforest";globalThis.useTree = useTree;',
	redux: 'import {createStore} from "redux";globalThis.demo = createStore((state = 0) => state);',
	"compatible-local-store": minimalStore,
};
const results = {};
if (bundleDirectory) mkdirSync(bundleDirectory, { recursive: true });
for (const [id, contents] of Object.entries(cases)) {
	const result = await build({
		absWorkingDir: cwd,
		stdin: { contents, resolveDir: cwd, sourcefile: id + ".js" },
		bundle: true,
		minify: true,
		write: false,
		metafile: true,
		format: "iife",
		define: { "process.env.NODE_ENV": '"production"' },
		logLevel: "silent",
	});
	const [file] = result.outputFiles;
	if (bundleDirectory) writeFileSync(join(bundleDirectory, id + ".js"), file.contents);
	results[id] = {
		sha256: sha(file.contents),
		retainedInputs: Object.entries(Object.values(result.metafile.outputs)[0].inputs)
			.filter(([, input]) => input.bytesInOutput > 0)
			.map(([path]) => path),
		findings: evidence(file.text),
	};
}
const historicalFindings = { TS3: evidence(bts), RW1: evidence(novu), EX2: evidence(expo) };
for (const [id, name, confidence] of [
	["TS3", "Lodash family", "confirmed"],
	["RW1", "Query", "confirmed"],
	["EX2", "Lodash family", "confirmed"],
	["EX2", "Zustand", "probable"],
]) {
	assert.equal(historicalFindings[id][name].decision?.confidence, confidence, id + " " + name);
}
for (const [id, name, confidence] of [
	["visx-resize", "Lodash family", "confirmed"],
	["lodash-subpath", "Lodash family", "confirmed"],
	["standalone-debounce", "Lodash family", "confirmed"],
	["usehooks", "Lodash family", "confirmed"],
	["es-toolkit-compat", "Lodash family", null],
	["query-apollo", "Query", "confirmed"],
	["apollo-only", "Query", null],
	["zustand-vanilla", "Zustand", "probable"],
	["zustand-five", "Zustand", "confirmed"],
	["reforest", "Zustand", "probable"],
	["redux", "Zustand", null],
	["compatible-local-store", "Zustand", null],
]) {
	assert.equal(
		results[id].findings[name].decision?.confidence ?? null,
		confidence,
		id + " " + name,
	);
}
assert.deepEqual(results["compatible-local-store"].retainedInputs, ["compatible-local-store.js"]);
// The historical build assigned both stores the same reason. Only EX2 should qualify now.
assert(historicalFindings.EX2.Zustand.reasons.length > 0);
console.log(
	JSON.stringify(
		{
			mode,
			version,
			buildHashes: Object.fromEntries(
				Object.entries(buildFiles).map(([key, value]) => [key, sha(value)]),
			),
			metro,
			historical: historicalFindings,
			results,
		},
		null,
		2,
	),
);
