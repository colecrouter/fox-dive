import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { lookup } from "@fox-dive/fingerprints";
import { engine } from "@fox-dive/parser";
import { technologies } from "@fox-dive/technologies";
import { inspect, products } from "@fox-dive/engine";
import { encode } from "../tools/fingerprints/grouped.mts";
import { hashes, wasm } from "../tools/fingerprints/hashes.mts";

function record(votes: Map<string, string>, name = "redux") {
	const { width, bytes } = encode(votes);
	const count = Buffer.alloc(8);
	count.writeUInt32LE(votes.size + width * 2 ** 30, 4);
	return Buffer.concat([
		Buffer.from(name + "\0"),
		count,
		Buffer.from([...votes.keys()].join(""), "hex"),
		bytes,
		Buffer.alloc(4),
	]);
}
test("variants vote once within and across scripts, with raw evidence preserved", async () => {
	const sources = [1, 2, 3].map(
		(i) => `function example(x){ return x.a+x.b+x.c+x.d+x.e+x.f+x.g+x.h+${i} }`,
	);
	const keys = sources.map((s) => hashes(s)[0]);
	assert.equal(new Set(keys).size, 3);
	const votes = new Map(keys.map((k, i) => [k, i === 2 ? "b" : "a"]));
	const scan = await engine(wasm, record(votes), []);
	const seen: Parameters<NonNullable<Parameters<typeof scan>[1]>>[] = [];
	assert.deepEqual(scan(sources.slice(0, 2), (...args) => seen.push(args)).hits, []);
	assert.equal(seen.length, 1);
	assert(keys.includes(seen[0][1]));
	assert.equal(seen[0][3], 0);
	assert.deepEqual(scan(sources).hits, ["redux"]);
	const files = sources.map((code) => ({ code }));
	assert.deepEqual(inspect(scan, files.slice(0, 2)), []);
	const [hit] = inspect(scan, files);
	assert.equal(hit.id, "redux");
	assert.deepEqual(hit.files, [0, 1, 2]);
});

test("group widths round trip and malformed records fail closed", () => {
	for (const n of [256, 257, 2714]) {
		const votes = new Map(
			Array.from({ length: n }, (_, i) => [i.toString(16).padStart(24, "0"), String(i)]),
		);
		const db = record(votes);
		const find = lookup(db);
		assert.equal(new Set([...votes.keys()].map((key) => find(key)![0].vote)).size, n);
		assert.throws(() => lookup(db.subarray(0, -5)));
		db.writeUInt32LE(0xc0000001, 10);
		assert.throws(() => lookup(db), /width/);
	}
	const bytes = record(new Map([["0".repeat(24), "one"]]));
	bytes[26] = 1;
	assert.throws(() => lookup(bytes), /group ID/);
});

test("production groups formerly ambiguous keys and ships only traced Redux variants", () => {
	const find = lookup(read("dist/extension/db.bin"));
	assert.equal(find("6598299cc819994783d97fa9"), undefined);
	const first = find("bd508ed5e7614c68c6a26bd7")![0];
	assert.equal(first.name, "redux");
	assert.equal(typeof first.vote, "number");
	assert.equal(first.vote, find("cc38c287f54144d5789abadc")![0].vote);
	for (const [name, key] of [
		["react-redux", "e6da5e05dcad91e922f76880"],
		["d3-shape", "657f6bb3fa72ad8803be3a05"],
	]) {
		const [entry] = find(key)!;
		assert.equal(entry.name, name);
		assert.equal(typeof entry.vote, "number");
	}
});

test("experimental small packages require two distinct roles across builds", () => {
	const dev = lookup(read("dist/development/catalog.bin"));
	const prod = lookup(read("dist/extension/db.bin"));
	for (const [name, roles] of [
		[
			"clsx",
			[
				[
					"37a2d92c3629c242ee572399",
					"7ffbaf97e03edf087e7cdad5",
					"83f1d82389af79a8303cba37",
					"2fbb9ee679c9de2a5c5fe4ee",
				],
				["da739806defbeacf2bf09f81", "ba2430141eb03a32772f2d88", "629bc524a4a4f1f1129c44bd"],
			],
		],
		[
			"fast-deep-equal",
			[
				["7e3e73c83867eef47c121eee", "ea56e51520e49a524bd3a6b5", "4b466fd5238ea69b8738d1ff"],
				["d00ddae9f12eb2a1e4783deb", "4ed3cef94ae850acc6f2cbef", "8f12e3072b58d62cf0cfecf9"],
			],
		],
	] as const) {
		roles.forEach((keys, index) => {
			for (const key of keys) {
				assert.equal(prod(key), undefined);
				assert.deepEqual(dev(key), [{ name, mask: 1, vote: name === "clsx" ? 1 - index : index }]);
			}
		});
	}
});

