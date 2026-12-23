// Match product spellings, never infer a parent from a child framework.
export const canonical = (name: string) =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9]/g, "")
		.replace(/^(vue|nuxt)js$/, "$1");
