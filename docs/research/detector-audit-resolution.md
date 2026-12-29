# What a detector pass must prove

28 December 2026 · Starting revision `981d491`

**The earlier process let a successful example close a whole product.** Seven of 33 fullstack entries passed without an independent positive hit in either published round. All 33 positive browser recipes on the 21 new fullstack entries ran without an application bundle. A browser could faithfully report state that the test had assigned. Independent evaluators often received an inert page that could never expose that state. The [historical review](detector-workflow-review.md) reconstructs all three expansions and separates what the retained records establish from what they leave uncertain.

A useful unit of work is one **delivery variant and observable channel**. For example, “Blitz’s legacy JSON declaration in the DOM” and “Blitz’s HTML response header” need different evidence. A finding identifies the presence of a technology or declaration. Its reason tells the user what Fox Dive saw. It need not establish that the technology runs the entire application.

## Where the workflow failed

| Failure | Evidence from earlier work | What changes the decision now |
| --- | --- | --- |
| A successful development run hid unmeasured targets. | 76 of 281 entries had no scored input. 85 of 108 JavaScript entries lacked a standalone positive replay. | [CI](../../.github/workflows/verify.yml) runs the full selection with rendering and bundle analysis. Every target needs a positive and a control. Missing replays, skipped inputs and control hits fail the check. |
| Passing through the wrong channel counted as success. | One runtime hit could mask a broken script detector. A simulated global could pass a browser test. | [Snapshots](../../tools/evaluation/research.mts) retain the individual final views. The [report](../../tools/evaluation/coverage.mts) lists missing activations and whether a bundled app supplied runtime evidence. The independent runtime test requires a working application and a control. |
| A case could be too close to the author’s example. | A working Ripple app on another CDN served the same client bytes. No exact HTML signature identified that overlap. | Freeze sources, labels, parent inputs and hashes before showing the draft. Check exact and semantic overlap. Keep original, derived, simulated and excluded counts separate. Preserve first scores after disclosure. |
| Assignments and verdicts could outlive their evidence. | A helper could default a record to pass. Eleven fullstack requests for revision became passes on unchanged drafts. Files, reviewer IDs and role aliases alone could not explain those promotions. | The [batch command](../../tools/catalog/batch.mts) checks actual files, full-tree hashes, comparisons, fixtures, explicit verdicts and measured outcomes. The coordinator verifies worker identity, independence and source provenance. A decline, a freeze or a path to a report cannot substitute for finished work. |
| Integration erased open questions. | Once an entry shipped, the former generated backlog stopped showing it. Several notes kept saying review was pending. | [The backlog](../backlog.md) now opens with measured misses, diagnoses and next experiments. Supported entries also retain untested or unavailable channels and missing research records. Review notes link to the completed comparisons. |

### Run the next assignment

