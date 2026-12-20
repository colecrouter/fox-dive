import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
// Per-package exceptions. All other packages use the shared owned-hash rule.
const rules = {
  react: { references: ["react", "react17"], family: "React" },
  "react-dom": {
    references: ["react-dom", "react-dom/client", "reactdom17"],
    family: "React",
  },
  "lodash-es": {
    family: "Lodash",
    familyOnly: true,
    siblings: ["lodash", "lodash.debounce", "lodash.isequal"],
  },
  "core-js": { family: "core-js", siblings: ["core-js-pure"] },
  svelte: {
    references: ["svelte/internal", "svelte"],
    current: ["svelte/internal/client"],
    page: ["scoped-class", "effect-runtime"],
  },
  "solid-js": { runtime: "@solidjs/signals" },
  "@bugsnag/js": { runtime: "@bugsnag/browser" },
  lit: { runtime: "lit-html" },
  motion: { runtime: "framer-motion" },
  redux: { references: ["redux4"] },
  reselect: { references: ["reselect4"] },
  preact: { references: ["preact10"] },
  nanoid: { references: ["nanoid3"] },
  clsx: { references: ["clsx1"] },
  rxjs: { shape: "RxJS" },
  effect: { shape: "Effect" },
  zustand: { shape: "Zustand" },
  "@reduxjs/toolkit": { shape: "Toolkit" },
};
export const background = [
  "tslib",
  "@babel/runtime/helpers/extends",
  "@babel/runtime/helpers/inherits",
  "@babel/runtime/helpers/typeof",
  "inherits",
  "object-assign",
  "deepmerge",
  "fast-equals",
  "deep-equal",
  "dequal",
  "just-clone",
  "@solidjs/signals",
];
export const definitions = read("hundred/apis.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => {
    const [id, train, test] = line.split(" ");
    return { id, train, test, min: 2, ...rules[id] };
  });
assert.equal(new Set(definitions.map((d) => d.id)).size, 100);
for (const id of Object.keys(rules))
  assert(
    definitions.some((d) => d.id === id),
    id,
  );
