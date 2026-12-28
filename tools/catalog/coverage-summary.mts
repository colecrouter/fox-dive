import { readFileSync } from "node:fs";
import type { coverageReport, checkCoverage } from "../evaluation/coverage.mts";

function checkSummary(groups: ReturnType<typeof coverageReport>["groups"]) {
	const rows: string[] = [];
	let missing = 0;
	let alternatives = 0;
	for (const { id, checks, runtimeWithBundle } of groups) {
		if (!checks) return ["This report has no per-check measurements."];
		const absent: string[] = [];
		const partial: string[] = [];
		const unbundled: string[] = [];
		for (const { key, sources } of checks) {
			if (!sources.some((s) => s.positive)) {
				absent.push(key);
				continue;
			}
			for (const source of sources) {
				if (!source.positive) partial.push(key + " (" + source.channel + ")");
				else if (runtimeWithBundle && source.channel === "runtime" && !source.withBundle)
					unbundled.push(key);
			}
		}
		missing += absent.length;
		alternatives += partial.length;
		if (absent.length || partial.length || unbundled.length)
			rows.push(
				"| " + [id, absent.join(", "), partial.join(", "), unbundled.join(", ")].join(" | ") + " |",
			);
	}
	if (!rows.length) return [];
	return [
		"<details><summary>Page checks with no positive activation — " +
			missing +
			". Alternative sources with no activation — " +
			alternatives +
			".</summary>",
		"",
		"The last column highlights runtime keys seen only without a bundle when a different key on the same entry had one.",
		"",
		"| Entry | Never activated on a positive | Missing source for an active key | Unbundled runtime only |",
		"| --- | --- | --- | --- |",
		...rows,
		"",
		"</details>",
	];
}

/** Keep sample gaps on the check summary even when every known miss has a
 * disposition. Never publish raw markup, body text or captured runtime values. */
export function coverageSummary(report: {
	coverage: ReturnType<typeof coverageReport>;
	audit: ReturnType<typeof checkCoverage>;
}) {
	const {
		coverage: { groups, gaps },
		audit,
	} = report;
	const gap = (label: string, ids: string[]) =>
		"- " + label + " — " + ids.length + (ids.length ? " (" + ids.join(", ") + ")" : "");
	const entries = (n: number) => n + (n === 1 ? " entry" : " entries");
	const unobserved = groups.filter((g) => g.unobserved.length);
	const targetMisses = groups.flatMap((g) => g.missing);
	const missing = groups.filter((g) => g.missing.length);
	return [
		"## Detector development coverage",
		"",
		entries(groups.length) +
			" measured. Missed positive cases — " +
			targetMisses.length +
			" across " +
			entries(missing.length) +
			". Entries with an unobserved channel — " +
			unobserved.length +
			". Audit errors — " +
			audit.errors.length +
			".",
		"",
		gap("No positive hit", gaps.noHits),
		gap("Control hits", gaps.controlHits),
		gap("No positive JavaScript replay", gaps.noJavaScriptReplay),
		gap("No JavaScript controls", gaps.noJavaScriptControls),
		gap("No strong JavaScript hit after replay", gaps.unmatchedJavaScript),
		gap("No runtime activation", gaps.noRuntimeActivation),
		gap(
			"Channels that fired without contributing to a target finding",
			groups.flatMap((g) => g.activationOnly.map((channel) => g.id + " / " + channel)),
		),
		gap("Runtime activated only without a bundled application", gaps.runtimeWithoutBundle),
		"- " +
			entries(gaps.renderedWithoutBundle.length) +
			" had browser positives but no bundled application on those positives.",
		"",
		...checkSummary(groups),
		"",
		"Development results include simulations. A bundle can contain a host or dependency. Confirm the target and its independent controls before accepting coverage. See the development gap register for diagnoses and next experiments.",
		"",
	].join("\n");
}
if (import.meta.main)
	process.stdout.write(coverageSummary(JSON.parse(readFileSync(process.argv[2], "utf8"))));
