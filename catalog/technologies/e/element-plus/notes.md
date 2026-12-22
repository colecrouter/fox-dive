# Element Plus

Reviewed [publisher site](https://element-plus.org/) and [reference](https://element-plus.org/en-US/component/button.html) on 2026-12-20. Fixtures are original examples of the relevant markup.

Element UI shares the el-button namespace. The homepage pairs these classes with a generated popper container and el-tag__content.

Icon candidate from the publisher's HTML is [here](https://element-plus.org/images/element-plus-logo-small.svg). No asset copied or rights assumed.

Follow-up from [local Chromium cases](../../../../labs/pilot/cases.mjs) using element-plus 2.14.10, checked against element-ui 2.15.14 on Vue 2.7.16. Vue 3 app contains an Element button with accessibility state and a label. This pattern contributes probable evidence only.

## Development review, 2026-12-20 22:37:50 UTC

Started at 3/5 positives and 0/6 false positives. Both misses were missing rules. Publisher button HTML serializes ariaDisabled as ariadisabled, consistent with the [button binding](https://github.com/element-plus/element-plus/blob/2.14.10/packages/components/button/src/use-button.ts). Require a labeled button. The [2.9.7 input](https://github.com/element-plus/element-plus/blob/2.9.7/packages/components/input/src/input.vue) and 2.14.10 nest the native input inside a dedicated wrapper. [Element UI 2.15.14](https://github.com/ElemeFE/element/blob/v2.15.14/packages/input/src/input.vue) shares the inner class but lacks that wrapper. Avoid scoped hashes, plain el-* classes and standard ARIA alone. Custom namespaces can obscure all three. Copied markup remains possible.

One iteration reached 7/7 with 0/9 false positives at 22:39:40 UTC. Both new patterns contribute to Probable alongside the existing component class. Focused fixtures passed. Vue also appeared on the two data-v-app examples, as expected.

## CDN migration, 2026-12-20 22:48 UTC

Started with 7/7 and 0/9 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. A script or stylesheet is probable evidence. The two Vue findings were expected mount controls.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 12/12 and 0/16. One [browser pass](browser.json) added 2/4 and 0/1 respectively. The repeat preserved all outcomes. Candidate missing rules. ElSwitch has no matching check. ElRate activates the weak component class shared with Element UI. Investigate component structure across both libraries before relying on it. Ignore generated IDs. Vue also appeared on all mounted components including the control. Stopped after measurement with rules frozen. See [channel gaps](research.json).

## Explicit scoring

The 22 December 2026 scoring pass retained 12/12 development positives and 0/16 controls. The nested input and SSR button each require their own complete DOM structure. Their generic classes add no independent confidence. An unused stylesheet selector or repeated generic class is insufficient. The popper or tag marker can still pair with the component class. The rendered run retained the two existing misses described above.
