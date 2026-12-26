# Apache ECharts detector research

Started 2026-12-26 06:24:55 UTC at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The initial repository evaluation reported an unknown ID and the disclosed development fixtures had no cases for it.

## Evidence

- Apache ECharts assigns an `ec_` instance ID to the client mount's `_echarts_instance_` attribute, uses it for `getInstanceByDom`, and clears the attribute on disposal. The 6.0.0 tree-shaken SVG build and the full canvas build put a rendering surface one wrapper below the mount. The 5.6.0 test mounts directly on the supplied canvas, which carries the attribute itself. Each Chromium recipe asserts the public lookup returns the instance whose ID is on the mount. [ECharts 6.0.0 core](https://unpkg.com/echarts@6.0.0/lib/core/echarts.js), [ECharts 5.6.0 core](https://unpkg.com/echarts@5.6.0/lib/core/echarts.js), [renderers](https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/), [npm imports](https://echarts.apache.org/handbook/en/basics/import/).
- Real zrender 6.0.0 creates both wrapper shapes and the `data-zr-dom-id` canvas attribute. Chart.js 4.5.1 also paints on canvas. The mounted-chart check requires an ECharts ownership marker on the host or canvas. A sibling marker, an empty disposal marker, a filename alone, and a renderer by itself are weak signals. [zrender canvas layer](https://unpkg.com/zrender@6.0.0/lib/canvas/Layer.js).
- The local module recipes introduced no globals in the runtime diff. In a separate UMD replay, 6.0.0 exposed `window.echarts.getInstanceByDom` immediately after script evaluation, before mounting a chart. The script was removed and an actual timing entry remained with initiator `script`. The CDN rule covers exact published npm builds on jsDelivr and unpkg, with one key for markup or timing. Delivery evidence can represent an import with no chart. [ECharts API](https://echarts.apache.org/en/api.html), [published 6.0.0 builds](https://unpkg.com/echarts@6.0.0/dist/?meta), [published 5.6.0 builds](https://unpkg.com/echarts@5.6.0/dist/?meta).
- The rules and fixtures are original. The fixture attributes and paths represent observations from npm distributions. Apache-2.0 ECharts and the third-party controls were installed for local testing. The research contains no upstream bundles or bulk extracts.

## Development checks

Node 26.15.0 and Chromium 161.0.8219.4. Packages were installed locally with `npm install --ignore-scripts --no-audit --no-fund echarts@6.0.0 echarts5@npm:echarts@5.6.0 zrender@6.0.0 chart.js@4.5.1`. The renderer executed trusted local bundles with external requests blocked. The passive script replay used local package bytes at the jsDelivr URL and saved the browser timing observation separately.

- The static evaluation froze the narrow CDN rule at 3/3 positives and 0/6 false positives.
- The Chromium cohort froze at 0/3 positives and 0/5 false positives. All three misses were missing page rules for observable mount ownership.
- One iteration added the mount selector and compact fixtures. The static comparison retained all 9 fixed cases and passed all six new cases, giving 6/6 positives and 0/9 false positives. With Chromium, the fixed cohort went from 3/6 to 6/6 positives, 0/11 false positives. The final combined result was 9/9 positives and 0/14 false positives.
- The JSON comparison recorded page reasons and secondary hits. Local chart rows matched only the mount key at Probable. jsDelivr was the expected secondary on the relevant CDN arrivals, including the zrender CDN control. No ECharts key fired on a control. The focused catalog check passed 5 positive and 8 negative markup fixtures.

The target is a visible document mount or an attributable distribution URL. Server-rendered SVG, offscreen or shadow-root charts, and renamed bundles with the mount marker stripped can be missed. An SVG copied with the surrounding mount markup can retain the evidence after rendering. Independent evaluation remains open.
