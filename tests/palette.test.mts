import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const ui = new URL("../apps/extension/ui/", import.meta.url);
const theme = readFileSync(new URL("theme.css", ui), "utf8");
const root = /:root \{[\s\S]*?\n\}/.exec(theme)![0];
const tokens = new Map([...root.matchAll(/--([\w-]+): ([^;]+);/g)].map((m) => [m[1], m[2]]));

function resolve(value: string): string {
	return value.replace(/var\(--([\w-]+)\)/g, (_, name: string) => {
		const token = tokens.get(name);
		assert.ok(token, "Unknown token --" + name);
		return resolve(token);
	});
}

/** Linear sRGB channels. Values outside 0 to 1 cannot be shown on an sRGB display. */
function linear(name: string): number[] {
	const value = resolve(`var(--${name})`);
	if (/^#[\da-f]{6}$/.test(value))
		return [1, 3, 5].map((i) => {
			const c = parseInt(value.slice(i, i + 2), 16) / 255;
			return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
		});
	const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value);
	assert.ok(match, `--${name} has an unsupported colour: ${value}`);
	const [L, C, H] = match.slice(1).map(Number);
	const a = C * Math.cos((H * Math.PI) / 180);
	const b = C * Math.sin((H * Math.PI) / 180);
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
}

function contrast(a: string, b: string): number {
	const [light, dark] = [a, b]
		.map((name) => {
			const [r, g, b] = linear(name);
			return 0.2126 * r + 0.7152 * g + 0.0722 * b;
		})
		.sort((x, y) => y - x);
	return (light + 0.05) / (dark + 0.05);
}

test("extension colour pairs meet WCAG AA contrast", () => {
	const text = [
		["ink", "surface", "panel"],
		["muted-ink", "surface", "panel", "neutral-surface"],
		["primary", "surface", "panel"],
		["on-primary", "primary", "primary-hover"],
		["error-ink", "surface", "panel"],
		["warning-ink", "surface", "panel", "warning-surface"],
		["confirmed-ink", "confirmed-surface"],
		["likely-ink", "likely-surface"],
		["neutral-ink", "surface", "panel", "neutral-surface"],
	];
	for (const [ink, ...grounds] of text)
		for (const ground of grounds) {
			const ratio = contrast(ink, ground);
			assert.ok(ratio >= 4.5, `--${ink} on --${ground} is ${ratio.toFixed(2)}, below 4.5`);
		}
	const mark = contrast("accent", "surface");
	assert.ok(mark >= 3, `--accent on --surface is ${mark.toFixed(2)}, below 3`);
});

test("extension ramp colours fit in sRGB", () => {
	// Browsers clip other values, so the rendered colour would differ from the checked one.
	for (const [name, value] of tokens)
		if (value.startsWith("oklch"))
			assert.ok(
				linear(name).every((c) => c >= -1e-4 && c <= 1.0001),
				`--${name} is outside sRGB. Lower its chroma`,
			);
});

test("extension styles take colours, text and corners from the design system", () => {
	const literal =
		/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(|\b(?:white|black)\b/i;
	const ramp = /var\(--(?:l|[a-z]+)-\d+\)/;
	for (const file of readdirSync(ui)) {
		const source = readFileSync(new URL(file, ui), "utf8");
		const css = file.endsWith(".css")
			? source.replace(root, "")
			: file.endsWith(".svelte")
				? (/<style>([\s\S]*)<\/style>/.exec(source)?.[1] ?? "")
				: "";
		for (const [declaration, property, value] of css
			.replace(/\/\*[\s\S]*?\*\//g, "")
			.matchAll(/([\w-]+):\s*([^;{}]+);/g)) {
			const at = `${file}: ${declaration}`;
			assert.doesNotMatch(value, literal, at + " has a literal colour");
			assert.doesNotMatch(value, ramp, at + " uses a ramp step instead of a role");
			// Line height follows a slash and stays local. A 50% corner draws a circle.
			if (property === "font" || property === "font-size")
				assert.doesNotMatch(value.replace(/\/\S+/, ""), /\d/, at + " has a literal text size");
			if (property === "font-weight")
				assert.match(value, /^var\(--weight-/, at + " has a literal weight");
			if (/^border-.*radius$/.test(property))
				assert.match(
					value,
					/^(?:50%|(?:(?:0|var\(--corner-\w+\)) ?)+)$/,
					at + " has a literal corner",
				);
		}
		for (const [, name] of css.matchAll(/var\(--([\w-]+)\)/g))
			assert.ok(tokens.has(name) || name === "order", `${file} uses unknown --${name}`);
	}
});
