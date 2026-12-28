# Riot.js

[Riot documentation](https://riot.js.org/documentation/), [9.4.11 compiler](https://unpkg.com/riot@9.4.11/riot+compiler.js) and [3.13.2 compiler](https://unpkg.com/riot@3.13.2/riot+compiler.js).

Modern browser compilation reads riot scripts with src or data-src. Legacy builds also recognize riot/tag. Checked runtime and compiler browser files. The package rule schema currently excludes the underscore in esm/riot_compiler.js.

## Evidence and limits

A riot data-src or inline riot/tag script declares a component. A custom element or data-is alone is ambiguous. External non-JavaScript script types with src are ineligible for selector acquisition. The src-only case remains a disclosed positive miss.

9.4.11 exposed register, component and mount on riot for a registered component and one compiled from source. 3.13.2 exposed tag2, observable and mount for a legacy component. An unrelated game namespace exposed neither group. Rendered tags and legacy _tag metadata are too generic.

A private precompiled component without a global, declaration or recognized delivery would need implementation-specific bundle evidence.

## Development comparison

Started 27 December 2026 at 23:55:17 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/6 fixed positives became 5/6 after adding compiler declarations. A second selector variant left the same acquisition miss. One added minified compiler declaration passed. Three controls stayed clear. The src-only case failed fixture inspection and moved to development observations. The other initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jsDelivr corresponds to its script declarations.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Publisher artwork](https://github.com/riot/riot.github.io/blob/7e5a4a61d4017d07da320c73aa73f125d1c26952/img/logo/square.svg). Unchanged publisher SVG. Copyright (c) 2020 Riot. [MIT license](https://github.com/riot/riot.github.io/blob/7e5a4a61d4017d07da320c73aa73f125d1c26952/LICENSE). The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the notice.
