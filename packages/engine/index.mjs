import { technologies, version } from "../technologies/index.mjs";
import { mergePage } from "./rules.mjs";
const descriptions = {
	Svelte: "Svelte effect diagnostics and reaction properties occur together.",
	RxJS: "The same observable constructor links lift, subscribe and subscription delegation.",
	Effect: "The Effect brand, variance record and iterator occur together.",
	Zustand: "State reads, writes and listener notifications share lexical bindings.",
	Toolkit: "The slice reducer and initial-state getter use the same reducer binding.",
};
export function inspect(scan, scripts, page = {}) {
	const labels = {
		rxjs: "RxJS",
		effect: "Effect",
		zustand: "Zustand",
		"@reduxjs/toolkit": "Toolkit",
		"solid-js": "Solid",
		svelte: "Svelte",
		vue: "Vue",
		jquery: "jQuery",
		react: "React",
		"react-dom": "React DOM",
		"@angular/core": "Angular",
		"@tanstack/query-core": "Query",
		mobx: "MobX",
	};
	const packageIds = new Map(Object.entries(labels).map(([id, label]) => [label, id]));
	const records = new Map();
	function record(name) {
		if (!records.has(name))
			records.set(name, {
				name,
				base: new Set(),
				expanded: new Set(),
				files: new Set(),
				shape: false,
			});
		return records.get(name);
	}
	let hint = false;
	for (const [i, item] of scripts.entries()) {
		if (item.error) continue;
		const votes = [];
		let result;
		try {
			result = scan([item.code], (...v) => votes.push(v));
		} catch (e) {
			if (e.message !== "Oxc diagnostic") throw e;
			item.error = "JavaScript parse error";
			continue;
		}
		for (const [name, hash, mask] of votes) {
			const r = record(labels[name] ?? name);
			if (mask & 1) r.base.add(hash);
			if (mask & 2) r.expanded.add(hash);
			r.files.add(i);
		}
		if (result.svelteEffects) {
			const r = record("Svelte");
			r.shape = true;
			r.files.add(i);
		}
		for (const name of result.shapes) {
			const r = record(labels[name] ?? name);
			r.shape = true;
			r.files.add(i);
		}
		// Require the wrapper in a chunk with signals evidence.
		if (result.memoHint && result.signalCount >= 8) hint = true;
	}
	const findings = [];
	for (const r of records.values()) {
		const runtime = r.name === "@solidjs/signals";
		const exact = runtime ? r.base.size >= 8 : r.base.size >= 2 || r.expanded.size >= 8;
		if (!exact && !r.shape) continue;
		const why = [];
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
		if (r.shape) why.push(descriptions[r.name]);
		findings.push({
			name: r.name,
			level: runtime ? "Runtime only" : exact ? "Confirmed match" : "Probable",
			why,
			files: [...r.files],
		});
	}
	if (hint && !findings.some((x) => x.name === "Solid"))
		findings.push({
			name: "Solid",
			level: "Probable",
			why: [
				"The signals runtime and a memo forwarding wrapper occur in the same script. Other libraries can produce this pattern.",
			],
			files: [...record("@solidjs/signals").files],
		});
	for (const hit of findings.filter((f) => f.name.startsWith("runtime:"))) {
		hit.name = hit.name.slice(8);
		hit.level = "Runtime only";
		hit.why.push("This identifies an underlying dependency. Multiple packages can ship it.");
	}
	for (const hit of findings.filter((f) => f.name.startsWith("family:"))) {
		hit.name = hit.name.slice(7) + " family";
		hit.level = "Family only";
		hit.why.push("Related distributions share this code. The exact package is unresolved.");
	}
	for (const finding of findings) finding.kind = "technology";
	mergePage(findings, page);
	for (const f of findings) {
		const meta = technologies[f.name];
		f.id =
			meta?.id ??
			(f.level === "Family only"
				? "family:" + f.name.slice(0, -7)
				: "npm:" + (packageIds.get(f.name) ?? f.name));
		f.category = meta?.category ?? "library";
		f.catalogVersion = version;
	}
	return findings.sort((a, b) => a.level.localeCompare(b.level) || a.name.localeCompare(b.name));
}
