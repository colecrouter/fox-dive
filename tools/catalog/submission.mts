import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	renameSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve, relative, sep } from "node:path";
import { artifactDigest, checkDraft } from "./handoff.mts";
import { loadEntry } from "./source.mts";
import type { Input } from "../evaluation/report.mts";
import type { Recipe } from "../evaluation/render.mts";
import type { freeze } from "../evaluation/research.mts";

export function completeFreeze(snapshot: ReturnType<typeof freeze>, revision: string) {
	assert(
		/^[a-f0-9]{64}$/.test(revision) && snapshot.draftDigest === revision && snapshot.rows.length,
		"Expected a nonempty snapshot of the original draft",
	);
	assert(
		snapshot.skippedBrowser?.length === 0 && snapshot.skippedBundles?.length === 0,
		"Incomplete baseline. Install required inputs and include all rendered and bundle cases.",
	);
}

function prerequisites(directory: string, id: string) {
	const rows = <T,>(file: string): T[] =>
		existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
	const browser = rows<Recipe>(join(directory, "browser.json"));
	const bundles = [
		...rows<Input>(join(directory, "evaluation.json")),
		...rows<Input>("tools/evaluation/fixtures/development/javascript.json").filter(
			(r) => r.id === id,
		),
	];
	const missing = new Set<string>();
	const need = (file: string, command: string) => {
		if (!existsSync(file)) missing.add(command);
	};
	if (
		browser.some((r) => r.entry || r.package) ||
		bundles.some((r) => r.bundle?.install === "rendered")
	)
		need("tools/evaluation/rendered/node_modules", "vp run optional install rendered");
	if (bundles.some((r) => r.bundle)) {
		need(
			"tools/fingerprints/training/node_modules/esbuild",
			"vp run optional install fingerprints",
		);
		for (const { bundle } of bundles)
			if (bundle && bundle.install !== "rendered")
				need(
					join("tools/fingerprints/training", bundle.install ?? "current", "node_modules"),
					"vp run optional install fingerprints",
				);
	}
	if (
		browser.some((r) => r.entry) ||
		bundles.some((r) => r.js || r.bundle) ||
		existsSync(join(directory, "javascript"))
	)
		for (const file of ["scanner.json", "catalog.bin", "engine.wasm", "signals.json"])
			need(join("dist/development", file), "vp run build");
	assert(!missing.size, "Missing detector prerequisites. Run " + [...missing].join(" and "));
}

// Run the same public commands as manual authors. Never publish a partial receipt.
function run(args: string[], file: string) {
	const output = execFileSync(process.execPath, ["tools/catalog/cli.mts", ...args, "--json"], {
		encoding: "utf8",
		maxBuffer: 64 * 1024 * 1024,
		stdio: ["ignore", "pipe", "inherit"],
	});
	JSON.parse(output);
	writeFileSync(file, output, { flag: "wx" });
}

export function handoff(action: "prepare" | "submit", draftPath: string, workPath: string) {
	const directory = resolve(draftPath),
		work = resolve(workPath),
		id = basename(directory);
	const rel = relative(directory, work);
	assert(rel === ".." || rel.startsWith(".." + sep), "Keep the work directory outside the draft");
	const entry = loadEntry(directory);
	assert(entry.id === id && /^[a-z][a-z0-9-]*$/.test(id), "Use an isolated draft named for its ID");
	prerequisites(directory, id);
	const revision = artifactDigest(directory);
	const baseline = join(work, "baseline"),
		developmentFreeze = join(baseline, "before.json");
	const target = action === "prepare" ? baseline : join(work, "review-" + revision);
	assert(!existsSync(target), "Receipt already exists: " + target);
	const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
	const args = ["evaluate", id, "--draft", directory, "--render", "--bundles"];
	mkdirSync(dirname(target), { recursive: true });
	const tmp = mkdtempSync(join(work, ".pending-"));
	try {
		if (action === "prepare") {
			const snapshot = join(tmp, "before.json");
			run([...args, "--freeze", snapshot], join(tmp, "report.json"));
			const before = read(snapshot);
			completeFreeze(before, revision);
			assert.equal(artifactDigest(directory), revision, "Draft changed during freeze");
			renameSync(tmp, target);
			return { id, revision, developmentFreeze, cases: before.rows.length };
		}
		const before = read(developmentFreeze);
		completeFreeze(before, before.draftDigest);
		const comparison = join(tmp, "comparison.json"),
			fixtures = join(tmp, "fixtures.json");
		run([...args, "--compare", developmentFreeze], comparison);
		run(["inspect", directory], fixtures);
		const draft = { directory, revision, developmentFreeze, comparison, fixtures };
		const evidence = checkDraft(id, draft, before.draftDigest);
		const { changes, fixed, added, newFailures, initialChanges, untestedViews } =
			evidence.comparison;
		const packet = {
			id,
			original: before.draftDigest,
			draft: {
				...draft,
				comparison: join(target, "comparison.json"),
				fixtures: join(target, "fixtures.json"),
			},
			comparisonDigest: artifactDigest(comparison),
			fixturesDigest: artifactDigest(fixtures),
			baselineDigest: evidence.comparison.baselineDigest,
			secondaryFindings: evidence.development.rows
				.filter((row) => row.other?.length)
				.map((row) => ({ signature: row.signature, other: row.other })),
			fixtureCounts: read(fixtures),
			fixed,
			added,
			newFailures,
			initialChanges,
			untestedViews,
			changes: changes.filter(
				(row) => row.outcome !== "retained" || JSON.stringify(row.from) !== JSON.stringify(row.to),
			),
			missing: evidence.missing,
			collisions: evidence.collisions,
		};
		assert.equal(artifactDigest(directory), revision, "Draft changed during submission");
		writeFileSync(join(tmp, "review.json"), JSON.stringify(packet, null, 2) + "\n");
		renameSync(tmp, target);
		return packet;
	} finally {
		rmSync(tmp, { recursive: true, force: true });
	}
}
