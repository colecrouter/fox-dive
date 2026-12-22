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

type IconRow = {
	library: boolean;
	info?: { layers: string[] };
	finding: { layers?: string[] };
};

export function technologyIcon(row: IconRow, src?: string): SVGSVGElement | HTMLImageElement {
	if (src) {
		const image = document.createElement("img");
		image.alt = "";
		image.onerror = () => image.replaceWith(technologyIcon(row));
		image.src = src;
		return image;
	}
	const layer = row.info?.layers[0] ?? row.finding.layers?.[0] ?? "library";
	const ns = "http://www.w3.org/2000/svg";
	const svg = document.createElementNS(ns, "svg");
	svg.setAttribute("viewBox", "0 0 20 20");
	svg.setAttribute("aria-hidden", "true");
	const path = document.createElementNS(ns, "path");
	path.setAttribute("d", row.library ? paths.library : (paths[layer] ?? paths.library));
	svg.append(path);
	return svg;
}
