# Waku

[Publisher](https://waku.gg/) returned inline hydration, initial RSC and router prefetch assignments. Across the [Vite plugin migration](https://waku.gg/blog/migration-to-vite-plugin-rsc), inspect [0.21.24 import injection](https://unpkg.com/waku@0.21.24/dist/lib/plugins/vite-plugin-rsc-index.js), [old router](https://unpkg.com/waku@0.21.24/dist/router/define-router.js), [rc.8 router](https://unpkg.com/waku@1.0.0-rc.8/dist/router/define-router-utils/client-code.js), [bootstrap](https://unpkg.com/waku@1.0.0-rc.8/dist/lib/utils-server/ssr.js) and [consumer](https://unpkg.com/waku@1.0.0-rc.8/dist/lib/utils-client/initial-rsc.js). Vite-specific assets, generic Flight streams and React roots overlap with other frameworks. Test without router extras.

## Coverage and limits

Covered 0.21.24 router and client import writes in Chromium. In 1.0.0-rc.8 the [build handler](https://unpkg.com/waku@1.0.0-rc.8/dist/router/define-router-utils/build-handler.js) and [request handler](https://unpkg.com/waku@1.0.0-rc.8/dist/router/define-router-utils/request-handler.js) share the router generator. Invoking its output dispatched the requested module ID. Tested the published preamble separately without router extras. The consumer cleared the initial object to undefined in both [SSR and error fallback](https://unpkg.com/waku@1.0.0-rc.8/dist/lib/vite-rsc/ssr.js) paths. Only SSR retained a boolean flag. The inline initial assignment still covers a retained fallback script. Static inspection of waku.gg matched hydration, initial RSC and prefetch. Defer minimal CSR without any of these writes to a bundle study. Actual navigation and end-to-end static versus dynamic builds remain untested.

The original fixtures and rules describe presence only. A typed global or an executable inline assignment gives Probable. Inline checks compare literal text and can match copied examples in script strings or comments. Reformatting can hide a declaration until runtime. Browser recipes use button actions to isolate post-startup writes alongside a real plain React mount. They simulate retained state and do not reproduce a full application build. Hashed scripts and simulated requests alone remain ambiguous. No package code, captures or icons included in the entry. Artwork omitted by batch direction.

## Development

Started 2026-12-28 00:23 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID with no existing cases. Frozen host-only scaffold missed all 8 positives (missing rule) and cleared 6 controls. One revision recovered 8/8 with 5 document cases and 3 runtime cases. No added cases, regressions, control activations or remaining misses. Secondary control findings were React, React DOM.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded no eligible positives and 0/1 control hits after 2 exclusions. The separate supplemental comparison recorded 1/1 positives and 0/2 control hits after 1 exclusion.
