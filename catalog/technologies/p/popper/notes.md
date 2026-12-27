# Popper

Phase 7 closeout started 2026-12-24 02:00 UTC. New entry, no previous detector.
The comparison cache contains cdnjs Popper 1.11.0 and 1.14.7 UMD
scripts. Check those paths and published popper.js 1.14.7 and
[@popperjs/core 2.11.8](https://popper.js.org/docs/v2/) browser files.
The [Bootstrap distributions](https://getbootstrap.com/docs/4.6/getting-started/introduction/)
differ in whether they embed Popper. Bootstrap markup, data-popper-placement
attributes and a generic Popper binding are insufficient on their own.
Private bundled copies can lack both a standalone URL and a global.

One iteration recovered 6/6 missing URL matches from 0/6 with 0/7 false
positives. Secondary cdnjs, jsDelivr and Bootstrap hits matched the supplied
resources. Two rendered API fixtures matched and two controls stayed clear.
In separate clean Chromium documents the legacy UMD build exposed the
preventOverflow modifier and the full and lite 2.11.8 UMD builds exposed
createPopper. jQuery 3.7.1 and Bootstrap 4.6.2 with and without bundled
Popper exposed neither. The embedded copy is an intentional coverage
gap. Locally bundled imports also stayed private. No new fingerprint
selection was attempted.

## Popup icon

[Popper website artwork](https://github.com/floating-ui/popper.js.org/blob/f72c93116d58f7ab7626b2a0dcbb668c0f86c81e/src/images/popper-logo.svg), rendered at 40 × 40 px. The site repository’s MIT notice ships in the icon credits.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 8/8 positives and 0/9 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 2. Identifying evidence now includes `popperCreate`, `popperDefaults`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
