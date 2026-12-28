# Aurelia

[Framework documentation](https://docs.aurelia.io/), [v1 bootstrapper 2.4.1](https://unpkg.com/aurelia-bootstrapper@2.4.1/dist/native-modules/aurelia-bootstrapper.js), [v2 ESM entry](https://unpkg.com/aurelia@2.0.0-rc.2/dist/esm/index.mjs) and [v2 lifecycle](https://unpkg.com/@aurelia/runtime-html@2.0.0-rc.2/src/aurelia.ts).

Read the v1 host selector and exercised both declaration forms without a loader. For v2, a dynamic import with unresolved bare dependencies left script timing before startup. A separate minified bundle resolved those dependencies and started a component.

## Evidence and limits

Aurelia-app and data-aurelia-app are explicit v1 bootstrap declarations. The v2 inline probe observes a named app call and start reference. Dotted attributes, arbitrary app hosts and names can occur outside the framework.

After Aurelia.app(Widget).start() the v2 host acquired $aurelia and $au. A native element with the same tag did not. Prefer the named application property. Controller metadata can be hidden and $au is ambiguous. Stopping the app removes $aurelia. Host sampling can miss a widget.

A private module before startup or after teardown lacks the application property. Bundle evidence could recover those states. Full v1 loader execution remains untested.

## Development comparison

Started 27 December 2026 at 23:54:56 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/6 fixed positives became 6/6 after adding declarations. One added development module declaration passed. Three controls stayed clear. The initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jsDelivr corresponds to its script declaration.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The timing replay preserves the locally routed dynamic import without a script element. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/aurelia.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
