# Qwik City

Qwik City 1.x annotates containers and internal links. Compare a bare Qwik container. A q-data.json filename alone can belong to ordinary JSON and lacks a fixed origin.

## Release evidence and limits

- Covered. [1.20.5 request handler](https://unpkg.com/@builder.io/qwik-city@1.20.5/lib/middleware/request-handler/index.mjs) supplies q:route as a container attribute. Both [1.12.1](https://unpkg.com/@builder.io/qwik-city@1.12.1/lib/index.qwik.mjs) and [1.20.5](https://unpkg.com/@builder.io/qwik-city@1.20.5/lib/index.qwik.mjs) mark links for client navigation, set _qCitySPA during SPA setup and update q:route after rendering. Test a static route, a link without a route, an updated route with fetch and a flag without markup.
- Ambiguous. Both release helpers generated /shop/q-data.json?q=1 for /shop and ?q=1. Static generation need not cause a visible request. The request matcher needs named hosts and the JSON suffix can also be an ordinary report. The navigation case matched the route attribute only. A detached q:link and a link outside another Qwik root stay clear.
- Deferred. [Qwik core 1.20.5](https://unpkg.com/@builder.io/qwik@1.20.5/dist/core.mjs) has q:container without the City markers. Bare static content with those markers removed remains unresolved. Capture a production navigation before expanding to other bootstraps. Runtime replay added _qCitySPA only on the positive and qwikEvents on the control.

## Development comparison

Started Mon Dec 28 00:24:43 UTC 2026 on 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. The initial development evaluation returned unknown ID with no catalog cases. The evaluator requires a source, so the freeze used an inactive meta selector with the original development inputs. All cases included the same rendered mode throughout.

One rule iteration. Fixed positives went from 0/4 to 4/4. Fixed false positives stayed at zero across 4 controls. No fixed regressions. Added cases scored 0/0 positives and 0/1 false positives, with 0 new failures. Overall technology score was 4/4 with 0/5 false positives. A zero denominator means no cases in that group.

Only the plain Qwik control independently reported Qwik. No City checks activated on controls. The added control tests scope across unrelated widgets.

Focused inspection passed (positive 2 passed, negative 3 passed).

The checks and small examples are original. Browser cases replay observable states after a click. Timing inputs are simulated. These tests do not measure deployment frequency, complete production builds, package installation or active use. No third-party implementation, logo or captured page ships in the draft. Artwork omitted for batch review. See the [independent evaluation](../../../../docs/research/fullstack-validation.md#independent-results).
