import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import { engine } from "@fox-dive/parser";
import { readJson } from "../catalog/reader.mts";
import { failure } from "./browser.mts";
import { digest } from "./score.mts";

export const loadScanner = Effect.gen(function* () {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const read = (file: string) => path.join("dist", "development", file);
	const wasm = yield* fs.readFile(read("engine.wasm"));
	const db = yield* fs.readFile(read("catalog.bin"));
	const signals = yield* readJson<string[]>(read("signals.json"));
	const assets = digest([wasm.toBase64(), db.toBase64(), signals]);
	const scan = yield* Effect.tryPromise({
		try: () => engine(wasm, db, signals),
		catch: failure("Starting parser"),
	});
	return { scan, assets };
});
