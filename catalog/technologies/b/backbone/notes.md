# Backbone.js

[API](https://backbonejs.org/) and browser files [1.6.1](https://unpkg.com/backbone@1.6.1/backbone-min.js) and [1.4.1](https://unpkg.com/backbone@1.4.1/backbone.js).

The classic distribution offers backbone.js and backbone-min.js. No mandatory markup survives a view render.

## Evidence and limits

A paired inline model and collection extension references the Backbone namespace. Generic store extensions and utility dependencies do not identify it. Literal fragments may also appear in example strings.

1.6.1 rendered a View with jQuery 3.7.1 and Underscore 1.13.7. 1.4.1 constructed a Model without jQuery. Both exposed Backbone.Model, Collection and View. The dependencies alone produced no match.

noConflict removed the global. A minified private model bundle rendered plain text. Both lacked attributable page evidence and would require bundle analysis.

## Development comparison

Started 27 December 2026 at 23:54 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/4 fixed positives became 4/4 with the inline pair. One added unminified declaration passed. All three controls stayed clear. The initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jQuery and jsDelivr correspond to declared scripts.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/backbonedotjs.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

The [source artwork](https://commons.wikimedia.org/wiki/File:Backbone.js_logo.svg) carries an MIT notice. Copyright © 2010–2013 Jeremy Ashkenas, DocumentCloud. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) retain this notice.

## Chromium development comparison, 28 December 2026

At 05:36 UTC on `981d491`, the freeze matched 5/5 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes Backbone 1.6.1 and mounts a View that reads a Model. Its Model, Collection and View constructors together gave a Confirmed finding. A control renders the same text with jQuery 3.7.1 and Underscore 1.13.9 alone. jQuery was independently detected in both bundles. Shared utilities and rendered text cannot identify Backbone. A private module may keep the namespace hidden.
