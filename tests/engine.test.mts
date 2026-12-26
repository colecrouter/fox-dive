import { emptyScan, type Scanner } from "./fixtures.mts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { inspect, decision, type Qualification } from "@fox-dive/engine";

const fake: Scanner = ([code], vote) => {
	for (const h of code) vote!("RxJS", h, 1);
	return { ...emptyScan };
};

test("duplicate functions never double count across files", () => {
	assert.deepEqual(inspect(fake, [{ code: "a" }, { code: "a" }]), []);
});

test("aggregate different functions and preserve contributing file indexes", () => {
	const [hit] = inspect(fake, [{ code: "a" }, { error: "unavailable" }, { code: "b" }]);
	assert.equal(hit.level, "Confirmed match");
	assert.deepEqual(hit.files, [0, 2]);
});

test("eight unique expanded votes are required without base hits", () => {
	const scan: Scanner = ([code], vote) => {
		for (const h of code) vote!("Svelte", h, 2);
		return { ...emptyScan };
	};
	assert.equal(inspect(scan, [{ code: "1234567" }]).length, 0);
	assert.equal(inspect(scan, [{ code: "12345678" }]).length, 1);
});

test("unrelated wrapper in a different file does not imply Solid", () => {
	const scan: Scanner = ([code], vote) => {
		if (code === "runtime") for (let i = 0; i < 8; i++) vote!("@solidjs/signals", String(i), 1);
		return {
			...emptyScan,
			memoHint: code === "shim",
			signalCount: code === "shim" ? 0 : 8,
		};
	};
	assert.deepEqual(
		inspect(scan, [{ code: "runtime" }, { code: "shim" }]).map((r) => r.level),
		["Runtime only"],
	);
});

test("optional qualification diagnostics retain group provenance, not failed parses", () => {
	const scan: Scanner = ([code], vote) => {
		vote!("RxJS", code, 1, code === "second" ? 1 : 0);
		if (code === "invalid") throw Error("Oxc diagnostic");
		return { ...emptyScan };
	};
	const files = [{ code: "first" }, { code: "invalid" }, { code: "variant" }];
	const traces: Qualification[] = [];
	assert.deepEqual(inspect(scan, files, {}, traces), []);
	assert.equal(traces[0].qualified, false);
	assert.deepEqual(traces[0].base, { matched: 1, required: 2 });
	assert.deepEqual(
		traces[0].votes.map((v) => [v.base, v.file]),
		[
			[0, 0],
			[0, 2],
		],
	);
	const all = [...files, { code: "second" }];
	assert.deepEqual(inspect(scan, all, {}, traces), inspect(scan, all));
	assert.equal(traces[1].qualified, true);
	assert.equal(traces[1].base.matched, 2);
});

test("structural findings, runtime scope and expanded tiers stay independent", () => {
	const scan: Scanner = (_, vote) => {
		for (let i = 0; i < 8; i++) {
			vote!("runtime:shared", String(i), 2);
			vote!("@solidjs/signals", String(i), 1);
		}
		vote!("Svelte", "a", 3);
		return { ...emptyScan, shapes: ["Svelte"] };
	};
	const traces: Qualification[] = [];
	const hits = inspect(scan, [{ code: "fixture" }], {}, traces);
	assert.deepEqual(
		traces.map((t) => [t.qualified, t.expanded?.matched, t.structural]),
		[
			[true, 8, false],
			[true, undefined, false],
			[false, 1, true],
		],
	);
	assert.deepEqual(
		hits.map(decision).map((d) => [d.scope, d.confidence]),
		[
			["technology", "Probable"],
			["runtime", "Confirmed match"],
			["runtime", "Confirmed match"],
		],
	);
	assert.equal(decision({ name: "x", level: "Review", files: [], why: [] }).disposition, "review");
});
