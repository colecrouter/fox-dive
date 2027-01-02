import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, sep } from "node:path";
import test from "node:test";
import { brandSvg } from "../tools/catalog/brand-svg.mts";
import { checkBundledModules } from "../tools/notices.mts";
import { productVersion } from "../tools/version.mts";
import { technologies } from "@fox-dive/technologies/production";
import { ZipEntry } from "node:zlib";

const version = productVersion(".");
test("scanner assets omit the checkout path from structural detector locations", () => {
	for (const dir of ["assets", "development"]) {
		const wasm = readFileSync(join("dist", dir, "engine.wasm"));
		for (const local of ["crates/fingerprint", "catalog/technologies"])
			assert.equal(wasm.includes(join(process.cwd(), local)), false, dir + " includes " + local);
	}
});

test("release provenance identifies this product, parser, indexes and locks", () => {
	const record = JSON.parse(readFileSync("dist/provenance.json", "utf8"));
	assert.equal(record.product, version);
	for (const file of [
		"Cargo.lock",
		"package-lock.json",
		"dist/assets/catalog.bin",
		"dist/assets/engine.wasm",
		"dist/assets/signals.json",
	])
		assert.equal(
			record.assets[file],
			createHash("sha256").update(readFileSync(file)).digest("hex"),
			file,
		);
});

test("CLI reports the product version", () => {
	assert.equal(
		execFileSync(process.execPath, ["dist/cli/index.mjs", "--version"], {
			encoding: "utf8",
		}).trim(),
		"fox-dive v" + version,
	);
});

test("dist/fox-dive.zip contains the unpacked extension at its root", () => {
	const dir = "dist/extension",
		archive = "dist/fox-dive.zip",
		index = "catalog.bin";
	const files = readdirSync(dir, { recursive: true, encoding: "utf8" })
		.filter((name) => statSync(join(dir, name)).isFile())
		.map((name) => name.split(sep).join("/"));
	const entries = [...ZipEntry.read(readFileSync(archive))];
	assert.deepEqual(entries.map((entry) => entry.name).sort(), files.sort());
	assert.deepEqual(JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")), {
		...JSON.parse(readFileSync("tests/extension-manifest.json", "utf8")),
		version,
	});
	assert.ok(
		readFileSync(join(dir, "db.bin")).equals(readFileSync(join("dist/assets", index))),
		index,
	);
	assert.deepEqual(readFileSync(join(dir, "PRIVACY.txt")), readFileSync("PRIVACY.md"));
	for (const asset of ["engine.wasm", "signals.json"]) {
		assert.ok(
			readFileSync(join(dir, asset)).equals(readFileSync(join("dist/assets", asset))),
			asset,
		);
	}
	for (const entry of entries) {
		assert.ok(entry.contentSync().equals(readFileSync(join(dir, entry.name))), entry.name);
	}
});

test("brand imports compact geometry while preserving attribution and titles", () => {
	const path = '<path d="M 0,0 L 12,0 L 12,12 Z"/>';
	const notice = "<!--! Font Awesome Free 7.3.1 by @fontawesome - Icons: CC BY 4.0 -->";
	const font = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${notice}${path.replace("<path", '<path fill="currentColor"')}</svg>`;
	const colored = brandSvg(font, "234abc");
	assert.ok(colored.includes(notice));
	assert.ok(colored.includes('fill="#234abc"'));
	assert.throws(() => brandSvg(font.replace(notice, ""), "234abc"));

	const simple = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Example</title>${path}</svg>`;
	const icon = brandSvg(simple);
	assert.ok(icon.length < simple.length);
	assert.ok(icon.includes("<title>Example</title>"));
	assert.throws(() => brandSvg(simple.replace(path, "<script/>" + path)));
});

