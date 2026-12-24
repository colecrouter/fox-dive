# localForage

Investigated 2026-12-24 00:48 UTC from fae2741. No existing development cases. The [upstream library](https://github.com/localForage/localForage) distributes ordinary and nopromises browser files, both readable and minified. Compare its storage drivers against idb, the standalone lie Promise implementation and immediate scheduler, and JSZip distributions that embed dependencies. Generic Promise helpers, IndexedDB access or localStorage calls cannot establish localForage ownership. This is a static package presence check. Renamed bundles may lack a global or a recognizable URL.

## Attribution

The 1.10.0 browser file embeds lie and its scheduler before the storage implementation. JSZip 3.10.2 also ships lie. In the esbuild-minified JSZip distribution, ten localForage groups voted. Standalone lie 3.3.0 reproduced eight, including then, all, race and nextTick. The two remaining groups were anonymous. Standalone immediate contributed one scheduler vote. Neither the JSZip default entry nor idb contributed any votes. The same storage package built without the Promise polyfill provides a useful check on the proposed separation.

The [selection](javascript/selection.json) removes groups after ownership resolution. This keeps the reference observations available for future collision checks. The named exclusions cover the embedded Promise implementation, including methods missed by the first control. Anonymous groups can collect unrelated variants, so recheck the selection when changing the reference.

## Development replay

Install the [optional fingerprint dependencies](../../../../docs/fingerprints.md#retrain-the-full-index), build, then run `vp run evaluate localforage` and `vp run evaluate jszip --json`. The [nine frozen recipes](evaluation.json) test the default and minified browser entries and both nopromises builds against five controls. These are distribution variants of one release.

- Baseline found 4/4 positives with 2/5 false positives, both shared-dependency collisions.
- First pass excluded 18 groups. All four positives remained and neither error recurred. The untransformed readable JSZip and lie distributions still shared one additional anonymous vote. That vote could combine with other scripts.
- Second pass excluded that group too. The index now retains 438 keys in 164 groups, down from 485 keys in 183 groups. All four positive bundles retained 112–155 votes each. All five controls supplied zero votes. JSZip retained its three positives and four clean controls. Its readable distribution still reported pako as expected. The other secondary findings were unchanged.

Directly scanning the four distributed files under dist for both 1.10.0 and the integrity-checked [1.9.0 archive](javascript/references.lock) retained all eight matches with at least 107 votes each. Readable and minified JSZip and lie files supplied zero votes both as published and after SWC minification. No sample code was executed.

The utility replay retained 210 supported export pairs, 16/18 fixed positives and 0/18 false positives. The existing Zustand misses were unchanged. These are regression and development checks. Independent coverage of custom driver builds, other Promise libraries and older releases remains unknown.
