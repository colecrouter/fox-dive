# Mithril.js

[Framework API](https://mithril.js.org/), browser builds [2.2.2](https://unpkg.com/mithril@2.2.2/mithril.js) and [1.1.7](https://unpkg.com/mithril@1.1.7/mithril.js), and [render-only entry](https://unpkg.com/mithril@2.2.2/render.js).

The package includes full browser and smaller CommonJS module entries. A declaration can precede module resolution.

## Evidence and limits

A recognized import map supplies the package name and script location. A generic hyperscript function, an m global or an inline substring like m.mount in form.mount is ambiguous.

The 2.2.2 minified browser render and 1.1.7 component mount both exposed m.mount, redraw, vnode and parseQueryString. A native node factory named m exposed none. Private render and hyperscript modules produced a button and a generic vnodes property, which could describe other virtual DOMs.

A minified render-only bundle remained unmatched due to ambiguous output. Investigate implementation-specific JavaScript before claiming private builds.

## Development comparison

Started 27 December 2026 at 23:55:09 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/4 fixed positives became 4/4 with import-map support. One added unminified declaration passed. Three controls stayed clear. The initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jsDelivr corresponds to its script declarations.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Publisher artwork](https://github.com/MithrilJS/docs/blob/e766aa1732515d246f0e512fd9f11e5a9fa1883a/docs/favicon.png). Unchanged 32 × 32 publisher favicon. Copyright (c) 2024 Mithril Contributors. [MIT license](https://github.com/MithrilJS/docs/blob/e766aa1732515d246f0e512fd9f11e5a9fa1883a/LICENSE). The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the notice.

## Chromium development comparison, 28 December 2026

At 05:37 UTC on `981d491`, the freeze matched 5/5 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the Mithril 2.3.3 browser build through its CommonJS export. A component mounts and redraws the incremented count after a click. The four runtime methods gave a Confirmed finding. A native element factory also called `m` performs the same interaction without any of the methods. A private render-only build remains outside this global check.
