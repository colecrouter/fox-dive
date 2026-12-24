// Optional, offline catalogue maintenance. Inspect a local Font Awesome Free
// distribution first. A matching name alone never selects a brand for a product.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { technologies } from "../../packages/technologies/dist/production.mjs";

const [root, id, slug, color] = process.argv.slice(2);
assert(root, "Usage: node tools/catalog/brand.mts PACKAGE_DIR [ID BRAND RRGGBB]");
const version = "7.3.1";
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
assert(
	pkg.name === "@fortawesome/fontawesome-free" && pkg.version === version,
	"Use @fortawesome/fontawesome-free@" + version,
);
const brands = join(root, "svgs/brands");
const entries = Object.values<{ id: string; icon?: string }>(technologies);
if (!id) {
	const files = new Set(readdirSync(brands));
	for (const entry of entries) {
		if (!entry.icon && files.has(entry.id + ".svg")) console.log(entry.id);
	}
} else {
	assert(
		entries.some((entry) => entry.id === id),
		"Unknown production entry",
	);
	assert(
		/^[a-z0-9-]+$/.test(slug ?? "") && /^[0-9a-f]{6}$/i.test(color ?? ""),
		"Expected brand slug and six hex digits",
	);
	const dir = join("catalog/technologies", id[0], id);
	const file = join(dir, "technology.json");
	const metadata = JSON.parse(readFileSync(file, "utf8"));
	const asset = join(dir, "icon.svg");
	assert(!metadata.icon && !existsSync(asset), "Review existing artwork before replacing it");
	const creditsFile = "apps/extension/public/ICON-CREDITS.txt";
	const credits = readFileSync(creditsFile, "utf8");
	const heading =
		"Original SVG paths and attribution comments preserved. Recolored for the light popup.\n\n";
	assert(
		credits.includes(heading) &&
			credits.includes("Font Awesome Free " + version) &&
			!credits.split("\n").some((line) => line.startsWith(id + " = ")),
	);

	// Validate the entire SVG before changing only the path fill. Keep the upstream notice intact.
	const original = readFileSync(join(brands, slug + ".svg"), "utf8").trim();
	const match =
		/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 \d+ \d+"><!--! Font Awesome Free [^<>]*--><path fill="currentColor" d="[MmLlHhVvCcSsQqTtAaZz0-9., +-]+"\/><\/svg>$/.exec(
			original,
		);
	assert(
		match &&
			original.includes("<!--! Font Awesome Free " + version + " by @fontawesome ") &&
			original.includes("Icons: CC BY 4.0"),
		"Review unsupported artwork manually",
	);
	const source =
		"https://github.com/FortAwesome/Font-Awesome/blob/" + version + "/svgs/brands/" + slug + ".svg";
	writeFileSync(
		asset,
		original.replace('<path fill="currentColor"', `<path fill="#${color}"`) + "\n",
	);
	writeFileSync(file, JSON.stringify({ ...metadata, icon: "icon.svg" }, null, 2) + "\n");
	writeFileSync(creditsFile, credits.replace(heading, heading + id + " = " + slug + ".svg\n"));
	const notes = join(dir, "notes.md");
	const previous = existsSync(notes) ? readFileSync(notes, "utf8").trimEnd() + "\n\n" : "";
	writeFileSync(
		notes,
		previous +
			`## Popup icon\n\n[Font Awesome Free ${version}](${source}), © 2026 Fonticons, Inc. Recolored for the light popup. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.\n`,
	);
}
