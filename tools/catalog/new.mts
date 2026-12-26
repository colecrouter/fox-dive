import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { entryDir } from "./source.mts";

export function createEntry(
	id: string,
	name: string,
	host: string,
	draft?: string,
	prefix?: string,
) {
	if (
		!/^[a-z][a-z0-9-]*$/.test(id) ||
		!name.trim() ||
		!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]+$/.test(host)
	)
		throw Error(
			"Use a lowercase catalog ID, a display name, and a script host such as scripts.example.org.",
		);

	// Generate literal URLs that will survive HTML and URL parsing unchanged.
	// More complex patterns (including version placeholders) belong in resources.json.
	if (
		prefix !== undefined &&
		(!/^\/[a-zA-Z0-9._~/-]+$/.test(prefix) ||
			prefix.includes("//") ||
			new URL(prefix, "https://" + host).pathname !== prefix)
	)
		throw Error("Use a literal pathname prefix such as /widget/ without a query or fragment.");
	const base = draft === undefined ? entryDir(id, "catalog") : resolve(draft);
	if (draft === "" || basename(base) !== id) throw Error("The draft directory must end in " + id);

	// Create the leaf exclusively so a second run cannot overwrite a contributor's work.
	mkdirSync(dirname(base), { recursive: true });
	mkdirSync(base);
	const save = (file: string, value: unknown) =>
		writeFileSync(join(base, file + ".json"), JSON.stringify(value, null, 2) + "\n", {
			flag: "wx",
		});
	save("technology", {
		name,
		status: "research",
		statusReason: "Replace scaffold examples with reviewed evidence and controls.",
		layers: ["integration"],
		functions: ["ui"],
	});
	const path = prefix ?? "/";
	const url = "https://" + host + path;
	save("resources", [
		{
			key: "host" + id.replaceAll("-", ""),
			hosts: [host],
			tag: "script",
			initiator: "script",
			prefix,
			specificity: "distinctive",
			reason: "Script from " + host + (prefix ?? "") + ".",
		},
	]);
	const script = (src: string) => '<script src="' + src + '"></script>';
	save("fixtures", {
		positive: [script(url + "sdk.js"), script(url + "v2/client.js")],
		negative: [
			script("https://" + host + ".invalid" + path + "sdk.js"),
			script("https://" + host + ".invalid/app.js?next=" + url + "sdk.js"),
			...(prefix ? [script("https://" + host + "/?next=" + prefix + "sdk.js")] : []),
		],
	});
	// A removed script can leave a timing entry. The same URL as an image is a control.
	save(
		"evaluation",
		["script", "img"].map((initiatorType) => ({
			pattern: initiatorType === "script" ? "removed script" : "image request",
			source: "Synthetic starter example",
			expected: initiatorType === "script",
			html: "",
			requests: [{ name: url + "lazy.js", initiatorType }],
		})),
	);
	writeFileSync(
		join(base, "notes.md"),
		`# ${name}

Research draft. Replace the synthetic examples before review.

- Sources, observed releases and distribution variants
- Signals checked, lookalikes and rejected weak evidence
- Baseline revision, start time, fixed cases and changes
- Unavailable channels, misses and independent validation gaps
- Artwork and attribution review (record the source or explain the fallback)
`,
		{ flag: "wx" },
	);
	console.log(base + " created with synthetic examples. Independent coverage is untested.");
	if (!prefix)
		console.warn(
			"Every script on this host qualifies. For a shared CDN, constrain the path and test a sibling product.",
		);
	const target = draft === undefined ? id : "'" + base.replaceAll("'", "'\\''") + "'";
	console.log("vp run catalog inspect " + target);
	console.log("vp run catalog evaluate " + id + (draft === undefined ? "" : " --draft " + target));
}

if (import.meta.main) {
	const { runCatalog } = await import("./cli.mts");
	runCatalog(["new", ...process.argv.slice(2)]);
}
