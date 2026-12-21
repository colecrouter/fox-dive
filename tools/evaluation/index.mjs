import { freeze, compare, matrix } from "./research.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { loadCatalog, loadEntry, entryDir } from "../catalog/source.mjs";
import { compile } from "../catalog/compile.mjs";
import { engine } from "@fox-dive/parser";
import { digest, score, signature, summary } from "./score.mjs";
const args = process.argv.slice(2),
	id = args[0];
const split = args.includes("--split") ? args[args.indexOf("--split") + 1] : "development";
assert(["development", "baseline", "holdout"].includes(split), "Unknown split");
function option(flag) {
	const n = args.indexOf(flag);
	if (n < 0) return;
	assert(args[n + 1] && !args[n + 1].startsWith("--"), flag + " requires a path");
	return args[n + 1];
}
const diff = args.includes("--runtime-diff")
	? { watch: option("--watch")?.split(",") ?? [], values: args.includes("--values") }
	: undefined;
const save = option("--freeze"),
	prior = option("--compare"),
	live = args.includes("--render") || Boolean(diff);
assert(!(save && prior), "Choose --freeze or --compare");
assert(
	split === "development" || !(live || save || prior),
	"Research flags apply only to development cases",
);
const json = (file) => JSON.parse(readFileSync(file));
const cohort = json("labs/workflow/cohort.json");
const catalog = loadCatalog(process.env.FOX_CATALOG);
const draft = args.includes("--draft") ? args[args.indexOf("--draft") + 1] : undefined;
if (args.includes("--draft")) {
	assert(
		draft && split === "development" && id !== "trial",
		"Drafts require a development ID and a directory",
	);
	const entry = loadEntry(draft.replace(/\/$/, ""));
	assert.equal(entry.id, id);
	catalog.entries = catalog.entries.filter((x) => x.id !== id).concat(entry);
}
const compiled = compile(catalog.entries);
const ids = id === "trial" ? cohort : [id];
const keep = (r) => ids.includes(r.id);
const inputs = [];
if (split === "development") {
	for (const key of ids) {
		assert(
			catalog.entries.some((e) => e.id === key),
			"Unknown id " + key,
		);
		const dir = draft ?? entryDir(key, process.env.FOX_CATALOG);
		const path = dir + "/fixtures.json";
		if (existsSync(path)) {
			const cases = json(path);
			for (const type of ["positive", "negative"])
				cases[type].forEach((html, i) => {
					if (typeof html === "string")
						inputs.push({
							id: key,
							pattern: type + "-" + i,
							expected: type === "positive",
							html,
							source: "author fixture",
						});
				});
		}
		if (existsSync(dir + "/evaluation.json"))
			for (const row of json(dir + "/evaluation.json")) inputs.push({ ...row, id: key });
	}
	for (const file of ["libraries", "services", "ui"])
		for (const row of json("labs/pilot/blind/" + file + ".json").filter(keep)) {
			for (const type of ["positive", "negative"])
				row[type].forEach((html, i) =>
					inputs.push({
						id: row.id,
						html,
						expected: type === "positive",
						source: [row.source].flat().join(" "),
						pattern: "legacy-" + type + "-" + i,
					}),
				);
		}
} else inputs.push(...json("labs/workflow/" + split + ".json").filter(keep));
let scan, assets;
if (split !== "development" || inputs.some((x) => x.bundle || x.js)) {
	const { bundles, example } = await import("./bundles.mjs");
	if (split !== "development") inputs.push(...(await bundles(split)).filter(keep));
	for (const input of inputs)
		if (input.bundle)
			input.js = await example(input, catalog.entries.find((d) => d.id === input.id).package);
	const read = (f) => readFileSync("dist/development/" + f);
	const wasm = read("engine.wasm"),
		db = read("catalog.bin"),
		signals = JSON.parse(read("signals.json"));
	assets = digest([wasm.toString("base64"), db.toString("base64"), signals]);
	scan = await engine(wasm, db, signals);
}
const seen = new Map(),
	rows = [];
