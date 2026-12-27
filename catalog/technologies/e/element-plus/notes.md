# Element Plus

Reviewed [publisher site](https://element-plus.org/) and [reference](https://element-plus.org/en-US/component/button.html) on 2026-12-20. Fixtures are original examples of the relevant markup.

Element UI shares the el-button namespace. The homepage pairs these classes with a generated popper container and el-tag__content.

Icon candidate from the publisher's HTML is [here](https://element-plus.org/images/element-plus-logo-small.svg). No asset copied or rights assumed.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using element-plus 2.14.10, checked against element-ui 2.15.14 on Vue 2.7.16. Vue 3 app contains an Element button with accessibility state and a label. This pattern contributes probable evidence only.

## Development review, 2026-12-20 22:37:50 UTC

Started at 3/5 positives and 0/6 false positives. Both misses were missing rules. Publisher button HTML serializes ariaDisabled as ariadisabled, consistent with the [button binding](https://github.com/element-plus/element-plus/blob/2.14.10/packages/components/button/src/use-button.ts). Require a labeled button. The [2.9.7 input](https://github.com/element-plus/element-plus/blob/2.9.7/packages/components/input/src/input.vue) and 2.14.10 nest the native input inside a dedicated wrapper. [Element UI 2.15.14](https://github.com/ElemeFE/element/blob/v2.15.14/packages/input/src/input.vue) shares the inner class but lacks that wrapper. Avoid scoped hashes, plain el-* classes and standard ARIA alone. Custom namespaces can obscure all three. Copied markup remains possible.

One iteration reached 7/7 with 0/9 false positives at 22:39:40 UTC. Both new patterns contribute to Probable alongside the existing component class. Focused fixtures passed. Vue also appeared on the two data-v-app examples, as expected.

## CDN migration, 2026-12-20 22:48 UTC

Started with 7/7 and 0/9 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. A script or stylesheet is probable evidence. The two Vue findings were expected mount controls.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 12/12 and 0/16. One [browser pass](browser.json) added 2/4 and 0/1 respectively. The repeat preserved all outcomes. Candidate missing rules. ElSwitch has no matching check. ElRate activates the weak component class shared with Element UI. Investigate component structure across both libraries before relying on it. Ignore generated IDs. Vue also appeared on all mounted components including the control. Stopped after measurement with rules frozen. See [channel gaps](research.json).

## Explicit scoring

The 22 December 2026 scoring pass retained 12/12 development positives and 0/16 controls. The nested input and SSR button each require their own complete DOM structure. Their generic classes add no independent confidence. An unused stylesheet selector or repeated generic class is insufficient. The popper or tag marker can still pair with the component class. The rendered run retained the two existing misses described above.

## Phase 5.9 CSS pilot

Started 2026-12-22 19:38 UTC. Frozen markup and rendered baseline 14/16 positives and 0/17 controls. The existing ElSwitch and ElRate recipes intentionally omit CSS. Compare the same mounts with the published [Element Plus theme](https://github.com/element-plus/element-plus/tree/dev/packages/theme-chalk/src), the full distribution, individual component builds, a prior release and the Element UI predecessor. Test ordinary local app.css delivery without a named package URL. Shared el- classes and a repeated custom property are too generic. Look for multiple different selectors paired with the component's variable references. Only infer the presence of styles.

One fingerprint iteration matched three additional rendered positives (full distribution, styled ElSwitch and styled ElRate) from 0/3 before adding rules. Five added browser controls stayed clear, including Element UI 2.15.14. Two inline threshold examples matched and the near-miss stayed clear. Fixed results stayed 14/16 with 0/17 target control activations. Vue remained visible on mounted examples and Bootstrap on its own control. The original unstyled ElSwitch and ElRate misses remain missing rules for markup and have no supplied theme to inspect.

Three distinct selectors must match within a single switch or rating fingerprint. Compared 2.14.10 with 2.9.7. Both full themes and both component builds matched at Probable. Button-only CSS lacked these patterns. See the [cross-release replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/css/README.md). A copied theme can survive removal of the component library. No independent evaluation.

## Unstyled switch and rating, 26 December 2026

The 23:29 UTC rendered freeze at `e6a162c` matched 19/21 positives and 0/23 controls. Both missing rules concerned mounted components without styles. The [audit](../../../../docs/research/detection-effectiveness.md#element-plus-exploratory-checks) supplied two candidate structures. Neither generic classes nor Vue initialization identify the component library. The runtime diff showed Vue setup, and the scanner found dependencies without direct Element Plus votes.

Tested the published `element-plus/dist/index.full.js` with Vue 3.5.48. For each version, mount a checked inline-prompt [switch](https://element-plus.org/en-US/component/switch.html), a [rating](https://element-plus.org/en-US/component/rate.html) with half steps and the same rating with span components for both filled and empty icons. Compare Chromium markup and Vue server output. The proposed SVG check missed all four custom-icon variants in both environments on 2.2.26, 2.7.7, 2.12.0 and 2.14.10.

One draft iteration required the switch input next to the track in the same component and used the ElIcon wrapper with a non-decimal child for ratings. Element UI 2.15.14 can put both icon classes on its fractional rating, so the wrapper alone is insufficient. The revised checks also passed 2.5.4 and 2.10.3, reserved until after revision. The compiled rules matched all 18 client markup samples and all 18 server samples. These are paired observations. Renaming the class prefix suppressed all 36 matches. Exact markup copies also match without active code, so the evidence is distinctive and supports Probable only.

The fixed comparison recovered ElSwitch and ElRate with 21/21 positives, 0/23 false positives and no regressions. Added cases scored 3/3 and 0/6, including real Element UI switch and fractional rating controls on Vue 2.7.16. The rating control fired the existing supporting component class but did not qualify. Neither new selector fired on the 1,106 distinct inert development control documents from the audit. These are development checks, including disclosed cases, with no independent holdout claim.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 24/24 positives and 0/29 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 5. Identifying evidence now includes `elSwitchTheme`, `elRateTheme`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Popup icon

[Project artwork](https://github.com/element-plus/element-plus/blob/e15833238d36609eb9a2065103edc57bfb977969/docs/public/images/element-plus-logo-small.svg) from the upstream repository under its [MIT license](https://github.com/element-plus/element-plus/blob/e15833238d36609eb9a2065103edc57bfb977969/LICENSE). Copyright (c) 2020-PRESENT Element Plus. Inlined the fill and fill rule and removed the stylesheet. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the full notice.
