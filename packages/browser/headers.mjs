// Deliberately exclude cookies, authentication and arbitrary header names.
export const responseFields = [
	"server",
	"x-powered-by",
	"x-nextjs-cache",
	"cf-cache-status",
	"x-vercel-cache",
	"x-cache",
];
export function responseSignals(plan, headers) {
	const signals = {};
	for (const check of plan.responseHeaders ?? []) {
		if (!responseFields.includes(check.name)) continue;
		const matches = headers.filter((h) => h.name?.toLowerCase() === check.name);
		if (matches.length !== 1 || typeof matches[0].value !== "string") continue;
		const value = matches[0].value.trim().toLowerCase();
		// Accept only one product with a numeric release and optional distribution label.
		if (
			(Array.isArray(check.equals) ? check.equals.includes(value) : value === check.equals) ||
			(check.allowVersion &&
				value.startsWith(check.equals + "/") &&
				/^\d{1,5}(?:\.\d{1,5}){1,3}(?: \([a-z0-9_-]{1,32}\))?$/.test(
					value.slice(check.equals.length + 1),
				))
		)
			signals[check.key] = true;
	}
	return signals;
}
export function selectedHeaders(data) {
	if (!data || typeof data !== "object" || Array.isArray(data) || !Object.keys(data).length)
		throw Error("Expected a JSON object of selected response fields.");
	return Object.entries(data).map(([name, value]) => {
		if (
			!responseFields.includes(name.toLowerCase()) ||
			typeof value !== "string" ||
			value.length > 256 ||
			/[\r\n]/.test(value)
		)
			throw Error("Unsupported response field or value.");
		return { name, value };
	});
}
