# Auth0 Browser SDKs

The [SPA quickstart](https://auth0.com/docs/quickstart/spa/flutter) and [Auth0.js docs](https://auth0.com/docs/libraries/auth0js) document distinct distributions on the same CDN. The [SPA SDK announcement](https://auth0.com/blog/introducing-auth0-single-page-apps-spa-js-sdk/) documents the older 1.0 alias. Rules cover those documented SPA aliases, full Auth0.js versions and the [documented 9.26 alias](https://support.auth0.com/center/s/article/How-to-skip-the-universal-login-page-and-redirect-to-the-upstream-identity-provider-immediately). Each finding reason names the observed SDK family. The shared CDN also serves polyfills and Lock. A tenant authorization link can occur without either browser SDK.

TODO: Cover more documented major.minor aliases if the resource matcher gains an exact two-component version token. Evaluate Lock as a widget and sample npm-bundled SDKs for product-specific fingerprints.

Fixtures use original synthetic markup and timing.

## Popup icon

Uses the shared placeholder. The [branding update](https://auth0.com/blog/branding-updates/) directs partners to request co-marketing assets. Standalone redistribution in the popup remains unverified.
