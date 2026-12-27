import { strong } from "@fox-dive/engine/decision";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { inspect } from "@fox-dive/engine";
import { engine } from "@fox-dive/parser";
import { technologies, version } from "../../packages/technologies/dist/production.mjs";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";
import { mappedSegments } from "./mappings.mts";
import charts from "./fresh/charts.json" with { type: "json" };
import nextCharts from "./fresh/next-charts.json" with { type: "json" };
import original from "./releases.json" with { type: "json" };

const [mode, cohort = "original"] = process.argv.slice(2);
assert(
	mode && process.argv.length <= 4,
	"Supply an archive directory or --download and optional cohort",
);
assert(cohort === "original" || cohort === "charts" || cohort === "followup");
const {
	draws: releases,
	targets,
	catalogVersion,
} = { original, charts, followup: nextCharts }[cohort];
const scan = await engine(
	readFileSync("dist/assets/engine.wasm"),
	readFileSync("dist/assets/catalog.bin"),
	JSON.parse(readFileSync("dist/assets/signals.json", "utf8")),
);

async function download(url: string) {
	assert.equal(new URL(url).origin, "https://registry.npmjs.org");
	const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30000) });
	assert(response.ok, url + " HTTP " + response.status);
	return Buffer.from(await response.arrayBuffer());
}

const rows = [];
const unavailable = [];
let hits = 0;
let positives = 0;
for (const { name, url, sha256, cases } of releases) {
	if (!cases.length) continue;
	try {
		const input =
			mode === "--download" ? await download(url) : readFileSync(join(mode, sha256 + ".tgz"));
		assert.equal(digest(input), sha256, name);
		// Stream the named members to stdout only. Neither the archive nor
		// package scripts are installed. The map is label evidence only.
		function member(path: string, hash: string) {
			const bytes = execFileSync("tar", ["-xzOf", "-", path], {
				input,
				maxBuffer: 32 * 1024 * 1024,
			});
			assert.equal(digest(bytes), hash, path);
			return bytes;
		}
		for (const { path, js, map, supported, segments } of cases) {
			const sourceMap = JSON.parse(member(path + ".map", map).toString("utf8"));
			const observed = mappedSegments(sourceMap, basename(path), targets);
			assert.deepEqual(observed, segments, path);
			// The frozen supported catalog only contains lodash-es. The maps
			// here refer to the distinct CommonJS lodash distribution.
			assert.deepEqual(
				Object.keys(observed)
					.filter((id) => id !== "lodash")
					.sort(),
				supported.toSorted(),
			);
			const files: { code: string; error?: string }[] = [
				{ code: member(path, js).toString("utf8") },
			];
			const findings = inspect(scan, files);
			assert(!files[0].error, files[0].error);
			const labels = supported.map((id) => {
				const product = Object.entries(technologies).find(([, meta]) => meta.id === id);
				assert(product, "Unknown target " + id);
				const decision = findings.find((f) => f.name === product[0])?.decision;
				if (strong(decision)) hits++;
				return { id, decision: decision ?? null };
			});
			positives += labels.length;
			rows.push({ name, path, labels, findings: findings.map((f) => f.name) });
		}
	} catch (error) {
		unavailable.push({ name, error: String(error) });
	}
}
const planned = releases.flatMap((r) => r.cases.flatMap((c) => c.supported)).length;
console.log(
	JSON.stringify({ version, catalogVersion, planned, hits, positives, unavailable, rows }, null, 2),
);
if (unavailable.length || positives !== planned) process.exitCode = 1;
