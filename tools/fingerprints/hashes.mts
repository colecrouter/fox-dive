import { readFileSync as read } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
export const digest = (bytes: string | Buffer) => createHash("sha256").update(bytes).digest("hex");
export const wasm = read("dist/assets/engine.wasm");
const { instance } = await WebAssembly.instantiate(wasm);
const w = instance.exports as unknown as {
	memory: WebAssembly.Memory;
	reset(): void;
	reserve(n: number): number;
	chunk(n: number): number;
	hashes(): number;
	output(): number;
};
export function hashes(js: string): string[] {
	const bytes = Buffer.from(js);
	w.reset();
	const ptr = w.reserve(bytes.length);
	new Uint8Array(w.memory.buffer, ptr, bytes.length).set(bytes);
	assert.equal(w.chunk(bytes.length), 0, "Oxc parse failed");
	const len = w.hashes();
	return JSON.parse(Buffer.from(w.memory.buffer, w.output(), len).toString());
}
