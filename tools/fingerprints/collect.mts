import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { directory, recipes, shared, receipt, verifyInputs } from "./observations.mts";
export function collect(arg?: string) {
	const check = arg === "--check";
	if (arg) verifyInputs();
	const selected = arg && !check ? recipes.filter((d) => d.id === arg) : recipes;
	assert(selected.length, "Unknown reference ID");
	const scratch = mkdtempSync(join(tmpdir(), "fox-collect-"));
	try {
		execFileSync(process.execPath, ["tools/fingerprints/training/audit-collect.mts", scratch], {
			stdio: "inherit",
			env: { ...process.env, FOX_REFERENCE: check ? "" : (arg ?? "") },
		});
		for (const d of selected) {
			const file = d.id + ".gz",
				dest = join(directory, file);
			const fresh = readFileSync(join(scratch, file));
			if (check)
				assert(
					gunzipSync(fresh).equals(gunzipSync(readFileSync(dest))),
					"Reference drift: " + d.id,
				);
			else writeFileSync(dest, fresh);
		}
		if (!arg) writeFileSync(receipt, shared);
	} finally {
		rmSync(scratch, { recursive: true, force: true });
	}
}
