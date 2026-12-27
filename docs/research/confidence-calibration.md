# Confidence calibration, 27 December 2026

**Start with the 27 runtime and CSS routes exercised below. Keep the current Tailwind combinations at Likely.** UnoCSS can reproduce both. Preserve the two-group fingerprint threshold and review ownership when evidence comes from shared code.

This audit covers `ba3260b`. It changes no detectors, labels, thresholds or reference assets. Confirmed means the available evidence identifies the technology's presence. It makes no claim about execution, use, version or who built the site.

## What the engine does

[Page scoring](../../packages/engine/rules.mts) takes the strongest individual check or complete combination. Identifying yields Confirmed and distinctive yields Likely in the [popup](../../apps/extension/results.mts). Repetition adds nothing. A supporting input can participate in a strong combination without becoming independently sufficient.

[JavaScript scoring](../../packages/engine/index.mts) normally grants Confirmed at two base groups or eight expanded groups. Structural evidence alone yields Likely. Bugsnag JS explicitly caps fingerprint confidence. Shared families and runtimes retain their own scope. This asymmetry in defaults is real. It does not establish that a particular page check is better than a particular fingerprint.

Across 35 entries, 60 runtime and 11 CSS checks produce **54 routes**. Count each standalone distinctive or identifying check once, plus each complete combination using either channel once. The 42 supporting inputs are included through their combinations. Of the 54 routes, 51 yield Likely and three yield Confirmed. A key with multiple acquisition methods may fire without a runtime observation.

## Browser replay and proposed changes

Replayed all 224 development recipes in Chromium 161.0.8219.4. Recorded signals and JavaScript decisions, then used [replay](../../tools/evaluation/score.mts) with original and modified compiled rules. The original replay reproduced every target decision. In memory, changed only the 40 candidate routes below from distinctive to identifying. For combinations change only the result. For standalone checks change only the check. The same 27 exercised routes account for the entire observed difference.

| Target outcome | Current | Candidate |
| --- | ---: | ---: |
| Confirmed | 20 | 64 |
| Likely | 93 | 49 |
| Missed positive | 1 | 1 |
| Assigned controls matched | 0/110 | 0/110 |

No reported names changed. The four secondary upgrades were Element Plus and Bootstrap on each other's stylesheet controls, ProseMirror in Tiptap and CKEditor on a ProseMirror control. Each was present. This is a sensitivity test on disclosed examples. The binary labels cannot tell us whether Confirmed is calibrated. More Confirmed results alone are no measure of success.

### First review batch

Each row lists the exact routes to promote and the number of unique target decisions affected within that entry. Preserve the existing combination requirements. Multiple routes can fire on one page.

| Entry | Evidence for presence | Upgrades |
| --- | --- | ---: |
| Alpine.js | Own `_x_dataStack` element binding, comparable to the existing Vue binding | 1 |
| AngularJS | 1.x version with both bootstrap and module APIs | 2 |
| Bitrix | `BX.bitrix_sessid` function | 1 |
| Bootstrap | Modal and Collapse methods under one namespace or one jQuery registration system, or the component CSS signature. A native toggle does not qualify | 5 |
| CKEditor | Editor instance property plus editable surface | 3 |
| core-js | Registry explicitly says global mode. The pure build shares the registry but fails this check | 3 |
| Drupal | Legacy core inventory plus behavior API. Backdrop supplies the alias alone | 2 |
| Element Plus | Switch or Rate selector and declaration signatures. Element UI predecessor controls stayed clear | 3 |
| htmx | Own `htmx-internal-data` element binding | 1 |
| HubSpot | `hbspt.forms.create` function. The reason should describe the API declaration even for a stub | 1 |
| Livewire | Element binding, script configuration URI, legacy token, v3 dispatch and lookup pair, or v2 connection, components and load callback together | 6 |
| MediaWiki | Current ResourceLoader bootstrap plus page name, article ID and module state | 3 |
| Popper | Namespaced create function or legacy overflow modifier function | 2 |
| PrestaShop | Namespaced base URL or storefront token. A bare token can come from thirty bees | 3 |
| ProseMirror | View descriptor plus editable root. A wrapper such as Tiptap can genuinely contain ProseMirror | 3 |
| Sentry | Capture and loader functions together. This identifies the integration even before initialization | 1 |
| Squarespace | Own context object under `Static`, including an empty context | 3 |
| Turbo | Persistent element with ID plus Turbo global | 1 |

