import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { lookup } from "@fox-dive/fingerprints";
import { engine } from "@fox-dive/parser";
import { inspect } from "@fox-dive/engine";
import { encode } from "../tools/fingerprints/grouped.mjs";
import { hashes, wasm } from "../labs/fingerprint-inventory/inventory.mts";

function record(votes, name = "redux") {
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
	const seen = [];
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
		assert.equal(new Set([...votes.keys()].map((key) => find(key)[0].vote)).size, n);
		assert.throws(() => lookup(db.subarray(0, -5)));
		db.writeUInt32LE(0xc0000001, 10);
		assert.throws(() => lookup(db), /width/);
	}
	const bytes = record(new Map([["0".repeat(24), "one"]]));
	bytes[26] = 1;
	assert.throws(() => lookup(bytes), /group ID/);
});
test("production keeps exceptions ungrouped and ships only traced Redux variants", () => {
	const find = lookup(read("dist/extension/db.bin"));
	assert.equal(find("6598299cc819994783d97fa9"), undefined);
	const first = find("bd508ed5e7614c68c6a26bd7")[0];
	assert.equal(first.name, "redux");
	assert.equal(typeof first.vote, "number");
	assert.equal(first.vote, find("cc38c287f54144d5789abadc")[0].vote);
	for (const id of ["react-redux", "d3-shape"]) {
		const keys = read(
			"catalog/technologies/" + id[0] + "/" + id + "/javascript/fingerprints.txt",
			"utf8",
		).match(/^[0-9a-f]{24}$/gm);
		for (const h of keys) assert.deepEqual(find(h), [{ name: id, mask: 1 }]);
	}
});
