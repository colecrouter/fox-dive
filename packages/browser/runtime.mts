import type { Plan, Runtime } from "../technologies/types.mts";
/** Inspect reviewed paths in the page world without invoking getters. Return only boolean flags across the isolation boundary. */
export function runtime(checks: NonNullable<Plan["runtime"]> = []) {
	const result: Record<string, boolean> = {};
	const owns = (obj: unknown, k: PropertyKey) => Object.prototype.hasOwnProperty.call(obj, k);
	// Each dynamic step resolves one sibling data property on the current object.
	// Never coerce page objects to keys or call an accessor. Proxy traps may throw.
	function matches(check: Runtime) {
		const path = check.path ?? [];
		if (path.length > 12) return false;
		let value: unknown = window;
		for (const step of [check.global!, ...path]) {
			if (value === null || !["object", "function"].includes(typeof value)) return false;
			let name: string;
			if (typeof step === "string") name = step;
			else {
				const key = Object.getOwnPropertyDescriptor(value, step.keyFrom);
				if (
					!key ||
					!owns(key, "value") ||
					typeof key.value !== "string" ||
					!key.value ||
					key.value.length > 128
				)
					return false;
				name = key.value;
			}
			const descriptor = Object.getOwnPropertyDescriptor(value, name);
			if (!descriptor) return false;
			if (!owns(descriptor, "value"))
				return !path.length && !check.type && !owns(check, "equals") && !check.startsWith;
			value = descriptor.value;
		}
		if (check.type && (value === null || typeof value !== check.type)) return false;
		if (owns(check, "equals") && value !== check.equals) return false;
		return !check.startsWith || (typeof value === "string" && value.startsWith(check.startsWith));
	}
	const elementChecks = [];
	for (const { key, runtime } of checks) {
		if (runtime.requiresDocument && !owns(document, runtime.requiresDocument)) continue;
		if (runtime.global) {
			try {
				if (matches(runtime)) result[key] = true;
			} catch {
				// An inaccessible object must not discard unrelated evidence.
			}
		} else elementChecks.push({ key, runtime });
	}
	if (!elementChecks.length) return result;
	// Index the reviewed property names once. Looking up the few own names
	// a node exposes avoids testing every possible binding on every element.
	const exact = new Map<string, string[]>();
	const prefixes: [string, string][] = [];
	for (const { key, runtime } of elementChecks) {
		for (const name of runtime.element ?? []) {
			if (!exact.has(name)) exact.set(name, []);
			exact.get(name)!.push(key);
		}
		for (const prefix of runtime.elementPrefixes ?? []) prefixes.push([prefix, key]);
	}
	function inspect(el: Element) {
		for (const name of Object.getOwnPropertyNames(el)) {
			const keys = exact.get(name);
			if (keys) for (const key of keys) result[key] = true;
			for (const [prefix, key] of prefixes) if (name.startsWith(prefix)) result[key] = true;
		}
	}
	const doc = Object.getPrototypeOf(document) as Document;
	const nodes = doc.getElementsByTagName.call(document, "*");
	const length = nodes.length;
	const limit = Math.min(length, 2048);
	for (let i = 0; i < limit; i++) inspect(nodes[i]);
	if (length > limit) {
		// Retain every former late sample and named mount beyond the new prefix.
		const stride = Math.ceil((length - 400) / 100);
		for (let i = length - 1; i >= limit; i -= stride) inspect(nodes[i]);
		for (const selector of ["#app", "#root", "#__next", "#__nuxt", "app-root"]) {
			const mount = doc.querySelector.call(document, selector);
			if (mount) inspect(mount);
		}
	}
	return result;
}
