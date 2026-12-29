import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import assert from "node:assert/strict";

// Only narrow verification for known paths. Combine requirements across files.
export function checksFor(paths: readonly string[]) {
	const all = { production: true, catalog: true, references: true, native: true };
	if (!paths.length) return all;
	const checks = { production: false, catalog: false, references: false, native: false };
	for (const path of paths) {
		if (path === "docs/backlog.md") checks.production = true;
		if (/^(?:docs\/.*\.md|README\.md|CONTRIBUTING\.md|AGENTS\.md)$/.test(path)) continue;
		if (path.startsWith("apps/extension/ui/")) {
			checks.production = true;
			continue;
		}
		const file = path.match(/^catalog\/technologies\/[^/]+\/[^/]+\/(.+)$/)?.[1];
		if (!file) return all;
		if (file === "notes.md") continue;
		if (/^icon\.(svg|png)$/.test(file)) {
			checks.production = true;
			continue;
		}
		if (file === "browser.json") {
			checks.catalog = true;
			continue;
		}
		if (
			/^(dom|resources|runtime|detection|network|css|evaluation|fixtures)\.json$/.test(file) ||
			file === "javascript/references.js"
		) {
			checks.catalog = checks.production = true;
			continue;
		}
		return all;
	}
	return checks;
}

function changes(): string[] {
	try {
		const base = execFileSync(
			"gh",
			[
				"api",
				"--method",
				"GET",
				`repos/${process.env.GITHUB_REPOSITORY}/actions/workflows/verify.yml/runs`,
				"-f",
				"event=push",
				"-f",
				"status=success",
				"-f",
				`branch=${process.env.GITHUB_REF_NAME}`,
				"-f",
				"per_page=1",
				"--jq",
				".workflow_runs[0].head_sha",
			],
			{ encoding: "utf8" },
		).trim();
		if (!/^[0-9a-f]{40}$/.test(base)) return [];
		execFileSync("git", ["merge-base", "--is-ancestor", base, "HEAD"]);
		return execFileSync("git", ["diff", "--no-renames", "--name-only", "-z", base, "HEAD"], {
			encoding: "utf8",
		})
			.split("\0")
			.filter(Boolean);
	} catch {
		console.warn("No verified ancestor available. Running all checks.");
		return [];
	}
}
if (import.meta.main) {
	const output = process.env.GITHUB_OUTPUT;
	assert(output, "GITHUB_OUTPUT is required");
	const checks = checksFor(changes());
	for (const [key, value] of Object.entries(checks))
		appendFileSync(output, key + "=" + value + "\n");
}
