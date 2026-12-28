# Third detector trial

On 28 December 2026 we reopened the five products in the [second trial](second-detector-trial.md) from signed `2b045bbaa8a171489e37a9ec118adf1fee6cd5d1` with Node 26.15.0. We froze eight distribution and channel claims in six assignments before collection. We count a product as resolved when all its original claims pass. An extra rendered or runtime result cannot close an original resource or initial HTML gap.

**No product cleared independent review.** Four of 14 scored positives survived exclusions on the original assignments, up from two of 12. None gained the assigned channel. Manual review and the new eligibility check stopped five unsupported claims before drafting. Technical review caught two new preload collisions before scoring. All five installed detectors remain unchanged. A working plain Expo application still falsely reports Router, and the UI5 bootstrap ID alone still misattributes an unrelated script.

## Eligibility before authoring

The table counts labeled positives and controls in the expanded manifests, followed by the eligible originals after exclusions. The last column counts distinct observable mechanisms in those originals. Different APIs or hosts that deliver the same declaration count once. Each combination of variant and channel needs an applicable control. The counts are per claim, so they do not estimate independent websites.

| Original scope | Collected + / − | Eligible + / − | Distinct + / − |
| --- | ---: | ---: | ---: |
| OpenUI5 async bootstrap resources | 5 / 4 | 2 / 2 | 2 / 2 |
| PrestaShop storefront module resources | 5 / 4 | 3 / 3 | 3 / 3 |
| Blitz 0.43 serialized Next state DOM | 2 / 3 | 0 / 1 | 0 / 1 |
| Expo Router static HTML | 3 / 2 | 0 / 1 | 0 / 1 |
| Expo Router single-page HTML | 3 / 2 | 0 / 1 | 0 / 1 |
| Hydrogen 2026.10 bootstrap DOM without Perf Kit | 4 / 3 | 1 / 2 | 1 / 2 |
| Hydrogen CartForm DOM without analytics | 3 / 2 | 0 / 1 | 0 / 1 |
| Hydrogen OptimisticInput DOM without analytics | 3 / 2 | 0 / 2 | 0 / 2 |
| **Original claims** | **28 / 22** | **6 / 13** | **6 / 13** |
| Additional OpenUI5 rendered controls | 4 / 3 | 2 / 2 | 2 / 2 |
| Additional Expo Router rendered route screens | 5 / 3 | 2 / 3 | 2 / 3 |
| Additional Blitz 0.4x optimized client runtime | 2 / 4 | 1 / 3 | 1 / 2 |