test("every product icon has a packaged credit, including shared artwork", () => {
	const credits = readFileSync("dist/extension/ICON-CREDITS.txt", "utf8");
	const credited = new Set(
		Array.from(credits.matchAll(/^([a-z0-9-]+) = [a-z0-9-]+\.svg$/gm), (m) => m[1]),
	);
	for (const [, id, suffix] of credits.matchAll(/^.+ \(([a-z0-9-]+)\.(svg|png)\)$/gm)) {
		const icon = Object.values(technologies).find((t) => t.id === id)?.icon;
		assert.equal(icon && extname(icon), "." + suffix, id);
		credited.add(id);
	}
	// Redux Toolkit explicitly shares the credited Redux mark.
	if (credits.includes("Redux and Redux Toolkit (redux.svg)")) {
		assert.deepEqual(
			readFileSync("catalog/technologies/r/redux/icon.svg"),
			readFileSync("catalog/technologies/r/redux-toolkit/icon.svg"),
		);
		credited.add("redux-toolkit");
	}
	assert.deepEqual(
		credited,
		new Set(
			Object.values(technologies)
				.filter((t) => t.icon)
				.map((t) => t.id),
		),
	);
});

test("both browser archives ship exactly the reviewed artwork and credits", () => {
	const sources = new Map<string, string>();
	for (const { id, icon } of Object.values(technologies)) {
		if (!icon) continue;
		const bytes = readFileSync(join("catalog/technologies", id[0], id, icon));
		const digest = createHash("sha256").update(bytes).digest("hex");
		// Packaging uses the first catalogue ID for identical files.
		if (!sources.has(digest)) sources.set(digest, "icons/" + id + extname(icon));
	}
	const credits = readFileSync("apps/extension/public/ICON-CREDITS.txt");
	for (const archive of ["dist/fox-dive.zip", "dist/fox-dive-firefox.zip"]) {
		const remaining = new Map(sources);
		let notices = 0;
		for (const entry of ZipEntry.read(readFileSync(archive))) {
			if (entry.name === "ICON-CREDITS.txt") {
				assert.deepEqual(entry.contentSync(), credits, archive);
				notices++;
			}
			if (!entry.name.startsWith("icons/")) continue;
			const digest = createHash("sha256").update(entry.contentSync()).digest("hex");
			assert.equal(remaining.get(digest), entry.name, archive + " " + entry.name);
			remaining.delete(digest);
		}
		assert.equal(notices, 1, archive);
		assert.deepEqual([...remaining.values()], [], archive);
	}
});

