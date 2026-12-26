import assert from "node:assert/strict";
import { bundle, type Asset, type Trial } from "./trial.mts";

// The two dialog implementations double as each other's controls. These
// paired observations share code and are deliberately kept as separate labels.
const radixDialog = `
import * as Dialog from "@radix-ui/react-dialog";
export default function App() {
	return (
		<Dialog.Root defaultOpen>
			<Dialog.Trigger>Open details</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content>
					<Dialog.Title>Details</Dialog.Title>
					<Dialog.Description>Example dialog</Dialog.Description>
					<Dialog.Close>Close</Dialog.Close>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
`;

const radixCheckbox = `
import * as Checkbox from "@radix-ui/react-checkbox";
export default function App() {
	return (
		<label>
			<Checkbox.Root defaultChecked>
				<Checkbox.Indicator>✓</Checkbox.Indicator>
			</Checkbox.Root> Receive updates
		</label>
	);
}
`;

const headlessDialog = `
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
export default function App() {
	return (
		<Dialog open onClose={() => {}}>
			<DialogPanel>
				<DialogTitle>Details</DialogTitle>
				<p>Example dialog</p>
			</DialogPanel>
		</Dialog>
	);
}
`;

const nativeDialog = `
export default function App() {
	return (
		<dialog open>
			<h2>Details</h2>
			<p>Example dialog</p>
			<button>Close</button>
		</dialog>
	);
}
`;

const headlessMenu = `
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
export default function App() {
	return (
		<Menu>
			<MenuButton>Actions</MenuButton>
			<MenuItems>
				<MenuItem>
					<a href="#edit">Edit</a>
				</MenuItem>
				<MenuItem>
					<a href="#archive">Archive</a>
				</MenuItem>
			</MenuItems>
		</Menu>
	);
}
`;

const radixDialogWithoutOverlay = `
import * as Dialog from "@radix-ui/react-dialog";
export default function App() {
	return (
		<Dialog.Root defaultOpen>
			<Dialog.Trigger>Open details</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Content>
					<Dialog.Title>Details</Dialog.Title>
					<Dialog.Description>Example dialog</Dialog.Description>
					<Dialog.Close>Close</Dialog.Close>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
`;

const styledButton = `
import styled from "styled-components";
const Button = styled.button\`background: navy; color: white; padding: 8px;\`;
export default function App() {
	return <Button>Save</Button>;
}
`;

const styledCard = `
import styled from "styled-components";
const Card = styled.article\`border: 1px solid #777; padding: 16px;\`;
export default function App() {
	return (
		<Card>
			<h2>Summary</h2>
			<p>Example</p>
		</Card>
	);
}
`;

const styledInline = `
export default function App() {
	return <button style={{ background: "navy", color: "white", padding: 8 }}>Save</button>;
}
`;

const styledCss = `
export default function App() {
	return (
		<>
			<style>{".card { border: 1px solid #777; padding: 16px; }"}</style>
			<article className="card">
				<h2>Summary</h2>
				<p>Example</p>
			</article>
		</>
	);
}
`;

const echartsBar = `
import * as echarts from "echarts";
import { useEffect } from "react";
export default function App() {
	useEffect(() => {
		const c = echarts.init(document.getElementById("chart"), null, { renderer: "svg" });
		c.setOption({
			xAxis: { type: "category", data: ["A", "B", "C"] },
			yAxis: {},
			series: [{ type: "bar", data: [3, 5, 2] }],
		});
		return () => c.dispose();
	}, []);
	return <div id="chart" style={{ width: 500, height: 300 }} />;
}
`;

const echartsLineOld = `
import * as echarts from "echarts-old";
import { useEffect } from "react";
export default function App() {
	useEffect(() => {
		const c = echarts.init(document.getElementById("chart"), null, { renderer: "svg" });
		c.setOption({
			xAxis: { type: "category", data: ["A", "B", "C"] },
			yAxis: {},
			series: [{ type: "line", data: [3, 5, 2] }],
			animation: false,
		});
		return () => c.dispose();
	}, []);
	return <div id="chart" style={{ width: 500, height: 300 }} />;
}
`;

