# Bootstrap

Reviewed [publisher site](https://getbootstrap.com/) and [reference](https://getbootstrap.com/docs/5.3/components/modal/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage uses data-bs-toggle and data-bs-dismiss. Generic buttons and legacy data-toggle collide with other libraries.

Icon candidate from the publisher's HTML is [here](https://getbootstrap.com/docs/5.3/assets/img/favicons/apple-touch-icon.png). No asset copied or rights assumed.

## Development review, 2026-12-20 22:37:50 UTC

Started at 4/6 positives and 0/4 false positives. Two missing rules covered a local distribution filename and an input group. Look for a complete stylesheet basename, a [grouped control and adjacent styled button](https://getbootstrap.com/docs/5.3/forms/input-group/), or a cluster of [Bootstrap 5 theme declarations](https://getbootstrap.com/docs/5.3/customize/css-variables/). These support Probable because files can be renamed, markup copied and theme variables overridden. Checked the [4.6.2 distribution](https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css) and local 5.3.9. Bootstrap Icons, application bootstrap scripts and generic form controls are controls. Renamed files, query strings and cross-origin CSS can hide evidence.

Iteration 1 reached 9/9 with 0/7 false positives. Reason inspection showed the jsDelivr fixture also matched the filename. Iteration 2 excluded that package URL and query or fragment lookalikes, finishing at 9/9 and 0/8 at 22:39:40 UTC. Focused fixtures passed. No secondary findings. The declaration check activates the shared bounded CSS walk.

## CDN migration, 2026-12-20 22:48 UTC

Started with 9/9 and 0/8 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. Both scripts and styles count as direct evidence. The local filename rule excludes both CDN hosts.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 14/14 and 0/15. One [browser pass](browser.json) added 3/4 and 0/1 respectively. The repeat preserved all outcomes. Ambiguous attribution. Programmatic Button emits ordinary active classes and aria-pressed, also plausible on the native control. Avoid promoting generic button state. The local theme, collapse interaction and removed stylesheet were detected. Stopped after measurement with rules frozen. See [channel gaps](research.json).

## Phase 5.9 CSS pilot

Started 2026-12-22 19:38 UTC. Frozen markup and rendered baseline 17/18 positives and 0/16 controls. The programmatic Button case omits CSS and remains ambiguous. Compare the [Bootstrap distribution](https://github.com/twbs/bootstrap/tree/main/dist/css) across v4 and v5, minification, partial styles and other component frameworks. The existing variable check covers v5. A container or button selector alone also occurs in custom themes. Look for different selector and declaration pairs spanning unrelated component families in a locally served build.

One fingerprint iteration kept fixed results at 17/18 positives and 0/16 target control activations. The original programmatic button still has ambiguous markup and no CSS. Two added rendered v5 positives already matched via custom properties, including RTL. Both also activated the new fingerprint. Five added browser controls stayed clear. Element Plus was independently recognized on its control. An inline example at threshold matched and the near-miss stayed clear.

Four distinct selectors must match across six candidates. In the [cross-release replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/css/README.md), Bootstrap 4.6.2 full and minified styles went from no match to Probable. Grid-only and reboot-only distributions remain below threshold. A copied or derived theme can match without active Bootstrap components. No independent evaluation.

## Popup icon

Use the unmodified [32 px favicon](https://getbootstrap.com/docs/5.3/assets/img/favicons/favicon-32x32.png) for Bootstrap identification, following the project's [brand guidance](https://getbootstrap.com/docs/5.3/about/brand/). The 1,152-byte PNG slightly exceeds the target average. Keeping the published asset intact takes priority over that soft target.

## Legacy CDN delivery, 2026-12-26 06:55:41 UTC

Started from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The frozen development set had 20/21 positives and 0/22 false positives. Six added markup and simulated timing positives initially missed because the existing rules did not include these CDN paths. One rule iteration reached 6/6 on those additions and 0/12 on added controls, with all fixed outcomes retained. The historical programmatic Button miss remains ambiguous when only generic button state is visible.

The [Bootstrap 3.3.7 release](https://blog.getbootstrap.com/2016/07/25/bootstrap-3-3-7-released/) documents the exact MaxCDN JS path. [cdnjs publishes Bootstrap 4.5.3](https://cdnjs.com/libraries/bootstrap/4.5.3) both as a minified core script and as a minified bundle with Popper. Offline Chromium replay served all three original files under their release URLs, with jQuery 3.7.1 loaded first and Popper 1.16.1 supplied separately for the 4.5.3 core script. In a plain document without Bootstrap CSS or component markup, the plugin reported the expected version. Each path matched independently through the declaration and through `script` timing after removing the tag. The old rules missed all three. The real jQuery plus Popper control had no Bootstrap match.

Use an exact host and full path for each script. A generic local `bootstrap.min.js`, Popper, React Bootstrap, Bootstrap Icons, a source map, a preload, a query-only URL and incorrect timing initiators remain distinct controls. Bootstrap 3 registered the jQuery Button plugin without `window.bootstrap`, while the Bootstrap 4 files exposed both. A generic Button binding alone is insufficient to cover custom builds. URL observations indicate a declaration or request. They cannot establish response contents, component use or an installed version. A cleared timing buffer or renamed and bundled files can hide these paths.

Focused fixtures passed (13 positive, 19 control). Secondary findings were expected CDN ownership and independently recognized Popper and Element Plus controls.

## Runtime constructor pairs, 27 December 2026

The 02:12 UTC rendered freeze at `5923cc2` matched 26/27 positives and 0/34 controls. Replayed the earlier local distributions in fresh Chromium pages with networking blocked. Removed injected scripts before collecting runtime signals. Require modal handleUpdate and collapse toggle on the constructor prototypes within one registration system. The jQuery plugins qualified on 3.3.7 and 4.5.3. The bootstrap namespace qualified on 4.5.3 and 5.3.9. jQuery and Popper alone stayed clear, with both libraries correctly reported.

One iteration retained the fixed outcomes and added 2/2 positives with 0/2 control matches. A local bundle exposing both constructors matched. A partial namespace and methods split across registration systems did not qualify. The isolated programmatic Button exposes neither pair and has no direct target votes. Its active class and pressed state overlap the native control. Keep that abstention.

## Standalone Button investigation, 27 December 2026

The 02:58 UTC rendered freeze at `8e4c103` matched 28/29 positives and 0/36 controls. No detector change. The programmatic Button toggled successfully with no package votes. A native button can produce the same state.

Bundled the isolated default import from `js/dist/button.js` with esbuild and minification on 5.0.0, 5.1.2, 5.2.2, 5.3.3 and 5.3.9. Of 60 function keys in the latest bundle, 55 were absent from the 65,363 distinct cached build and control keys. Six of those survived all five releases and appeared in the actual programmatic Button recipe. All six also occur in the isolated Alert, Collapse and Modal builds. Five appear in the source-module Button builds and three in the full minified distribution. None appeared in separate bundled imports of jQuery, Vue, React, Element Plus, Popper, Lodash, Select2, UIkit or Swiper.

Re-extracting the individual functions in the recipe located four keys in `js/src/dom/event-handler.js` (registry lookup, listener removal and two nested views of the same enter/leave filter), one in the Data instance registry and one in its UMD wrapper. Exclude the wrapper and count the nested pair only once. The strongest next test is one event registry group and one Data registry group against separately built applications and packages that reuse Bootstrap internals. These would support Bootstrap presence across components. They cannot identify Button specifically. The full 5.3.9 distribution retained only event-related keys from this intersection. No references were promoted.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 28/29 positives and 0/36 controls. One iteration retained every outcome. Confirmed targets changed from 11 to 17. Identifying evidence now includes `bootstrapComponents`, `bootstrapModalApi + bootstrapCollapseApi`, `bootstrapModalPlugin + bootstrapCollapsePlugin`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Standalone Button resolution, 27 December 2026

At 05:07 UTC the rendered freeze at `4409172` matched 28/29 positives and 0/15 controls. One iteration recovered the programmatic Button as Likely, bringing the same cases to 29/29 and 0/15 with 17 Confirmed. Secondary products remained Element Plus, Popper, cdnjs and jsDelivr.

The published Bootstrap 5 `js/src/dom/data.js` instance registry emits a distinctive console.error template when a second component tries to register on an element. Check the call and both literal parts in the parsed script. The error need never fire. Native pressed state is shared with ordinary toggles. Even the paired DATA_KEY and EVENT_KEY getters with a bs. prefix occur in CoreUI's Bootstrap compatibility build.

Bundled Button, Alert, Modal and Collapse separately from both js/src and js/dist with esbuild minification and legal comments removed. All 40 builds from 5.0.0, 5.1.2, 5.2.2, 5.3.3 and 5.3.9 matched, as did all five published bootstrap.min.js files. Both coreui.min.js and bootstrap.min.js in @coreui/coreui 5.10.0 stayed clear. The mdb-ui-kit 9.4.0 UMD bundle matched and its source includes Bootstrap's registry under src/js/bootstrap/src/dom/data.js. This supports presence of Bootstrap code without identifying its host package, component or version.

Stripping console calls, lowering template literals or omitting the registry removes this route. Bootstrap 3 and 4 still rely on other evidence. No generic toggle rules or fingerprint threshold changes were needed.
