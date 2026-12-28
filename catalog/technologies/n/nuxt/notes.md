# Nuxt

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Compare Nuxt 2 asset and mount conventions with Nuxt 3 data payloads. Neither an empty root nor a lone resource path is sufficient. https://nuxt.com/docs/guide/concepts/rendering

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 2/2 positives and 0/2 controls matched. Related or control detections included Vue.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/nuxt.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Browser coverage, 2026-12-28

Started 2026-12-28T00:23:24Z. Development baseline and fixed replay each had 3/3 positives and 0/0 control matches. Added 5/5 positives and 0/3 control matches. Final total was 8/8 positives and 0/3 control matches. No fixed regressions or added failures. One rule iteration.

[Nuxt 2.18.1 renderer](https://www.npmjs.com/package/@nuxt/vue-renderer/v/2.18.1) serializes public config into the context global in SPA mode. [Nuxt 3.17.5](https://www.npmjs.com/package/nuxt/v/3.17.5) emits JSON with optional data-src or a JavaScript payload in dist/core/runtime/nitro/utils/renderer/payload.js. The [publisher homepage](https://nuxt.com/) returned both the JSON declaration and x-powered-by Nuxt. Test that response field independently because static copies can lose it.

For a custom asset directory require the default mount plus the inline assignment fragment. Either alone activated only supporting evidence on a control. Comments can contain the same text. A Vue 3 mount with a simulated retained config exposed __NUXT__.config where plain Vue did not. Vue secondary findings agree with the implication and real Vue controls. The local payload fetch is a transport replay only. Static extraction and v2 client rendering are source-based reductions, without a full Nuxt build. Custom global names, nested multi-app config and stripped scripts can evade these checks. A copied config can also survive a migration.

Original reduced fixtures and rules. Existing icon retained. Development evidence only.