const echartsSvg = `
export default function App() {
	return (
		<svg width="500" height="300" role="img" aria-label="Bar chart">
			<path d="M40 20V260H480" stroke="black" fill="none" />
			<rect x="80" y="140" width="50" height="120" />
			<rect x="160" y="60" width="50" height="200" />
			<rect x="240" y="180" width="50" height="80" />
		</svg>
	);
}
`;

const echartsCanvas = `
import { useEffect } from "react";
export default function App() {
	useEffect(() => {
		const c = document.getElementById("chart").getContext("2d");
		c.fillStyle = "steelblue";
		[120, 200, 80].forEach((h, i) => c.fillRect(80 + i * 80, 260 - h, 50, h));
	}, []);
	return <canvas id="chart" width="500" height="300" />;
}
`;

const components = [
	{ id: "radix-ui", pattern: "radix-dialog", expected: true, component: radixDialog },
	{ id: "radix-ui", pattern: "radix-checkbox", expected: true, component: radixCheckbox },
	{ id: "radix-ui", pattern: "radix-control-headless", expected: false, component: headlessDialog },
	{ id: "radix-ui", pattern: "radix-control-native", expected: false, component: nativeDialog },
	{ id: "headless-ui", pattern: "headless-dialog", expected: true, component: headlessDialog },
	{ id: "headless-ui", pattern: "headless-menu", expected: true, component: headlessMenu },
	{
		id: "headless-ui",
		pattern: "headless-control-radix",
		expected: false,
		component: radixDialogWithoutOverlay,
	},
	{
		id: "headless-ui",
		pattern: "headless-control-native",
		expected: false,
		component: nativeDialog,
	},
	{ id: "styled-components", pattern: "styled-button", expected: true, component: styledButton },
	{ id: "styled-components", pattern: "styled-card", expected: true, component: styledCard },
	{
		id: "styled-components",
		pattern: "styled-control-inline",
		expected: false,
		component: styledInline,
	},
	{ id: "styled-components", pattern: "styled-control-css", expected: false, component: styledCss },
	{ id: "echarts", pattern: "echarts-bar", expected: true, component: echartsBar },
	{ id: "echarts", pattern: "echarts-line-old", expected: true, component: echartsLineOld },
	{ id: "echarts", pattern: "echarts-control-svg", expected: false, component: echartsSvg },
	{ id: "echarts", pattern: "echarts-control-canvas", expected: false, component: echartsCanvas },
];

export async function* ui(): AsyncGenerator<Trial> {
	for (const { id, pattern, expected, component } of components) {
		const source = `import React from 'react'; import {createRoot} from 'react-dom/client';
    ${component}
    createRoot(document.getElementById('root')).render(<App/>);`;
		const html =
			'<!doctype html><meta charset="utf-8"><main id="root"></main><script src="/assets/main.js"></script>';
		yield {
			id,
			pattern,
			expected,
			assets: new Map<string, Asset>([
				["/", { body: html, contentType: "text/html" }],
				["/assets/main.js", { body: await bundle("ui", source), contentType: "text/javascript" }],
			]),
			async activate(page) {
				if (pattern === "headless-menu") {
					await page.getByRole("button", { name: "Actions" }).click();
					await page.getByRole("menuitem", { name: "Edit" }).waitFor();
				} else if (pattern === "radix-checkbox") {
					await page.getByRole("checkbox", { checked: true }).waitFor();
				} else if (id === "styled-components") {
					const card = component === styledCard || component === styledCss;
					const element = page.locator(card ? "article" : "button");
					await element.waitFor();
					assert.equal(
						await element.evaluate((el) => getComputedStyle(el).paddingTop),
						card ? "16px" : "8px",
					);
				} else if (pattern === "echarts-control-canvas") {
					await page.waitForFunction(
						() =>
							document.querySelector("canvas")?.getContext("2d")?.getImageData(85, 200, 1, 1)
								.data[3] === 255,
					);
				} else if (id === "echarts") {
					await page.locator("svg path").first().waitFor({ state: "attached" });
				} else {
					await page.getByRole("dialog").waitFor();
				}
			},
		};
	}
}
