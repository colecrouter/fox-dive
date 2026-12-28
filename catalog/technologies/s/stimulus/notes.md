# Stimulus

[Actions](https://stimulus.hotwired.dev/reference/actions) and [targets](https://stimulus.hotwired.dev/reference/targets). Inspected [3.2.2](https://unpkg.com/@hotwired/stimulus@3.2.2/dist/stimulus.umd.js) and [2.0.0](https://unpkg.com/stimulus@2.0.0/dist/stimulus.umd.js).

The modern package also ships dist/stimulus.js. A recognized import map catches a module declaration without requiring startup.

## Evidence and limits

Require an event arrow and method separator in a data-action on or within a controller scope. A menu controller, fragment link or Turbo frame alone is ambiguous. Selectors cannot verify matching dynamic identifiers or target names. Shorthand and targets alone remain gaps.

Both UMD releases exposed Stimulus.Application.start and Stimulus.Controller and connected a registered widget. An ordinary controller attribute exposed neither. The minified module bundle connected the same widget without a global or distinctive element property.

A private registration with only data-controller remained unmatched due to ambiguous markup. Static bundle analysis could recover registrations without visible actions.

## Development comparison

Started 27 December 2026 at 23:54 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/6 fixed positives became 6/6 after adding the action and import map checks. One added module declaration passed. All three controls stayed clear. The initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. Turbo on its own control and jsDelivr on its script are expected.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/stimulus.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Chromium development comparison, 28 December 2026

At 05:36 UTC on `981d491`, the freeze matched 7/7 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the Stimulus 3.2.2 UMD export and starts an application. A registered controller writes status text from its connect callback without an action declaration. The Application.start and Controller methods gave a Confirmed finding. A jQuery 3.7.1 control uses the same controller attribute and writes identical text. It identified jQuery alone. A generic controller attribute cannot establish Stimulus presence.
