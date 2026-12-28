# Quasar

Reviewed [publisher site](https://quasar.dev/) and [reference](https://quasar.dev/vue-components/button/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The publisher uses q-layout with q-layout--standard and nested q-layout sections. Custom implementations may share the namespace.

Icon candidate from the publisher's HTML is [here](https://cdn.quasar.dev/logo-v2/favicon/favicon-128x128.png). No asset copied or rights assumed.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/quasar.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage, 2026-12-28

Started 2026-12-28T00:23:33Z. Development baseline and fixed replay each had 4/4 positives and 0/2 control matches. Added 5/5 positives and 0/4 control matches. Final total was 9/9 positives and 0/6 control matches. No fixed regressions or added failures. Two rule iterations.

[Quasar 2.36.0](https://www.npmjs.com/package/quasar/v/2.36.0) with Vue 3.5.48 rendered a vertical QCardSection through Vue server-renderer and a horizontal section in a client SPA. [Publisher markup](https://quasar.dev/) also nests vertical sections. Generic q-card sections lacking orientation and a q-btn lookalike stayed clear. Exact npm CDN distribution names cover UMD and stylesheets. A removed production sheet matched by link timing alone. Vue and jsDelivr secondary findings correspond to the mounted apps and declared or requested CDN assets, including the Vue-only CDN control.

Iteration one added four positives and four controls, all correct. Runtime differences revealed fallback booleans in dist/quasar.client.js absent on plain Vue. Iteration two paired client and PWA flags and tested a standalone QBadge, which needs both keys. The flags can both be false. Build plugins can replace them. No target control activation. This identifies component or distribution presence only. CLI use, SSR mode and active styling cannot be inferred. No full CLI hydration cycle, v1 distribution or local theme-only fingerprint was verified.

Original reduced fixtures and rules. Existing icon retained. Development evidence only.
