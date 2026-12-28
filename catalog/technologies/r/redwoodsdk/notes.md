# RedwoodSDK

[Publisher](https://rwsdk.com/) returned an inline globalThis.__RWSDK_CONTEXT assignment and a hashed client entry. Both [1.0.0 assembly](https://unpkg.com/rwsdk@1.0.0/dist/runtime/render/assembleDocument.js) and [1.7.8 streaming](https://unpkg.com/rwsdk@1.7.8/dist/runtime/render/renderDocumentHtmlStream.js) serialize a context object with rw.ssr. Check both document modes and a retained binding. Classic, other Flight apps and ordinary Worker pages can share React roots, hashed assets or Turnstile.

## Coverage and limits

Covered both 1.0.0 and 1.7.8 by evaluating the published context constructor and inline emitter for assembly (SSR false) and [streaming](https://unpkg.com/rwsdk@1.0.0/dist/runtime/render/renderDocumentHtmlStream.js) (SSR true, form state supplied). Chromium observed an object in all four cases. The [client](https://unpkg.com/rwsdk@1.7.8/dist/runtime/imports/client.js) reads rw.ssr. Runtime-only replay covers a retained context. Static inspection of rwsdk.com matched sdkContext. A custom document omitting bootstrap or a response captured before that stream chunk is unavailable to this check. Test a deployed custom Worker with late capture before extending coverage.

The original fixtures and rules describe presence only. A typed global or an executable inline assignment gives Probable. Inline checks compare literal text and can match copied examples in script strings or comments. Reformatting can hide a declaration until runtime. Browser recipes use button actions to isolate post-startup writes alongside a real plain React mount. They simulate retained state and do not reproduce a full application build. Hashed scripts and simulated requests alone remain ambiguous. No package code, captures or icons included in the entry. Artwork omitted by batch direction.

## Development

Started 2026-12-28 00:23 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID with no existing cases. Frozen host-only scaffold missed all 4 positives (missing rule) and cleared 7 controls. One revision recovered 4/4 with 3 document cases and 1 runtime cases. No added cases, regressions, control activations or remaining misses. Secondary control findings were Cloudflare Turnstile, React, React DOM.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 1/1 positives and 0/1 control hits after 1 exclusion. The separate supplemental comparison recorded 1/1 positives and 0/3 control hits after 1 exclusion.
