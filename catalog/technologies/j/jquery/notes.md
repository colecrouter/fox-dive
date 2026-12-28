# jQuery

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 0/0 positives and 0/1 control matches. Checked npm archives 3.7.1 4.0.0 for packaged browser builds. Compare script references and removed loader requests with related modules, renamed files and unrelated hosts. A CDN package prefix alone can identify a README. https://www.npmjs.com/package/jquery

One iteration. On fixed inputs, no prior positives and 0/1 controls matched. On added inputs, 3/3 positives and 0/5 controls matched. No secondary matches. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/jquery.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Hosted core builds, 2026-12-26

Started at 06:24:02 UTC from revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The publisher's stable listing includes full, minified, slim and slim-minified files by numeric version. Google Hosted Libraries serves full and minified core files under the versioned jQuery directory. HTTP probes returned 200 for the full 4.1.0, slim-minified 4.1.0, slim 3.8.0 and minified 1.12.4 publisher files, plus Google's minified 1.12.4 and full 2.2.4. [jQuery CDN](https://releases.jquery.com/) · [Google Hosted Libraries](https://developers.google.com/speed/libraries/#jquery)

A local harness with Node 26.15.0 from the repository root. Chromium served the downloaded bytes from intercepted URLs with other requests blocked. Each build changed the fixture text, exposed its version and left a script timing entry after loader removal. Both slim builds lacked Ajax. Cash 8.1.5 changed the same text and exposed `$` without `jQuery`, making the alias weak evidence. Separate inert and timing controls exercised jQuery UI, Migrate, prerelease syntax, exact host and filename boundaries, misleading queries and a fetch initiator.

Each new rule describes one numeric release filename on one exact host and reuses its signal for markup and script timing. This covers stable three-part filename patterns. Prereleases, abbreviated aliases, custom builds and copies at other URLs can escape this path check. A timing entry can be evicted and cannot establish successful initialization. Existing references and global evidence cover separate acquisition paths.

The frozen evaluation began at 3/3 positives and 0/6 false positives. The original rules missed all 6 new positives with 0/8 new false positives. The misses were missing hosted URL rules. One iteration matched 6/6 new positives with 0/8 new false positives and retained all 9 frozen cases. New findings report the jQuery CDN or Google Hosted Libraries core-build reason at Probable. Existing jsDelivr secondary findings describe the CDN only. No target control activations or changes in the frozen cases.

Focused `vp run catalog` passed 7 positive and 8 negative fixtures. The `--compare --json` report confirmed the original levels for all 9 frozen cases.

## jQuery cdnjs core releases

Started 2026-12-26 07:17:20 UTC at `fc173a1`. Added exact version-root script paths for `jquery.js`, `jquery.min.js`, `jquery.slim.js` and `jquery.slim.min.js`. cdnjs publishes the full and minified files in 1.12.4 and also supplies both slim files in 3.7.1. Source maps, jQuery UI and Migrate stayed clear in fixtures. Exact host matching rejected a hostname with the CDN name as a prefix. [cdnjs 1.12.4](https://cdnjs.com/libraries/jquery/1.12.4), [cdnjs 3.7.1](https://cdnjs.com/libraries/jquery/3.7.1)

Chromium 161.0.8219.4 replayed published 1.12.4 minified core and 3.7.1 minified slim files offline. Markup and timing after script removal each reported Probable when tested in isolation. A replayed 404 retained the same URL and script initiator as a successful load. The finding describes a reference or request. Fetching the file as data gave a different initiator and stayed clear. Timing eviction can hide a removed script.

The comparison retained 9/9 positives and 0/14 false positives. Added cases scored 6/6 positives and 0/5 false positives, with no new Confirmed matches. Focused fixtures passed 11 positive and 11 negative.

## Chromium development comparison, 28 December 2026

At 05:31 UTC on `981d491`, the freeze matched 15/15 positives and 0/5 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The host exposes the jQuery 3.7.1 package as `window.jQuery`. Its click handler updates button text. The page binding was Probable and the application bundle independently identified jQuery as Confirmed. A native selector helper named `$` updates the same button and remained clear. Private imports can lack the page binding. The CDN and jQuery UI secondary findings came from existing cases.
