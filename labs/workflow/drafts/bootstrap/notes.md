# Bootstrap

Reviewed [publisher site](https://getbootstrap.com/) and [reference](https://getbootstrap.com/docs/5.3/components/modal/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage uses data-bs-toggle and data-bs-dismiss. Generic buttons and legacy data-toggle collide with other libraries.

Icon candidate from the publisher's HTML is [here](https://getbootstrap.com/docs/5.3/assets/img/favicons/apple-touch-icon.png). No asset copied or rights assumed.

## Development review, 2026-12-20 22:37:50 UTC

Started at 4/6 positives and 0/4 false positives. Two missing rules covered a local distribution filename and an input group. Look for a complete stylesheet basename, a [grouped control and adjacent styled button](https://getbootstrap.com/docs/5.3/forms/input-group/), or a cluster of [Bootstrap 5 theme declarations](https://getbootstrap.com/docs/5.3/customize/css-variables/). These support Probable because files can be renamed, markup copied and theme variables overridden. Checked the [4.6.2 distribution](https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css) and local 5.3.9. Bootstrap Icons, application bootstrap scripts and generic form controls are controls. Renamed files, query strings and cross-origin CSS can hide evidence.

Iteration 1 reached 9/9 with 0/7 false positives. Reason inspection showed the jsDelivr fixture also matched the filename. Iteration 2 excluded that package URL and query or fragment lookalikes, finishing at 9/9 and 0/8 at 22:39:40 UTC. Focused fixtures passed. No secondary findings. The declaration check activates the shared bounded CSS walk.

## Repeat development trial, 2026-12-20 22:41:15–22:42:30 UTC

Checked the [4.6.2 bundle](https://unpkg.com/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js), grid and [switch CSS](https://unpkg.com/bootstrap@4.6.2/dist/css/bootstrap.min.css) alongside local 5.x. Require the custom control, checkbox and adjacent label. Generic switches and isolated button utilities are ambiguous. Include grid-only builds and avoid counting the same unpkg stylesheet by filename.

Check versioned package prefixes on exact unpkg and jsDelivr hosts in markup and passive timing. Added sibling, host and query controls. New checks yield Probable. Timing and markup for one asset are correlated and cannot establish execution. Version syntax and file type are unchecked. Unversioned URLs, private mirrors and evicted timing entries can escape.

Started at 9/9 and 0/8 false positives. Expanded development results were 9/14 and 0/14. All misses were missing rules for the rendered control, CDN markup and timing. One iteration reached 14/14 and 0/14. Stopped with coverage. Focused fixtures passed. No secondary hits.
