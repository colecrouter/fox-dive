const paths: Record<string, string> = {
	client: "M2 3h16v14H2zM2 7h16M5 5h.1M7 5h.1",
	server: "M2 3h16v6H2zM2 11h16v6H2zM5 6h1m-1 8h1M13 6h2m-2 8h2",
	network: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M2 10h16M10 2q-7 8 0 16 7-8 0-16",
	infrastructure: "M6 16a4 4 0 0 1-1-7.9 5.5 5.5 0 0 1 10.8 1A3.5 3.5 0 0 1 15 16Z",
	integration: "M7 2v5m6-5v5M4 7h12M5 7v3a5 5 0 0 0 10 0V7m-5 8v3",
	build: "M10 9a5 5 0 0 1 6-6l-3 3 3 3 2-2a5 5 0 0 1-6 5l-6 6a2 2 0 0 1-3-3Z",
	content: "M2 3h16v14H2zM5 6h4v4H5zM12 6h3m-3 4h3M5 14h10",
	document: "M4 2h8l4 4v12H4zM11 2v5h5M7 10h6m-6 4h6",
	library: "M10 2l8 4v8l-8 4-8-4V6zM2 6l8 4 8-4M10 10v8M6 4l8 4",
};

// Function outlines share the layer icons' 20-unit grid and stroke.
const functionIcons = new Map([
	["authentication", "M5 9h10v9H5zM7 9V6a3 3 0 0 1 6 0v3m-3 4v1"],
	["payments", "M2 5h16v11H2zM2 9h16M5 13h3"],
	["forms", "M4 2h12v16H4zM7 6h6M7 10h6M7 14h3"],
	["analytics", "M3 3v14h15M7 13V9m4 4V5m4 8v-3"],
	["monitoring", "M2 10h4l2-6 4 12 2-6h4"],
	["feature-flags", "M4 18V3q3-2 6 0t6 0v8q-3 2-6 0t-6 0"],
	["search", "M14 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12.5 12.5 18 18"],
	["live-chat", "M3 3h14v11H9l-5 4v-4H3zM6 7h8M6 10h5"],
	["comments", "M2 3h12v9H7l-4 3v-3H2zM17 7h1v9h-2v2l-3-2H9"],
	["embeds", "M6 5 2 10l4 5m8-10 4 5-4 5M12 3 8 17"],
	["consent-management", "M10 2 3 5v4q0 6 7 9 7-3 7-9V5zM7 10l2 2 4-5"],
	["bot-protection", "M10 2 3 5v4q0 6 7 9 7-3 7-9V5zM8 8l4 4m0-4-4 4"],
	["reviews", "M10 2l2.5 5 5.5.8-4 4 .9 5.6L10 15l-4.9 2.4.9-5.6-4-4L7.5 7z"],
	["marketing", "M2 7h5l9-4v13l-9-4H2zM5 12l1 5h3l-1-4M7 7v5"],
	["tag-management", "M2 3h8l8 8-7 7-9-9zM6 6.5h.1"],
	["fonts", "M3 6V3h14v3M10 3v14m-3 0h6"],
	["accessibility", "M12 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M3 7l7 2 7-2m-7 2v3l-4 6m4-6 4 6"],
	["e-commerce", "M2 3h2l2 10h9l3-7H5M8 17h.1m5.9 0h.1"],
	["internationalization", "M2 5h10M7 2v3m3 0q-1 7-8 10M4 8l5 5m1 5 4-10 4 10m-6-3h4"],
	["performance", "M3 15a8 8 0 1 1 14 0H3zM10 12l4-5"],
]);

// These entries share broad tags with products that serve different purposes.
const video = "M3 4h14v12H3zM8 7l5 3-5 3z";
const audio = "M3 8v4m4-8v12m4-10v8m4-11v14m3-9v4";
const calendar = "M3 4h14v14H3zM3 8h14M7 2v4m6-4v4M7 12h2m3 0h1";
const productIcons = new Map([
	["userflow", "M3 2l13 8-6 1-3 6zM11 12l4 5"],
	["cloudinary", "M2 3h16v14H2zM3 15l5-6 4 4 2-2 4 4M13 7h.1"],
	["all-in-one-seo", "M2 3h13v4M2 3v13h6M5 7h4m-4 4h2M16 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-1 2 3 3"],
	["cal-com", calendar],
	["calendly", calendar],
	["google-calendar-embed", calendar],
	["spotify-embed", audio],
	["soundcloud-embed", audio],
	["brightcove-player", video],
	["cloudflare-stream", video],
	["dailymotion-embed", video],
	["jw-player", video],
	["mux-player", video],
	["vimeo-embed", video],
	["wistia", video],
	["youtube-embed", video],
]);

type IconRow = {
	library: boolean;
	info?: { layers: string[] };
	finding: { id?: string; layers?: string[]; functions?: string[] };
};

export function fallbackIconPath(row: IconRow) {
	if (row.library) return paths.library;
	const product = productIcons.get(row.finding.id ?? "");
	if (product) return product;
	for (const tag of row.finding.functions ?? []) {
		const icon = functionIcons.get(tag);
		if (icon) return icon;
	}
	const layer = row.info?.layers[0] ?? row.finding.layers?.[0] ?? "library";
	return paths[layer] ?? paths.library;
}
