# Detection effectiveness, 26 December 2026

**Keep the two-group fingerprint threshold.** Reducing it to one would recover no missed rendered target or full catalogue bundle in this replay. It would admit 13 unsupported secondary package attributions on 10 distinct application bundles. The next promising work is component markup for unstyled Element Plus applications.

This is a development audit at `39cac9b`. Labels, thresholds, detector rules and reference assets were held fixed. Repeated variants and examples used to author rules are included. These counts measure this corpus only.

See the [confidence calibration audit](confidence-calibration.md) for the separate review of Likely and Confirmed findings.

## What the browser added

Across 44 technologies, inert initial markup matched 13 of 96 positives, final page evidence matched 85 and combined evidence matched 86. All 93 assigned controls stayed clear in each view. Of the 189 recipes, only 52 positives and 27 controls supplied an application bundle. Inline setup ran in Chromium but was outside the bundle scan.

- Seven positives matched from JavaScript alone. Six already matched from page evidence (React, Vue 3 and four Sentry variants). Sentry browser breadcrumbs was the only additional match.
- Eight matches required combining page sources. Three CKEditor and three ProseMirror cases needed both an editor surface and a runtime binding. Shopify combined a section with navigation timing, and Turbo combined a persistent element with a runtime global.
- In 73 of the 85 page matches, dropping at least one particular active key lost the combined match. In the remaining 12, no single removal lost it. Six had JavaScript backup. The others were three Bootstrap themes, Element Plus CSS, Select2 and Splide. A single omission can still lower confidence. Treat this as a way to design contrasting cases, never as a deletion list.

## Ten unresolved browser cases

| Cases | Observed evidence and recommended disposition |
| --- | --- |
| Element Plus ElSwitch and ElRate | Both mounts exposed Vue. ElRate also fired a supporting Element class. The styled variants matched. Test the component structures below. |
| MapLibre custom marker | The button retained the marker and anchor classes but lacked the default SVG. Compare copied styles and custom Mapbox markers before relaxing the rule. |
| Bootstrap programmatic button | Only generic button classes and pressed state remained. A native toggle is a lookalike. Keep abstaining without corroboration. |
| HubSpot and Typeform | The late frame lacked a region. The live embed had an ID without options. Test genuine minimal integrations and copied or inactive placeholders before changing either rule. |
| MediaWiki | The synthetic ResourceLoader bootstrap had no generator or skin wrapper. Investigate typed runtime properties against the existing inert and commented lookalikes. |
| PrestaShop, Livewire and Squarespace | A token without URL configuration, a legacy token alone and an empty context without a website ID supplied less evidence than the current checks require. Keep these conservative boundaries. |

Only the first four cases supplied bundles. None of those had a direct target qualification record. Zero votes cannot establish whether a suitable reference exists or distinctive code survived. The six inline or markup cases lack a scanned bundle. Runtime differences start after inline setup, so an empty diff cannot rule out a global created during parsing.

### Element Plus exploratory checks

In isolated local Chromium pages, test each structure once per page, regardless of the number of matching descendants.

- `.el-switch > .el-switch__core > .el-switch__action`
- `.el-rate[role=slider] > .el-rate__item > .el-rate__icon > svg`

Both matched the default and disabled mounts of Element Plus 2.14.10 (disabled model values true and 3 respectively). Neither matched the corresponding Element UI 2.15.14 component mounted with Vue 2.7.16. Neither fired on 1,106 distinct negative HTML strings parsed inertly across development fixtures, evaluation files and disclosed development examples. Many are unrelated controls. The selectors were chosen after seeing the misses. Check another release, custom icons, SSR, copied markup and independent controls before promotion.

## What a single vote would buy

