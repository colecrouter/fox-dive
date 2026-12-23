# Bootstrap

Reviewed [publisher site](https://getbootstrap.com/) and [reference](https://getbootstrap.com/docs/5.3/components/modal/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage uses data-bs-toggle and data-bs-dismiss. Generic buttons and legacy data-toggle collide with other libraries.

Icon candidate from the publisher's HTML is [here](https://getbootstrap.com/docs/5.3/assets/img/favicons/apple-touch-icon.png). No asset copied or rights assumed.

## Development review, 2026-12-20 22:37:50 UTC

Started at 4/6 positives and 0/4 false positives. Two missing rules covered a local distribution filename and an input group. Look for a complete stylesheet basename, a [grouped control and adjacent styled button](https://getbootstrap.com/docs/5.3/forms/input-group/), or a cluster of [Bootstrap 5 theme declarations](https://getbootstrap.com/docs/5.3/customize/css-variables/). These support Probable because files can be renamed, markup copied and theme variables overridden. Checked the [4.6.2 distribution](https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css) and local 5.3.9. Bootstrap Icons, application bootstrap scripts and generic form controls are controls. Renamed files, query strings and cross-origin CSS can hide evidence.

Iteration 1 reached 9/9 with 0/7 false positives. Reason inspection showed the jsDelivr fixture also matched the filename. Iteration 2 excluded that package URL and query or fragment lookalikes, finishing at 9/9 and 0/8 at 22:39:40 UTC. Focused fixtures passed. No secondary findings. The declaration check activates the shared bounded CSS walk.

## CDN migration, 2026-12-20 22:48 UTC

Started with 9/9 and 0/8 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. Both scripts and styles count as direct evidence. The local filename rule excludes both CDN hosts.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 14/14 and 0/15. One [browser pass](browser.json) added 3/4 and 0/1 respectively. The repeat preserved all outcomes. Ambiguous attribution. Programmatic Button emits ordinary active classes and aria-pressed, also plausible on the native control. Avoid promoting generic button state. The local theme, collapse interaction and removed stylesheet were detected. Stopped after measurement with rules frozen. See [channel gaps](research.json).

## Phase 5.9 CSS pilot

Started 2026-12-22 19:38 UTC. Frozen markup and rendered baseline 17/18 positives and 0/16 controls. The programmatic Button case omits CSS and remains ambiguous. Compare the [Bootstrap distribution](https://github.com/twbs/bootstrap/tree/main/dist/css) across v4 and v5, minification, partial styles and other component frameworks. The existing variable check covers v5. A container or button selector alone also occurs in custom themes. Look for different selector and declaration pairs spanning unrelated component families in a locally served build.

One fingerprint iteration kept fixed results at 17/18 positives and 0/16 target control activations. The original programmatic button still has ambiguous markup and no CSS. Two added rendered v5 positives already matched via custom properties, including RTL. Both also activated the new fingerprint. Five added browser controls stayed clear. Element Plus was independently recognized on its control. An inline example at threshold matched and the near-miss stayed clear.

Four distinct selectors must match across six candidates. In the [cross-release replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/css/README.md), Bootstrap 4.6.2 full and minified styles went from no match to Probable. Grid-only and reboot-only distributions remain below threshold. A copied or derived theme can match without active Bootstrap components. No independent evaluation.

## Popup icon

Use the unmodified [32 px favicon](https://getbootstrap.com/docs/5.3/assets/img/favicons/favicon-32x32.png) for Bootstrap identification, following the project's [brand guidance](https://getbootstrap.com/docs/5.3/about/brand/). The 1,152-byte PNG slightly exceeds the target average. Keeping the published asset intact takes priority over that soft target.