test("idb-keyval request handling supplies no Sentry votes", () => {
	// The wrapper and its Promise executor used to meet the two-vote threshold
	// together. Check both published and minified variants without installing SDKs.
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		for (const key of [
			"11c2422f3b1d6b92aef68b4b",
			"dae0c5a8ad9b6d4fdc1951b4",
			"b27ebe94e163f93a304030fc",
			"9d484ad533422d302ea489f8",
		]) {
			assert.ok(!find(key)?.some((hit) => hit.name === "@sentry/browser"), key);
		}
	}
});

test("shared graphics helpers contribute no gl-matrix, d3-shape or three votes, even across chunks", () => {
	// Cover older implementations no longer present in the current comparison builds.
	const keys = new Set([
		"3f828f6d424a790cdf104d68", // zrender 4 vector.clone
		"849a7c356d5b01872508ba93",
		"bc481d8bb757e58e2444cc89", // vec2.transformMat2d
		"57684ed3826527b0cea02158", // mat3.adjoint
		"cffed1e8a0c452053095b1cb", // mat3.multiply
		"7554ae304a4ca7ba3fc93c88", // intersect
		"02541f261800a748348d14c5", // cornerTangents
		// Earcut in the MapLibre 1.15.3 and Mapbox 3.37.1 distributions.
		"51b3beba4ce3b294e09ba32a",
		"832b0e8c1a462ed7ff72bd82",
		"30b7f778cfdc7d9e88df6265",
		"ee2eca155e1690b38b19d724",
		"c3dc95d7e6b58cc7842d2565",
		"8c1e1ebdee84d257a0a297f3",
		"aab49c138d70ff0813e48011",
	]);
	assertNoSharedVotes(keys, {
		"gl-matrix": ["zrender/lib/core/vector.js", "zrender/lib/core/matrix.js", "pixi.js", "d3-geo"],
		"d3-shape": ["zrender/lib/graphic/helper/roundSector.js"],
		three: ["earcut"],
	});
});

test("decimal.js-light contributes no decimal.js votes", () => {
	// Recharts 3.5.1 UMD and its mapped decimal.js-light source.
	const keys = new Set([
		"948fe517234c1b763a8a845a",
		"c88f58d728bad71b859de29e",
		"e54c372439883cea07fa3e54",
		"70647d0d722c14fa33b98181",
		"9dae326f592cd4c911a8b89e",
		"92b829d1bb72ca2203ce9ad8",
		"462562a5dff7dcae0baa5b92",
		"1ec58476ee363bed102c7b6d",
		"d66692a0547321ef639321a2",
	]);
	assertNoSharedVotes(keys, { "decimal.js": ["decimal.js-light"] });
});

function assertNoSharedVotes(keys: Set<string>, controls: Record<string, string[]>) {
	for (const [name, paths] of Object.entries(controls)) {
		const dir = technologies[name].id;
		const file = `catalog/technologies/${dir[0]}/${dir}/javascript/comparisons.lock`;
		const { builds }: { builds: { entry: string; variant: string; keys: string[] }[] } = JSON.parse(
			read(file, "utf8"),
		);
		for (const path of paths) {
			for (const variant of ["readable", "min", "swc"]) {
				const build = builds.find((b) => b.entry === path && b.variant === variant);
				assert(build?.keys.length, `Missing ${variant} comparison for ${path}`);
				for (const key of build.keys) keys.add(key);
			}
		}
	}
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		for (const key of keys)
			assert.ok(!find(key)?.some((hit) => Object.hasOwn(controls, hit.name)), key);
	}
}

test("d3-shape 3.1 arcs retain a centroid and one setter vote across three builds", () => {
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		const vote = (key: string) => {
			const hit = find(key)?.find((entry) => entry.name === "d3-shape");
			assert(typeof hit?.vote === "number", key);
			return hit.vote;
		};
		// arc.padRadius, area.x1 and area.y1 share one implementation.
		const setter = vote("3a3994bead95e9f36c4b004d");
		assert.equal(vote("e39e4a8dd49012094ba348a9"), setter);
		assert.equal(vote("b0f61a22c25dfb6e537fbfa3"), setter);
		assert.notEqual(vote("1331c73330bbe253553a9a6a"), setter); // arc.centroid
		assert.notEqual(vote("657f6bb3fa72ad8803be3a05"), setter); // line.context
	}
});

test("localForage helpers stay below the core threshold even across chunks", () => {
	// The serializer and IndexedDB support check can ship without the storage API.
	// Check the union so two helpers cannot corroborate one another across files.
	const helpers = [
		"9196bc3742458df8c7e1192b",
		"8e2014bfc3e74b1d7bd5e8c8",
		"fb5f74035a6dd91c6b8b6f46",
		"5a6a2d56f3747970b0a04802",
		"e0db8d9b2d1ff8c3d2b728f9",
		"6928b3a18f5e3f3f5622e1ad",
		"1cd8ebcf72ec64e3e37f5d52",
		"06127868741f6198701f50d8",
		"0dd709000e95bf5b1f30c3ac",
		"d3e37d548999e2673157345e",
	];
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		const core = (key: string) => find(key)?.find((hit) => hit.name === "localforage");
		for (const key of helpers) assert.equal(core(key), undefined, key);

		// Both forms of the standalone WebSQL callback count once. Older
		// complete builds also include the configuration merge function.
		const keys = core("274e200929158588295c0af0")?.vote;
		const merge = core("46ab8df724627d59feca8f99")?.vote;
		assert(typeof keys === "number" && typeof merge === "number");
		assert.equal(core("0fe1f80841b6649e5051eaec")?.vote, keys);
		assert.notEqual(keys, merge);
	}
});

