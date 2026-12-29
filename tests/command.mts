import { format } from "node:util";
import { vi } from "vitest";
import * as Effect from "effect/Effect";

// Capture both Effect's console and the legacy synchronous command printers.
export async function capture<E>(program: Effect.Effect<void, E>) {
	const stdout: string[] = [],
		stderr: string[] = [];
	const sink =
		(lines: string[]) =>
		(...args: unknown[]) => {
			lines.push(format(...args));
		};
	const log = vi.spyOn(console, "log").mockImplementation(sink(stdout));
	const error = vi.spyOn(console, "error").mockImplementation(sink(stderr));
	const warn = vi.spyOn(console, "warn").mockImplementation(sink(stderr));
	try {
		const result = await Effect.runPromise(Effect.result(program));
		return { ok: result._tag === "Success", stdout: stdout.join("\n"), stderr: stderr.join("\n") };
	} finally {
		log.mockRestore();
		error.mockRestore();
		warn.mockRestore();
	}
}
