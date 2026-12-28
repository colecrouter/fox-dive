# Frontend framework detector review

27–28 December 2026 · Base `3316a8d` · Scored development catalog `4781baf14f504399` · After artwork `225bed9af5838dc2`

The batch covers 15 missing frameworks, seven signal experiments and 11 existing families. React DOM and the two Lit components have separate rows. The Lit product root is unchanged. A declaration, isolated widget or compiled runtime can establish presence. No finding establishes that a framework controls the page.

## Development and independent results

The fixed development set improved from 157 to 198 of 203 positives. All 91 controls stayed clear. Added cases matched 30 of 31 positives and none of eight controls. The new miss was a manual AngularJS bootstrap with the global hidden. Boolean scoring fixtures are outside these counts. The old Solid handler example became a control after a separate DOM Expressions build reproduced the same event registration.

New entries started from isolated first drafts. Where an existing entry had no focused cases, the initial run used new recipes before the rule change. These comparisons measure iteration on known examples. The separate independent page comparison starts with the original catalog, where the 22 new entries were absent.

An evaluator froze 139 inputs and 378 target labels before scoring. Eleven inputs overlapped with development evidence. Excluding these on both sides left 120 positive labels and 227 controls. The original catalog matched 14 positives and the reviewed one matched 63. No fixed regression or control activation appeared. Original inputs improved from 12 to 48 of 91, derived timing cases from 2 to 15 of 29. The mounted subset improved from 4 to 8 of 10. Secondary findings agreed with dependencies or delivery providers. Timing variants are correlated with their originals. This sample cannot estimate deployment prevalence or release accuracy.

A separate evaluator froze minified application bundles. Exact detections went from zero to seven of eight with four controls clear. Elm, Lightning Web Components and Ripple each matched twice. Effect UI matched a mounted 4.2.2 application and missed an unmounted 4.2.0 component declaration. The two cases vary both version and initialization. Plain Effect, developer tooling and ordinary data-eui markup cannot establish the UI layer. The reviewed parser digest was `3710e9563c5aa878e8f5a83a74561361648384f1f9611f4cee0fc4e838ef1aa3`.

A further evaluator froze nine Chromium pages for the existing frameworks. Both catalogs used the same bundle scanner to isolate page-rule changes. Combined findings improved from 7 to 9 of 10 predeclared positives, with 44 negative pairs clear. The remaining Lit umbrella import contributed zero emitted bytes. Restricting that comparison to retained code gives 7 to 9 of 9. Runtime findings rose from zero to six, covering Svelte, lit-html and lit-element. Solid and React DOM still needed JavaScript. A registered native custom element stayed clear.

## Evidence by entry

Fixed and added columns count development positives. Independent columns count only the first frozen page sample, excluding JavaScript scanning. Each link leads to sources, attribution decisions and coverage details.

### Missing frameworks

| Entry | Fixed | Added | Independent page | Scope and remaining risk |
| --- | --- | --- | --- | --- |
| [Stimulus](../../catalog/technologies/s/stimulus/notes.md) | 3 → 6/6 | 1/1 | 0 → 3/3 | An action or API pair can identify a controller. Private shorthand and target-only declarations can miss. |
| [Intercooler.js](../../catalog/technologies/i/intercooler/notes.md) | 2 → 8/8 | 1/1 | 0 → 4/4 | Both attribute modes work. HTMX alone stays separate. A private closure with no declarations may miss. |
| [Backbone.js](../../catalog/technologies/b/backbone/notes.md) | 3 → 4/4 | 1/1 | 0 → 3/3 | No-conflict and bundled versions can hide the constructor group. |
| [Knockout](../../catalog/technologies/k/knockout/notes.md) | 3 → 4/4 | 1/1 | 0 → 4/4 | AMD widgets can escape bounded node sampling. Generic data binding is ambiguous. |
| [Aurelia](../../catalog/technologies/a/aurelia/notes.md) | 3 → 6/6 | 1/1 | 0 → 3/4 | Programmatic starts can hide both the global and bootstrap declaration. |
| [Mithril.js](../../catalog/technologies/m/mithril/notes.md) | 3 → 4/4 | 1/1 | 0 → 4/4 | A short global name or generic virtual DOM tree cannot identify a private renderer. |
| [Riot.js](../../catalog/technologies/r/riot/notes.md) | 3 → 5/6 | 1/1 | 0 → 3/4 | An external non-JavaScript component script with only src is filtered by the collector. |
| [UI5](../../catalog/technologies/u/ui5/notes.md) | 6 → 11/11 | — | 0 → 2/3 | The evidence identifies the family. The two hosts served the same core and follow-up modules were unavailable. |
| [Ext JS](../../catalog/technologies/e/ext-js/notes.md) | 8 → 9/9 | — | 0 → 1/3 | The extjs registry separates tested Sencha Touch. Older builds and partial widgets may lack it. |
| [Dojo Toolkit](../../catalog/technologies/d/dojo-toolkit/notes.md) | 4 → 8/8 | — | 0 → 2/3 | The legacy parser and API are in scope. A full Dijit mount remains untested. |
| [YUI](../../catalog/technologies/y/yui/notes.md) | 10 → 13/13 | — | 0 → 0/3 | Versioned seeds and paired APIs leave query-based combo loaders uncovered without runtime evidence. |
| [Polymer](../../catalog/technologies/p/polymer/notes.md) | 5 → 8/8 | — | 0 → 1/2 | Module pre-upgrade markup can be indistinguishable from native custom elements. |
| [Stencil](../../catalog/technologies/s/stencil/notes.md) | 5 → 6/6 | — | 0 → 1/2 | Ionic and Calcite bundles passed. A hydrated class alone remains ambiguous. |
| [Elm](../../catalog/technologies/e/elm/notes.md) | 2 → 3/3 | — | 0 → 0/2 | Worker output identifies Elm without establishing a rendered UI. Other entry names need accessible code. |
| [Marko](../../catalog/technologies/m/marko/notes.md) | 2 → 5/5 | — | 0 → 0/3 | Interactive serialization varies by compiler. Plain server HTML and nondefault queue names may miss. |