1. The coordinator selects a distribution from the [open questions](#open-questions) or backlog. Name the competing product, decisive signal, acquisition path and release range. Give a bounded worker a concrete artifact such as a package file inventory, working neighboring application or reproducible build. If it returns only a baseline, reassign the missing work.
2. A fresh evaluator freezes original inputs and controls for each claim before seeing development evidence. Record the actual workers and access boundaries privately. Keep the author, reviewer, evaluator and coordinator separate. A shared filesystem does not enforce independence.
3. The author copies the original entry and freezes it **before changing even the notes**. Run all existing views on both sides. Name the release, interaction, expected signal and strongest lookalike. Keep a failing case when the evidence cannot distinguish its source.
4. The reviewer chooses one positive signature and applicable control signature per claim, verifies the actual channel, inspects secondary findings and explains every miss. The evaluator then replays both builds against the private freeze. A pass requires an original hit and an original control for **each** claim, with no regression or collision. Related variations cannot rescue a zero-hit original cohort.
5. The coordinator reconciles the reports, chooses an explicit disposition, and records how to reopen a deferral. Check installed entries against the reviewed revisions and deferred entries against their originals. Run the [whole catalog](../evaluation.md#catalog-wide-development-check) and the full build. The [step-by-step guide](contribution-trial.md#batch-handoffs) includes schemas, commands and role-specific assignments.

### What to give a faster worker

In this audit a Terra worker returned usable runtime cases for jQuery, Inferno, petite-vue and WooCommerce. A later handoff completed the pinned installs but left freezes in progress. A follow-up supplied Knockout, Backbone and Stimulus, and reported that the jQuery UI example could not compile with top-level `await`. Another worker finished the missing comparisons. The [working progress bar](../../catalog/technologies/j/jquery-ui/browser.json) loads the version, widget and progress bar modules in order. Its control uses jQuery alone. The [runtime report](runtime-coverage.md) records both completed and isolated cases.

A second Terra assignment mapped all 64 unbundled runtime positives to the right entries and keys. The first classification left 23 entries unresolved. A separate reviewer read the actual application traces and author reports. For example, the Expo Router static build had set the hydration key, while neither the loader nor the prefetch key had equivalent evidence. The [source review](runtime-source-review.md) records the supported claims and the next comparison for each entry.

That experience suggests a practical division of work. Hand a worker a specific release, its nearest dependency and the expected interaction. Ask for a runnable positive, a control, a freeze and an observed key, or the exact failed build step. Check the returned artifacts before assigning the next stage. A package install or a freeze can be complete while the experiment is still open. Keep cross-product attribution, review and the final decision separate. These assignments differed in difficulty and context, so they do not rank the models.

## Live handoff trial

Two assignments used separate author, reviewer and evaluator contexts. The evaluator froze releases before the first development edit. Both drafts started from exact entry copies on plan `6a14110047f11acf`. The task tested whether a reviewer could justify the claimed variant, including a justified deferral.

### Hydrogen CartForm

**Defer the DOM rule.** The initial three successful cases all used Perf Kit. Neither new CartForm case matched. One was a single merchandise line on the 2025.1.1 Remix route. The other used two products at a custom 2026.4.4 React Router route. Three competing controls stayed clear.

A compatible React Router application rendered the same form and handled the same POST. The reviewer reproduced the 2025 HTML and action results byte for byte without loading any Shopify modules. A second pair compared Hydrogen with standalone Hydrogen React. The cart plus streamed analytics fields also matched after normalizing hidden-input attribute order. The [earlier application audit](fullstack-validation.md#trusted-chromium-comparisons) independently found a shared hosting declaration. These observations rule out three tempting shortcuts in this sample.

The pilot exposed a flaw in the first revision of the new validator. An aggregate DOM activation from Perf Kit could satisfy the check even though both cart cases missed. The [review format](../../tools/catalog/handoff.mts) now links each claim to the particular positive and control used to judge it. A named miss, wrong channel or reused positive for two variants on the same channel fails. The reviewer must still verify the semantics of each selected row. A file hash cannot prove that a label is truthful.

The original Hydrogen entry stays intact. At 06:54 UTC a separate development freeze retained 3/3 hits and 0/7 control hits. The [disclosed markup reductions](../../tools/evaluation/fixtures/development/observations.json) and [competing forms](../../tools/evaluation/fixtures/development/controls.json) now add 0/2 and 0/3. They remain visible even though the isolated draft was declined. The independent holdout stayed sealed after the review requested revision.

### Blitz declarations

**The first assignment failed its combined claim.** The author retained 2/2 positives and 0/5 control hits and added 4/4 positives and 0/1 control hits. Review confirmed the dedicated JSON declaration and HTML response in the selected releases. The independent evaluator then ran both catalog modes on previously sealed applications.

| Original claim | Historical | Candidate | Controls hit | Decision |
| --- | ---: | ---: | ---: | --- |
| Serialized state in the DOM | 0/1 | 0/1 | 0/1 | Inconclusive. The 0.43.0 app carried SuperJSON inside Next data. One other route shared a development deployment and build. |
| Framework declaration on the HTML response | 0/1 | 1/1 | 0/1 | The 0.45.5 sender identified Blitz. Stock Next serving the same app did not. |

The passing header did not compensate for the DOM miss. An attempted `ship` disposition was rejected. The two original entry digests still matched when `batch --integrated` closed this first round. At 07:03 UTC a new baseline preserved 2/2 hits and 0/5 control hits. Disclosed reductions of the missed 0.43.0 state and stock Next with SuperJSON now run as a known miss and control. No host or serializer rule was added.

**The [narrower assignment](blitz-declaration-validation.md) passed.** The evaluator froze ten new applications before authoring. A different reviewer checked the declaration sources against stock Next.js and a new evaluator replayed both catalog modes. Four applications used release and channel pairs that had already been examined. After setting them aside, the dedicated script recovered 3/3 applications on 0.34–0.35. The response header recovered 1/1 on 0.45. Neither Next.js control matched. Both rules were unchanged from the first draft. The installed tree matches the reviewed revision `3d22584c959050bb`. The earlier 0.43.0 miss remains in development.

The initial decision receipt had SHA-256 prefix `70e470473d796e55`. The later receipt included the installed narrow revision. When the receipt format gained explicit claim names, we regenerated the first receipt against the original two trees and the second against the installed tree. After removing the new names, both records exactly matched their originals. The updated receipt prefixes are `88c3688073eac355` and `fbf38ae4437041fe`, respectively. Keep these records separately. The first decision applies to an earlier catalog.

### Additional checks on the workflow

The independent CLI rehearsal omitted existing jQuery browser recipes from a baseline. The first validator allowed the later run to treat those old cases as additions. The corrected freeze records the original directory digest and skipped browser and script cases. The complete comparison retained 18/18 hits and 0/7 control hits. The incomplete baseline was rejected. Other rejected handoffs included changed Ajv scanner sources, stale reviews, fake artifact paths, missing controls, a wrong channel, an unexcluded duplicate and an edited deferral. A [routing test](../../tools/catalog/batch.test.mts) also checks incomplete freezes. A simulation, derived control or inert capture cannot fill a missing application slot. The assignment goes back to the evaluator before an author starts. These are workflow tests, outside all accuracy measurements.

A second rehearsal combined a retained original hit with two apparent recoveries on related and simulated inputs. The first summary printed two recoveries next to a single original test. [Decision counts](../../tools/catalog/batch.test.mts) now use the same population for hits, recoveries, controls and exclusions. A collision still blocks approval in any group.

A final independent review found three more ways to hide a gap. Checkout metadata let a shared Shopify CDN URL appear decisive. An Express header with no request counted as a timing control. Narrowing the Next.js data selector broke a real DOM path while the response header kept the combined result green. The [handoff tests](../../tools/catalog/batch.test.mts) now require a contributing signal and an exercised control. The [scoring tests](../../tools/evaluation/evaluation.test.mts) preserve a real multi-signal combination and expose the lost DOM path. The independent report now records the original contributing channels on prior positive hits. A lost contribution on the assigned channel blocks a pass.

Three fresh evaluators tested [Qwik City, Vike and Remix](runtime-source-review.md#what-changed-when-we-ran-the-applications) in 16 working applications and controls. A click in the Qwik City recipe set a global that real applications supplied only after navigation. Vike server routing never supplied the client property even though both routing modes matched. Delaying Remix modules exposed a second mistake. Runtime repeated one key in a pair the DOM already supplied and received credit for the whole finding. The [handoff](contribution-trial.md#batch-handoffs) now checks runtime alone and the page without it. A named partner allows an otherwise insufficient runtime signal to qualify when both sources contribute and runtime is necessary. The reviewer must still verify the actual distribution and interaction.

The [two local installations](runtime-source-review.md#what-initialization-can-remove) showed why initialization belongs in the assignment. MediaWiki’s runtime keys appeared before ResourceLoader started. On PrestaShop, starting the wishlist module made both runtime checks disappear while the product remained detectable. The worker should compare the declaration, the running application and the same behavior in the closest control. A single screenshot or final product name cannot resolve the difference.

### Reproducing a JavaScript handoff

A clean build in another directory passed all 19 verification steps. The plan, JavaScript index, signal table and all 2,780 development decisions agreed with the original checkout. **The evaluator still could not submit a matching JavaScript receipt.** The two development scanner digests began with `fc497609d63dd476` and `22c1d9d39f5a32c1`. Their WASM files contained different absolute paths for the same structural detector. Stripping the Rust binary left these source locations intact.

The [build](../../tools/wasm.mts) now gives the scanner crate a fixed source prefix. The [regression test](../../tests/archives.test.mts) failed against the original binary. Independent rebuilds at the two paths produced byte-identical WASM on the same toolchain. The validator still requires the exact scanner digest. Different toolchains or dependency locations can produce different binaries. The [handoff guide](contribution-trial.md#batch-handoffs) explains what to compare before scoring.

## Integrated results

The integrated full catalog was `770f75fcf7307e8b` and production was `d9152efcf3889b96`. After the [rebuild check](#reproducing-a-javascript-handoff), the final scanner asset digests began with `1a03b510affebacb` for development and `893e521fcbe205d1` for production. The packaged extension and both scanners used the same WASM, SHA-256 prefix `3407118bccb34974`.

Local verification passed all 19 steps, including 343 Node tests, 1,232 browser tests and 12 Rust tests. The separate catalog-wide check passed with no skipped inputs or unclassified gaps. We checked all 2,329 non-Markdown source files against a clean export in another directory. Both builds produced identical compiled catalogs, scanner files and provenance. Both runs reproduced all 2,780 decisions, contributing channels and diagnostics. The final snapshot digest starts with `d1d93b1d5b9e2786`. Timings and 13 rendered markup previews differed across runs. Those previews concerned CKEditor, Element Plus, ProseMirror and Select2. None changed input identity or scoring.

| Development inputs | Strong technology hits | Target control hits |
| --- | ---: | ---: |
| Original cases on `981d491` | 1,600/1,647 | 0/749 |
| Same cases after integration | 1,604/1,647 | 0/749 |
| Added cases only | 193/218 | 0/166 |

We paired the same 2,396 inputs and labels and checked the original decisions against the frozen snapshot. The original observations also let us reconstruct contributing channels, including 67 cases with multiple contributors. Fresh, Next.js, Ripple and Riot each recovered one case. No final view, contributing channel or implementation regressed. One existing Riot declaration moved from Confirmed to Probable. The pre-click MediaWiki page stopped matching a quoted example. Its live configuration still matched after the click.

Of 1,865 positives, 1,797 reached technology confidence. Three others correctly reported Cart Functionality, Open Graph or Priority Hints as implementation observations. **65 positives remained unresolved across 45 entries**, including 57 across 39 supported entries. A further three entries have only a missing runtime channel in this register. The [backlog by role](../backlog.md#open-development-cases) maps all 50 dispositions to the next experiment. No target finding appeared on any of 915 controls. Supporting signals did fire on controls for 24 entries. These results do not clear every secondary attribution.

### Why 65 positives still missed

The [case register](../../tools/evaluation/fixtures/development/gaps.json) assigns one current diagnosis to each missed input. The product label names what the author built or intended. The observable part of the example can still be identical to another product. Treat these diagnoses as hypotheses to verify when a new release or acquisition path appears.

| Diagnosis | All misses | Supported entries only | What to do before editing |
| --- | ---: | ---: | --- |
| Ambiguous attribution | 48 | 46 | Compare the nearest alternative. A CartForm action also worked in a plain React Router application. |
| Potential missing rule | 9 | 3 | Look for distinctive retained code or a declaration, for example in an embedded Ghost Portal. |
| Evidence unavailable | 4 | 4 | Check a private renderer or removed loader with another distribution. |
| Unsupported mechanism | 2 | 2 | Reproduce the Discourse and TYPO3 request paths with genuine lookalikes before extending timing. |
| Code removed | 1 | 1 | Compare the unmounted Effect UI build with a retained renderer. |
| Unverified label | 1 | 1 | Obtain an authentic HubSpot response before relying on the simulated header. |

The two cases classified as unsupported expose a collector limitation. Both also need corroboration under the existing rules. A matching path by itself would recover neither. The [request comparisons](#which-removed-loaders-warrant-an-engine-change) separate these two questions. A broader engine could help with other cases if the evaluator first demonstrates a distinguishing signal. Lowering thresholds on the 48 ambiguous cases would risk attributing shared code or markup to the wrong product.

### Channels still to exercise

Seven declared channels never activated. Four are the script entries without a strong hit and three are the runtime checks reproduced separately. Three other channels fired without contributing to a finding in this run. React and Svelte had DOM signals and Solid had a runtime signal. Treat these as leads when selecting a new task. For example, a shared event handler does not justify identifying Solid.

An active channel could also conceal a silent check. Across 824 named page checks, 18 never fired for their assigned positive and 60 had a second source that never fired. The [per-check audit](check-coverage.md) traces all 84 missing combinations, including the 80 that a successful sibling check obscured. The development report and CI now list these separately from missed products. The diagnostic trials leave the regular counts intact.

The [Blitz](blitz-declaration-validation.md#post-integration-replay) and [Ripple](ripple-scopes-validation.md) reviewers reproduced the same 10 and 17 frozen cases on both integrated catalogs. All 363 assigned decisions and 58 secondary findings in the [post-disclosure page comparison](page-evidence-validation.md#post-integration-replay) held on the integrated full catalog. None of these repetitions add independent observations.

### Packaged extension

We rebuilt the starting revision in a separate directory and ran the [same 48 local recipes](../../tests/validation/local.mts) on both production builds. The served assets had the same digest, `77aaf8dfc64a6c2c` prefix. Both revisions reached **11/24 on inert captures, 19/24 with the mounted page and runtime, and 20/24 in the packaged popup**. All modes had 0/24 target control hits. No target decision, popup reason or secondary name and confidence changed. Each build analyzed 51/51 candidate scripts. No scan reported interruption, missing resources, overflow, script failure, unavailable runtime or partial stylesheets.

The misses on both builds were the Radix checkbox, Headless UI menu and two [Matomo loader patterns](../../tests/validation/services.json). The service responses are inert. Loading [the actual client separately](runtime-coverage.md#reproduction-and-acquisition) answers a different question. Keep this regression sample separate from the [December 26 comparison](catalog-validation.md) on an earlier revision.

Exactly 46/48 inert input signatures paired. The two ECharts recipes had different signatures even with identical served files. We ran each chart and each control four more times, capturing both on activation and 1.2 seconds later. Instance IDs varied between runs. Animated SVG paths also varied in early bar-chart captures. Replacing only the ID for a diagnostic hash left one settled hash per recipe. Both scorers agreed on all 32 unmodified captures. The original runs retained signatures, so we cannot identify their exact byte differences. We did not substitute normalized captures in any score.

## What the measurements establish

These samples answer different questions. Do not sum them or extrapolate them to websites.

- **Historical framework behavior.** On the earlier rules, [public HTML](fullstack-validation.md#additional-public-application-audit) reached 8/25 positives with 0/28 target control hits. In a separate comparison of 11 local applications the same rules reached 1/11 before initialization and 7/11 afterward, with 0/6 control hits. Every one of the five targeted frameworks had at least one real activation. Testing an inert copy alone would have misdiagnosed working runtime checks. The [integrated replay](fullstack-validation.md#integrated-replay) subsequently recovered two of those public Blitz cases on the disclosed pages. Three React Router controls still matched the package when sampled scripts were added.
- **Independent page evidence.** After excluding 36 overlapping inputs, [the first comparison](page-evidence-validation.md#frozen-comparison) measured 56/122 → 58/122 positives and 17/199 → 1/199 control hits. Original hits stayed at 31/58. Both extra hits came from related CSS import cases. The last erroneous Fresh marker was fixed after disclosure. Only that decision changed in the 363-decision replay. Counting this as a fresh blind result would inflate the evidence.
- **Standalone code.** [All 108 entries](javascript-coverage.md) now have JavaScript positives and controls. 104 have a strong script hit. The [independent LitElement review](lit-element-validation.md) went from 0/5 to 4/5 original applications with 0/7 control hits. The [attribution review](javascript-scope-review.md) shows why identical shipped code and family-level reporting can leave exact package identity unresolved.
- **Runtime.** The [locked renderer](runtime-coverage.md) added 17 positives and 16 controls for 16 targets. Four more positives and three controls ran in separate application setups. The latter do not silently count as routine CI coverage. Of 70 targets with runtime probes, 67 activated in regular development. For 33, activation occurred only without a bundled application. The [source review](runtime-source-review.md#what-remains-unverified) mapped 17 of 72 target and key pairs to application traces and one to a publisher declaration. Another 41 relied on author descriptions. Thirteen still lack a precise attribution. For Remix, the document missed after hydration while runtime identified both releases. For Vike, identical product results hid a difference between server and client routing.
- **Judge.me.** Excluding a near-duplicate, the [independent comparison](judge-me-validation.md) went from 3/18 to 5/18, with 0/7 control hits. Both gains were transformations of the same integration. Neither hosted page matched. The rule supports a specific declaration only.

### Why Ripple needed three different comparisons

The [first working replay](ripple-validation.md) recovered a release already represented in development. After removing overlaps, the remaining three applications missed. A [fresh release comparison](ripple-release-validation.md) recovered both ordinary import maps and missed the third application, whose binding existed only inside a scope. A previously used Material package also weakened the top-level control.

The author reduced the disclosed scoped miss to a regression test. The reviewer noticed the development examples for the ordinary path were versions 0.2 and 0.6, outside the requested 0.3–0.5 range. A disclosed 0.3.78 example and the existing competing package gave the reviewer a concrete comparison. The [third comparison](ripple-scopes-validation.md) separately froze both delivery paths before the scope change. After exclusions, 3/3 scoped apps recovered with 0/3 control hits. Top-level hits held at 2/2 with 0/1 control hits. The fresh top-level applications were limited to 0.3. Detection requires an exact reviewed client path. It does not establish that a mapping was used.

### Parser coverage

The historical sample also exposed 46 rejected inline scripts on two pages. All started with an HTML comment opener. A separate offline replay of the same 205 bodies from 34 pages used a private copy of the Fox Dive parser to compare the current module grammar with the grammar declared by each HTML script. Successful parses rose from 159/205 to 205/205. Neither catalog gained any target finding, secondary attribution or partial fingerprint match. Using classic grammar on every script instead rejected 10/13 valid modules.

The production parser still uses module grammar, and the extension reports rejected scripts as skipped. Passing a classic flag from the HTML collector to the parser is a separate acquisition change. Reopen it with a retained library whose detection depends on the correct grammar. These results cover the retained inputs only. Another 133 queued external references were outside the capture.

## Collector decisions

| Mechanism | Paired result | Boundary |
| --- | --- | --- |
| [Inline source](../../packages/browser/inline-precision.browser.test.mts) | All 32 working snippets still matched. Turning them into comments reduced matches from 32 to 0, and quoting them reduced matches from 31 to 0. | A bounded lexical check preserves configuration strings and executable substitutions. It cannot prove execution or fully parse ambiguous syntax. |
| [Stylesheets](../../tests/browser/css-acquisition.test.mts) | Bootstrap and Element Plus rose from 4/10 to 8/10 across five delivery modes. The ten paired controls stayed clear. | Follow readable same-origin imports and open roots within limits. Keep partial signatures local to one tree. Opaque sheets and closed roots remain inaccessible. Pending imports report partial coverage. |
| [Mounted widgets](../../packages/browser/runtime.mts) | React 19, Vue 2 and Vue 3 among 2,000 siblings rose from 7/12 to 12/12 runtime hits. Combined hits went from 10/12 to 12/12 with 0/4 controls. | Inspect the first 2,048 elements and retain late samples and named mounts. The extension discloses sampling on larger documents. |
| Removed scripts | Local release variants recovered [Next.js](../../catalog/technologies/n/next-js/notes.md) 8/8 and [Mochi](../../catalog/technologies/m/mochi/notes.md) 5/5 on timing alone. | A non-Next webpack file deliberately placed at an identical Next.js path also matched. One of nine Next controls and none of four Mochi controls fired. These scenarios share builds. A URL cannot prove execution. |
| [Component declarations](page-evidence-validation.md#what-the-pages-showed) | The original nested Fresh case and external Riot case recovered. | Paired Fresh comments require a valid payload. Inert Riot declarations stay outside executable script acquisition. Both independent Riot recoveries overlapped development evidence. |
| [Acquisition caps](script-budget-review.md) | Deliberate padding lost 74/155 matches. No exhaustion in the local browser sample, 278 package HTML files or 82 completed scans of 14 public deployments. | Retain the existing 300-script and 2,097,152-code-unit limits. Reopen with losses on representative large deployments. |

The [paired collector benchmark](../scan-performance.md#december-28-detector-audit) found that the starting production plan exceeded the size budget. Sharing CDN rules and reusing host registrations brought it from 139,110 to 110,297 bytes. All three integrated runs passed the existing limits. The styled workload slowed modestly.

Additional review caught three collector regressions. Script-like nodes from SVG or MathML could queue an invented URL or trigger an inline detector. Only HTML scripts enter those paths now. Forms named after document properties could hide Fresh markers or interrupt the rendered evaluation. Native document accessors kept those observations available. A pending stylesheet import could yield an apparently complete scan. The [browser tests](../../tests/browser/named-forms.test.mts) and [pending import test](../../tests/browser/css-acquisition.test.mts) preserve those failures and their controls.

### Which removed loaders warrant an engine change?

We replayed 31 diagnostic variations on the two integrated plans. Each reproduced the earlier signal sets and target decisions. These are related experiments using [known inputs](../../tools/evaluation/fixtures/development/observations.json) and controlled changes. They are outside the independent score.

| Product | What the replay isolated | What to verify next |
| --- | --- | --- |
| [TYPO3](../../catalog/technologies/t/typo3/notes.md#copied-fragment-review) | A generated temporary script with a longer identifier contributed only a supporting signal. A Fluid frame completed the pair. When only the request and frame remained, the frame was insufficient. | Obtain a working installation that removes this script and keeps the frame. Include a copied theme and an unrelated merged script. |
| [Discourse](../../catalog/technologies/d/discourse/notes.md) | A relative startup preload and preloaded data formed a pair. The preload alone, an absolute script alone and the request plus data all missed. The short example filename is illustrative. | Capture the actual startup request in a working deployment after removal. Verify which initiator and companion data survive. |
| [Framer](../../catalog/technologies/f/framer/notes.md) | Two distinct marked main modules qualified. The same URLs without their declaration marker and neighboring Motion modules stayed clear. | Check a larger set of published site and asset paths before relying on a hostname shared with other modules. |
| [Livewire](../../catalog/technologies/l/livewire/notes.md) | For two releases the default declaration matched. Only the published vendor path matched through timing. A similarly named asset under an unrelated directory stayed clear. | Compare default paths and release-dependent queries against unrelated applications using the same short endpoint. |
| [WooCommerce](../../catalog/technologies/w/woocommerce/notes.md) | The Store API cart request and a generic cart request stayed clear. An actual frontend script path matched. | Compare same-origin, proxy and third-party calls before using an API request as evidence. |

For TYPO3 and Discourse, we also fed the two existing supporting keys to the scorer directly. Neither product matched on either key alone. Both reached Probable on the pair in each plan. This isolates the scoring constraint without changing a detector. The [Next.js and Mochi tests](../../tests/browser/hashed-script-timing.test.mts) demonstrate a different outcome when an independently identifying reference survives.

## Open questions

The coordinator should use these findings when [selecting the next category](contribution-trial.md#selecting-a-category). A result that fails to establish one route does not invalidate another route with evidence.

| Next owner | Reopen when | Comparison to run |
| --- | --- | --- |
| Framework researcher | Expo single-page exports or analytics-free Hydrogen builds retain a stable signal | Test ordinary tree-shaken client builds against Expo core, a compatible cart action and standalone Hydrogen React. Preserve the fullstack [first scores](fullstack-validation.md#independent-results). |
| Browser evaluator | A runtime claim depends on a staged global or host-only bundle | Use [the 13 outstanding runtime keys](runtime-source-review.md#what-remains-unverified). Compare PrestaShop with its wishlist module disabled against another platform. Verify Squarespace through full initialization. Keep the three [isolated runtime cases](runtime-coverage.md#reproduction-and-acquisition) separate until reproducible in the regular renderer. |
| Framework reviewer | An application ships React DOM, or modern inline Riot is claimed to compile | Separate the [page-only misses](page-evidence-validation.md#what-the-pages-showed) from actual script acquisition. For Riot verify the compiler accepts the exact form before changing its label. |
| Package reviewer | A new release leaves differentiating code | Compare Lit, lodash-es, Motion and Redux Thunk with their closest siblings. Keep family output separate from direct package attribution. Include LitElement 2.4.0 and transformed ES5 classes. |
| Collector reviewer | More script paths or API requests are proposed for timing | Test the remaining Discourse, Framer, Livewire, TYPO3 and WooCommerce [development gaps](../backlog.md#open-development-cases) against shared hosts and unrelated clients. Do not treat an arbitrary request as script execution. |
| Attribution reviewer | A secondary match is proposed for promotion | The historical application audit left 28 of 212 non-target findings unresolved. Four helper pairs triggered development-only Formik or DOMPurify collisions. Reproduce ownership with the production scanner and a competing application. |
| Catalog coordinator | A supported product has no evidence inventory | Reconcile existing notes, receipts and application comparisons before assigning new detectors. [The generated list](../backlog.md) keeps these entries visible. |

The private trials retain source receipts and evaluator artifacts separately from the catalog. The public reports preserve outcomes, exclusions and how to reproduce the mechanisms. A local passing build cannot certify field accuracy or the independence of another worker.
