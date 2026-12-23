import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import pool from "./pool.json" with { type: "json" };
import sample from "./sample.json" with { type: "json" };

export type Split = "development" | "blind";
export type Judgment = {
	labels: Record<string, boolean>;
	evidence: string;
	assets: { src: string; sha256: string; external?: boolean }[];
};

export const digest = (data: string | Uint8Array) =>
	createHash("sha256").update(data).digest("hex");
const normalize = (url: string) => url.replace(/^http:/, "https:").replace(/\/*$/, "/");

/** Reconstruct the draw without depending on current GitHub search rankings.
 * Reserve positions before checking availability. Never backfill a failed join. */
export function draw() {
	const seen = new Set<string>();
	const rows = [];
	for (const [topic, names] of Object.entries(pool)) {
		const rank = (repo: string) => digest("fox71:" + repo);
		const selected = [...names].sort((a, b) => rank(a).localeCompare(rank(b))).slice(0, 4);
		assert.equal(selected.length, 4);
		for (const [i, repo] of selected.entries()) {
			const key = topic + (i + 1);
			assert(!seen.has(repo.toLowerCase()), key);
			seen.add(repo.toLowerCase());
			rows.push({ key, repo, split: i < 2 ? "development" : "blind" });
		}
	}
	return rows;
}

/** Only return routes whose HTML matched an artifact at the deployment SHA.
 * The split argument keeps the other set of judgments out of the caller. */
export function routes(split: Split) {
	const selected = [];
	for (const [key, row] of Object.entries(sample)) {
		if (row.split !== split || !("source" in row)) continue;
		assert.equal(row.state, "success", key);
		assert.equal(normalize(row.environment), row.route, key);
		assert.equal(normalize(row.homepage), row.route, key);
		assert.match(row.route, /^https:\/\/[a-z0-9-]+\.github\.io\/(?:[\w.-]+\/)?$/i);
		assert.match(row.revision, /^[0-9a-f]{40}$/);
		assert.match(row.sha256, /^[0-9a-f]{64}$/);
		assert(["index.html", "docs/index.html"].includes(row.source));
		selected.push({ key, ...row });
	}
	return selected;
}
