# Expo Router

Compare 5.x RSC prefetch to SDK 58 hydration and loader output. Expo itself reads the flag. Require assignments or typed Router globals. Metro paths, React Native Web anchors and the root mount are shared.

## Release evidence and limits

- Covered. [Router 5.1.5 static RSC generation](https://unpkg.com/expo-router@5.1.5/build/rsc/router/defineRouter.js) constructs a route prefetch function. Router 58.1.2 still consumes it. [Router server 58.0.28](https://unpkg.com/@expo/router-server@58.0.28/build/utils/html.js) supplies the module hydration flag for hydrating exports and a loader assignment. Its React bootstrap helper includes either conditionally for streaming. Running the HTML helpers produced the flag set to true and a JSON.parse assignment for a sample route. The loader context may delete the data on invalidation.
- Ambiguous. [Expo 58.1.5](https://unpkg.com/expo@58.1.5/build/launch/registerRootComponent.web.js) reads the flag when mounting. A read is insufficient. Metro paths also occur in @expo/cli 58.1.27. React Native Web 0.22.0 lacked all three markers. Plain anchors, root nodes and the expo namespace stay clear.
- Deferred. Nonhydrating static exports and ordinary client-only Router builds without these declarations need a compiled application comparison. A copied assignment in executable comments or an application defining these globals could collide. Runtime replays added only the intended prefetch, loader or hydration binding versus expo on the control.

## Development comparison

Started Mon Dec 28 00:24:46 UTC 2026 on 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. The initial development evaluation returned unknown ID with no catalog cases. The evaluator requires a source, so the freeze used an inactive meta selector with the original development inputs. All cases included the same rendered mode throughout.

One rule iteration. Fixed positives went from 0/5 to 5/5. Fixed false positives stayed at zero across 4 controls. No fixed regressions. Added cases scored 2/2 positives and 0/0 false positives, with 0 new failures. Overall technology score was 7/7 with 0/4 false positives. A zero denominator means no cases in that group.

All three assignment forms matched prior to execution. The added cases isolated the loader and hydration globals without a matching inline assignment. No target control activations or secondary findings.

Focused inspection passed (positive 3 passed, negative 2 passed).

The checks and small examples are original. Browser cases replay observable states after a click. Timing inputs are simulated. These tests do not measure deployment frequency, complete production builds, package installation or active use. No third-party implementation, logo or captured page ships in the draft. Artwork omitted for batch review. See the [independent evaluation](../../../../docs/research/fullstack-validation.md#independent-results). Neither round detected a positive for this product.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/2 positives and no eligible controls after 1 exclusion. The separate supplemental comparison recorded 0/3 positives and 0/3 control hits. The [later application comparison](../../../../docs/research/fullstack-validation.md#trusted-chromium-comparisons) detected the static export (1/2, 0/1 control hits). A working single-page export missed even after navigation.