For implementation, freeze each entry first. Check that only the listed routes change confidence, preserve reasons and check the secondary findings above. Exact CSS selector signatures currently [exclude identifying](../../catalog/schemas/css.schema.json). Bootstrap components and both Element Plus signatures need changes to that schema and the [compiler guard](../../tools/catalog/plan.mts#L455) before promotion. The in-memory replay bypassed source validation.

### Thirteen candidates without a target activation in this browser set

These have plausible identifying evidence. Check a real output or existing distribution replay for each before shipping. No activation here says nothing about coverage in other test suites.

- Angular scoped attribute with context, Elementor frontend initialization function, Matomo tracker method, TinyMCE init with constructor and WooCommerce AJAX URL. Check a representative release with the property still present after the loader disappears.
- jQuery UI version with widget factory, Slick markup with both plugin and instance, Mixpanel's four-field combination and PostHog's four-field combination. Verify the complete shape against a sibling or wrapper where available.
- Shopify section with Shopify global. Check a theme render alongside a standalone embedded widget. Keep the four weaker pairs below separate.
- Bulma standard and prefixed component variable signatures, plus Mantine's twelve namespaced properties. Replay the published stylesheets and a theme override. The two Bulma signatures share the CSS schema restriction.

### Eleven routes to retain at Likely

- **Reproduced collision.** Both Tailwind pairs match UnoCSS with a supported prefix setting. See the experiment below.
- **Documented shared implementation.** Both [Solid routes](../../catalog/technologies/s/solid/notes.md) rely on DOM Expressions conventions. Review the consuming framework separately.
- **Limited attribution.** Bootstrap's eight `--bs-` names describe a variable namespace. Legacy Bulma uses unnamespaced layout values. A callable `jQuery` alone says less about the implementation than its versioned API. Test specific declarations, component combinations or the version property. No competing build was reproduced for these three here.
- **Limited scope.** The four Shopify global pairs with a cart, CDN, image path or timing group use an untyped global. Check whether an embedded storefront or independent theme adapter accounts for these before attributing the host platform. A Shopify integration and a Shopify-hosted storefront are different claims. No collision was established here.

Retain the three existing Confirmed routes for React and Vue mount bindings and Sentry SDK metadata. Together with the 40 candidates and 11 retained Likely routes this accounts for all 54.

## Tailwind and the nearest alternative

In a temporary npm installation, compile the following cumulative class sets with Tailwind 3.4.17 (PostCSS base, components and utilities) and 4.1.0 (compile package index.css and build candidate tokens). Compare Windi CSS 3.5.6 with preflight and UnoCSS core 66.5.4 with each matching Wind preset version. Inject each stylesheet separately into Chromium, call [discover](../../packages/browser/discover.mts) with the compiled catalogue plan and score the observed booleans with `mergePage`.

1. `flex p-4`
2. Add `ring-2 ring-blue-500 shadow-md`.
3. Add `border-spacing-2 inset-ring-2 inset-ring-blue-500`.

Tailwind 3 matched rings and spacing on all three. Tailwind 4 missed the minimal case, matched rings and inset on the second and all groups on the third. Windi emitted rings alone. Default UnoCSS emitted no qualifying groups. All 15 sheets were readable without truncation. The separate Tailwind 2.2.19 minified distribution reached the collection budget with rings alone. That miss is inconclusive.

For the collision, repeat with `variablePrefix: "tw-"` and add `ring-inset ring-offset-2 ring-offset-white` to the third set. This is the complete generation step for the extended example with the two UnoCSS presets.

```js
import { createGenerator } from "@unocss/core"
import wind3 from "@unocss/preset-wind3"
import wind4 from "@unocss/preset-wind4"

const classes = "flex p-4 ring-2 ring-blue-500 shadow-md border-spacing-2 inset-ring-2 inset-ring-blue-500 ring-inset ring-offset-2 ring-offset-white"
for (const preset of [wind3, wind4]) {
  const generator = await createGenerator({ presets: [preset({ variablePrefix: "tw-" })] })
  const { css } = await generator.generate(classes)
  console.log(css)
}
```

Wind3 matched rings and spacing even on the minimal case. Wind4 matched all three groups on the extended example. No CSS was hand-edited. This proves an alternative generator can produce the evidence. Its prevalence is unknown. Test compiler-specific declaration values or output structure against these builds before increasing confidence. The two explicit browser script routes and the Tailwind style type can already confirm presence.

## Controls that test activity

[ProseMirror](../../catalog/technologies/p/prosemirror/notes.md) retained an own `pmViewDesc` with value `undefined` after teardown. [CKEditor](../../catalog/technologies/c/ckeditor/notes.md) retained a null instance on a former Decoupled root. Both are real traces of the product. Keep these as tests of whether an editor is still mounted. Review the presence expectation separately. Inline teardown can remove the evidence altogether.

[MediaWiki](../../catalog/technologies/m/mediawiki/browser.json) exposes all three typed runtime signals in the split-script control. The single-script condition rejects it solely because declarations were separated. Test a runtime-only conjunction and review the string article ID and missing module state cases as weaker declarations. Keep inert text and comments separate. Do not promote the presence of an accessor or read its value.

An imported package, a publishing stylesheet and a removed editor can each establish different facts. Verify the observable artifact and the product scope before changing any labels. Preserve frozen comparisons. Report any relabeling separately from detector gains.

## Fingerprint comparison

Ran [the scoring replay](scoring-audit.md#reproduce) without an external manifest. The current census contains 44,617 keys in 16,549 groups across 89 records. Of these, 47 have one source module. A shared module alone says little about function independence. The table counts fingerprint qualifications before product scope and confidence caps.

| Input | Two groups | Three groups | Control activations at two |
| --- | ---: | ---: | ---: |
| Primary builds | 249/252 | 249/252 | No controls |
| Export judgments | 212/226 | 208/226 | 0/16,742 |
| Development | 38/40 | 35/40 | 0/31 |
| Baseline | 8/9 | 7/9 | 0/9 |
| Disclosed holdout | 8/9 | 8/9 | 0/9 |

The export checks contributed to selection. The external challenge scripts from the earlier audit are outside this replay. These results cannot establish comparative precision across channels. The three development losses are gl-matrix, Sentry transport and Zustand. Seven browser targets matched via JavaScript alone in the isolated JavaScript view, all Confirmed, including a two-group Sentry match. They overlap the other evidence and are not seven additional recoveries.

Review competing ownership at the source group level. The [PouchDB investigation](comparison-trial.md#independent-pouchdb-validation) documents a shared compatibility feature. The [Bootstrap Button investigation](../../catalog/technologies/b/bootstrap/notes.md#standalone-button-investigation-27-december-2026) found a wrapper and two nested views of one filter. Keep the current threshold and Bugsnag cap. A higher global threshold loses coverage without resolving the ownership question.

## Implementation order

1. Review the 24 exercised runtime routes first. Replaying just these upgrades moved 38 target results and two secondary editor findings to Confirmed. This needs no new scoring system.
2. Decide whether to allow reviewed selector signatures to be identifying. Add schema and compiler tests together before promoting the three exercised CSS routes. These account for six more target upgrades.
3. Review the teardown and split-script labels separately. Validate the 13 unexercised candidates with focused evidence. Preserve genuine competing implementations as controls.
