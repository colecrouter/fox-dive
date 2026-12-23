# Vue ownership review

2026-12-20 23:51:48 UTC. Initial focused cases were 1/1 positive and 0/1 false positives. Page evidence covers mounted app markers. Hidden or unmounted renderers rely on readable JavaScript. A package scope alone was too broad. Alpine 3.17.6 embeds shared and reactivity code from Vue without mounting a Vue app.

One [training iteration](javascript/references.json) retained framework-specific runtime and compiler owners. Both original page classifications held. Vue and runtime-dom still matched. Isolated reactivity, shared utilities and Alpine stopped matching in the [bundle replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/products/README.md). VueUse's sample retains runtime-core, so a secondary Vue code match remains plausible. Code presence alone cannot prove an active renderer. See the [Vue package sources](https://github.com/vuejs/core/tree/main/packages).

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Checked npm archives 2.7.16 3.5.48 for packaged browser builds. Compare script references and removed loader requests with related modules, renamed files and unrelated hosts. A CDN package prefix alone can identify a README. https://www.npmjs.com/package/vue

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 5/5 positives and 0/6 controls matched. Related or control detections included React. After initialization in browser.json, runtime changes by case were Vue 3 mount (10), Vue 2 mount (0), React mount (0). The Vue 3 changes also occur under Vuetify. Vue 2 needs separate evidence. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/vuejs.svg), © 2026 Fonticons, Inc. The path is unchanged. The fill is recolored for the light popup. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
