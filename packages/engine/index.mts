import type { Evidence, Finding } from "./types.mts";
import { technologies, version } from "@fox-dive/technologies";
import { mergePage } from "./rules.mts";
import { packageName } from "./packages.mts";
export { addPackageObservations } from "./packages.mts";
/** Combine script votes and page signals. Parse errors are attached to the original script entries so file indexes remain stable. A page-only call may omit the scanner. */
export function inspect(
	scan: Awaited<ReturnType<typeof import("../parser/index.mts").engine>> | undefined | null,
	scripts: { code?: string; error?: string }[],
	page: Record<string, unknown> = {},
) {
	const records = new Map<
		string,
		{
			name: string;
			base: Set<number | string>;
			expanded: Set<string>;
			files: Set<number>;
			shape: boolean;
		}
	>();
	function record(name: string) {
		if (!records.has(name))
			records.set(name, {
				name,
				base: new Set(),
				expanded: new Set(),
				files: new Set(),
				shape: false,
			});
		return records.get(name)!;
	}
	let hint = false;
	for (const [i, item] of scripts.entries()) {
		if (item.error) continue;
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
		for (const [name, hash, mask, vote] of votes) {
			const r = record(packageName(name) ?? name);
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
	const findings: (Evidence & Partial<Finding>)[] = [];
	for (const r of records.values()) {
		const runtime = r.name === "@solidjs/signals";
		const exact = runtime ? r.base.size >= 8 : r.base.size >= 2 || r.expanded.size >= 8;
		if (!exact && !r.shape) continue;
		const why = [];
		const sourcePackage = technologies[r.name]?.package;
		if (sourcePackage && sourcePackage !== r.name && (r.base.size || r.expanded.size))
			why.push("Reference package: " + sourcePackage + ".");
		if (r.base.size)
			why.push(
				r.base.size +
					" distinct " +
					(runtime ? "runtime" : "base") +
					" fingerprints (threshold " +
					(runtime ? 8 : 2) +
					").",
			);
		if (r.expanded.size)
			why.push(r.expanded.size + " expanded fingerprints (threshold 8, may overlap base).");
		if (r.shape)
			why.push(technologies[r.name]?.structuralReason ?? "Structural JavaScript signature.");
		findings.push({
			name: r.name,
			signals: [
				...(r.base.size || r.expanded.size
					? [{ key: "fingerprint", channels: ["javascript"] }]
					: []),
				...(r.shape ? [{ key: "structural", channels: ["javascript"] }] : []),
			],
			level: exact ? "Confirmed match" : "Probable",
			why,
			files: [...r.files],
		});
	}
	if (hint && !findings.some((x) => x.name === "Solid"))
		findings.push({
			name: "Solid",
			signals: [{ key: "structural", channels: ["javascript"] }],
			level: "Probable",
			why: [
				"The signals runtime and a memo forwarding wrapper occur in the same script. Other libraries can produce this pattern.",
			],
			files: [...record("@solidjs/signals").files],
		});
	for (const hit of findings.filter(
		(f) => f.name === "@solidjs/signals" || f.name.startsWith("runtime:"),
	)) {
		hit.name = hit.name.replace(/^runtime:/, "");
		hit.matchLevel = hit.level;
		hit.level = "Runtime only";
		hit.why.push("This identifies an underlying dependency. Multiple packages can ship it.");
	}
	for (const hit of findings.filter((f) => f.name.startsWith("family:"))) {
		hit.name = hit.name.slice(7) + " family";
		hit.matchLevel = hit.level;
		hit.level = "Family only";
		hit.why.push("Related distributions share this code. The exact package is unresolved.");
	}
	for (const finding of findings) finding.kind = "technology";
	mergePage(findings, page);
	for (const f of findings) {
		const meta = technologies[f.name];
		f.id =
			meta?.id ?? (f.level === "Family only" ? "family:" + f.name.slice(0, -7) : "npm:" + f.name);
		f.layers = meta?.layers ?? [];
		f.functions = meta?.functions ?? [];
		f.relationships = meta?.relationships ?? {};
		f.signals ??= [];
		for (const key of f.pageKeys ?? [])
			f.signals.push({ key, channels: meta?.observability.page[key] ?? [] });
		delete f.pageKeys;
		f.catalogVersion = version;
	}
	return (findings as Finding[]).sort(
		(a, b) => a.level.localeCompare(b.level) || a.name.localeCompare(b.name),
	);
}

export { products } from "./products.mts";
