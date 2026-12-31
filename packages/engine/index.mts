import type { Qualification } from "./decision.mts";
import { compare, technology } from "./decision.mts";
export type { Evidence, Finding } from "./types.mts";
export type { Qualification } from "./decision.mts";
import type { Evidence, Finding } from "./types.mts";
import { technologies, version } from "@fox-dive/technologies";
import { mergePage } from "./rules.mts";
import { packageName } from "./packages.mts";

export { addPackageObservations } from "./packages.mts";

/** Combine script votes and page signals. Parse errors are attached to the original script entries so file indexes remain stable. A page-only call may omit the scanner. */
export function inspect(
	scan: Awaited<ReturnType<typeof import("@fox-dive/parser").engine>> | undefined | null,
	scripts: { code?: string; error?: string }[],
	page: Record<string, unknown> = {},
	qualifications?: Qualification[],
) {
	const records = new Map<
		string,
		{
			name: string;
			base: Set<number | string>;
			expanded: Set<string>;
			files: Set<number>;
			shape: boolean;
			votes?: Qualification["votes"];
		}
	>();

	// Chunks from one page contribute to the same package. Sets keep a repeated
	// function from counting again when another chunk includes it.
	function record(name: string) {
		if (!records.has(name))
			records.set(name, {
				name,
				base: new Set(),
				expanded: new Set(),
				files: new Set(),
				shape: false,
				votes: qualifications ? [] : undefined,
			});
		return records.get(name)!;
	}

	let hint = false;
	for (const [i, item] of scripts.entries()) {
		if (item.error) continue;

		// Buffer votes until parsing succeeds. A rejected script must contribute none.
		const votes: [string, string, number, number?][] = [];
		let result;
		try {
			if (!scan || item.code === undefined) throw Error("Expected a scanner and script source");
			result = scan([item.code], (...v) => votes.push(v));
		} catch (e) {
			if (!(e instanceof Error) || e.message !== "Oxc diagnostic") throw e;
			item.error = "JavaScript parse error";
			continue;
		}

		// Base fingerprints can share a source-function ID. Expanded fingerprints
		// still vote by hash, and the same hash may belong to both sets.
		for (const [name, hash, mask, vote] of votes) {
			const r = record(packageName(name) ?? name);
			r.votes?.push({
				file: i,
				base: mask & 1 ? (vote ?? hash) : undefined,
				expanded: mask & 2 ? hash : undefined,
			});
			if (mask & 1) r.base.add(vote ?? hash);
			if (mask & 2) r.expanded.add(hash);
			r.files.add(i);
		}

		if (result.svelteEffects) {
			const r = record("Svelte");
			r.shape = true;
			r.files.add(i);
		}

		for (const name of result.shapes) {
			const r = record(packageName(name) ?? name);
			r.shape = true;
			r.files.add(i);
		}

		// Require the wrapper in a chunk with signals evidence.
		if (result.memoHint && result.signalCount >= 8) hint = true;
	}

	// Apply thresholds after the last chunk. Structural matches can also stand alone.
	const findings: Evidence[] = [];
	for (const r of records.values()) {
		const runtime = r.name === "@solidjs/signals";
		const base = { required: runtime ? 8 : 2, matched: r.base.size };
		const expanded = runtime ? null : { required: 8, matched: r.expanded.size };
		const exact =
			base.matched >= base.required || (expanded !== null && expanded.matched >= expanded.required);
		if (r.votes)
			qualifications?.push({
				name: r.name,
				base,
				expanded,
				votes: r.votes,
				qualified: exact,
				structural: r.shape,
			});
		if (!exact && !r.shape) continue;

		const observations: Evidence["observations"] = [];
		const source = technologies[r.name]?.package;
		if (r.base.size || r.expanded.size)
			observations.push({
				type: "fingerprint",
				reference: source !== r.name ? source : undefined,
				runtime,
				base,
				expanded,
				qualified: exact,
			});
		if (r.shape)
			observations.push({
				type: "structural",
				reason: technologies[r.name]?.structuralReason ?? "Structural JavaScript signature.",
			});
		const confidence = exact && !technologies[r.name]?.fingerprintLevel ? "confirmed" : "probable";
		const scope =
			runtime || r.name.startsWith("runtime:")
				? "runtime"
				: r.name.startsWith("family:")
					? "family"
					: "technology";
		if (scope !== "technology") observations.push({ type: "shared", scope });
		findings.push({
			name: scope === "family" ? r.name.slice(7) + " family" : r.name.replace(/^runtime:/, ""),
			signals: [
				...(r.base.size || r.expanded.size
					? [{ key: "fingerprint", channels: ["javascript"] }]
					: []),
				...(r.shape ? [{ key: "structural", channels: ["javascript"] }] : []),
			],
			decision: { scope, confidence, disposition: "reported" },
			observations,
			files: [...r.files],
		});
	}

	if (hint && !findings.some((x) => x.name === "Solid"))
		findings.push({
			name: "Solid",
			signals: [{ key: "structural", channels: ["javascript"] }],
			decision: technology("probable"),
			observations: [
				{
					type: "structural",
					reason:
						"The signals runtime and a memo forwarding wrapper occur in the same script. Other libraries can produce this pattern.",
				},
			],
			files: [...record("@solidjs/signals").files],
		});

	mergePage(findings, page);

	return findings
		.map(({ pageKeys, signals = [], ...f }): Finding => {
			const meta = technologies[f.name];
			for (const key of pageKeys ?? [])
				signals.push({ key, channels: meta?.observability.page[key] ?? [] });
			return {
				...f,
				signals,
				id:
					meta?.id ??
					(f.decision.scope === "family" ? "family:" + f.name.slice(0, -7) : "npm:" + f.name),
				layers: meta?.layers ?? [],
				functions: meta?.functions ?? [],
				relationships: meta?.relationships ?? {},
				catalogVersion: version,
			};
		})
		.sort(compare);
}

export { products } from "./products.mts";
