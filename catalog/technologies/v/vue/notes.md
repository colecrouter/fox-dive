# Vue ownership review

2026-12-20 23:51:48 UTC. Initial focused cases were 1/1 positive and 0/1 false positives. Page evidence covers mounted app markers. Hidden or unmounted renderers rely on readable JavaScript. A package scope alone was too broad. Alpine 3.17.6 embeds shared and reactivity code from Vue without mounting a Vue app.

One [training iteration](javascript/references.json) retained framework-specific runtime and compiler owners. Both original page classifications held. Vue and runtime-dom still matched. Isolated reactivity, shared utilities and Alpine stopped matching in the [bundle replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/products/README.md). VueUse's sample retains runtime-core, so a secondary Vue code match remains plausible. Code presence alone cannot prove an active renderer. See the [Vue package sources](https://github.com/vuejs/core/tree/main/packages).

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Checked npm archives 2.7.16 3.5.48 for packaged browser builds. Compare script references and removed loader requests with related modules, renamed files and unrelated hosts. A CDN package prefix alone can identify a README. https://www.npmjs.com/package/vue

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 5/5 positives and 0/6 controls matched. Related or control detections included React. After initialization in browser.json, runtime changes by case were Vue 3 mount (10), Vue 2 mount (0), React mount (0). The Vue 3 changes also occur under Vuetify. Vue 2 needs separate evidence. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/vuejs.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Browser distribution coverage, 2026-12-26

Started at 06:35:38 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f and catalog 9bc4d1197d82b37b. The fixed development set scored 6/6 positives and 0/7 false positives with Chromium enabled. The original rule scored 3/20 on added positives with 0/10 false positives. The 17 misses were absent browser filenames.

The existing jsDelivr and unpkg package rule now includes the Vue 3 full and runtime-only ES modules for browsers, the two non-minified Vue 3 global scripts, and the published Vue 2 runtime-only UMD and browser ESM files. The package path and exact file identify the asset. A generic Vue name, a package prefix alone, a browser-incompatible bundler file, or a related package such as Vue Router or @vue/runtime-dom gives weaker attribution. Module strings in prose and unexecuted inline imports supply no page match. [Vue 3 package distribution guide](https://github.com/vuejs/core/blob/main/packages/vue/README.md) · [Vue 3 production deployment](https://vuejs.org/guide/best-practices/production-deployment.html) · [Vue 2 installation](https://v2.vuejs.org/v2/guide/installation)

Replayed Vue 3.5.48 and 2.7.16 using the installed renderer packages, and Vue 3.2.47 using its npm archive. Chromium executed the isolated scripts and exports with unrelated network requests blocked. Removing global loaders left script timing entries. A static inline module import and dynamic imports without external script tags also produced script timing entries. A real fetch for inspection had a fetch initiator. The captured requests were saved as evaluation inputs. Existing rendered Vue 3 and Vue 2 recipes exercise app bindings after mount, with React as a control. The asset replay requires no mount. Timing eviction, unrecognized hosts or transformed names, and incomplete resource acquisition can hide asset evidence.

One rule iteration retained all 13 frozen classifications and confidence levels. The draft matched 20/20 added positives and 0/10 added controls, for 26/26 positives and 0/17 false positives overall. New asset-only findings are Probable. The focused catalog check and all 22 inert Chromium markup fixtures passed. Live resource-only replay also passed. JSON review showed jsDelivr as a separate finding on assets and controls using that CDN. The React fixture retained its React finding.

## Frontend review, 27–28 December 2026

[Source](https://vuejs.org/) · Started 23:56:53 UTC on `3316a8d`.

A privately bundled Vue 2.7.16 mount matched through the node binding alone. Vue 3.5.48 createSSRApp hydration matched via runtime and JavaScript. A petite-vue 0.4.1 scope stayed clear. Scope markup alone cannot establish Vue.

One comparison. Fixed positives went from 26/26 to 26/26. Control hits went from 0/3 to 0/3. Added cases yielded 1/1 positives and 0/1 control hits. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.
