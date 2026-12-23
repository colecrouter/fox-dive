import { mkdirSync, writeFileSync } from "node:fs";
import { entryDir } from "./source.mts";
const [, , id, name, host] = process.argv;
if (
	!id ||
	!/^[a-z][a-z0-9-]*$/.test(id) ||
	!name?.trim() ||
	!host ||
	!/^[a-z0-9.-]+\.[a-z]+$/.test(host)
)
	throw Error('Usage: vp run detector:new id "Display name" scripts.example.org');
const base = entryDir(id, "catalog");
mkdirSync("catalog/technologies/" + id[0], { recursive: true });
mkdirSync(base);
const save = (f: string, value: unknown) =>
	writeFileSync(base + "/" + f + ".json", JSON.stringify(value, null, 2) + "\n", { flag: "wx" });
save("technology", {
	name,
	status: "research",
	statusReason: "Replace scaffold examples with reviewed evidence and controls.",
	layers: ["integration"],
	functions: ["ui"],
});
save("resources", [
	{
		key: "host" + id.replaceAll("-", ""),
		hosts: [host],
		tag: "script",
		specificity: "distinctive",
		reason: "Script from " + host + ".",
	},
]);
save("fixtures", {
	positive: ['<script src="https://' + host + '/sdk.js"></script>'],
	negative: ['<script src="https://' + host + '.invalid/sdk.js"></script>'],
});
console.log(base + " created with a synthetic example. Independent coverage is untested.");