The 71 complete [bundle recipes](../../tools/evaluation/bundles.mts) matched 38/40 positives and 0/31 controls. Both missed gl-matrix recipes retained zero target groups. The [isolated export replay](scoring-audit.md#single-export-replay) again matched 51/57 positives and 0/48 controls. A single group would add only gl-matrix `mat3.normalFromMat4` and `mat3.invert` in that overlapping sample. Vue 2 had one direct group on its rendered positive but already matched through runtime.

The assigned controls miss the main risk. These currently unqualified records would meet a one-group base threshold on rendered pages.

| Candidate | Application | Recipes | Distinct bundles |
| --- | --- | ---: | ---: |
| Effect | Bootstrap | 3 | 2 |
| redux | Element Plus | 5 | 3 |
| markdown-it | Ant Design and Font Awesome | 3 | 3 |
| culori | Emotion and Material UI | 2 | 2 |

For each, the named package was absent from the renderer lockfile and the emitted module paths. The application bytes matched the original recipe signature. This supports rejecting package attribution even if vendored code shares an implementation. Two other single votes were genuine Vue 2 imports via the `vue2` alias. The 13 candidates are potential additional names, not 13 assigned-control failures.

As a separate check, the production index yielded nine single-group retained-package judgments and zero single-group nonmember judgments across 202 cached export controls. Those controls inform reference selection. Their clean result did not generalize to the application bundles.

## Replay

Use the [development setup](../evaluation.md#comparing-development-cases) and trainer dependencies. The development scanner asset digest was `4adb774f3587c17b38962b694065ad7555a48894ba65f2bc04396d19a641f470`.

1. Evaluate each ID with a trusted browser recipe using `vp exec node tools/catalog/cli.mts evaluate ID --runtime-diff --jobs 2 --json`. Filter to Chromium rows. Count each signature once. Compare `views.initial`, `views.page`, `views.javascript`, individual page views and the top-level match. For omissions, test whether any `without` item loses the match.
2. Inspect all qualifications with one base group, no structural match and no expanded qualification. Separate target from secondary records. Rebuild with the [renderer settings](../../tools/evaluation/render.mts), verify the signature, group identical script bytes and inspect esbuild output inputs with positive bytes, including aliases.
3. Repeat the linked single-export procedure separately. For the cached comparison use the [scoring audit](../../tools/fingerprints/scoring.mts) export logic, counting distinct packed base votes per non-namespaced record and comparing with each control’s retained package list. Production catalogue SHA-256 was `db0f0c6ed4afb00159683ef2db0101bcf0d9dac33b4db053926e021272eaf80d`.

## Follow-up, 27 December 2026

Replayed all 189 original Chromium signatures after the catalogue changes. Four positives recovered (Element Plus Switch and Rate, MapLibre custom marker, MediaWiki initialization), bringing the original set from 86/96 to 90/96 with 0/93 assigned control matches. All 14 added positives matched and all 20 added controls stayed clear. They include examples designed alongside the rules. Keep them separate from the original comparison.

The remaining six positive labels are unchanged. Before tuning on them again, separate the attribution question from the availability of evidence.

| Case | Next decision |
| --- | --- |
| [HubSpot placeholder](../../catalog/technologies/h/hubspot/notes.md) | Review the label. The publisher loader rejected the supplied ID even though the absent region can default to na1. |
| [Typeform standalone declaration](../../catalog/technologies/t/typeform/notes.md) | Decide how to label a bare live ID consistently with the placeholder control. Loading and loaded states are now covered separately. |
| [Livewire token](../../catalog/technologies/l/livewire/notes.md) | A string token also occurs on a negative page. Use an actual legacy startup capture to determine which initialization evidence survives. |
| [PrestaShop token](../../catalog/technologies/p/prestashop/notes.md) | Check whether a deployed storefront emits only this property after initialization. Compare a stripped storefront with the fork and copied snippets. |
| [Squarespace empty context](../../catalog/technologies/s/squarespace/notes.md) | Review the empty stub against initialized publisher contexts. All three sampled demos also exposed a head marker and site CSS. |
| [Bootstrap programmatic Button](../../catalog/technologies/b/bootstrap/notes.md) | The component really ran. Its native lookalike has the same button state. Test isolated script attribution across builds and controls before changing DOM rules. |

A higher count on new cases does not resolve these disagreements. Only the Bootstrap example supplied an application bundle, and it had no direct target votes. Lowering the vote threshold still cannot recover any of the six.

## Presence review, 27 December 2026

A distinctive product declaration counts even when initialization fails. The finding records the observed declaration. A claim about successful execution would require separate evidence. Keep controls for plausible alternate ownership, such as a fork sharing a token name or an unrelated product using the same class.

Before changing any expectations, the five focused development comparisons recovered six positives and activated eleven previous controls. Nine carried Typeform live IDs, one declared a HubSpot form with an unsupported region and one set a legacy Livewire token. Retained their inputs as positives under the presence rule. The HubSpot loader on the unsupported host alone stayed clear. The original comparison reported regressions for all three affected entries. No trial or holdout data changed.

The browser subset gives a separate view of those results. On the 223 recipes from `8e4c103`, matches rose from 104 to 109 of the same 110 positives. The late HubSpot frame, Typeform live declaration, Livewire token, PrestaShop storefront token and empty Squarespace context account for the gain. Three of the original 113 controls matched (two Typeform, one Livewire). No secondary names changed. Reclassifying those three and adding one literal empty Squarespace context gives 113/114 positives and 0/110 assigned control matches. These are development results and include cases used to select the rules.

The remaining browser miss is [Bootstrap Button](../../catalog/technologies/b/bootstrap/notes.md#standalone-button-investigation-27-december-2026). Five releases shared six candidate functions. The event and Data registries merit separate attribution tests. Counting a packaging wrapper or two nested forms of one filter would inflate the evidence.

## Inline declaration audit, 27 December 2026

Started at 18:40 UTC on `5c5ffae`. The development catalogue moved from `2ddb621fc2660132` to `5d7e971fbb73f6e3` in one iteration. No labels, evidence primitives or confidence thresholds changed.

Across 238 entries, inspected string HTML cases from catalogue fixtures, evaluation files and the four [development input files](../../tools/evaluation/fixtures/development/). Of 1,646 inputs, 56 supplied executable inline text through the [collector](../../packages/browser/discover.mts). Scored the original inputs with all their supplied channels. These are labelled rows, including repeated snippets. No inference about population accuracy follows.

- Fixed inline subset: 26/42 to 40/42 positives. All 14 controls stayed clear. No secondary names changed. The 14 recovered declarations all yielded Likely.
- Hotjar's lone `hj()` call also occurs in unrelated local event code. The Apple Pay example tests browser capability using `canMakePayments()`. Neither establishes a product-specific integration on its own. Kept both unmatched labels.
- The wider focused evaluations below include rendered cases where available. They overlap the inline subset. Fixed matches went from 154/177 to 168/177. All 63 controls stayed clear and no existing positive changed confidence. The 19 added examples all yielded Likely. MapLibre, Monaco and KaTeX already passed their fixed cases but required unrelated options, a DOM lookup or a local stylesheet.
- Replayed the 50 inline rows for these 13 entries as inert module script bodies in Chromium. The inline probe keys agreed with the static evaluation. The separate [application and CDN replay](independent-validation.md) retained its findings across 16 applications and 11 declarations, with 0/50 assigned control hits.

| Technology | Fixed before | Fixed after | Added hits | Control hits |
| --- | ---: | ---: | ---: | ---: |
| [statsig](../../catalog/technologies/s/statsig/notes.md#inline-presence-27-december-2026) | 4/5 | 5/5 | 3/3 | 0/2 |
| [mixpanel](../../catalog/technologies/m/mixpanel/notes.md#inline-presence-27-december-2026) | 15/16 | 16/16 | 2/2 | 0/8 |
| [maplibre-gl-js](../../catalog/technologies/m/maplibre-gl-js/notes.md#inline-presence-27-december-2026) | 19/19 | 19/19 | 1/1 | 0/5 |
| [monaco-editor](../../catalog/technologies/m/monaco-editor/notes.md#inline-presence-27-december-2026) | 8/8 | 8/8 | 1/1 | 0/3 |
| [katex](../../catalog/technologies/k/katex/notes.md#inline-presence-27-december-2026) | 10/10 | 10/10 | 2/2 | 0/4 |
| [hubspot](../../catalog/technologies/h/hubspot/notes.md#inline-presence-27-december-2026) | 26/29 | 27/29 | 1/1 | 0/6 |
| [quill](../../catalog/technologies/q/quill/notes.md#inline-presence-27-december-2026) | 7/8 | 8/8 | 1/1 | 0/4 |
| [ace](../../catalog/technologies/a/ace/notes.md#inline-presence-27-december-2026) | 7/8 | 8/8 | 1/1 | 0/3 |
| [livewire](../../catalog/technologies/l/livewire/notes.md#inline-presence-27-december-2026) | 15/18 | 17/18 | 2/2 | 0/3 |
| [mediawiki](../../catalog/technologies/m/mediawiki/notes.md#inline-presence-27-december-2026) | 10/13 | 12/13 | 1/1 | 0/5 |
| [squarespace](../../catalog/technologies/s/squarespace/notes.md#inline-presence-27-december-2026) | 16/19 | 18/19 | 2/2 | 0/9 |
| [prestashop](../../catalog/technologies/p/prestashop/notes.md#inline-presence-27-december-2026) | 13/18 | 15/18 | 1/1 | 0/8 |
| [meta-pixel](../../catalog/technologies/m/meta-pixel/notes.md#inline-presence-27-december-2026) | 4/6 | 5/6 | 1/1 | 0/3 |

The nine other misses across these entries involve a HubSpot snapshot and unsupported header, Livewire and MediaWiki request timing, a Meta Pixel noscript image, three PrestaShop theme or cart cases and a Squarespace comment. None supplies an executable inline declaration.

The [inline probes](../evidence.md#dom) compare case-sensitive text in individual scripts. Comments, strings and longer identifiers can contain the same fragments. Formatting changes, computed imports, renamed bindings, removed nodes or unavailable code can hide them. An import or constructor establishes a declaration only. No SDK execution, consent, request success or version is inferred.