We required two mechanisms for each role on UI5, PrestaShop and Expo Router. The additional rendered UI5 freeze distinguished a widget subtree and a view container. Both exposed the same framework attribute pair before authoring. In hindsight, counting them as two paths overstated diversity for the eventual rule. For Blitz and Hydrogen the publisher serializer, client initialization or component owns one output contract per claim. We required control diversity and counted repeated positive outputs only once. The original bootstrap contract was expected to have a single shape. Once the early Hydrogen variant surfaced, the later one was already excluded as disclosed. A release change that altered the actual declaration could qualify. We applied the [v2 validator](contribution-trial.md#batch-handoffs) and inspected the captured outputs separately. For example, the initial Expo manifest cleared the validator with different mechanism names for split bundles and custom entries. Its three static pages all emitted the disclosed hydration assignment. Its three single-page exports exposed generic Metro shells. Neither group survived.

- **UI5** had three ordinary core declarations and two SAPUI5 pages labeled as negatives. SAPUI5 is part of the catalog family. We retained the labels and excluded the pages. The publisher's two editions served identical bytes for the corresponding bundles. The evaluator returned a working asynchronous integration bundle and a self-contained application built with the UI5 CLI. A Web Components application with a Vite bundle and a native Angular implementation using SAP styling supplied different resource controls.
- **PrestaShop** retained a subdirectory module stylesheet, a store exposing first-party module images despite aggregation, and a store declaring custom scripts and styles. A nested image fell outside the collector's root-prefix support. Another store repeated known module scripts and the fork repeated a disclosed control. Two Drupal deployments and a WordPress installation using a related plugin supplied the remaining controls. A separate local 9.1 Hummingbird installation verified that module images can survive aggregation.
- **Blitz** repeated the disclosed state on server-rendered and static routes. Two Next.js serializer integrations repeated an earlier control. The extra Redux route did not restore a positive. A separate production reproduction used the [0.43.0 fork](https://unpkg.com/@blitzjs/next@11.1.0-0.43.0/dist/server/render.js), Next 11.1.0 with a custom Document and SuperJSON 1.7.5, a common build ID and disabled powered-by headers. The serialized state was byte-identical on Date and plain-string routes. Both applications restored the Date. All four loads had seven scripts, HTTP 200 and no request, console or page errors. The fork version and post-hydration document class require access beyond the original markup.
- **Expo Router** lost two generic Metro controls as well as all six initial HTML positives. The separate rendered assignment required actual navigation from the unmatched screen to the sitemap and a listed route. Two screen types survived after removing three repetitions. HTTP 404 was expected on two fallback controls. Their applications rendered the intended state without uncaught page exceptions.
- **Hydrogen** changed its [global bootstrap](https://unpkg.com/@shopify/hydrogen@2026.10.0/dist/core/shopify-scripts/global.mjs) between .2 and .3. Early patches pass configuration in the script body. Later patches use the previously disclosed application attribute payload. The evaluator retained one earlier declaration, a working Buy Button and a Storefront API Client application. A Liquid theme and three duplicate positives were excluded. Cart and optimistic fields repeated the known contracts across payload changes. Their controls included a functioning React Router action, React optimistic state and an HTMX response swap. Testing retained application code remains a separate experiment.

## What survived independent scoring

The [five integrated v2 records](receipts/third-trial-decisions.json) cover the original assignments and three additional claims. The [check receipt](receipts/third-trial-checks.json) separates development and independent results, raw and eligible scores, worker roles and the catalog replay. Raw captures, signatures, application code, technical reports and unaccepted drafts remain outside the catalog.

| Scored claim | All page hits before → after | All assigned channel hits before → after | Final eligible page hits | Final eligible channel hits | Eligible control hits | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| UI5 resources | 5 → 5 | 2 → 3 | 1/1 | 0/1 | 0/2 | Revise |
| PrestaShop resources | 5 → 5 | 1 → 1 | 3/3 | 0/3 | 0/3 | Revise |
| Hydrogen DOM | 0 → 4 | 0 → 4 | — | — | 0/2 | Inconclusive |
| Additional UI5 DOM | 2 → 4 | 2 → 4 | — | — | 0/1 | Inconclusive |
| Additional Blitz runtime | 0 → 0 | 0 → 0 | 0/1 | 0/1 | 0/3 | Inconclusive |
| Additional Expo Router DOM | 3 → 5 | 3 → 5 | — | — | 0/3 | Inconclusive |

The final eligible counts were the same on both revisions. The assigned-channel totals require a contributing key or a satisfied combination. A dash means no positive survived. The two raw async UI5 control hits on both builds were the misassigned SAPUI5 captures. No other raw independent control hit. No eligible control collision, regression, page recovery or channel recovery occurred. Secondary names stayed stable. Hosting, metadata, Angular and storefront libraries were consistent with the pages, Bootstrap appeared on the switch control, and Next.js and React accompanied the client comparisons.

- **Original assignments.** Of 28 positives and 22 controls, 22 and nine respectively were excluded before authoring. Three assignments, covering five claims, stopped early. The three scored original assignments had 14 positives and 11 controls including exclusions. The freeze retained six and seven. Two more positives repeated development outputs. The remaining four positives all hit via existing DOM rules. The earlier trial retained 2/12 positives, this trial 4/14. All seven eligible controls in each trial stayed clear.
- **Changed rules.** The Cards page gained a resource and timing hit, but its script was byte-identical to a development bundle. The self-contained build referenced a custom bundle and missed the resource rule. The PrestaShop email-alerts key appeared on an excluded existing hit. The three independent stores exposed different modules or delivery paths. Their resource evidence did not contribute. The earlier Hydrogen initializer repeated the exact three inline literals used in development. The later attribute format was already disclosed. All four bootstrap recoveries were excluded.
- **Additional assignments.** Eleven positives and ten controls yielded five positives and eight controls before development comparison. Four more positives and one control were excluded. UI5 widget and view structures collapsed to the same ID and renderer-attribute pair. The native alert repeated an empty control output. Expo Router's unmatched screen and sitemap reproduced the SDK 58 markers. The scorer initially retained the sitemap because the independent page already had a hydration hit. On adjudication the scorer excluded the identical route marker and changed pass to inconclusive. That first result already had zero page and channel recoveries. Blitz retained one runtime miss and three controls covering two mechanisms. Its separate header finding cannot supply runtime evidence.

## What the pilot measured

| Measure | Second trial | Third trial |
| --- | ---: | ---: |
| Original products resolved | 0/5 | 0/5 |
| Independent positives surviving in scored original assignments | 2/12 | 4/14 |
| Eligible page recoveries | 0 | 0 |
| Eligible channel recoveries | 0 | 0 |
| Products with a pre-author research return | 4/5 | 5/5 |
| Original products with no draft on their original scope | 0/5 | 2/5 |

We counted a research return when an initial freeze needed another search or reclassification before release, including the evaluator's own post-freeze work. Blitz added a Redux control but found no independent serialized declaration. Hydrogen's two forms stopped while its bootstrap proceeded. The workflow did catch unusable samples before commissioning those drafts and exposed a new PrestaShop collision in technical review. It did not increase accepted changes. These were fresh applications, differing assignments and a different mix of workers. The numbers do not isolate the effect of the instructions. A useful next comparison would randomize the instructions across independent teams on the same sealed distribution sample and measure adjudicated outcomes and coordinator time.

**Where work stalled.** UI5 and Hydrogen ran out of independent outputs for the mechanisms the authors implemented. PrestaShop lost coverage to aggregation, origin constraints and limited ownership evidence for custom modules. Blitz had indistinguishable initial state and an overly narrow runtime implementation. Expo mixed a shared hydration signal with repeated route output. Procedural errors included treating two editions as opposing labels, counting different APIs or assets as independent paths, and comparing an entire page instead of the changed declaration. These required manual correction even with the validator. A pre-author count should show both application diversity and the exact projected declaration. Known misses remain in the existing gap register. Reopen with independent self-contained boot, attributable merchant module assets, helper-free client evidence, a fork-owned client observation or a distinct route output. Treat the ID and hydration collisions as disclosed regressions in any such work.

## Draft comparisons and application regressions

Each author froze an untouched entry, used both rendering and bundle flags throughout and kept previous labels. All fixed decisions survived. The control column includes fixed and added development controls. Supplemental application checks are separate. The six final drafts passed 85 focused fixture checks, including repeated fixtures across the two UI5 drafts.

| Draft | Fixed hits | Added hits | Control hits | Focused fixtures |
| --- | ---: | ---: | ---: | ---: |
| UI5 bootstrap | 11/11 | 10/10 | 0/4 | 16 |
| PrestaShop revision | 19/22 | 12/12 | 0/17 | 33 |
| Hydrogen bootstrap | 3/5 | 3/3 | 0/12 | 8 |
| UI5 rendered | 11/11 | 2/2 | 0/3 | 10 |
| Blitz runtime | 6/7 | 2/2 | 0/8 | 7 |
| Expo Router rendered | 7/7 | 4/4 | 0/6 | 11 |

The [application regression receipt](receipts/third-trial-regressions.json) preserves the measured decisions. These are disclosed checks. No original label or threshold changed.

**UI5.** The asynchronous rules added a qualifying declaration on 10/11 initialized applications and script timing after removal on all 11. One debug script disappeared before collection. All already had a runtime hit. Two runs of the standalone [UI5 loader](https://sdk.openui5.org/1.154.1/resources/ui5loader-dbg.js) executed an AMD dependency without Core initialization. The old three-function combination reported UI5 on both. Adding the bootstrap ID supplied a second reason. An unrelated script deliberately reusing that ID also matched. The real loader establishes UI5 code presence but does not establish framework boot. The unrelated ID is a false attribution. The existing positive loader recipe and ID-only declaration prevent suppressing both signals while preserving all previous outcomes. The separate renderer check stayed clear on all three controls. Browser evidence includes blocked fonts on a Web Components control, unload policy messages, debug preload fallback and an optional metadata 404 on the self-contained app. The latter still rendered 51 controls.

**PrestaShop.** The technical reviewer reproduced two new false positives on the first draft. A remote image preload paired with a local banner and a pair of remote preloads both satisfied path checks. A file named `front.config.js` also matched a stylesheet fragment. Before scoring, the author moved images and stylesheets to stricter DOM selectors and retained exact resource paths for scripts. All three reproductions cleared. The tradeoff was losing the first draft's three isolated live image gains on absolute URLs. Both versions left the real thirty bees Niara store clear. Its eight products rendered. The two uncorroborated cart previews and locale classes remain ambiguous.

**Hydrogen.** Four local storefronts without Perf Kit changed from zero to four bootstrap detections. They made product queries and updated a counter. A custom implementation using Storefront API Client and Hydrogen React with a compatible script ID stayed clear. The reviewer recorded a consent error on all four helper builds because the fixture omitted consentManagement. This does not affect the static declaration but leaves consent behavior unverified. A helper-free application stayed undetected. A Shopify Cart support signal alone was insufficient for a secondary finding. Both earlier form misses remain.

**Blitz.** The optimized client draft recognized two exact fork versions without the response header. The stock serializer restored a Date and stayed clear. The two reduced runtime cases are simulations. Six real frozen apps were replayed on both revisions with isolated runtime and the page without runtime. All 12 counter interactions completed with no browser errors. The first replay saw a different ordering of two Next.js script requests. The repeat verified the URL and initiator set against the freeze. The fork header added a separate detection when supplied. The runtime rule missed the different release. The declared version checks are too narrow and cannot help a markup-only capture. A future independent study can compare the public data store event key across fork releases and standalone data clients.

**Expo Router.** The route draft matched four previously missed built-in screens on production SDK 53 and 58 exports. A plain Expo app navigated without Router and stayed clear on its ordinary views. The same app used [registerRootComponent](https://unpkg.com/expo@58.1.5/build/launch/registerRootComponent.web.js) and the explicit hydration flag to reuse prerendered markup. The reviewer followed it through home, unmatched and sitemap states. Both revisions falsely confirmed Router on all three. The new screen keys stayed inactive. Three fixed positives rely on hydration alone. A safe removal requires adjudication of those expectations, or evidence separating the two applications without treating an absent marker as proof. The confirmed hydration result remains unsafe as sole attribution.

## People, handoffs and verification

All roles began in fresh contexts. The lead and technical reviewer used GPT-6.3-astra. The two bounded scouts used GPT-6-luna. Other workers used GPT-6.2-sol. Native and delegated workers shared an account. Isolation was procedural. Evaluators received the target, scope, versions, channels and freeze instructions before looking at public results. Authors received separate assignments without holdout examples. The lead inspected the raw observations, retained original manifests, checked overlap and role separation, validated private handoffs, compared compiled plans and decided integration.

| UTC, 28 December | Worker and return |
| --- | --- |
| 17:31–17:33 | Lead verified the signed base, registered the eight claims and denominators, retained existing artwork and started independent installs. |
| 17:32–17:34 | Luna source scout returned a publisher and ownership inventory. Its suggestion of a prior thirty bees collision was incorrect. The actual Niara replay stayed clear. |
| 17:32–18:07 | Luna control preparation did not return a completed pair. The UI5 and Expo authors and reviewer supplied both working comparisons. The lead stopped the redundant assignment. |
| 17:32–17:46 | Native mobile froze the Expo exports and rendered alternatives. A native concurrency limit led to replacement scorer mobile_score at 18:01–18:06. It returned both the first and adjudicated screen reports. |
| 17:32–17:53, 18:03–18:07 | Native surface acquired UI5 and PrestaShop applications and returned both scores. |
| 17:32–17:51, 18:05–18:07 | Native stack acquired Blitz and Hydrogen, returned the separate form and bootstrap inventories, then scored the bootstrap. |
| 17:33–17:44, 17:56–17:58 | The first display assignment returned no work. A fresh display evaluator collected, reconciled and scored rendered UI5. The lead clarified the assignment file and separately checked the initial manifest after the consolidated handoff. |
| 17:34–17:45, 17:59–18:05 | Fork froze the optimized client applications. A follow-up returned a summary without a score. Native fork_score performed the production replay using the original freeze. |
| 17:35–17:48 | The serializer worker built both header-disabled applications and returned DOM, network and hydration measurements. |
| 17:44–17:59 | dev-expo-router returned the route draft and plain Expo controls. Duplicate captures were already counted once by the lead at release. The explicit duplicate annotations were validated separately. |
| 17:44–17:53, 17:57–18:00 | dev-prestashop returned the resource draft and revised the three reported control failures before scoring. Both receipts survive. |
| 17:45–18:02 | Native dev-ui5 returned the rendered draft and a separate resource draft based on the original tree. |
| 17:46–17:57 | dev-blitz returned the optimized client draft, exact version comparisons and controls. |
| 17:51–17:59 | Native dev-hydrogen returned the two bootstrap checks and six storefront comparisons. |
| 17:54–18:05 | Native technical returned seven technical verdicts, including both PrestaShop revisions. No author received a holdout result for tuning. |

The lead archived 65 v2 validation steps including the five integrations, then rechecked each integrated record and the backlog. This includes reruns after revised manifests and the Expo adjudication. Other work included two builds, six isolated plan comparisons, one pre-score revision and three worker substitutions plus the duplicate control assignment. The windows overlap and include build waits. Per-intervention labor, token billing and cost were unavailable. Cost per accepted change is undefined.

### Reproduction

The signed base and its independent Git archive each used `vp install --frozen-lockfile`, the optional fingerprint and rendered installs, and `vp run build`. Both builds completed 8/8 tasks and produced identical development scanner receipts. For each approved page draft the lead installed a separate copy in the restricted build workspace, substituted it alone during compilation and verified that the revision, plan, row signatures, results and secondary names agreed with the author. No JavaScript scanner inputs changed. Raw private cases are needed to repeat the independent comparisons. Public digests alone cannot reproduce those results.

```sh
vp exec node tools/catalog/cli.mts batch "$record"
vp run catalog evaluate "$id" --draft "$draft" --render --bundles --freeze "$before"
vp exec node tools/catalog/cli.mts evaluate "$id" --draft "$draft" --render --bundles --compare "$before" --json > "$comparison"
vp exec node tools/catalog/cli.mts inspect "$draft" --json > "$fixtures"
vp exec node tools/catalog/cli.mts batch "$record" --integrated
vp exec node tools/catalog/backlog.mts | diff - docs/backlog.md
vp run verify
vp exec node tools/catalog/cli.mts evaluate all --render --bundles --jobs 2 --check-coverage --json > dist/development-coverage.json
node tools/catalog/coverage-summary.mts dist/development-coverage.json
vp run benchmark:collector --check
```

Verification ran on the unchanged catalog while reviews finished. All five integrated records confirmed the original installed digests. Backlog regeneration produced no diff. All 19 verification tasks passed, including 12 native, 352 Node and 1,239 browser tests, plus toolbar and sidebar smoke tests. Production plan `f72f87d786d3dbac` and development plan `d7b8a83607ed348d` remained unchanged.

Both catalog replays covered 2,788 rows across 281 entries. Joining by signature showed no additions, removals or changes in labels, target decisions, match status, secondary names or decision lists. Both reported 1,802/1,870 strong positive hits and 0/918 control hits. Three implementation observations account for the difference between that summary and the 65 audited misses across 45 entries. Seven entries still lacked a channel observation. There were zero audit errors and two Stencil empty-glob warnings per run.

The collector used 110,312 of 122,880 bytes and 274 selectors. The first large-page median was 60.8 ms against a 50 ms budget. The repeat measured 55.1 ms and also exceeded the small-page p95 budget. After host activity subsided the same command passed all workloads with a 37.3 ms large-page median. The check receipt records all three runs with unchanged thresholds. Shared-host timing is variable.

The pilot ran from 17:31 to 18:13 UTC, about 42 minutes including concurrent setup, evaluation, review and verification. No files from the six reviewed candidates were installed in the shipping catalog.