### Signal experiments

| Entry | Fixed | Added | Independent page | Scope and remaining risk |
| --- | --- | --- | --- | --- |
| [Effect UI](../../catalog/technologies/e/effect-ui/notes.md) | 1 → 1/1 | — | 0 → 0/4 | Client, hydration and server probes passed for both 4.2 releases. An unmounted 4.2.0 component export missed. |
| [Ripple](../../catalog/technologies/r/ripple/notes.md) | 0 → 0/1 | 3/3 | 0 → 3/4 | 0.6 client builds passed. The 0.2 build and a package import map remain gaps. Earlier package roots belong to another tool. |
| [Lightning Web Components](../../catalog/technologies/l/lightning-web-components/notes.md) | 0 → 1/1 | 3/3 | 0 → 3/4 | Standalone builds passed. Platform builds remain unverified. The feature flags package shares the global. |
| [FAST Element](../../catalog/technologies/f/fast-element/notes.md) | 3 → 4/4 | — | 0 → 2/4 | Two generations installed the controller after construction. A branded tag alone can precede an upgrade. |
| [petite-vue](../../catalog/technologies/p/petite-vue/notes.md) | 3 → 3/4 | 1/1 | 0 → 4/4 | The private ESM widget removes its identifying directives after mount. |
| [Inferno](../../catalog/technologies/i/inferno/notes.md) | 3 → 3/4 | — | 0 → 3/3 | Private render and compatibility mode share only a short root key. Keep the private mount miss. |
| [SproutCore](../../catalog/technologies/s/sproutcore/notes.md) | 1 → 1/1 | — | 0 → 0/2 | Development used the 1.11 Showcase. Three other apps passed follow-up testing. SC alone is ambiguous. |

### Existing families

