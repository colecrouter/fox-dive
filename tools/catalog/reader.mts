import * as Data from "effect/Data";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { assemble, decodeEntry, sources, validator } from "./entry.mts";

class CatalogError extends Data.TaggedError("CatalogError")<{ message: string; cause?: unknown }> {}
const invalid = (cause: unknown) =>
	new CatalogError({ message: cause instanceof Error ? cause.message : String(cause), cause });

export function readJson<T>(file: string) {
	return Effect.gen(function* () {
		const fs = yield* FileSystem.FileSystem;
		const text = yield* fs.readFileString(file);
		return yield* Effect.try({
			try: () => JSON.parse(text) as T,
			catch: (cause) => new CatalogError({ message: "Invalid JSON in " + file, cause }),
		});
	});
}

export const catalogReader = Effect.gen(function* () {
	const path = yield* Path.Path;
	const fs = yield* FileSystem.FileSystem;
	const root = yield* path.fromFileUrl(new URL("../../catalog/", import.meta.url));
	const base = yield* Config.String("FOX_CATALOG").pipe(Config.withDefault(root));
	const folder = path.join(base, "technologies");
	const entryDir = (id: string) => path.join(folder, id[0], id);
	// Custom catalogues still use the repository schemas.
	const schemas = new Map<string, unknown>();
	for (const type of [
		"technology",
		"references",
		"compact",
		"selection",
		"signals",
		"browser",
		"evaluation",
		"research",
		"fixtures",
		"detection",
		...sources,
	])
		schemas.set(type, yield* readJson(path.join(root, "schemas", type + ".schema.json")));
	const validate = validator((type: string) => schemas.get(type));
	const checked = Effect.fn("catalog.checked")(function* (type: string, file: string) {
		const value = yield* readJson(file);
		return yield* Effect.try({ try: () => validate(type, file, value), catch: invalid });
	});
	const directories = Effect.fn("catalog.directories")(function* (dir: string) {
		const names = yield* fs.readDirectory(dir);
		return yield* Effect.filter(names, (name) =>
			fs.stat(path.join(dir, name)).pipe(Effect.map((s) => s.type === "Directory")),
		);
	});
	const loadEntry = Effect.fn("catalog.entry")(function* (dir: string) {
		const names = yield* fs.readDirectory(dir);
		const items: { name: string; isDirectory: () => boolean }[] = [];
		const paths = new Set(names.map((name) => path.join(dir, name)));
		const files = new Map<string, unknown>();
		for (const name of names) {
			const file = path.join(dir, name);
			const directory = (yield* fs.stat(file)).type === "Directory";
			items.push({ name, isDirectory: () => directory });
			if (name.endsWith(".json")) files.set(file, yield* readJson(file));
			if (directory && (name === "javascript" || sources.includes(name))) {
				for (const child of yield* fs.readDirectory(file)) {
					const nested = path.join(file, child);
					paths.add(nested);
					if (child === "rules.json" || (name === "javascript" && child.endsWith(".json")))
						files.set(nested, yield* readJson(nested));
				}
			}
		}
		return yield* Effect.try({
			try: () =>
				decodeEntry(dir, {
					items,
					join: path.join,
					exists: (file: string) => paths.has(file),
					checked: (type: string, file: string) => validate(type, file, files.get(file)),
				}),
			catch: invalid,
		});
	});
	const loadCatalog = Effect.fn("catalog.load")(function* () {
		const dirs: string[] = [];
		for (const letter of yield* directories(folder)) {
			for (const name of yield* directories(path.join(folder, letter))) {
				if (name[0] !== letter)
					return yield* new CatalogError({ message: "incorrect catalog bucket " + name });
				dirs.push(path.resolve(folder, letter, name));
			}
		}
		const entries = yield* Effect.forEach(dirs, loadEntry, { concurrency: 8 });
		return yield* Effect.try({
			try: () => assemble(entries),
			catch: invalid,
		});
	});
	return { entryDir, loadCatalog, loadEntry, checked };
});
