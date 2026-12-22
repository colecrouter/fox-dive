import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { packageIcons } from "../tools/catalog/icons.mts";

test("only selected icons ship and duplicates share one file", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "fox-icons-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	for (const id of ["a", "b", "c"]) {
		mkdirSync(join(dir, id, id), { recursive: true });
		writeFileSync(join(dir, id, id, "icon.svg"), id === "c" ? "unused" : "<svg/>");
	}
	const result = packageIcons(
		[{ id: "a", icon: "icon.svg" }, { id: "b", icon: "icon.svg" }, { id: "d" }],
		dir,
		dir,
	);
	assert.deepEqual(readdirSync(join(dir, "icons")), ["a.svg"]);
	assert.deepEqual(result, { icons: { a: "icons/a.svg", b: "icons/a.svg" }, unique: 1, bytes: 6 });
});