for (const input of inputs) {
	const key = signature(input);
	if (seen.has(key)) {
		assert.equal(input.expected, seen.get(key), "Conflicting labels for " + input.pattern);
		assert.equal(split, "development", "Repeated evaluation case " + input.pattern);
		continue;
	}
	seen.set(key, input.expected);
	rows.push(score(input, compiled, scan));
}
if (live) {
	const { render } = await import("./render.mjs");
	rows.push(...(await render(ids, compiled, draft, diff)));
}
for (const key of ids)
	assert(
		rows.some((x) => x.id === key),
		"No cases for " + key,
	);
const group = (field) =>
	Object.fromEntries(
		Object.entries(Object.groupBy(rows, (r) => r[field])).map(([k, v]) => [k, summary(v)]),
	);
const report = {
	split,
	version: digest(compiled).slice(0, 16),
	assets,
	corpus: digest(inputs),
	summary: summary(rows),
	byId: group("id"),
	byEnvironment: group("environment"),
	rows,
};
if (split === "development") {
	report.matrix = Object.fromEntries(
		ids.map((key) => {
			const path = (draft ?? entryDir(key, process.env.FOX_CATALOG)) + "/research.json";
			return [
				key,
				matrix(
					catalog.entries.find((e) => e.id === key),
					rows.filter((r) => r.id === key),
					existsSync(path) ? json(path) : {},
				),
			];
		}),
	);
	report.corpus = digest(rows.map((r) => [r.signature, r.expected]));
}
if (live)
	report.unrendered = ids.filter(
		(id) => !rows.some((r) => r.id === id && r.environment === "chromium"),
	);
if (save) writeFileSync(save, JSON.stringify(freeze(ids, report), null, 2) + "\n", { flag: "wx" });
if (prior) {
	report.comparison = compare(ids, json(prior), rows);
	if (report.comparison.changes.some((c) => c.outcome === "regression")) process.exitCode = 1;
}
if (args.includes("--json")) console.log(JSON.stringify(report, null, 2));
else {
	console.log(split, report.version);
	if (diff)
		for (const row of rows.filter((r) => r.runtimeDiff)) {
			const { changes, truncated } = row.runtimeDiff;
			console.log(
				row.id,
				row.pattern,
				row.expected ? "positive" : "control",
				changes.length,
				"changes",
				truncated ? "(truncated)" : "",
				changes
					.filter((c) => c.path.length === 1)
					.map((c) => c.kind + " " + c.path[0])
					.join(", "),
			);
		}
	if (report.unrendered?.length) console.log("No browser recipes", report.unrendered.join(", "));
	for (const [key, s] of Object.entries(report.byId))
		console.log(
			key,
			s.hits + "/" + s.positives,
			"positives,",
			s.falsePositives + "/" + s.negatives,
			"false positives",
		);
	for (const [key, channels] of Object.entries(report.matrix ?? {})) {
		console.log(
			key,
			Object.entries(channels)
				.map(
					([k, v]) =>
						k +
						"=" +
						(v.positive ? v.positive : v.status) +
						(v.controls ? " (" + v.controls + " controls)" : ""),
				)
				.join(" | "),
		);
	}
	if (report.comparison) {
		const { before, fixed, added, changes, newFailures } = report.comparison;
		console.log(
			"Fixed positives",
			before.hits,
			"→",
			fixed.hits,
			"of",
			fixed.positives,
			"| fixed false positives",
			before.falsePositives,
			"→",
			fixed.falsePositives,
			"of",
			fixed.negatives,
			"| new positives",
			added.hits,
			"of",
			added.positives,
			"| new false positives",
			added.falsePositives,
			"of",
			added.negatives,
			"| new failures",
			newFailures.length,
		);
		for (const [k, v] of Object.entries(Object.groupBy(changes, (c) => c.outcome)))
			console.log(k, v.length);
		for (const c of changes.filter((c) => ["recovered", "regression"].includes(c.outcome)))
			console.log(c.outcome, c.id, c.pattern);
	}
	for (const r of rows.filter((x) => x.issue))
		console.log(r.id, r.pattern, r.environment, r.issue, r.signals);
	console.log(
		"Secondary findings and individual reasons available with --json. No release decision.",
	);
}
