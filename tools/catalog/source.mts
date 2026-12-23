import { validator, decodeEntry, assemble } from "./entry.mts";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../catalog/", import.meta.url));
export const entryDir = (id: string, base = root) => join(base, "technologies", id[0], id);

const read = (file: string) => JSON.parse(readFileSync(file, "utf8"));
const validate = validator((type) => read(join(root, "schemas", type + ".schema.json")));

export function checked(type: string, file: string) {
	return validate(type, file, read(file));
}

export function loadEntry(dir: string) {
	return decodeEntry(dir, {
		join,
		exists: existsSync,
		checked,
		items: readdirSync(dir, { withFileTypes: true }),
	});
}

/** Read the letter-bucket directory layout for synchronous builds and tests.
 * Both this loader and the Effect reader delegate entry semantics to decodeEntry. */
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
