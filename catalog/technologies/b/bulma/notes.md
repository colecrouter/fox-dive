# Bulma detector research

Started 2026-12-26 06:24:55 UTC at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The initial repository evaluation reported an unknown ID and the disclosed development fixtures had no cases for it.

## Evidence

- Local Bulma 1.0.4 stylesheets define and consume `--bulma-` variables. The CSSOM check requires three of five component rules to consume their corresponding named variables. The default and no-dark-mode styles share the first cohort. The class-prefixed distribution has the same declarations under `.bulma-*` selectors. A token namespace alone can be a theme stub, and classes like `.button`, `.field` and `.control` are common in unrelated sites. Controls included Bootstrap 5.3.9, Foundation 6.9.0, unstyled forms and a custom token sheet. [Bulma variable documentation](https://bulma.io/documentation/features/css-variables/), [alternative builds](https://bulma.io/documentation/start/alternative-versions/), [published 1.0.4 CSS](https://unpkg.com/bulma@1.0.4/css/?meta).
- Bulma 0.9.4 uses compiled values. Its stock minified LTR and RTL builds share the four legacy declarations in these rules. This check uses their cohort across tile, panel, message and modal styles. In Chromium, radius shorthands serialize their zero lengths as `0px`. The minified pagination-ellipsis declaration was in a selector list, outside the exact-selector checker. [Published 0.9.4 CSS](https://unpkg.com/bulma@0.9.4/css/?meta).
- The CDN rule covers published package files on jsDelivr and unpkg. The browser harness supplied the real 1.0.4 stylesheet from local bytes under its jsDelivr URL and removed it after load. A link-initiated timing record remained. The inert timing fixture replays that observation and tests a synthetic wrong initiator. [Bulma installation documentation](https://bulma.io/documentation/start/installation/).
- The rules and minimal fixtures are original and use selector and declaration observations from MIT-licensed package distributions. Bulma and its controls were installed for local testing. The research contains no vendored CSS or artwork.

## Development checks

Node 26.15.0 and Chromium 161.0.8219.4. Scratch packages came from `npm install --ignore-scripts --no-audit --no-fund bulma@1.0.4 bulma09@npm:bulma@0.9.4 foundation-sites@6.9.0`. The renderer also linked the checkout's installed Bootstrap 5.3.9 control and blocked requests outside supplied local assets.

- The static evaluation froze the narrow CDN rule at 3/3 positives and 0/6 false positives. Chromium began at 1/5 positives and 0/4 false positives. The pass was the removed CDN link. The four local misses were missing stylesheet rules.
- Iteration 1 added the CSS checks. The three local v1 cases recovered. The older RTL case and its new synthetic fixture missed because the rules used source spelling for the radii and expected a standalone selector that was merged during minification.
- Iteration 2 used the observed CSSOM spelling and limited the legacy check to four matched declarations. The static comparison retained all 9 fixed cases and passed all six new cases, giving 6/6 positives and 0/9 false positives. With Chromium, fixed positives rose from 4/8 to 8/8, with 0/10 false positives. The final combined result was 11/11 positives and 0/13 false positives.
- The JSON comparison recorded the stylesheet reasons at Probable and the CDN reason on distribution references and the removed-link case. jsDelivr and Bootstrap appeared on their respective cases. No Bulma key fired on a control. The focused catalog check passed 5 positive and 8 negative markup fixtures.

These checks identify stylesheet presence. Selective Sass builds, changed class or variable prefixes, modified legacy declarations, and unreadable or imported stylesheets can lose the CSS cohort. Other CDN hosts and deployment aliases are outside the URL rule. Independent evaluation remains open.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/bulma.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 6/6 positives and 0/9 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 2. Identifying evidence now includes `bulmaComponentVariables`, `bulmaPrefixedComponentVariables`. Chromium read both standard and prefixed minified Bulma 1.0.4 distributions. Each fired its own variable-based signature. Unnamespaced legacy values remain distinctive.
