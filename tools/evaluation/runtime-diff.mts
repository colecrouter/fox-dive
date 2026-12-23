export type Changes = {
	changes: { path: string[]; kind: string }[];
	truncated: boolean;
	skipped: string[];
};
export type State = {
	roots: Map<string, PropertyDescriptor>;
	properties: Map<string, PropertyDescriptor>;
	truncated: boolean;
	skipped: string[];
};
// Runs only in trusted development fixtures. Keep object identities in Chromium
// so that neither live objects nor arbitrary page values cross the boundary.
export function snapshot({
	before,
	watch = [],
	values = false,
}: {
	before?: State;
	watch?: string[];
	values?: boolean;
}) {
	const roots = new Map(),
		properties = new Map(),
		skipped = [];
	let truncated = false;
	const descriptor = (obj: object, name: string) => {
		try {
			return Object.getOwnPropertyDescriptor(obj, name);
		} catch {
			return undefined;
		}
	};
	const names = (obj: object) => {
		try {
			return Object.getOwnPropertyNames(obj);
		} catch {
			return [];
		}
	};
	const same = (a: PropertyDescriptor | undefined, b: PropertyDescriptor) =>
		a &&
		b &&
		Object.is(a.value, b.value) &&
		a.get === b.get &&
		a.set === b.set &&
		a.enumerable === b.enumerable &&
		a.writable === b.writable &&
		a.configurable === b.configurable;
	const queue: [string[], PropertyDescriptor][] = [];
	for (const name of names(window)) {
		const d = descriptor(window, name);
		if (!d) {
			skipped.push(name);
			continue;
		}
		roots.set(name, d);
		if (watch.includes(name) || (before && !same(before.roots.get(name), d)))
			queue.push([[name], d]);
	}
	const seen = new WeakSet();
	for (let i = 0; i < queue.length; i++) {
		const [path, d] = queue[i];
		properties.set(JSON.stringify(path), d);
		const v = d.value;
		if (!v || typeof v !== "object" || v === window || seen.has(v)) continue;
		seen.add(v);
		if (path.length >= 13 || queue.length >= 4096) {
			truncated = true;
			continue;
		}
		const keys = names(v);
		if (keys.length > 128) truncated = true;
		for (const k of keys.slice(0, 128)) {
			if (queue.length >= 4096) {
				truncated = true;
				break;
			}
			const next = descriptor(v, k);
			if (next) queue.push([[...path, k], next]);
			else skipped.push([...path, k].join("."));
		}
	}
	if (!before) return { roots, properties, truncated, skipped };
	const changes = [];
	for (const [key, d] of properties) {
		const path = JSON.parse(key);
		const old = path.length === 1 ? before.roots.get(path[0]) : before.properties.get(key);
		if (same(old, d)) continue;
		const type = !Object.hasOwn(d, "value")
			? "accessor"
			: d.value === null
				? "null"
				: typeof d.value;
		const change: { path: string[]; kind: string; type: string; value?: unknown } = {
			path,
			kind: old ? "changed" : "added",
			type,
		};
		if (values && ["string", "boolean", "number"].includes(type))
			change.value = type === "string" ? d.value.slice(0, 128) : d.value;
		changes.push(change);
	}
	if (!truncated)
		for (const [key] of before.properties)
			if (!properties.has(key) && JSON.parse(key).length > 1)
				changes.push({ path: JSON.parse(key), kind: "removed" });
	for (const name of before.roots.keys())
		if (!roots.has(name)) changes.push({ path: [name], kind: "removed" });
	return {
		changes,
		truncated: truncated || before.truncated,
		skipped: [...before.skipped, ...skipped],
	};
}
