# Chart.js evidence

- The [installation](https://www.chartjs.org/docs/latest/getting-started/installation) and [integration](https://www.chartjs.org/docs/latest/getting-started/integration) guides document the CDN and module distributions. The resource rules use exact npm package identities and selected distribution paths. A matching declaration can identify the package before it executes.
- Chromium loaded the npm builds locally with external requests blocked. The 4.5.1 UMD global exposes the own data properties `getChart` and `registry` before initialization. Both 4.5.1 and 2.9.4 put `$chartjs` on a canvas after mounting and remove it from that canvas on destruction. The 2.9.4 runtime scan still found the property on another sampled element after destruction. The collector samples elements. The static HTML attribute and generic canvas markup do not establish Chart.js ownership.
- A structural fingerprint requires four methods defined together on the core chart class. Local probes matched the 4.5.1 minified UMD and a tree-shaken esbuild bar chart. An esbuild bundle of react-chartjs-2 matched when it contained Chart.js, and stayed clear with Chart.js externalized. The Highcharts distribution, its standalone wrapper bundle, @kurkle/color and generic canvas/SVG drawing also stayed clear. The detector ships method identifiers and no upstream function bodies. [Chart.js controller](https://github.com/chartjs/Chart.js/blob/v4.5.1/src/core/core.controller.js).

TODO: Test a small representative set of older standalone builds before adding a legacy structural rule. The 2.9.4 bundle uses an object-based controller and misses the current class shape. Hidden or offscreen canvases, property-mangled builds, and late or detached mounts can also escape inspection.

## Popup icon

Kept the project logo paths and colors and removed the XML declaration and external doctype. [Source artwork](https://github.com/chartjs/Chart.js/blob/7f3fb3f66dbc064fbc0b804e82d062503628a0bd/docs/public/logo.svg) · [MIT credits](../../../../apps/extension/public/ICON-CREDITS.txt)
