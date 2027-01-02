import assert from "node:assert/strict";
import { technology } from "@fox-dive/engine/decision";
import { test } from "vitest";
import type { Scan } from "./comparison/measure.mts";
import { report } from "./validation/report.mts";
import { mappedSegments } from "./validation/mappings.mts";
import publisherReceipt from "./validation/publishers.json" with { type: "json" };
import releaseReceipt from "./validation/releases.json" with { type: "json" };
import services from "./validation/services.json" with { type: "json" };

const { pages: publishers } = publisherReceipt;
const { draws: releases } = releaseReceipt;

function sample() {
	return services.map(({ id, pattern, expected }, i) => ({
		id,
		pattern,
		expected,
		signature: String(i),
		inert: null,
		mounted: { decision: technology("possible") },
		decision: technology(expected ? "probable" : "possible"),
		scan: {
			analyzed: 1,
			candidates: 1,
			overflow: 0,
			failures: [],
			names: [],
			partialCSS: false,
			runtimeUnavailable: false,
			runtimeSampled: false,
			ms: [1, 0, 1],
		} as Scan,
	}));
}

test("validation separates matched targets, weak evidence and repeated markup", () => {
	const rows = sample();
	const [positive, , control] = rows;
	control.signature = positive.signature;
	control.decision = technology("confirmed");
	const result = report(rows, []);
	assert.equal(result.inert.hits, 0);
	assert.equal(result.mounted.hits, 0);
	assert.equal(result.popup.hits, 8);
	assert.equal(result.popup.falsePositives, 1);
	assert.equal(result.popup.wrongConfirmed, 1);
	assert.deepEqual(
		result.sameMarkup[0].map((r) => r.expected),
		[true, false],
	);
});

test("an interrupted control stays unscored and missing scripts stay visible", () => {
	const rows = sample();
	const control = rows.pop()!;
	rows[0].scan = {
		...rows[0].scan,
		candidates: 3,
		failures: [[2, "HTTP 404"]],
		overflow: 1,
		partialCSS: true,
	};
	const result = report(rows, [control]);
	assert.equal(result.interrupted, 1);
	assert.equal(result.popup.negatives, 7);
	assert.equal(result.popup.positives, 8);
	assert.deepEqual(result.coverage, {
		candidates: 17,
		analyzed: 15,
		failures: 1,
		overflow: 1,
		partialCSS: 1,
		runtimeUnavailable: 0,
	});
	assert.throws(() => report(rows, []));
	assert.throws(() => report(rows, [rows.at(-1)!]));
	rows[0].scan.analyzed++;
	assert.throws(() => report(rows, [control]));
});

test("publisher receipts keep paired controls, unavailable pages and repeats distinct", () => {
	assert.equal(new Set(publishers.map((row) => row.url)).size, 16);
	const paired = {
		bigcommerce: "squarespace",
		squarespace: "bigcommerce",
		framer: "webflow",
		webflow: "framer",
	};
	for (const [id, control] of Object.entries(paired)) {
		const group = publishers.filter((row) => row.id === id);
		assert.equal(group.length, 4);
		for (const row of group) {
			assert.equal(row.control, control);
			if (row.unavailable) {
				assert.equal(row.targetLevel, undefined);
				assert.equal(row.controlLevel, undefined);
			} else {
				assert.match(row.sha256!, /^[a-f0-9]{64}$/);
				assert.notEqual(row.targetLevel, undefined);
				assert.notEqual(row.controlLevel, undefined);
			}
		}
	}
	const fresh = publishers.filter((row) => !row.repeat && !row.unavailable);
	assert.equal(fresh.length, 14);
	assert.equal(
		fresh.filter((row) => row.targetLevel === "Probable" || row.targetLevel === "Confirmed match")
			.length,
		11,
	);
	assert(fresh.every((row) => row.controlLevel === null));
});

test("release labels require mapped code and keep unsupported distributions separate", () => {
	assert.equal(new Set(releases.map((r) => r.sha256)).size, 8);
	const files = releases.map((r) => r.cases).flat();
	assert.equal(new Set(files.map((f) => f.js)).size, 10);
	for (const file of files) {
		assert.match(file.map, /^[a-f0-9]{64}$/);
		const mapped = Object.entries(file.segments)
			.filter(([name, count]) => name !== "lodash" && count > 0)
			.map(([name]) => name);
		assert.deepEqual([...file.supported].sort(), mapped.toSorted());
	}
	assert.equal(files.flatMap((f) => f.supported).length, 18);
});

test("shipped evidence requires mapped implementation code from the innermost package", () => {
	const map = {
		version: 3,
		file: "app.js",
		sources: [
			"webpack://app/node_modules/react/index.js",
			"../node_modules/react/node_modules/redux/es/index.js",
			"../node_modules/vue/index.d.ts",
			"../node_modules/jquery/index.js",
			"src/react/index.js",
		],
		// Unmapped, React twice, Redux, declarations, application code.
		mappings: "A,CAAA,CAAA;ACAA,CCAA,CEAA",
	};
	const targets = ["react", "redux", "vue", "jquery"];
	assert.deepEqual(mappedSegments(map, "app.js", targets), { react: 2, redux: 1 });
	assert.throws(() => mappedSegments(map, "other.js", targets));
	assert.throws(() => mappedSegments({ ...map, mappings: "AKAA" }, "app.js", targets));
});