| Entry | Fixed | Added | Independent page | Scope and remaining risk |
| --- | --- | --- | --- | --- |
| [React](../../catalog/technologies/r/react/notes.md) | 11 → 11/11 | 2/2 | 2 → 2/4 | A retained factory can identify React before mount. The renderer needs separate evidence. |
| [React DOM](../../catalog/technologies/r/react-dom/notes.md) | 1 → 1/1 | 1/1 | 0 → 0/4 | Hydration and client widgets matched through JavaScript. Runtime page evidence alone can miss. |
| [Vue](../../catalog/technologies/v/vue/notes.md) | 26 → 26/26 | 1/1 | 4 → 4/4 | Vue 2 needs the node binding on the private mount. Vue 3 hydration matched. Petite-vue stayed clear. |
| [Angular](../../catalog/technologies/a/angular/notes.md) | 1 → 1/1 | 1/1 | 1 → 1/4 | Removing both version and scoped styles left the context key. Copied keys can mimic it. |
| [Svelte](../../catalog/technologies/s/svelte/notes.md) | 0 → 0/1 | 1/1 | 0 → 0/3 | Compiler version disclosure survived versions 4 and 5. An isolated scoped class remains weak. |
| [Preact](../../catalog/technologies/p/preact/notes.md) | 1 → 1/1 | 4/4 | 0 → 3/4 | The 10 and 11 client roots share a short key. Exact CDN paths recover delivery without using that key. |
| [Alpine.js](../../catalog/technologies/a/alpinejs/notes.md) | 12 → 12/12 | 1/1 | 3 → 3/3 | The binding survived immediate directive removal. Later teardown can clear it. |
| [Solid](../../catalog/technologies/s/solid/notes.md) | 2 → 2/2 | 1/1 | 0 → 0/3 | DOM Expressions alone installed the same event handler. The new control prevents standalone attribution. |
| [Ember.js](../../catalog/technologies/e/ember/notes.md) | 4 → 4/4 | 1/1 | 1 → 1/4 | A 7.5 application without generated IDs or embedded config retained the dispatcher class. A copy can imitate it. |
| [lit-html](../../catalog/technologies/l/lit-html/notes.md) | 2 → 2/2 | — | 0 → 0/3 | Template and element builds populated the registry. Preserve component grouping. |
| [lit-element](../../catalog/technologies/l/lit-element/notes.md) | 0 → 1/1 | — | 0 → 0/3 | A real subclass populated its separate registry. Template-only use did not. |
| [Qwik](../../catalog/technologies/q/qwik/notes.md) | 1 → 1/1 | 3/3 | 1 → 1/4 | Nested and resumed containers with a known render mode can lack a version. Interactive resume remains unverified. |
| [AngularJS](../../catalog/technologies/a/angularjs/notes.md) | 23 → 23/23 | 0/1 | 2 → 2/2 | Manual bootstrap with disabled debug output and a hidden global remains unmatched. |

The independent page sample also missed all three Lit root labels. Grouping remains separate from exact package identification. Unrecognized CDN variants, missing runtime acquisition, alternative build conventions and ambiguous markup account for uncovered page cases. The [development observations](../../tools/evaluation/fixtures/development/observations.json) retain the Riot and Ripple declarations.

## Artwork and cost

All 36 entries in the 33 families have local icons. The second artwork pass added 26 declarations. The remaining ten already had icons. Deduplication added 24 unique files totaling 17,085 bytes to each browser build. The [packaged credits](../../apps/extension/public/ICON-CREDITS.txt) and entry notes record the sources, changes and terms.

- Nine Simple Icons imports cover Stimulus, Aurelia, Backbone.js, Elm, Marko, Polymer, Stencil and both Lit subpackages. The Lit files share the existing product artwork.
- Nine publisher or archive assets cover AngularJS, Solid, Intercooler.js, Mithril, Riot, YUI, Inferno, Ripple and SproutCore. The AngularJS shield preserves its older colors. Transparent padding around Solid’s flat mark gives the adjacent label a full mark height of clearance.
- Eight original letter badges identify Knockout, Dojo Toolkit, UI5, Ext JS, petite-vue, Effect UI, FAST Element and Lightning Web Components. They avoid uncertain redistribution rights, unrelated namesakes and misleading parent logos.

Chromium checks at 20 and 40 px showed distinct silhouettes and readable badges. The 16 px YUI and SproutCore favicons soften at 40 px. The padded Solid artwork is intentionally small. The [earlier artwork review](artwork.md) records the previous decisions. No upstream implementation code or reference keys were added.

The new checks use existing selectors, bounded runtime sampling, script timing and parser features. Elm inspects conditional expressions. Four other structural checks use aggregate features, which may span chunks. They do not prove a common lexical owner. Optional rendering dependencies stay in the evaluation workspace. There are no new permissions, requests or scoring thresholds.

## Follow-up checks

Two independently mounted YUI releases were detected with one clear control. A Marko 5 client widget responded to clicks but lacked recognizable page evidence. Its control stayed clear.

After rule inspection, a separate evaluator replayed three additional SproutCore applications and default serialized Marko 6.6.0 output. All four matched. Two SproutCore controls stayed clear. Showcase repeated development evidence and was excluded. These checks are separate from the blind totals.

A fresh evaluator also froze a Marko 6.6.1 interactive SSR template before reading the rule. Only the resume queue check fired. An escaped HTML control stayed clear. This verifies the same serialization path on different input.

## Disposition

All 22 new entries are supported for the evidence described above. In particular, the experimental Effect UI API has independent bundle evidence, Marko has independent serialized output evidence and SproutCore has additional runtime replays. The narrower misses remain open. All existing families retain supported status.