test("Solid 1.x transition functions keep distinct votes across readable and minified builds", () => {
	// TanStack Query Devtools 5.108.9 retains the three minified forms.
	// The callback nested inside updateComputation must not add another vote.
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		const solid = (key: string) => find(key)?.find((hit) => hit.name === "solid-js");
		const votes = new Set<number>();
		for (const [source, minified] of [
			["563d5ab3b827eab5212f6135", "24fe6896c03b58c45613de0f"], // deferred update
			["d82553cbfbb8934c5f5c593a", "82986dc9534b98b7da4932c0"], // runUpdates
			["10b96dbc8aaec5d30b70e1f7", "87286ebaed2b50fdc6634ed3"], // transition commit
		]) {
			const vote = solid(source)?.vote;
			assert(typeof vote === "number");
			assert.equal(solid(minified)?.vote, vote);
			votes.add(vote);
		}
		assert.equal(votes.size, 3);
		assert.equal(solid("934efd2abc33e26fac9d6e96"), undefined);
	}
});

test("GSAP core votes stay distinct and standalone ScrollTrigger contributes neither shared key", () => {
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		const gsap = (key: string) => find(key)?.find((hit) => hit.name === "gsap");
		// Both standalone ScrollTrigger builds (3.14.2 and 3.15.1) contained this pair.
		assert.equal(gsap("62585e4a5f7e02a5b864e454"), undefined);
		assert.equal(gsap("9b743064cfecd0ce6d269363"), undefined);

		const pause = gsap("a083d4f1140e309b8270fe4a");
		const cancel = gsap("ca321e369589a30687d19ca1");
		assert(pause && cancel);
		assert.notEqual(pause.vote, cancel.vote);
	}
});

test("Bugsnag retains notifier votes without claiming shared helpers", () => {
	// Representative keys from stack utilities, serialization and Raven.js
	// bundles. A shared helper must contribute nothing, even across chunks.
	for (const path of ["dist/development/catalog.bin", "dist/extension/db.bin"]) {
		const find = lookup(read(path));
		const runtime = (key: string) => find(key)?.find((hit) => hit.name === "@bugsnag/js");
		for (const key of [
			"2b72a63fd7eeec833060cac1", // reduce in shared core and Node
			"0c9c2e86a7d2d1a103e4bae0", // filter in Node
			"8ffbefb1cda27afff504afa3", // StackFrame
			"fe22fa174b83367ba62242c8", // ErrorStackParser
			"77849672eda57fc33e6ffd96", // parseV8OrIE
			"86b3c70b1da37b3fbf0741dc", // StackGenerator backtrace
			"c3a223fa577276d07ac8c23a", // anonymous generator wrapper
			"bd77dadabcb592dc726ba950", // prepareObjForSerialization
			"fb069c48152a438f4ec2d04a", // isDescendent
			"6cc73d0cc219880654429954", // safeJsonStringify
			"60bbcb3993200b345ada33cd", // visit
			"c477c3b3c1ea901fad3bc231", // shouldRedact
			"a3b26413474e708ab7d6ff16", // Raven.js isError
		])
			assert.equal(runtime(key), undefined, key);

		// Minified browser 7.20.0 lost all votes in the first reduction.
		const history = runtime("183a2ee717c2d2ed5e743f39");
		const api = runtime("32334f4ec359c96d5dcc073f");
		assert(history && api);
		assert.notEqual(history.vote, api.vote);
	}
});

test("Bugsnag browser and wrapper evidence shares one probable product with page checks", async () => {
	const scripts = [1, 2].map((i) => ({
		code: `function example(x){ return x.a+x.b+x.c+x.d+x.e+x.f+x.g+x.h+${i} }`,
	}));
	const scan = await engine(
		wasm,
		record(new Map(scripts.map(({ code }) => [hashes(code)[0], code])), "@bugsnag/js"),
		[],
	);
	for (const page of [{}, { bugsnagCdn: true }]) {
		const raw = inspect(scan, scripts, page);
		assert.equal(raw.length, 1);
		assert.equal(raw[0].id, "bugsnag-js");
		assert.equal(raw[0].name, "Bugsnag");
		assert.equal(raw[0].decision.confidence, "probable");
		assert.deepEqual(raw[0].files, [0, 1]);
		assert.equal(products(raw)[0].decision.confidence, "probable");
		assert.equal(raw[0].signals?.length, page.bugsnagCdn ? 2 : 1);
	}
});
