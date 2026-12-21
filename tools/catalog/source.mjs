import Ajv from "ajv";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../catalog/", import.meta.url));
export const entryDir = (id, base = root) => join(base, "technologies", id[0], id);
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const ajv = new Ajv({ allErrors: true });
const schemas = new Map();
export function checked(type, file) {
	if (!schemas.has(type))
		schemas.set(type, ajv.compile(read(join(root, "schemas", type + ".schema.json"))));
	const validate = schemas.get(type);
	const value = read(file);
	assert(validate(value), file + " " + ajv.errorsText(validate.errors));
	return value;
}
const sources = ["dom", "resources", "runtime", "css", "network"];
export function loadEntry(dir) {
	const id = dir.split(/[\\/]/).at(-1);
	const meta = checked("technology", join(dir, "technology.json"));
	const references = join(dir, "javascript", "references.json");
	if (existsSync(references))
		assert.equal(
			checked("references", references).package,
			meta.package,
			id + " inconsistent package",
		);
	if (meta.productRuntimes) {
		const runtimes = checked("references", references).runtimes ?? [];
		for (const name of Object.keys(meta.productRuntimes))
			assert(runtimes.includes(name), id + " unknown reference runtime " + name);
	}
	const browser = join(dir, "browser.json");
	if (existsSync(browser)) checked("browser", browser);
	const evaluation = join(dir, "evaluation.json");
	if (existsSync(evaluation)) checked("evaluation", evaluation);
	const research = join(dir, "research.json");
	if (existsSync(research)) checked("research", research);
	const fixtures = join(dir, "fixtures.json");
	if (existsSync(fixtures)) checked("fixtures", fixtures);
	const policy = join(dir, "detection.json");
	const checks = [];
	const allowed = new Set([
		"technology.json",
		"detection.json",
		"fixtures.json",
		"evaluation.json",
		"browser.json",
		"research.json",
		"javascript",
		"fixtures",
		...sources,
		...sources.map((x) => x + ".json"),
	]);
	for (const item of readdirSync(dir, { withFileTypes: true })) {
		if (item.name.endsWith(".json") || item.isDirectory())
			assert(allowed.has(item.name), id + " unknown source " + item.name);
	}
	for (const source of sources) {
		const flat = join(dir, source + ".json"),
			nested = join(dir, source, "rules.json");
		if (existsSync(join(dir, source)))
			assert(existsSync(nested) && !existsSync(flat), id + " expected only " + nested);
		const file = existsSync(flat) ? flat : nested;
		if (existsSync(file)) checks.push(...checked(source, file));
	}
	if (meta.icon)
		assert(
			/^[a-z0-9-]+\.(svg|png)$/.test(meta.icon) && existsSync(join(dir, meta.icon)),
			id + " missing or invalid icon",
		);
	assert(
		checks.length ||
			["references.json", "structural.rs"].some((f) => existsSync(join(dir, "javascript", f))),
		id + " has no detection sources",
	);
	return {
		id,
		...meta,
		javascript: ["references.json", "structural.rs"]
			.filter((file) => existsSync(join(dir, "javascript", file)))
			.map((file) => (file === "references.json" ? "fingerprint" : "structural")),
		...(existsSync(policy) ? checked("detection", policy) : {}),
		checks,
	};
}
export function loadCatalog(base = root) {
	const entries = [],
		packages = new Set();
	const folder = join(base, "technologies");
	for (const letter of readdirSync(folder, { withFileTypes: true }).filter((f) =>
		f.isDirectory(),
	)) {
		for (const dir of readdirSync(join(folder, letter.name), { withFileTypes: true }).filter((f) =>
			f.isDirectory(),
		)) {
			assert.equal(dir.name[0], letter.name, "incorrect catalog bucket " + dir.name);
			const item = loadEntry(resolve(folder, letter.name, dir.name));

			if (item.package) {
				assert(!packages.has(item.package), "duplicate package " + item.package);
				packages.add(item.package);
			}
			entries.push(item);
		}
	}
	return { entries: entries.sort((a, b) => a.id.localeCompare(b.id, "en")) };
}
