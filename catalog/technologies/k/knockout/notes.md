# Knockout

[Observable bindings](https://knockoutjs.com/documentation/observables.html) and [3.5.1](https://unpkg.com/knockout@3.5.1/build/output/knockout-latest.debug.js) and [3.4.2](https://unpkg.com/knockout@3.4.2/build/output/knockout-latest.debug.js) domData implementations.

Tested release and debug paths. Virtual bindings and ordinary elements both received binding state on sampled elements after applyBindings.

## Evidence and limits

Generic data-bind markup, commerce configuration and the ko name alone are ambiguous. Paired inline observable and binding calls are distinctive, though strings can quote them.

Both global builds exposed ko.applyBindings, observable and computed. The 3.5.1 release updated text and 3.4.2 debug rendered a virtual if. With an AMD factory shim, the global disappeared but the __ko__ timestamp expando survived. Bare binding markup lacked the prefix. This private prefix can change or escape bounded sampling.

A module without applied bindings, comments alone or binding state on unsampled nodes may need static bundle analysis.

## Development comparison

Started 27 December 2026 at 23:54 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/4 fixed positives became 4/4 after adding the inline pair. One added debug declaration passed. All three controls stayed clear. The initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jsDelivr corresponds to the two script declarations.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

The [Knockout site artwork](https://github.com/knockout/knockout/blob/f3645c371f2896060f734e70e5e80c65463a824e/img/ko-logo.png) lives on a documentation branch without a distribution license for the logo. The contributor agreement grants rights to the project. No publisher artwork copied. The KO badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.

## Chromium development comparison, 28 December 2026

At 05:36 UTC on `981d491`, the freeze matched 5/5 positives and 0/3 controls. All fixed outcomes held. The added cases matched 2/2 positives and 0/1 controls.

With Knockout 3.5.1 exposed as `ko`, an observable change updates the output and the runtime APIs give a Confirmed finding. A second, private import produced no new global but the sampled element’s `__ko__` property still gave Probable evidence. jQuery 3.7.1 stores data and updates similar markup in the control. It identified jQuery alone. Generic binding attributes cannot establish ownership.
