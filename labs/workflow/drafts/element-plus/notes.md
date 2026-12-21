# Element Plus

Reviewed [publisher site](https://element-plus.org/) and [reference](https://element-plus.org/en-US/component/button.html) on 2026-12-20. Fixtures are original examples of the relevant markup.

Element UI shares the el-button namespace. The homepage pairs these classes with a generated popper container and el-tag__content.

Icon candidate from the publisher's HTML is [here](https://element-plus.org/images/element-plus-logo-small.svg). No asset copied or rights assumed.

Follow-up from [local Chromium cases](../../../../labs/pilot/cases.mjs) using element-plus 2.14.10, checked against element-ui 2.15.14 on Vue 2.7.16. Vue 3 app contains an Element button with accessibility state and a label. This pattern contributes probable evidence only.

## Development review, 2026-12-20 22:37:50 UTC

Started at 3/5 positives and 0/6 false positives. Both misses were missing rules. Publisher button HTML serializes ariaDisabled as ariadisabled, consistent with the [button binding](https://github.com/element-plus/element-plus/blob/2.14.10/packages/components/button/src/use-button.ts). Require a labeled button. The [2.9.7 input](https://github.com/element-plus/element-plus/blob/2.9.7/packages/components/input/src/input.vue) and 2.14.10 nest the native input inside a dedicated wrapper. [Element UI 2.15.14](https://github.com/ElemeFE/element/blob/v2.15.14/packages/input/src/input.vue) shares the inner class but lacks that wrapper. Avoid scoped hashes, plain el-* classes and standard ARIA alone. Custom namespaces can obscure all three. Copied markup remains possible.

One iteration reached 7/7 with 0/9 false positives at 22:39:40 UTC. Both new patterns contribute to Probable alongside the existing component class. Focused fixtures passed. Vue also appeared on the two data-v-app examples, as expected.

## Repeat development trial, 2026-12-20 22:41:15–22:42:30 UTC

Checked [2.9.7 styles](https://unpkg.com/element-plus@2.9.7/dist/index.css) and [full build](https://unpkg.com/element-plus@2.9.7/dist/index.full.min.js) against local 2.14.10 switch output. Element UI shares the switch core. Require the nested action and switch role. Include theme references even without rendered components. Custom namespaces and inaccessible portals may hide components.

Check versioned package prefixes on exact unpkg and jsDelivr hosts in markup and passive timing. Added sibling, host and query controls. New checks yield Probable. Timing and markup for one asset are correlated and cannot establish execution. Version syntax and file type are unchecked. Unversioned URLs, private mirrors and evicted timing entries can escape.

Started at 7/7 and 0/9 false positives. Expanded development results were 7/12 and 0/15. All misses were missing rules for the rendered control, CDN markup and timing. One iteration reached 12/12 and 0/15. Stopped with coverage. Focused fixtures passed. Vue also matched two Vue mount cases.
