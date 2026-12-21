// Extract the innermost dependency only. Never follow paths or section URLs.
function dependency(source, root) {
	if (!source || source.length > 8192 || /^data:/i.test(source)) return;
	const path = source.replaceAll("\\", "/").split(/[?#]/, 1)[0];
	const absolute = /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(path);
	const parts = path.split("/");
	const at = parts.lastIndexOf("node_modules");
	if (at < 0 && (absolute || !root)) return;
	const tail = (at < 0 ? root.concat(parts) : parts.slice(at + 1)).filter((s) => s !== ".");
	if (tail.some((s) => !s || s === ".." || s.includes("%"))) return;
	const count = tail[0]?.startsWith("@") ? 2 : 1;
	if (tail.length <= count) return;
	return tail.slice(0, count).join("/");
}

export function sourceMapPackages(text) {
	let map;
	try {
		map = JSON.parse(text);
	} catch {
		throw Error("Invalid source map JSON");
	}
	const packages = new Set();
	function visit(value, depth) {
		if (depth > 8 || value?.version !== 3) throw Error("Expected a version 3 source map");
		if (Array.isArray(value.sections)) {
			for (const section of value.sections) {
				if (!section?.map) throw Error("Only embedded source map sections are supported");
				visit(section.map, depth + 1);
			}
			return;
		}
		if (
			!Array.isArray(value.sources) ||
			typeof value.mappings !== "string" ||
			(value.sourceRoot != null && typeof value.sourceRoot !== "string")
		)
			throw Error("Invalid source map structure");
		const root = (value.sourceRoot ?? "").replaceAll("\\", "/");
		if (root.length > 8192 || /[?#]/.test(root) || /^data:/i.test(root)) return;
		const segments = root.split("/").filter(Boolean);
		const at = segments.lastIndexOf("node_modules");
		const rootPackage = at < 0 ? null : segments.slice(at + 1);
		for (const source of value.sources) {
			if (source === null) continue;
			if (typeof source !== "string") throw Error("Invalid source map entry");
			const pkg = dependency(source, rootPackage);
			if (pkg) packages.add(pkg);
		}
	}
	visit(map, 0);
	return packages;
}
