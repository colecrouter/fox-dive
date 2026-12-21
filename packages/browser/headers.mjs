// Deliberately exclude cookies, authentication and arbitrary header names.
export const responseFields = ["server", "x-powered-by", "x-nextjs-cache"];
export function responseSignals(plan, headers) {
	const signals = {};
	for (const check of plan.responseHeaders ?? []) {
		if (!responseFields.includes(check.name)) continue;
		const matches = headers.filter((h) => h.name?.toLowerCase() === check.name);
		if (matches.length === 1 && matches[0].value?.trim().toLowerCase() === check.equals)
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
