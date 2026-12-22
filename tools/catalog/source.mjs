import { validator, decodeEntry, assemble } from "./entry.mjs";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../catalog/", import.meta.url));
export const entryDir = (id, base = root) => join(base, "technologies", id[0], id);
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const validate = validator((type) => read(join(root, "schemas", type + ".schema.json")));
export function checked(type, file) {
	return validate(type, file, read(file));
}
export function loadEntry(dir) {
	return decodeEntry(dir, {
		join,
		exists: existsSync,
		checked,
		items: readdirSync(dir, { withFileTypes: true }),
	});
}
export function loadCatalog(base = root) {
	const entries = [];
	const folder = join(base, "technologies");
	for (const letter of readdirSync(folder, { withFileTypes: true }).filter((f) =>
		f.isDirectory(),
	)) {
		for (const dir of readdirSync(join(folder, letter.name), { withFileTypes: true }).filter((f) =>
			f.isDirectory(),
		)) {
			assert.equal(dir.name[0], letter.name, "incorrect catalog bucket " + dir.name);
			entries.push(loadEntry(resolve(folder, letter.name, dir.name)));
		}
	}
	return assemble(entries);
}
