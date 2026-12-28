# Analog

Compared [Analog](https://analogjs.org/docs/introduction) router server distributions on 2026-12-28. The [1.19.1](https://unpkg.com/@analogjs/router@1.19.1/fesm2022/analogjs-router-server.mjs), [2.0.0](https://unpkg.com/@analogjs/router@2.0.0/fesm2022/analogjs-router-server.mjs) and [3.2.1](https://unpkg.com/@analogjs/router@3.2.1/fesm2022/analogjs-router-server.mjs) providers set Angular's server context to ssr-analog. The earlier server-component renderer also sets analog-server-component for fragment output. A JSON response alone is outside page scope.

A local standalone root with a static paragraph rendered through 1.19.1 on Angular 19.2.10 and through 2.0.0 and 3.2.1 on Angular 20.3.36 emitted ng-server-context="ssr-analog". Plain Angular emitted "other". Generic Angular version, hydration state and template tags cannot attribute Analog.

The 3.2.1 stream emitted div[data-analog-stream] before the root existed. In Chromium the final chunk replaced the preview with the SSR root. Four __analog functions survived reconciliation, including __analogFinalize and __analogPaint. Buffered renders lacked them. The experiment supplied the missing Angular capture hook with a throwing stub for a page without deferred blocks. Actual block serialization remains unverified. Browser recipes replay settled markup only.

[3.2.1 route code](https://unpkg.com/@analogjs/router@3.2.1/fesm2022/route-builder-x04m-sa5.mjs) also marks owned meta tags and indexed JSON-LD. Reduced declarations exercise these and deferred templates separately. A client-only route with no owned metadata can look like ordinary Angular. Static copies can retain context without a running server. No backend or active-use inference.

Development started 2026-12-28 00:23:42 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. New entry, initially zero cases. Frozen with an inert selector because empty sources cannot compile. One iteration recovered all 7 missing-rule positives from 0/7. Four controls stayed clear. No added cases or regressions.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 1/2 positives and 0/1 control hits. The separate supplemental comparison recorded 2/2 positives and 0/2 control hits.
