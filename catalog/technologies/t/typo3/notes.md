# TYPO3

Started 2026-12-26 06:32 UTC at catalog revision fc173a1. New ID, so there were no earlier cases. Sources are tagged [TYPO3/typo3](https://github.com/TYPO3/typo3) checkouts: 6.2.9, 7.6.32, 8.7.32, 9.5.31, 10.4.37, 11.5.41, 12.4.39, 13.4.42 and 14.3.14. All fixtures are original.

## Observations

- Frontend generator: `TYPO3 6.2 CMS` in 6.2, `TYPO3 CMS` from 7 through 14. 4.x is covered by the same versioned form but its source was not read.
- A head comment starting "This website is powered by TYPO3 - inspiring people to share!" is emitted in every release read.
- Fluid Styled Content wraps elements in `frame frame-* frame-type-* frame-layout-*` (8.7, 12.4, 14.3 templates).
- CSS Styled Content in 6.2 numbers headers `csc-header csc-header-n*`.
- Extbase forms add `tx_..[__referrer][@extension]`.
- Public paths `/typo3conf/ext/`, `/typo3temp/` and processed images under `/fileadmin/_processed_/`.

## Rejected evidence

Neos and Flow share history. "TYPO3 Neos" generators, its comment and `[@package]` referrers are controls. `/_assets/<hash>/`, `/fileadmin/` alone, `tx-` classes, `id="c123"` anchors, `frame` or `frame-default` alone and `cHash` are too generic or easy to copy. Absolute processed-image URLs are ignored because a foreign page can hotlink them.

## Results

Baseline (exact `TYPO3 CMS` generator): 1/9 positives, 0/7 controls. Iteration 1: 9/9, 0/7. Iteration 2 added timing and comment-placement cases with no rule change: 9/10, 0/9 controls. Catalog fixtures: 9 positive and 8 negative pass. No secondary hits or control activations. The miss is a temporary asset left only in Resource Timing, which request rules cannot express without a fixed host.

## Gaps

- No TYPO3 instance was run. Output shapes come from source.
- A composer site with the comment and generator removed, custom templates and `/_assets/` only is missed. Headless output is out of scope.
- The comment probe misses if an extension's inline comment precedes the core text or the combined comment exceeds 1,024 characters.
- Subdirectory installs miss the root-relative processed image selector.
- `TYPO3.settings` was not used because its presence depends on site configuration.

## Precision review

Frozen at 2026-12-26 06:48 UTC at revision `fc173a1`. The fixed cases stayed at 9/10 positives and 0/9 false positives. The added synthetic example passed, and 0/3 new class impostors activated. Common Fluid Styled Content types and layouts now require complete class tokens. The legacy header check requires a standard content wrapper and a complete numbered class from 1 to 10. Custom types and layouts or later numbers can miss when templates expose class evidence alone. The generic generated temporary script still misses in timing because there is no stable script basename or host. The catalog comment fixture uses only the necessary marker and original example text.

All 9 positive and 11 negative catalog fixtures passed. The evaluation had no secondary hits.

## Copied-fragment review

The final iteration began at 07:07 UTC on 2026-12-26 at revision `fc173a1`.

Independent evaluation of TYPO3 output found that a copied Fluid frame or generated stylesheet could identify an unrelated page. The generator and publisher comment remain identifying. A Fluid frame or numbered legacy header now needs corroboration from an extension or temporary asset, a local processed image, or a nonempty Extbase referrer in a POST form. A page that copies both the structure and its corroboration can still match.

The frozen positives went from 10/11 to 4/11, with 0/12 fixed false positives on both runs. Six isolated fragments now abstain because attribution is ambiguous. They cover the extension stylesheet, temporary script, Fluid frame, legacy header, Extbase referrer and processed image. The [development observations](../../../../tools/evaluation/fixtures/development/observations.json) retain the original HTML and positive labels. The existing timing-only case still lacks an acquisition mechanism for arbitrary hosts and generated filenames.

All four new source-derived positives matched. They pair current Fluid markup with an extension stylesheet, legacy markup with a generated stylesheet, and Fluid markup with either a POST form or a processed image. None of the three new controls matched. They cover a copied frame, a copied stylesheet and a frame paired with an empty referrer. The full evaluation found 8/15 positives and 0/15 false positives. Focused catalog fixtures passed 7 positives and 14 negatives. Snapshot comparison exited with six regressions, and the JSON report had no secondary findings.

## Combined catalog check

The generator must appear in the document head. A copied meta element inside an article stays clear.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 8/15 positives with no matches on 15 fixed controls. The added control stayed clear.
