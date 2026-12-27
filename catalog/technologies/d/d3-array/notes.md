## Product grouping audit

2026-12-21 00:08:59 UTC. No focused development rows. The [locked builds](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/results.md) tested extent, mean on 3.2.5, 3.1.6. One grouping pass took product hits from 6 to 6 of 12. Exact component hits stayed at 6. A sibling match cannot establish this package or active use. See [scope and controls](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/README.md).

## Vega ES5 bisector

Started 2026-12-27 17:41 UTC. No focused cases existed. Before changing detection, froze five [d3-array](https://www.npmjs.com/package/d3-array/v/3.2.5) export recipes and one Lodash sorted insertion control. The chart replay started at 23/24. Both [Vega 5.30.0 distributions](https://www.npmjs.com/package/vega/v/5.30.0) map code to this module. ES5 lowering left just one fingerprint vote from a comparator, compared with three in the modern build. This was a missing rule. The maps supplied labels only.

One iteration followed the [bisector](https://github.com/d3/d3-array/blob/v3.2.5/src/bisector.js) through both a declared and an inline center function. Alignment keys and binary search occur elsewhere. Require center to pass its array and search value to the exposed left binding with a reduced upper bound, then choose between that result and its predecessor. The parser tests vary those bindings and bounds. A copied implementation can still match. Removing the factory or inlining the search loses this route.

Fixed development results stayed at 5/5 Confirmed and 0/1 control hits. Only the control also reported Lodash family. Even the statistics bundles retained the bisector. Readable and minified esbuild re-exports of bisector from 2.12.1 and 3.1.6 all matched structurally. In Chromium, loading the standalone script added d3.bisector before invocation. Loading d3-path instead added only the shared namespace. Calling center inside an isolated bundle exposed neither global.

The disclosed chart replay reached 24/24. Only Vega ES5 changed, gaining Likely for d3-array. Recharts and modern Vega remained Confirmed. No fresh independent accuracy claim follows from this replay.
