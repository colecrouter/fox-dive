# Shopify Hydrogen

Compare legacy Flight tags, Remix analytics and current script descriptors. Only the Perf Kit declaration explicitly identifying Hydrogen is attributable here. Shared storefront access, Hydrogen React, a standalone payment element and the Perf Kit URL alone are insufficient.

## Release evidence and limits

- Covered. [Hydrogen 2024.7.10](https://unpkg.com/@shopify/hydrogen@2024.7.10/dist/development/index.js) loads Perf Kit with a Hydrogen application attribute in the Remix analytics integration. [2026.10.5](https://unpkg.com/@shopify/hydrogen@2026.10.5/dist/core/shopify-scripts/perfkit.mjs) changes script IDs and filenames. Running getPerfKitScript with numeric shop and storefront IDs yielded the SPA script with data-application hydrogen. Omitting the storefront ID returned no descriptor. Require that explicit attribution, CDN path, shop ID attribute and SPA mode together. Dynamic insertion is visible without a product global.
- Ambiguous. [Legacy 1.6.5](https://unpkg.com/@shopify/hydrogen@1.6.5/dist/esnext/entry-server.js) streams meta data-flight, while its client can fetch /__rsc?state= and the template uses optional data-client-config. Flight transport, root IDs and configuration do not establish Hydrogen. Hydrogen React 2024.7.1 and 2026.4.6 and Storefront API Client 2.0.1 lacked the Perf Kit attribution. Shopify privacy globals, cartFormInput and a separately registerable payment element cannot establish the framework.
- Deferred. Analytics-free storefronts, missing IDs and removed scripts can all lose the declaration. The 2026 manifest interceptor exposes /__shopify/hydrogen/manifest.json but does not establish automatic navigation requests. Seek a passive example before considering it. A manually cloned integration could reproduce the declaration.

## Development comparison

Started Mon Dec 28 00:24:50 UTC 2026 on 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. The initial development evaluation returned unknown ID with no catalog cases. The evaluator requires a source, so the freeze used an inactive meta selector with the original development inputs. All cases included the same rendered mode throughout.

One rule iteration. Fixed positives went from 0/3 to 3/3. Fixed false positives stayed at zero across 6 controls. No fixed regressions. Added cases scored 0/0 positives and 0/1 false positives, with 0 new failures. Overall technology score was 3/3 with 0/7 false positives. A zero denominator means no cases in that group.

Shopify CDN and global support signals appeared on controls without a secondary finding. Neither script timing alone nor a GraphQL endpoint activated Hydrogen. The added timing control uses the actual CDN. The framework claim is limited to explicit application identification.

Focused inspection passed (positive 2 passed, negative 3 passed).

The checks and small examples are original. Browser cases replay observable states after a click. Timing inputs are simulated. These tests do not measure deployment frequency, complete production builds, package installation or active use. No third-party implementation, logo or captured page ships in the draft. Artwork omitted for batch review. See the [independent evaluation](../../../../docs/research/fullstack-validation.md#independent-results). Neither round detected a positive for this product.
