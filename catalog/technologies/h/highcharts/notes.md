# Highcharts evidence

- Resource evidence names the core package or an exact Highsoft CDN build path. The [installation guide](https://www.highcharts.com/docs/getting-started/installation) distinguishes core from wrappers and optional modules. A declaration can identify the package before it executes.
- A local Chromium probe loaded the 13.1.1 npm build with external requests blocked. Before chart creation, the Highcharts global exposed own data properties for the product name, chart factory, and SVG renderer. Mounting a chart added the target's `data-highcharts-chart` attribute and generated container and SVG. Destruction cleared the match. The synthetic controls exercise partial markup, an empty target marker, generic SVG and standalone integration declarations. The mounted signal can identify charts initialized by an integration, and also identifies equivalent static Highcharts SVG markup when the target and container are retained.
- The core and wrapper npm packages were inspected locally. The [React integration](https://github.com/highcharts/highcharts-react) lists Highcharts as a peer dependency. The wrapper-only bundle stayed clear of the Chart.js structural rule. No Highcharts bundle signatures are shipped. Repository policy requires review before including derived keys for [proprietary distributions](https://www.highcharts.com/license).

TODO: Review licensed reference coverage for opaque, unmounted bundles. Product variants served from Stock, Maps and Gantt paths are outside the core declaration allowlist. Exported SVG without a render target and mounts outside the scanned document can be missed.

## Popup icon

The original Fox Dive bar-chart pictogram is licensed under the repository MIT license and credited in the packaged icon credits. It is generic artwork identified by the adjacent Highcharts label.
