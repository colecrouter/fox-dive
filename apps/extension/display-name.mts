/** Prefer the package when a parent product label would obscure which
 * component matched. Preserve spelling when only the case differs. */
export function displayName(
	name: string,
	info: { label?: string; package?: string } | undefined,
	parent: boolean,
) {
	const label = info?.label ?? name;
	return parent && info?.package && label.toLowerCase() !== info.package ? info.package : label;
}
