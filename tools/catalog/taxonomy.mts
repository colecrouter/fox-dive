import schema from "../../catalog/schemas/technology.schema.json" with { type: "json" };
export const layers = schema.properties.layers.items.enum;
export const functions = schema.properties.functions.items.enum;

// A check can be collected in multiple ways. The paths describe possibilities,
// not proof that every source was observed during this scan.
export function channelsFor(c: import("../../packages/technologies/types.mts").Check) {
	const channels = [];
	if (c.selector || c.probe) channels.push("dom");
	if (c.customPropertyPrefix || c.cssPatterns) channels.push("css");
	if (
		c.documentSubdomain ||
		c.package ||
		c.contains ||
		c.scriptSuffixes ||
		(c.hosts && c.tag !== "request")
	)
		channels.push("resources");
	if (c.navigationProtocol || c.package || c.scriptSuffixes || c.tag === "request" || c.initiator)
		channels.push("timing");
	if (c.responseHeader) channels.push("responseHeaders");
	if (c.serverTiming) channels.push("serverTiming");
	if (c.runtime) channels.push("runtime");
	return channels;
}
