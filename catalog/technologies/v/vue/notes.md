# Vue ownership review

2026-12-20 23:51:48 UTC. Initial focused cases were 1/1 positive and 0/1 false positives. Page evidence covers mounted app markers. Hidden or unmounted renderers rely on readable JavaScript. A package scope alone was too broad. Alpine 3.17.6 embeds shared and reactivity code from Vue without mounting a Vue app.

One [training iteration](javascript/references.json) retained framework-specific runtime and compiler owners. Both original page classifications held. Vue and runtime-dom still matched. Isolated reactivity, shared utilities and Alpine stopped matching in the [bundle replay](../../../../labs/workflow/products/README.md). VueUse's sample retains runtime-core, so a secondary Vue code match remains plausible. Code presence alone cannot prove an active renderer. See the [Vue package sources](https://github.com/vuejs/core/tree/main/packages).
