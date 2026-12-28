# Blitz

Compare legacy Next output and 2.x/3.x toolkit plugin initialization. RPC paths, Next markup and queryClient alone are ambiguous. Check typed hooks after client setup.

## Release evidence and limits

- Covered. [Blitz 2.1.1](https://unpkg.com/blitz@2.1.1/dist/chunks/index-browser.mjs) and [3.0.2](https://unpkg.com/blitz@3.0.2/dist/chunks/index-browser.mjs) assign middleware and cleanup functions in reduceBlitzClientPlugins. Running the isolated reducer with client mode enabled and empty plugins in fresh Chromium pages produced both function types in each release. The Next data and query client control produced neither. The corresponding @blitzjs/rpc chunks consume the middleware before window.fetch. This identifies toolkit presence without requiring a completed RPC.
- Ambiguous. The [pre-pivot fork](https://unpkg.com/@blitzjs/next@11.1.0-0.45.4/dist/pages/_document.js) used by blitz 0.45.4 defines BlitzScript as an empty subclass of NextScript. Next 12.3.4 shares __NEXT_DATA__ and lacks both hooks. The legacy fork has /api/rpc too, but a conventional API can use that route. Server-only logger options and query clients are insufficient.
- Deferred. Before client setup there is no verified Blitz-specific declaration. Revisit legacy generated resolver bundles with a separate structural evaluation. The added middleware-only case isolates a hook after listener loss. A logging-only control excludes confusing server options with client setup.

## Development comparison

Started Mon Dec 28 00:24:54 UTC 2026 on 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. The initial development evaluation returned unknown ID with no catalog cases. The evaluator requires a source, so the freeze used an inactive meta selector with the original development inputs. All cases included the same rendered mode throughout.

One rule iteration. Fixed positives went from 0/1 to 1/1. Fixed false positives stayed at zero across 4 controls. No fixed regressions. Added cases scored 1/1 positives and 0/1 false positives, with 0 new failures. Overall technology score was 2/2 with 0/5 false positives. A zero denominator means no cases in that group.

Next.js and React were legitimate secondary findings on plain Next markup. No Blitz check fired on a control. The two boolean fixtures exercise scoring only and are excluded from development counts. Both typed hooks were observed in the rendered setup.

Focused inspection passed (positive 2 passed, negative 2 passed).

The checks and small examples are original. Browser cases replay observable states after a click. Timing inputs are simulated. These tests do not measure deployment frequency, complete production builds, package installation or active use. No third-party implementation, logo or captured page ships in the draft. Artwork omitted for batch review. See the [independent evaluation](../../../../docs/research/fullstack-validation.md#independent-results). Neither round detected a positive for this product.
