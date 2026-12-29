# decimal.js

The [full constructor](https://github.com/MikeMcl/decimal.js) ships as ESM and CommonJS. Compare both with [decimal.js-light](https://github.com/MikeMcl/decimal.js-light), including the copy embedded in Recharts 3.5.1. Shared arithmetic helpers and the generic Decimal binding cannot identify the full package. Prefer retained implementation evidence. There is no distinctive rendered markup.

## Light distribution collision, 27 December 2026

At 19:12 UTC on `f577846` there were no focused cases. Before changing references, froze the [constructor example](evaluation.json) at 1/1. The [independent Recharts trial](../../../../docs/research/independent-validation.md#chart-attribution) had already disclosed the false attribution. Replays here are development evidence.

The [MIT-licensed decimal.js 10.6.0 module](https://unpkg.com/decimal.js@10.6.0/decimal.mjs) shares toSD (line 2409), digitsToString (2515) and the division helpers multiplyInteger, compare and subtract (2676–2709) with the light build. Removed their reference variants and the enclosing divide wrappers at 2673 because those wrappers also emit the nested keys. The wrappers also contain full-package code. The 10.6.0 readable build loses six groups in total. A fragment containing only those operations can no longer identify the full package.

One iteration reduced the selected keys from 182 to 166. The [comparison lock](javascript/comparisons.lock) covers readable, esbuild and SWC variants of decimal.js-light 2.5.1. The inspector found 12 distinct selected overlaps before removal and none afterward. The [group regression](../../../../tools/fingerprints/grouped.test.mts) checks both runtime indexes and pins the keys from the disclosed bundle and its mapped source across future comparison refreshes.

### Regression replay

Use the registry tarballs for decimal.js 10.4.3, 10.5.0 and 10.6.0 and decimal.js-light 2.4.1 and 2.5.1. Scan decimal.js and decimal.mjs separately as published, with esbuild transform minification and with SWC minification (module mode for ESM). Also scan the published decimal.min.js files from the light releases. These variations share code and measure inclusion, not active use.

- All 14 light builds, the Recharts 3.5.1 UMD bundle and its isolated light source went from Confirmed to zero decimal.js votes. The [chart replay](../../../../tests/validation/fresh/next-charts.json) kept all eight D3 detections and every other secondary finding.
- All 18 full builds remained Confirmed with 51–59 groups. Adding Recharts as a second script retained Confirmed for each build.
- The fixed constructor case stayed Confirmed with 59 groups and no secondary findings. No thresholds or inter-product suppressions changed.
