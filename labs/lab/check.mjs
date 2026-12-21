import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const { window } = new JSDOM("<body></body>", {
  pretendToBeVisual: true,
  url: "https://fixture.invalid/",
});
for (const name of [
  "window",
  "document",
  "self",
  "HTMLElement",
  "SVGElement",
  "Element",
  "Node",
  "Text",
  "Comment",
  "Document",
  "DocumentFragment",
  "MutationObserver",
  "CustomEvent",
  "Event",
  "EventTarget",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "getComputedStyle",
  "navigator",
  "location",
  "customElements",
  "HTMLMediaElement",
  "HTMLInputElement",
  "HTMLTextAreaElement",
  "HTMLSelectElement",
  "ShadowRoot",
])
  Object.defineProperty(globalThis, name, {
    value: name === "self" ? window : window[name],
    configurable: true,
  });
globalThis.orders = [
  { name: "Alpha", price: 3, date: "2025-01-01" },
  { name: "Beta", price: 8, date: "2025-07-02" },
  { name: "Gamma", price: 900, date: "2024-12-31" },
];
await import(pathToFileURL(process.argv[2]));
assert.equal(document.querySelector("b"), null);
document.querySelector("button").click();
await globalThis.done;
for (let i = 0; i < 20 && !document.querySelector("b"); i++)
  await new Promise((r) => setTimeout(r, 10));
assert.equal(document.querySelector("b")?.textContent, "11");
window.close();
process.exit(0);
