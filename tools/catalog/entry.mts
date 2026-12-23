import type { Entry, Check } from "../../packages/technologies/types.mts";
import { Ajv } from "ajv";
import assert from "node:assert/strict";

// Each loader owns its schema cache. Validation is independent of how files are read.
export function validator(schema: (type: string) => unknown) {
	const ajv = new Ajv({ allErrors: true });
	const schemas = new Map();
	return function checked(type: string, file: string, value: unknown) {
		if (!schemas.has(type)) schemas.set(type, ajv.compile(schema(type) as object));
		const validate = schemas.get(type);

		assert(validate(value), file + " " + ajv.errorsText(validate.errors));
		return value;
	};
}

// File order determines the order of checks in the generated catalogue.
export const sources = ["dom", "resources", "runtime", "css", "network"];

/**
 * Combine one technology directory into the input expected by compile().
 * The loaders supply file access so a draft and an installed entry follow the
 * same schema, layout and package ownership checks.
 */
export function decodeEntry(
	dir: string,
	{
		join,
		exists,
		checked,
		items,
	}: {
		join: (...parts: string[]) => string;
		exists: (path: string) => boolean;
		checked: (type: string, file: string) => unknown;
		items: { name: string; isDirectory(): boolean }[];
	},
): Entry {
	const id = dir.split(/[\\/]/).at(-1)!;
	const meta = checked("technology", join(dir, "technology.json")) as Omit<
		Entry,
		"id" | "checks" | "javascript"
	>;

	// The package that supplies the fingerprints must also own any declared runtimes.
	const references = join(dir, "javascript", "references.json");
	if (exists(references))
		assert.equal(
			(checked("references", references) as { package: string; runtimes?: string[] }).package,
			meta.package,
			id + " inconsistent package",
		);
	if (meta.productRuntimes) {
		const runtimes =
			(checked("references", references) as { package: string; runtimes?: string[] }).runtimes ??
			[];
		for (const name of Object.keys(meta.productRuntimes))
			assert(runtimes.includes(name), id + " unknown reference runtime " + name);
	}

	// Research and fixture files are validated here but never shipped in the plan.
	const browser = join(dir, "browser.json");
	if (exists(browser)) checked("browser", browser);
	const evaluation = join(dir, "evaluation.json");
	if (exists(evaluation)) checked("evaluation", evaluation);
	const research = join(dir, "research.json");
	if (exists(research)) checked("research", research);
	const fixtures = join(dir, "fixtures.json");
	if (exists(fixtures)) checked("fixtures", fixtures);
	for (const type of ["compact", "signals", "selection"]) {
		const file = join(dir, "javascript", type + ".json");
		if (exists(file)) checked(type, file);
	}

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
	for (const item of items) {
		if (item.name.endsWith(".json") || item.isDirectory())
			assert(allowed.has(item.name), id + " unknown source " + item.name);
	}

	// Each source has one layout. Reading both could count a migrated check twice.
	for (const source of sources) {
		const flat = join(dir, source + ".json"),
			nested = join(dir, source, "rules.json");
		if (exists(join(dir, source)))
			assert(exists(nested) && !exists(flat), id + " expected only " + nested);
		const file = exists(flat) ? flat : nested;
		if (exists(file)) checks.push(...(checked(source, file) as Check[]));
	}

	if (meta.icon)
		assert(
			/^[a-z0-9-]+\.(svg|png)$/.test(meta.icon) && exists(join(dir, meta.icon)),
			id + " missing or invalid icon",
		);
	assert(
		checks.length ||
			["references.json", "structural.rs"].some((f) => exists(join(dir, "javascript", f))),
		id + " has no detection sources",
	);

	return {
		id,
		...meta,
		javascript: ["references.json", "structural.rs"]
			.filter((file) => exists(join(dir, "javascript", file)))
			.map((file) => (file === "references.json" ? "fingerprint" : "structural")),
		...(exists(policy) ? (checked("detection", policy) as Partial<Entry>) : {}),
		checks,
	};
}

/** Sorting removes filesystem traversal order from the catalogue version. */
export function assemble(entries: Entry[]) {
	const packages = new Set();
	for (const item of entries) {
		if (!item.package) continue;
		assert(!packages.has(item.package), "duplicate package " + item.package);
		packages.add(item.package);
	}

	return { entries: entries.sort((a, b) => a.id.localeCompare(b.id, "en")) };
}
