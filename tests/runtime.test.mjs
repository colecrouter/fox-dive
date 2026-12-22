import test from "node:test";
import assert from "node:assert/strict";
import { runtime } from "@fox-dive/browser/runtime";
import { snapshot } from "../tools/evaluation/runtime-diff.mjs";
import { readFileSync } from "node:fs";
import Ajv from "ajv";

test("runtime paths resolve own sibling keys, compare strictly and fail locally", (t) => {
	const root = Object.create({ inherited: true });
	let reads = 0;
	Object.assign(root, {
		version: "v1",
		v1: { name: "sdk.react", disabled: false },
		self: root,
		bad: new Proxy(
			{},
			{
				getOwnPropertyDescriptor() {
					throw Error("trap");
				},
			},
		),
	});
	Object.defineProperty(root, "getter", {
		get() {
			reads++;
			return "v1";
		},
	});
	globalThis.window = { root };
	t.after(() => {
		delete globalThis.window;
	});
	const dynamic = { keyFrom: "version" };
	const rules = {
		name: { path: [dynamic, "name"], startsWith: "sdk." },
		exact: { path: ["v1", "disabled"], equals: false },
		wrong: { path: ["v1", "disabled"], equals: "false" },
		inherited: { path: ["inherited"] },
		getter: { path: ["getter"] },
		keyGetter: { path: [{ keyFrom: "getter" }] },
		proxy: { path: ["bad", "blocked"] },
		deep: { path: Array(13).fill("self") },
		valid: { path: ["v1", "name"], type: "string" },
	};
	assert.deepEqual(
		runtime(
			Object.entries(rules).map(([key, rule]) => ({ key, runtime: { global: "root", ...rule } })),
		),
		{ name: true, exact: true, valid: true },
	);
	assert.equal(reads, 0);
});
test("schema bounds dynamic paths", () => {
	const validate = new Ajv().compile(
		JSON.parse(readFileSync("catalog/schemas/runtime.schema.json")),
	);
	const accepts = (path) =>
		validate([
			{ key: "test", specificity: "supporting", reason: "test", runtime: { global: "SDK", path } },
		]);
	assert(accepts([{ keyFrom: "version" }, "name"]));
	for (const bad of [[], [{}], [{ keyFrom: "" }], Array(13).fill("x")]) assert(!accepts(bad));
});
test("development diff finds additions, mutations and removals without serializing objects or reading getters", (t) => {
	const obj = { n: 1, old: true };
	globalThis.window = { obj };
	t.after(() => {
		delete globalThis.window;
	});
	const watch = ["obj"];
	const before = snapshot({ watch });
	obj.n = 2;
	delete obj.old;
	window.added = {
		token: "sensitive",
		get danger() {
			throw Error("getter");
		},
	};
	window.added.cycle = window.added;
	const diff = snapshot({ before, watch });
	assert(!JSON.stringify(diff).includes("sensitive"));
	assert.deepEqual(
		diff.changes.map((c) => [c.path.join("."), c.kind]).sort(),
		[
			["added", "added"],
			["added.cycle", "added"],
			["added.danger", "added"],
			["added.token", "added"],
			["obj.n", "changed"],
			["obj.old", "removed"],
		].sort(),
	);
	assert.equal(
		snapshot({ before, watch, values: true }).changes.find((c) => c.path[1] === "n").value,
		2,
	);
});
