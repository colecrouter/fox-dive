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
	const nodes = document.getElementsByTagName("*");
	// Include mount points below long navigation trees and sample late widgets.
	const sample = new Set(
		["#app", "#root", "#__next", "#__nuxt", "app-root"]
			.map((s) => document.querySelector(s))
			.filter(Boolean),
	);
	for (let i = 0; i < Math.min(nodes.length, 400); i++) sample.add(nodes[i]);
	for (let i = nodes.length - 1; i >= 400; i -= Math.ceil((nodes.length - 400) / 100))
		sample.add(nodes[i]);
	for (const el of sample) {
		let names: string[] | undefined;
		for (const { key, runtime } of elementChecks) {
			if (result[key]) continue;
			if (runtime.element?.some((name) => owns(el, name))) result[key] = true;
			if (runtime.elementPrefixes) {
				names ??= Object.getOwnPropertyNames(el);
				if (
					names.some((name) => runtime.elementPrefixes!.some((prefix) => name.startsWith(prefix)))
				)
					result[key] = true;
			}
		}
	}
	return result;
}
