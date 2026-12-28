# Riot.js

[Riot documentation](https://riot.js.org/documentation/), [9.4.11 compiler](https://unpkg.com/riot@9.4.11/riot+compiler.js) and [3.13.2 compiler](https://unpkg.com/riot@3.13.2/riot+compiler.js).

Modern browser compilation reads riot scripts with src or data-src. Legacy builds also recognize riot/tag. Checked runtime and compiler browser files. The package rule schema currently excludes the underscore in esm/riot_compiler.js.

## Evidence and limits

The [dedicated declaration check](dom.json) recognizes external Riot component scripts and legacy inline tags. The original selector missed a component identified only by its type and `src`. The [acquisition follow-up](#acquisition-follow-up-on-28-december-2026) recovered that case. A custom element or `data-is` alone is ambiguous.

9.4.11 exposed register, component and mount on riot for a registered component and one compiled from source. 3.13.2 exposed tag2, observable and mount for a legacy component. An unrelated game namespace exposed neither group. Rendered tags and legacy _tag metadata are too generic.

A private precompiled component without a global, declaration or recognized delivery would need implementation-specific bundle evidence.

## Development comparison

Started 27 December 2026 at 23:55:17 UTC on `3316a8d`. The ID was absent. The first isolated draft froze only the npm script rule. 3/6 fixed positives became 5/6 after adding compiler declarations. A second selector variant left the same acquisition miss. One added minified compiler declaration passed. Three controls stayed clear. The src-only case failed fixture inspection and moved to development observations. The other initial misses were missing rules. No fixed regressions, control activations or added failures. Focused inspection passed. jsDelivr corresponds to its script declarations.

The separate Chromium checks used local npm files, runtime differences and the browser runtime collector. The removed-loader replay preserves the script timing entry after a locally routed unpkg URL was removed. Private variants ran without a package URL. These correlated development observations are outside the static counts.

Original rules and synthetic examples.

## Popup icon

[Publisher artwork](https://github.com/riot/riot.github.io/blob/7e5a4a61d4017d07da320c73aa73f125d1c26952/img/logo/square.svg). Unchanged publisher SVG. Copyright (c) 2020 Riot. [MIT license](https://github.com/riot/riot.github.io/blob/7e5a4a61d4017d07da320c73aa73f125d1c26952/LICENSE). The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the notice.

## Acquisition follow-up on 28 December 2026

Compare the compiler sources above. An external component with the reviewed type and file extension is a declaration even though it is inert as JavaScript. Retain data-src and inline legacy coverage separately. A custom element, filename or query string alone remains ambiguous. Other extensions, including rewritten URLs, are outside this rule.

Started at 05:35 UTC on `981d491`. One declaration iteration recovered the missing src case at Probable. Fixed hits went from 6/7 to 7/7 with 0/3 control hits. Two added external declarations and the mounted application matched 3/3 with 0/1 new control hits. No compiler source entered the executable queue. The separate runtime experiment below predates the component check. No fixed regressions remained. Focused inspection passed. The jsDelivr findings on explicit asset URLs are expected.

## Chromium development comparison, 28 December 2026

At 05:37 UTC on `981d491`, the freeze matched 6/7 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the unmodified Riot 9.4.6 CommonJS export, registers a component and mounts it without a compiler declaration. The three modern methods gave a Confirmed finding. A native custom element with the same tag and output produced no Riot evidence. The frozen external component declaration remained unmatched under the original selector. The runtime comparison predates the separate selector revision.

## Declaration verification on 28 December 2026

The [page comparison](../../../../docs/research/page-evidence-validation.md#what-the-pages-showed) found two more external component declarations. A `data-src` declaration now reports Probable, consistent with `src`. Empty `src` falls back to `data-src`. The type comparison ignores case. Both forms require the appropriate component extension. Legacy inline tags require nonempty markup. The evaluator could mount both modern external forms with 9.4.11, but the modern inline form did not mount. Its disputed label remains a miss. Neither a custom tag nor a component filename alone earns a finding.

## Riot 3.13.2 browser compiler (dom)

Started 2026-12-28 16:07 UTC on `76b5875343e789fb21be8e1be3edcf3d8378985f`. The rendered development freeze with bundles matched 10/10 positives and 0/4 controls.

The [3.13.2 browser compiler](https://unpkg.com/riot@3.13.2/riot+compiler.js) selects riot/tag scripts and falls back to data-src when src is absent or empty. Keep the .tag requirement because unrelated template loaders also use data-src. Extensionless endpoints remain outside coverage.

Enabled dataSrc on the existing legacy component probe. Two static forms and a dynamically inserted declaration went from 0/3 to 3/3 after fixing this missing rule. The text/x-template control shares the filename and custom element. No compilation or mount is inferred. jsDelivr remains expected on the CDN cases.

One iteration retained the fixed outcomes and matched 3/3 added positives with 0/1 new control hits. The original examples here are reduced declarations and browser simulations. No upstream code or artwork was added.
