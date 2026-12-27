# Hotwire Turbo

Reviewed [publisher site](https://turbo.hotwired.dev/) and [reference](https://turbo.hotwired.dev/reference/frames) on 2026-12-20. Fixtures are original examples of the relevant markup.

The frame reference supplies the element contract. Generic opt-outs are excluded. Drive-only deployments may have no visible marker.

Icon candidate from the publisher's HTML is [here](https://turbo.hotwired.dev/assets/favicon-32x32.png). No asset copied or rights assumed.

## Development trial, 2026-12-20 23:10 UTC

The [attribute reference](https://turbo.hotwired.dev/reference/attributes) and local @hotwired/turbo 8.0.23 distribution cover Drive links, persistent elements and module or UMD builds. The disclosed delete link missed a rule for data-turbo-method on links with href. A consumed stream left only the updated persistent element and the Turbo global. The global name could be unrelated and the persistent ID alone activated a control, so the pair supports a probable finding. Turbolinks and method attributes on unrelated buttons stay negative. Drive without these markers can still be missed.

Script checks use published dist paths on jsDelivr and unpkg. Timing cases simulate removed loaders. A URL cannot establish successful execution. Package lookalikes, query strings, wrong hosts, unrelated files and fetch initiators stayed negative.

Frozen cases began at 5/6 positives and 0/4 false positives, now 6/6 and 0/4. One rule iteration added 3/3 positives and 0/8 false positives, including local Chromium and synthetic timing cases. No regressions or secondary findings. Focused fixtures passed. All development cases covered. Independent coverage remains unknown.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/turbo.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 9/9 positives and 0/12 controls. One iteration retained every outcome. Confirmed targets changed from 5 to 6. Identifying evidence now includes `turboPermanent + turboGlobal`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
