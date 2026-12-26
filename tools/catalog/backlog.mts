import { loadCatalog, entryDir } from "./source.mts";
import { channelsFor } from "./taxonomy.mts";
import { existsSync, readFileSync } from "node:fs";

const statuses = ["supported", "experimental", "research", "retired"] as const;

export function readBacklog() {
	const { entries } = loadCatalog();
	const byStatus = Object.groupBy(entries, (entry) => entry.status!);
	return statuses.map((status) => {
		const group = byStatus[status] ?? [];
		const candidates =
			status === "supported"
				? []
				: group.map((entry) => {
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
						return { id, name, statusReason, channels, gaps };
					});
		return { status, count: group.length, candidates };
	});
}

if (import.meta.main) {
	console.log("# Detector research backlog\n");
	console.log(
		"Generated with `vp exec node tools/catalog/backlog.mts`. See [review criteria](lifecycle.md).\n",
	);
	for (const { status, count, candidates } of readBacklog()) {
		console.log("## " + status + " (" + count + ")" + (count ? "\n" : ""));
		for (const { id, statusReason, channels, gaps } of candidates) {
			console.log("### [" + id + "](../catalog/technologies/" + id[0] + "/" + id + "/)\n");
			console.log("Evidence — " + channels.join(", ") + ". " + statusReason + "\n");
			for (const [channel, note] of gaps) console.log("- " + channel + " — " + note.reason + "\n");
		}
	}
}
