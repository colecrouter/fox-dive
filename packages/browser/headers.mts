type Header = { name: string; value?: string };
// Deliberately exclude cookies, authentication and arbitrary header names.
export const presenceFields = [
	"x-akamai-request-id",
	"x-amz-cf-id",
	"x-github-request-id",
	"x-aspnet-version",
	"x-envoy-upstream-service-time",
	"x-nf-request-id",
	"x-railway-request-id",
	"x-vercel-id",
];
export const responseFields = [
	"server",
	"via",
	"x-powered-by",
	"x-nextjs-cache",
	"x-sveltekit-page",
	"cf-cache-status",
	"x-vercel-cache",
	"content-encoding",
	"x-cache",
	"x-served-by",
	"x-cache-hits",
	"x-proxy-cache",
];

// Presence checks never return an identifier or expose it to a catalogue predicate.
function marker(name: string, value: unknown) {
	if (typeof value !== "string" || value.length > 256 || /[\r\n]/.test(value)) return "";
	// Use a numeric placeholder so a redacted offline header passes the same
	// grammar as a live response. Never carry the actual duration into scoring.
	if (name === "x-envoy-upstream-service-time") return /^\d{1,16}$/.test(value.trim()) ? "0" : "";
	return /^[^,\s]+$/.test(value.trim()) ? "present" : "";
}

function single(headers: Header[], name: string) {
	const matches = headers.filter((h) => h.name?.toLowerCase() === name);
	if (matches.length !== 1) return;
	const value = matches[0].value;
	if (typeof value === "string" && value.length <= 256 && !/[\r\n]/.test(value))
		return value.trim().toLowerCase();
}

// Shielded responses can carry one aligned entry per cache node.
function fastlyChain(headers: Header[]) {
	const list = (name: string) =>
		single(headers, name)
			?.split(",")
			.map((s) => s.trim());
	const nodes = list("x-served-by");
	const states = list("x-cache");
	const hits = list("x-cache-hits");
	return (
		nodes &&
		nodes.length <= 4 &&
		states?.length === nodes.length &&
		hits?.length === nodes.length &&
		nodes.every(
			(node, i) =>
				/^cache-([a-z]{3})(?:-[a-z]{4})?[0-9]{1,10}-\1$/.test(node) &&
				/^(hit|miss)$/.test(states[i]) &&
				/^\d{1,16}$/.test(hits[i]),
		)
	);
}

export function responseSignals(
	plan: Pick<import("../technologies/types.mts").Plan, "responseHeaders">,
	headers: Header[],
) {
	const signals: Record<string, boolean> = {};
	for (const check of plan.responseHeaders ?? []) {
		if ("cacheChain" in check) {
			if (check.cacheChain === "fastly" && fastlyChain(headers)) signals[check.key] = true;
			if (check.cacheChain === "github-pages" && fastlyChain(headers)) {
				const ids = headers.filter(
					(header) => header.name?.toLowerCase() === "x-github-request-id",
				);
				const proxyCache = single(headers, "x-proxy-cache");
				if (
					ids.length === 1 &&
					marker("x-github-request-id", ids[0].value) &&
					(proxyCache === "hit" || proxyCache === "miss")
				)
					signals[check.key] = true;
			}
			continue;
		}
		if ("present" in check) {
			if (!presenceFields.includes(check.present)) continue;
			const fields = headers.filter((h) => h.name?.toLowerCase() === check.present);
			if (fields.length === 1 && marker(check.present, fields[0].value)) signals[check.key] = true;
			continue;
		}
		if (!("name" in check) || !responseFields.includes(check.name)) continue;
		const value = single(headers, check.name);
		if (!value) continue;
		// Only explicitly opted-in server rules accept trailing module products.
		const product = check.allowModules
			? value.replace(/(?: (?:openssl|mod_ssl|php)\/[0-9]+(?:\.[0-9]+){1,3}[a-z]?){1,4}$/, "")
			: value;
		if (
			(Array.isArray(check.equals) ? check.equals.includes(value) : value === check.equals) ||
			(check.allowVersion &&
				product.startsWith(check.equals + "/") &&
				/^\d{1,5}(?:\.\d{1,5}){1,3}(?: \([a-z0-9_-]{1,32}\))?$/.test(
					product.slice(check.equals.length + 1),
				))
		)
			signals[check.key] = true;
	}
	return signals;
}
export function selectedHeaders(data: unknown) {
	if (!data || typeof data !== "object" || Array.isArray(data) || !Object.keys(data).length)
		throw Error("Expected a JSON object of selected response fields.");
	return Object.entries(data).map(([name, value]) => {
		const presence = presenceFields.includes(name.toLowerCase());
		if (
			(!presence && !responseFields.includes(name.toLowerCase())) ||
			typeof value !== "string" ||
			value.length > 256 ||
			/[\r\n]/.test(value)
		)
			throw Error("Unsupported response field or value.");
		return { name, value: presence ? marker(name.toLowerCase(), value) : value };
	});
}
