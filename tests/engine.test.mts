import { emptyScan, type Scanner } from "./fixtures.mts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { inspect } from "@fox-dive/engine";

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
