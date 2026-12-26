// Optional, offline catalogue maintenance. Inspect a local brand icon
// distribution first. A matching name alone never selects a brand for a product.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { technologies } from "../../packages/technologies/dist/production.mjs";
import { brandSvg, fontAwesome, simpleIcons } from "./brand-svg.mts";

const [root, id, slug, color] = process.argv.slice(2);
assert(root, "Usage: node tools/catalog/brand.mts PACKAGE_DIR [ID BRAND [RRGGBB]]");

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const simple = pkg.name === "simple-icons";
const version = simple ? simpleIcons : fontAwesome;
assert(
	(simple || pkg.name === "@fortawesome/fontawesome-free") && pkg.version === version,
	"Use simple-icons@" + simpleIcons + " or @fortawesome/fontawesome-free@" + fontAwesome,
);
const brands = join(root, simple ? "icons" : "svgs/brands");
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
		/^[a-z0-9-]+$/.test(slug ?? "") &&
			(simple ? color === undefined : /^[0-9a-f]{6}$/i.test(color ?? "")),
		simple ? "Expected brand slug only" : "Expected brand slug and six hex digits",
	);
	const dir = join("catalog/technologies", id[0], id);
	const file = join(dir, "technology.json");
	const metadata = JSON.parse(readFileSync(file, "utf8"));
	const asset = join(dir, "icon.svg");
	assert(!metadata.icon && !existsSync(asset), "Review existing artwork before replacing it");
	const creditsFile = "apps/extension/public/ICON-CREDITS.txt";
	const credits = readFileSync(creditsFile, "utf8");
	const heading = simple
		? "Simple Icons paths optimized with SVGO.\n"
		: "Attribution comments preserved. Paths optimized with SVGO and recolored for the light popup.\n\n";
	assert(
		credits.includes(heading) &&
			credits.includes((simple ? "Simple Icons " : "Font Awesome Free ") + version) &&
			!credits.split("\n").some((line) => line.startsWith(id + " = ")),
	);
	const original = readFileSync(join(brands, slug + ".svg"), "utf8");
	const source = simple
		? `https://github.com/simple-icons/simple-icons/blob/${version}/icons/${slug}.svg`
		: `https://github.com/FortAwesome/Font-Awesome/blob/${version}/svgs/brands/${slug}.svg`;
	const attribution = simple
		? `[Simple Icons ${version}](${source}), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.`
		: `[Font Awesome Free ${version}](${source}), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.`;
	writeFileSync(asset, brandSvg(original, color));
	writeFileSync(file, JSON.stringify({ ...metadata, icon: "icon.svg" }, null, 2) + "\n");
	writeFileSync(creditsFile, credits.replace(heading, heading + id + " = " + slug + ".svg\n"));
	const notes = join(dir, "notes.md");
	const previous = existsSync(notes) ? readFileSync(notes, "utf8").trimEnd() + "\n\n" : "";
	writeFileSync(notes, previous + `## Popup icon\n\n${attribution}\n`);
}
