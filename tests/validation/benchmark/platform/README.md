# Platform declarations

Run from this directory with Node 26.15.0 and the repository's Playwright and Chromium installed.

```sh
npm ci --legacy-peer-deps --ignore-scripts --no-audit --no-fund
node smoke.mts
```

The lockfile pins the distribution archives. Generation checks every direct version and asserts the expected renderer output. The smoke test intercepts all page requests, fails on unlisted URLs or page errors, and checks that Chromium requested every local stub. These are declaration cases. They do not measure detector accuracy, production builds, or successful client initialization.

- Hydrogen 2026.10.5 generates external script tags with Perf Kit and with account and inbox enabled together. Both disable storefront analytics. We omit connection hints and inline bootstraps, preserve each Shopify CDN URL and serve inert JavaScript locally. Shopify AppProvider 4.0.8 renders App Bridge and Polaris for the independent admin control.
- Expo Router Server 58.0.28 injects assets into a minimal template. The hydration case executes the release's inline module. The SPA control uses the same HTML utility with hydration disabled and the same inert entry path. No Router code is in the SPA client. This control says nothing about Router apps that use client rendering. Neither case runs Metro or a client bundle.
- Blitz's Next fork 11.1.0-0.45.4 and upstream Next 11.1.0 render a page with empty asset manifests. We retain the head and body contents as a fragment. Both Blitz pages serialize SuperJSON props. One explicitly renders the release's NoPageFlicker component. A temporary resolver maps the fork's internal Next imports back to itself and supplies an empty generated route table. There is no app build, auth flow or client to dismiss the overlay.

The shared React 18.3.1 server renderer satisfies Shopify's peer range but is outside upstream Next 11's React 17 range. Legacy peer resolution also avoids installing the unused Expo native stack. Keep these historical dependencies isolated from production and run only the local rendering paths.
