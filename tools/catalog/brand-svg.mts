// Only compact path data. Running the default SVGO preset would also edit
// metadata, including the attribution that has to travel with the artwork.
import assert from "node:assert/strict";
import { optimize } from "svgo";

export const fontAwesome = "7.3.1";
export const simpleIcons = "16.41.0";

export function brandSvg(source: string, color?: string) {
	const svg = source.trim();
	// Accept only the reviewed single-path format from each distribution.
	// Simple Icons uses scientific notation in some paths (e.g. Preact).
	if (color === undefined) {
		assert.match(
			svg,
			/^<svg role="img" viewBox="0 0 24 24" xmlns="http:\/\/www\.w3\.org\/2000\/svg"><title>[^<>]+<\/title><path d="[MmLlHhVvCcSsQqTtAaZzEe0-9., +-]+"\/><\/svg>$/,
			"Review unsupported Simple Icons artwork manually",
		);
	} else {
		assert.match(color, /^[0-9a-f]{6}$/i);
		assert.match(
			svg,
			/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 \d+ \d+"><!--! Font Awesome Free [^<>]*--><path fill="currentColor" d="[MmLlHhVvCcSsQqTtAaZz0-9., +-]+"\/><\/svg>$/,
			"Review unsupported Font Awesome artwork manually",
		);
		assert(
			svg.includes("<!--! Font Awesome Free " + fontAwesome + " by @fontawesome ") &&
				svg.includes("Icons: CC BY 4.0"),
		);
	}
	const input = color ? svg.replace('fill="currentColor"', `fill="#${color}"`) : svg;
	// Rounding small 24-unit drawings too aggressively can distort curves.
	// Only lower precision for sources above the individual size warning.
	const floatPrecision = Buffer.byteLength(input) > 5120 ? 2 : 3;
	const { data } = optimize(input, {
		plugins: [{ name: "convertPathData", params: { floatPrecision } }],
	});
	// SVGO trims whitespace inside comments even without a cleanup plugin.
	// Copy only the optimized geometry back into the reviewed source.
	const path = data.match(/ d="[^"]+"/)?.[0];
	assert(path, "Missing optimized path");
	const result = input.replace(/ d="[^"]+"/, path);
	return (result.length < input.length ? result : input) + "\n";
}
