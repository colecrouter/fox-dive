import { mkdirSync, writeFileSync } from "node:fs";
const [, , id, name, host] = process.argv;
if (!/^[a-z][a-z0-9-]*$/.test(id) || !name || !host || !/^[a-z0-9.-]+\.[a-z]+$/.test(host))
	throw Error('Usage: npm run detector:new -- id "Display name" scripts.example.org');
const base = "packages/detectors/" + id;
mkdirSync(base);
const save = (file, value) =>
	writeFileSync(base + "/" + file + ".json", JSON.stringify(value, null, 2) + "\n", { flag: "wx" });
save("detector", {
	id,
	name,
	category: "service",
	checks: [
		{
			key: "host" + id.replaceAll("-", ""),
			hosts: [host],
			tag: "script",
			weight: 3,
			reason: "Script from " + host + ".",
		},
	],
});
save("fixtures", {
	positive: ['<script src="https://' + host + '/sdk.js"></script>'],
	negative: ['<script src="https://' + host + '.invalid/sdk.js"></script>'],
});
console.log("Created " + base + ". Review evidence and run npm run validate.");
