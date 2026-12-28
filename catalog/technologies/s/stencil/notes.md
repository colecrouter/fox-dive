# Stencil

Compare [output targets](https://stenciljs.com/docs/output-targets), [Ionic 8.8.22](https://unpkg.com/@ionic/core@8.8.22/package.json) and [Calcite 2.13.2](https://unpkg.com/@esri/calcite-components@2.13.2/package.json).

I bundled an ion-button in two ways with esbuild, calling defineCustomElement from the component module and defineCustomElements from the lazy loader. Both rendered a shadow button and acquired an own __stencil__getHostRef in Chromium with a local base URL. A calcite-button built with Stencil 4.20.0 had no such host property. Its minified component bundle and Ionic’s 4.45.8 lazy bundle retained the same host metadata, instance values, readiness and slot relocation properties. The compact Ionic component mangled several names while retaining the explicit host hook. A native element and Lit lacked the hook. Generic hydrated classes, theme styles and custom tags are ambiguous. The property set may span chunks and establishes runtime presence only.

The isolated native parser replay matched all three esbuild bundles, including the compact component through the host lookup and host element pair. Polymer, Lit and native-element controls remained clear. A build hiding both sets of names and the element hook remains uncovered.

Original rules and reduced fixtures. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with initial page evidence matched 5/6 fixed positives. One iteration recovered one missing-rule case for 6/6. All 3 controls stayed clear, with no regressions or added cases. The only secondary finding was the expected jsDelivr provider. These are development checks, including reduced browser states.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/stencil.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
