import { loadCatalog, entryDir } from "./source.mts";
import { channelsFor } from "./taxonomy.mts";
import { existsSync, readFileSync } from "node:fs";
import { developmentGaps } from "../evaluation/coverage.mts";

const statuses = ["supported", "experimental", "research", "retired"] as const;

export function readBacklog() {
	const { entries } = loadCatalog();
	const byStatus = Object.groupBy(entries, (entry) => entry.status!);
	return statuses.map((status) => {
		const group = byStatus[status] ?? [];
		const candidates = group
			.map((entry) => {
				const { id, name, statusReason } = entry;
				const channels = [
					...new Set([...entry.checks.flatMap(channelsFor), ...(entry.javascript ?? [])]),
				];
				const file = entryDir(id) + "/research.json";
				const notes: Record<string, { status: string; reason?: string }> = existsSync(file)
					? JSON.parse(readFileSync(file, "utf8"))
					: {};
				const gaps = Object.entries(notes).filter(([, note]) =>
					["unavailable", "untested"].includes(note.status),
				);
				return { id, name, statusReason, channels, gaps, missing: !Object.keys(notes).length };
			})
			.filter(({ missing, gaps }) => status !== "supported" || missing || gaps.length);
		return { status, count: group.length, candidates };
	});
}

const link = (id: string) => "[" + id + "](../catalog/technologies/" + id[0] + "/" + id + "/)";

export function backlogMarkdown() {
	const file = "tools/evaluation/fixtures/development/gaps.json";
	const open = developmentGaps(JSON.parse(readFileSync(file, "utf8")));
	const cell = (value: string) => value.replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
	const lines = [
		"# Detector research backlog",
		"",
		"Generated with `vp exec node tools/catalog/backlog.mts`. See [review criteria](lifecycle.md).",
		"",
		"Start with the [independent findings](research/detector-audit-resolution.md#open-questions) and measured misses below. A supported entry can still need work on a specific distribution. The catalog coordinator reconciles the remaining research records before assigning new work.",
		"",
		"## Open development cases",
		"",
		"The [development replay](evaluation.md#catalog-wide-development-check) checks these [dispositions](../" +
			file +
			") against the current catalog. Each heading suggests who should run the next experiment. For independent audits, record the actual worker in the [batch handoff](research/contribution-trial.md#batch-handoffs). A channel can remain inactive even when every combined decision passes.",
		"",
	];
	const byOwner = Object.groupBy(open, (item) => item.owner);
	for (const owner of Object.keys(byOwner).sort()) {
		lines.push(
			"### " + cell(owner),
			"",
			"| Entry | Misses | Inactive channels | Diagnosis | Next experiment |",
			"| --- | ---: | --- | --- | --- |",
			...byOwner[owner]!.map(
				({ id, cases, inactive, diagnosis, next }) =>
					"| " +
					[link(id), cases.length, inactive.join(", ") || "—", cell(diagnosis), cell(next)].join(
						" | ",
					) +
					" |",
			),
			"",
		);
	}
	for (const { status, count, candidates } of readBacklog()) {
		lines.push("## " + status + " (" + count + ")", "");
		if (status === "supported") {
			const recorded = candidates.filter((c) => !c.missing);
			const missing = candidates.filter((c) => c.missing);
			lines.push(
				"### Recorded gaps (" + recorded.length + ")",
				"",
				"Follow the entry link for the reason and the distribution that still needs investigation.",
				"",
				"| Entry | Untested | Unavailable |",
				"| --- | --- | --- |",
			);
			for (const { id, gaps } of recorded) {
				const byStatus = (value: string) =>
					gaps
						.filter(([, note]) => note.status === value)
						.map(([channel]) => channel)
						.join(", ") || "—";
				lines.push(
					"| " + link(id) + " | " + byStatus("untested") + " | " + byStatus("unavailable") + " |",
				);
			}
			lines.push(
				"",
				"### No research record (" + missing.length + ")",
				"",
				"Check existing tests, notes and independent reports before assigning new research.",
				"",
			);
			for (const [letter, entries] of Object.entries(Object.groupBy(missing, (c) => c.id[0])))
				lines.push(
					"- **" + letter.toUpperCase() + "** " + entries!.map(({ id }) => link(id)).join(", "),
				);
			lines.push("");
			continue;
		}
		for (const { id, statusReason, channels, gaps, missing } of candidates) {
			lines.push(
				"### " + link(id),
				"",
				"Evidence — " + channels.join(", ") + ". " + statusReason,
				"",
			);
			if (missing) lines.push("- No research record.", "");
			for (const [channel, note] of gaps) lines.push("- " + channel + " — " + note.reason, "");
		}
	}
	return lines.join("\n").trimEnd() + "\n";
}

if (import.meta.main) process.stdout.write(backlogMarkdown());
