# React

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 0/0 positives and 0/1 control matches. Checked npm archives 17.0.2 18.3.1 for packaged browser builds. Compare script references and removed loader requests with related modules, renamed files and unrelated hosts. A CDN package prefix alone can identify a README. https://www.npmjs.com/package/react

One iteration. On fixed inputs, no prior positives and 0/1 controls matched. On added inputs, 4/4 positives and 0/6 controls matched. Related or control detections included Vue. After initialization in browser.json, runtime changes by case were mounted React (0), Vue mount (10). The control changes come from Vue. No new React probe emerged. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/react.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Legacy cdnjs browser delivery, 2026-12-26 06:55:41 UTC

Started from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The frozen set had 4/4 positives and 0/7 false positives, including the React and Vue mount recipes. Seven added markup and simulated timing positives initially missed because those cdnjs paths were absent. One rule iteration reached 7/7 added positives with 0/9 added false positives and retained all fixed outcomes.

[React's legacy CDN guide](https://legacy.reactjs.org/docs/cdn-links.html) distinguishes browser UMD production and development files from the separate renderer. [cdnjs 16.14.0](https://cdnjs.com/libraries/react/16.14.0) and [cdnjs 18.3.1](https://cdnjs.com/libraries/react/18.3.1) publish those browser builds. Offline Chromium replay served the 16.14.0 and 18.3.1 production files and the 18.3.1 development file in original and CDN-minified form under their release URLs. Without ReactDOM or a mount, the library exposed its version and `createElement` and activated the relevant CDN key through the declaration and independently through `script` timing after removal. The previous rules missed all four. The real Preact 10.26.4 UMD control stayed clear.

Require the exact UMD filename and host. The CJS namesake, ReactDOM, React Router, preloads, an unrelated host, and a fetch of the exact path are controls. The CDN paths say nothing about whether a component mounted. A bare global or React-like method alone is too weak where compatibility shims can exist. Different hosts, newer package delivery, renamed files and evicted timing entries remain outside these new checks. The existing mounted and bundled checks cover separate mechanisms.

Focused fixtures passed (7 positive, 10 control). Secondary findings were expected CDN ownership and Vue on the Vue mount.

## Frontend review, 27–28 December 2026

[Source](https://react.dev/) · Started 23:56:43 UTC on `3316a8d`.

React 19.3.1 client rendering and hydration of a single button matched through both bindings and JavaScript. A retained createElement export matched before mounting. Preact 11.3.0 compatibility mode stayed clear. A React match alone cannot identify React DOM.

One comparison. Fixed positives went from 11/11 to 11/11. Control hits went from 0/3 to 0/3. Added cases yielded 2/2 positives and 0/1 control hits. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.

## Legacy server rendering on 28 December 2026

At 05:58 UTC on `981d491`, the rendered development freeze matched 13/13 and 0/4 controls. The [locked React and React DOM 17.0.2 inputs](../../../../tools/fingerprints/training/inputs/package.json) expose the browser production UMD builds. Calling `ReactDOMServer.renderToString(React.createElement("article", null, "Ready"))` yielded a single `data-reactroot` attribute. Its supporting DOM key fired on the added HTML, with no strong React finding (0/1). The earlier outcomes held. The same attribute can remain in copied server markup. It supplies no additional renderer or package evidence. Keep the isolated case in development observations and retain the current strength. The mounted and hydrated React cases still matched via the runtime and JavaScript. React DOM and CDN secondary findings correspond to the chosen builds. Vue and Preact remain the controls.