test("bundled brand artwork has local credits and no active or remote content", () => {
	const root = "dist/extension";
	const credits = readFileSync(join(root, "ICON-CREDITS.txt"), "utf8");
	assert.match(credits, /Fonticons, Inc\./);
	assert.match(credits, /CC BY 4\.0/);
	// Check every credited source, including aliases that deduplicate at packaging time.
	const notice =
		"<!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. -->";

	const [fontAwesome, simpleIcons] = credits.split("\nSimple Icons 16.41.0 ");
	assert.ok(simpleIcons?.includes("CC0 1.0"));
	for (const [, id] of fontAwesome.matchAll(/^([a-z0-9-]+) = [a-z0-9-]+\.svg$/gm)) {
		const svg = readFileSync(join("catalog/technologies", id[0], id, "icon.svg"), "utf8");
		assert.ok(svg.includes(notice), id);
	}
	for (const [, id] of simpleIcons.matchAll(/^([a-z0-9-]+) = [a-z0-9-]+\.svg$/gm)) {
		const svg = readFileSync(join("catalog/technologies", id[0], id, "icon.svg"), "utf8");
		assert.match(svg, /^<svg /, id);
	}

	// Several catalogue IDs can share one file. Inspect every shipped SVG,
	// including assets outside the Font Awesome attribution list.
	for (const file of readdirSync(join(root, "icons"))) {
		if (!file.endsWith(".svg")) continue;
		const svg = readFileSync(join(root, "icons", file), "utf8");
		assert.match(svg, /^<svg /);
		assert.doesNotMatch(
			svg,
			/<(?:script|foreignObject|image|style)\b|\bon\w+\s*=|href\s*=|url\s*\(/i,
		);
	}
});

test("release outputs retain the project license and distinguish references from bundled code", () => {
	const license = readFileSync("LICENSE", "utf8");
	assert.match(license, /Copyright \(c\) 2026 Cole Crouter/);
	assert.ok(readFileSync("dist/playground/index.html", "utf8").includes(license));
	const cli = readFileSync("dist/cli/THIRD_PARTY_NOTICES.txt", "utf8");
	assert.match(cli, /^oxc_parser@/m);
	assert.doesNotMatch(cli, /^archrules/m, "Test dependencies are not shipped");
	const { sources } = JSON.parse(readFileSync("dist/assets/provenance.json", "utf8"));
	for (const { name, version, license, resolved } of sources)
		assert.ok(cli.includes(name + "@" + version + " | " + license + " | " + resolved));
	for (const notice of [
		"The Rust Project Contributors",
		"oxc_parser@",
		"Boshen",
		"Unicode",
		"Apache License",
	])
		assert.ok(cli.includes(notice), notice);
	assert.ok(!cli.includes("Extension JavaScript"));
	for (const dir of ["dist/cli", "dist/extension"]) {
		assert.equal(readFileSync(join(dir, "LICENSE.txt"), "utf8"), license);
		if (dir === "dist/cli") continue;
		const notices = readFileSync(join(dir, "THIRD_PARTY_NOTICES.txt"), "utf8");
		assert.ok(notices.startsWith(cli));
		for (const notice of [
			"Svelte Contributors",
			"wxt@",
			"2023 Aaron",
			"Vite contributors",
			"ICON-CREDITS.txt",
		])
			assert.ok(notices.includes(notice), notice);
	}
});

test("only reviewed third-party modules can contribute JavaScript to bundles", () => {
	const rendered = { renderedLength: 1 };
	checkBundledModules(
		{
			"/app/node_modules/svelte/src/internal.js": rendered,
			"/app/node_modules/unused/index.js": { renderedLength: 0 },
		},
		true,
	);
	assert.throws(
		() => checkBundledModules({ "/app/node_modules/svelte/index.js": rendered }),
		/notice/,
	);
	assert.throws(
		() =>
			checkBundledModules(
				{ "C:\\app\\node_modules\\wxt\\node_modules\\extra\\index.js": rendered },
				true,
			),
		/notice/,
	);
});

test("only the Firefox preview ships temporary access and background cleanup", () => {
	const firefox = [...ZipEntry.read(readFileSync("dist/fox-dive-firefox.zip"))];
	const chrome = [...ZipEntry.read(readFileSync("dist/fox-dive.zip"))];
	const dir = "dist/extension-firefox";
	for (const entry of firefox)
		assert.ok(entry.contentSync().equals(readFileSync(join(dir, entry.name))), entry.name);
	const manifest = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
	assert.equal(manifest.manifest_version, 3);
	assert.equal(manifest.side_panel, undefined);
	assert.equal(manifest.version, version);
	assert.deepEqual(manifest.permissions, [
		"activeTab",
		"scripting",
		"webRequest",
		"storage",
		"alarms",
	]);
	assert.equal(manifest.host_permissions, undefined);
	assert.deepEqual(manifest.optional_host_permissions, ["http://*/*", "https://*/*"]);
	assert.deepEqual(manifest.background, { scripts: ["background.js"] });
	assert.ok(manifest.browser_specific_settings.gecko.id);
	assert.match(readFileSync(join(dir, "THIRD_PARTY_NOTICES.txt"), "utf8"), /@wxt-dev\/browser@/);
	assert.ok(firefox.some((entry) => entry.name === "background.js"));
	assert.ok(!chrome.some((entry) => entry.name === "background.js"));
	for (const entries of [chrome, firefox]) {
		const code = entries
			.filter((e) => e.name.endsWith(".js"))
			.map((e) => e.contentSync().toString())
			.join("\n");
		for (const marker of ["fox-dive-reload", "permissions.request", "fox-dive-cleanup"])
			assert.equal(code.includes(marker), entries === firefox, marker);
	}
});
