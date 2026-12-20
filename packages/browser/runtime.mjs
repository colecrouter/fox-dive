// Runs in the page world. Only return booleans, avoid invoking application getters.
export function runtime() {
	const result = {};
	const owns = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
	if (owns(window, "Shopify")) result.shopifyGlobal = true;
	if (typeof Object.getOwnPropertyDescriptor(window, "jQuery")?.value === "function")
		result.jqueryGlobal = true;
	if (owns(window, "_$HY")) result.solidBootstrap = true;
	const delegated = owns(document, "_$DX_DELEGATE");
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
		if (
			delegated &&
			!result.solidHandler &&
			Object.getOwnPropertyNames(el).some((k) =>
				/^\$\$(click|input|keydown|mousedown|pointerdown|touchstart)$/.test(k),
			)
		) {
			result.solidDelegation = true;
			result.solidHandler = true;
		}
		if (owns(el, "__vue_app__") || owns(el, "__vueParentComponent") || owns(el, "__vue__"))
			result.vueMount = true;
		if (owns(el, "__ngContext__")) result.angularContext = true;
		if (
			!result.reactMount &&
			Object.getOwnPropertyNames(el).some((k) =>
				/^__react(Fiber|Container|InternalInstance)\$/.test(k),
			)
		)
			result.reactMount = true;
	}
	return result;
}
