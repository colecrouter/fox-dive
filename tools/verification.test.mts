import { expect, test } from "vitest";
import { checksFor } from "./verification.mts";
const entry = "catalog/technologies/r/react/";
test("unverified baselines, shared inputs and unknown files require all checks", () => {
	for (const paths of [
		[],
		["Cargo.lock"],
		["tools/wasm.mts"],
		[entry + "javascript/references.json"],
		["README.md", entry + "new.json"],
	])
		expect(checksFor(paths)).toEqual({
			production: true,
			catalog: true,
			references: true,
			native: true,
		});
});
test("combine known push requirements without dropping earlier changes", () => {
	const docs = checksFor(["docs/evaluation.md"]);
	expect(docs).toEqual({ production: false, catalog: false, references: false, native: false });
	expect(checksFor([entry + "browser.json"])).toEqual({ ...docs, catalog: true });
	for (const file of ["docs/backlog.md", entry + "icon.svg", "apps/extension/ui/theme.css"]) {
		expect(checksFor([file])).toEqual({ ...docs, production: true });
		expect(checksFor([file, entry + "evaluation.json"])).toEqual({
			...docs,
			production: true,
			catalog: true,
		});
	}
	for (const file of ["dom.json", "evaluation.json", "fixtures.json", "javascript/references.js"])
		expect(checksFor([entry + file])).toEqual({ ...docs, production: true, catalog: true });
});
