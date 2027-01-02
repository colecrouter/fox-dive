import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Crate = {
	id: string;
	name: string;
	version: string;
	manifest_path: string;
	license: string;
};
type CrateNode = { id: string; deps: { pkg: string; dep_kinds: { kind: string | null }[] }[] };
type Reference = { name: string; version: string; license: string; resolved: string };
const text = (file: string) => readFileSync(file, "utf8").trim();
const json = (file: string) => JSON.parse(text(file));

// Keep shared texts once, with every package that supplied them. Never
// deduplicate by SPDX identifier alone, which would lose copyright lines.
class Notices {
	private groups = new Map<string, Set<string>>();

	add(name: string, body: string) {
		assert(body.trim(), "Missing notice for " + name);
		const owners = this.groups.get(body) ?? new Set();
		owners.add(name);
		this.groups.set(body, owners);
	}

	print() {
		return [...this.groups]
			.map(([body, owners]) => [...owners].sort().join("\n") + "\n\n" + body)
			.join("\n\n-----\n\n");
	}
}

// These are the alternatives reviewed for this build graph. A new expression
// needs an explicit choice, especially when a second license applies as well.
function crateFiles({ name, license }: Crate, files: string[]) {
	switch (license) {
		case "MIT":
		case "MIT OR Apache-2.0":
		case "Apache-2.0 OR MIT":
		case "MIT/Apache-2.0":
		case "Apache-2.0/MIT":
		case "Unlicense OR MIT":
			return [files.find((f) => /^LICENSE[.-]MIT$/i.test(f)) ?? "LICENSE"];
		case "Unicode-3.0":
			return ["LICENSE"];
		case "(MIT OR Apache-2.0) AND Unicode-3.0":
			return ["LICENSE-MIT", "LICENSE-UNICODE"];
		case "Apache-2.0 OR BSL-1.0":
		case "Apache-2.0 OR GPL-2.0-only":
			return ["LICENSE-APACHE"];
		default:
			throw Error("Review notice files for " + name + " (" + license + ")");
	}
}

function parserNotices(target: string) {
	const notices = new Notices();
	const version = execFileSync("rustc", ["--version"], { encoding: "utf8" }).trim();
	notices.add("Rust standard library • " + version, text("licenses/rust-MIT.txt"));
	// Use the same target and features as the parser. Include build dependencies
	// conservatively, even when their code is removed by the linker. Cargo may need
	// to fetch test dependencies here, because compiling the parser skips them.
	const { packages, resolve }: { packages: Crate[]; resolve: { nodes: CrateNode[] } } = JSON.parse(
		execFileSync(
			"cargo",
			[
				"metadata",
				"--format-version=1",
				"--locked",
				"--features",
				"native",
				"--filter-platform",
				target,
			],
			{ encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
		),
	);
	// The Set grows while it is iterated. Test dependencies are never shipped.
	const shipped = new Set(packages.filter((p) => p.name === "fingerprint").map((p) => p.id));
	for (const id of shipped)
		for (const dep of resolve.nodes.find((node) => node.id === id)!.deps)
			if (dep.dep_kinds.some(({ kind }) => kind !== "dev")) shipped.add(dep.pkg);
	for (const crate of packages) {
		if (crate.name === "fingerprint" || !shipped.has(crate.id)) continue;
		const dir = dirname(crate.manifest_path);
		const name = crate.name + "@" + crate.version;
		const files = readdirSync(dir);
		if (crate.name.startsWith("oxc_") && crate.version === "0.163.0" && crate.license === "MIT") {
			notices.add(name, text("licenses/oxc-MIT.txt"));
		} else {
			for (const file of crateFiles(crate, files)) notices.add(name, text(join(dir, file)));
		}
		for (const file of files.filter((f) => /^(COPYRIGHT|COPYING|NOTICE)(\..*)?$/i.test(f)).sort())
			notices.add(name, text(join(dir, file)));
	}
	return notices.print();
}

// Inspect rendered modules, not every dependency of the build tools. Virtual
// WXT entries and Vite's modulepreload helper have no node_modules path.
export function checkBundledModules(
	modules: Record<string, { renderedLength: number }>,
	extension = false,
	firefox = false,
) {
	for (const [id, info] of Object.entries(modules)) {
		const path = id.replaceAll("\\", "/");
		if (!info.renderedLength || !path.includes("/node_modules/")) continue;
		const pkg = path.split("/node_modules/").at(-1)!;
		if (extension && /^(svelte|wxt)\//.test(pkg)) continue;
		if (firefox && pkg.startsWith("@wxt-dev/browser/")) continue;
		throw Error("Add a third-party notice for bundled module " + id);
	}
}

function extensionNotices(firefox: boolean) {
	const notices = new Notices();
	if (firefox) {
		const pkg = json("node_modules/@wxt-dev/browser/package.json");
		assert.equal(pkg.license, "MIT");
		notices.add(pkg.name + "@" + pkg.version, text("node_modules/@wxt-dev/browser/LICENSE"));
	}
	for (const pkg of ["svelte", "wxt", "vite"]) {
		const dir = "node_modules/" + pkg;
		const { name, version, license } = json(dir + "/package.json");
		const label = name + "@" + version;
		assert.equal(license, "MIT", label);
		if (pkg === "wxt") {
			assert.equal(version, "0.21.5", "Check WXT's upstream license after upgrading");
			notices.add(label, text("licenses/wxt-MIT.txt"));
		} else if (pkg === "svelte") {
			notices.add(label, text(dir + "/LICENSE.md"));
		} else {
			// Vite+ includes Vite's own notice as a nested quotation. Only the
			// modulepreload helper is emitted, not the rest of the build toolchain.
			const source = text(dir + "/LICENSE");
			const core = source.split("# Licenses of bundled dependencies")[0];
			const vite = source.split("## vite\n")[1]?.split("> # Licenses of bundled dependencies")[0];
			assert(
				core.includes("MIT License") && vite?.includes("MIT License"),
				"Review the Vite notices",
			);
			notices.add(label, core.trim());
			notices.add("Vite modulepreload helper", vite.replace(/^> ?/gm, "").trim());
		}
	}
	return notices.print();
}

export function writeNotices(assets: string, target: string) {
	const { sources }: { sources: Reference[] } = json(join(assets, "provenance.json"));
	const common = [
		"Fox Dive • Third-party notices",
		"WebAssembly parser and build dependencies",
		parserNotices(target),
		"Fingerprint reference inputs",
		"The following npm releases are reference and comparison inputs for the production catalogue. These are attribution records, not bundled npm source or an exact list of matches in either index. License labels come from package metadata.",
		sources.map((s) => [s.name + "@" + s.version, s.license, s.resolved].join(" | ")).join("\n"),
	].join("\n\n");
	writeFileSync(join(assets, "THIRD_PARTY_NOTICES.txt"), common + "\n");
	for (const firefox of [false, true])
		writeFileSync(
			join(assets, firefox ? "firefox-notices.txt" : "extension-notices.txt"),
			common +
				"\n\nExtension JavaScript\n\n" +
				extensionNotices(firefox) +
				"\n\nSee ICON-CREDITS.txt for technology artwork.\n",
		);
}
