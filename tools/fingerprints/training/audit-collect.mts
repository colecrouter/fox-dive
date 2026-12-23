import { readFileSync as read, writeFileSync, mkdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { recipes, stamp } from "../observations.mts";
import { code, es } from "./bundle.mts";
import { trace, functions } from "./trace.mts";
import { hashes, digest } from "../hashes.mts";
const base = resolve("tools/fingerprints/training");
const require = createRequire(join(base, "package.json"));
const { minify } = require("@swc/core"),
	{ TraceMap } = require("@jridgewell/trace-mapping");
const [out, index = "0", count = "1"] = process.argv.slice(2);
assert(out && Number(index) >= 0 && Number(index) < Number(count));
mkdirSync(out, { recursive: true });
for (const [i, d] of recipes.entries()) {
	if (process.env.FOX_REFERENCE && d.id !== process.env.FOX_REFERENCE) continue;
	if (i % Number(count) !== Number(index)) continue;
	const builds: {
			entry: string;
			dir: string;
			role: string;
			variant: string;
			sourceDigest: string;
			rows: ReturnType<typeof trace>;
		}[] = [],
		controls = [],
		errors: string[] = [];
	async function collect(entry: string, dir: string, role: string) {
		const cwd = join(base, dir);
		const input = code(entry, "*");
		const readable = await es(cwd, input, false, true),
			compact = await es(cwd, input, true, true);
		const swc = await minify(readable.js, {
			compress: true,
			mangle: true,
			ecma: 2022,
			sourceMap: true,
		});
		const sources = new Map<string, { source: string; label: string }>();
		assert(readable.map && compact.map);
		for (const path of new Set([...readable.map.sources, ...compact.map.sources])) {
			if (!path?.startsWith("node_modules/")) continue;
			try {
				const source = read(join(cwd, path), "utf8");
				functions(source);
				const relative = path.split("node_modules/").at(-1)!;
				const label =
					relative.replace(/^(@[^/]+\/)?[^/]+/, (p) =>
						role === "alternate" && entry.split("/")[0] === p ? d.package : p,
					) + "#";
				sources.set(path, { source, label });
			} catch {
				errors.push(entry + " " + path);
			}
		}
		const sourceDigest = digest(
			JSON.stringify([...sources].map(([path, s]) => [path, digest(s.source)])),
		);
		for (const [variant, js, map, parent] of [
			["readable", readable.js, readable.map],
			["min", compact.js, compact.map],
			["swc", swc.code, new TraceMap(swc.map), readable.map],
		] as const) {
			const rows = trace(sources, js, map, parent);
			builds.push({ entry, dir, role, variant, sourceDigest, rows });
		}
	}
	if (d.package) await collect(d.package, "current", "primary");
	for (const entry of "current" in d ? (d.current ?? []) : [])
		await collect(entry, "current", "current");
	for (const entry of d.references ?? [])
		await collect(entry, "inputs", d.package ? "alternate" : "background");
	for (const entry of "siblings" in d ? (d.siblings ?? []) : [])
		await collect(entry, "inputs", "sibling");
	for (const api of d.exports)
		for (const min of [true, false]) {
			const { js, truth } = await es(join(base, "current"), code(d.package, api), min);
			const text = min ? js : (await minify(js, { compress: true, mangle: true, ecma: 2022 })).code;
			controls.push({ api, variant: min ? "min" : "swc", truth, keys: hashes(text) });
		}
	const bytes = gzipSync(JSON.stringify({ id: d.id, stamp: stamp(d), builds, controls, errors }), {
		level: 9,
	});
	writeFileSync(join(out, d.id + ".gz"), bytes);
	console.log(d.id, bytes.length, errors.length);
}
