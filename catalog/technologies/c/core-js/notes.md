# core-js

Phase 7 closeout started 2026-12-24 02:00 UTC. The existing entry had no development cases.
The pinned vuejs2 vendor and vuejs3 application match the comparison
manifest digests. Both contain the registry name, with one and zero
family votes respectively. The former contains a versions push and the
latter has an older store. Static text cannot show which modules ran.

The [shared store](https://github.com/zloirock/core-js/blob/v3.41.0/packages/core-js/internals/shared-store.js)
is also written by core-js-pure. Require an own data property declaring
global mode on the first version record. Missing version history, pure-first
mixed pages and inaccessible globals can cost coverage. Do not infer a
specific version or claim that a particular polyfill changed a native API.

One runtime rule recovered 3/3 missing Chromium fixture matches from 0/3
and kept all three controls clear. Separately, loading esbuild 0.25.9
browser builds in clean Chromium documents set the flag for core-js
3.41.0 full and stable and 2.6.12 full. The pure 3.41.0 full and
array/from entries and 2.6.12 library build stayed clear. The full index
already found both exact and family evidence on the global builds and
only family evidence on the pure 3.41.0 builds. No fingerprints changed.
The pinned scripts were inspected statically. Whether either page
initializes a readable global-mode record remains unverified.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 3/3 positives and 0/3 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 3. Identifying evidence now includes `coreJsGlobalMode`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
