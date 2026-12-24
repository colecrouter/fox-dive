import { loadCatalog, entryDir } from "./source.mts";
import { channelsFor } from "./taxonomy.mts";
import { existsSync, readFileSync } from "node:fs";
const { entries } = loadCatalog();
const byStatus = Object.groupBy(entries, (d) => d.status!);
console.log("# Detector research backlog\n");
console.log(
	"Generated with `vp exec node tools/catalog/backlog.mts`. See [review criteria](lifecycle.md).\n",
);
for (const status of ["supported", "experimental", "research", "retired"]) {
	const group = byStatus[status] ?? [];
	console.log("## " + status + " (" + group.length + ")" + (group.length ? "\n" : ""));
	if (status === "supported") continue;
	for (const d of group) {
		const channels = [...new Set([...d.checks.flatMap(channelsFor), ...(d.javascript ?? [])])];
		const file = entryDir(d.id) + "/research.json";
		const notes: Record<string, { status: string; reason?: string }> = existsSync(file)
			? JSON.parse(readFileSync(file, "utf8"))
			: {};
		console.log("### [" + d.id + "](../catalog/technologies/" + d.id[0] + "/" + d.id + "/)\n");
		console.log("Evidence — " + channels.join(", ") + ". " + d.statusReason + "\n");
		for (const [channel, note] of Object.entries(notes))
			if (["unavailable", "untested"].includes(note.status))
				console.log("- " + channel + " — " + note.reason + "\n");
	}
}
