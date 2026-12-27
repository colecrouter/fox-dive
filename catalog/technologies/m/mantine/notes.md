# Mantine

Research started 2026-12-26 06:28:30 UTC at fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. No existing entry or cases: `vp run evaluate mantine` reported unknown ID. [Publisher](https://mantine.dev/), [package](https://www.npmjs.com/package/@mantine/core), [styles documentation](https://mantine.dev/styles/mantine-styles/). This is a React component library. React alone is insufficient evidence. Fixtures are independently written minimal reconstructions, not copied package code.

Initial draft used only the exact `@mantine/core/styles.css` package CDN asset. Frozen 4/4 positives, 0/5 false positives. The first reason was the package stylesheet, including simulated removed link. There was no captured live external request. Package 7.17.8 includes this file, but bundled CSS, cross-origin CSSOM, missing or cleared timing, custom asset paths and copied styles limit inference. Timing test includes a fetch-initiator control. No live external CDN traffic was captured. Observing it could confirm distribution assumptions. Inspect the secondary findings in the final JSON rather than treating CSS and its timing as independent votes.

Locally installed pinned React 18.3.1, Mantine core/hooks 7.17.8, and PrimeReact 10.9.7 with `npm install --legacy-peer-deps --ignore-scripts`. Vite and Chromium mounted Button, TextInput and Switch under MantineProvider. External requests were blocked. A separate React-only button, PrimeReact and PrimeVue mounts were controls. Window own-name and mounted element own-name comparison revealed no target-specific runtime binding. React internals also occur in the bare control. A wrapper has not been tested and could alter either runtime or markup.

The added three minimal component structures initially yielded 0/3. Each miss was a missing rule. One iteration added three complete component-specific nested selectors. The frozen 4/4 and 0/5 stayed fixed, the three added positives became 3/3 and three added controls stayed clear. Bare `mantine-Button-root`, generated hashes, generic ARIA and common React properties were rejected as insufficient alone. A separately installed Mantine 6.0.22 / React 18.3.1 button rendered a div rather than a span for the inner node and matched the selector. Custom classNames, component changes, unstyled builds and isolated components not represented by these selectors remain misses. A stylesheet or imitated classes show conventions and do not prove active use. No independent evaluation has been performed.

Final development comparison: 9/9 positives and 0/8 controls. Frozen cases remained 4/4 and 0/5, added cases 5/5 and 0/3. The DOM cases report the corresponding nested structure as first reason. jsDelivr appears as an expected secondary finding on its CDN fixture.

## Release recheck

Started 2026-12-26 06:40:07 UTC at fc173a1dfd0428b7bd09b0d9ad0cc2575983982f. The saved recheck cases started at 9/9 positives and 0/8 false positives. One iteration added generated style markers, an Accordion structure and a CSS stylesheet check.

With outbound browser requests blocked, Mantine 7.17.8 emitted `style[data-mantine-styles="classes"]` under its default provider and alongside a custom `classNamesPrefix` and theme override. The override also emitted `style[data-mantine-styles="true"]`. The installed InlineStyles implementation supplies the `inline` value for responsive styles. The named tag establishes Mantine style output without relying on component class prefixes. A separate nested Accordion pattern worked with provider-generated styles disabled and in Mantine 6.0.22, which uses Emotion. A user-configured Emotion cache name and the color scheme attribute alone were rejected as standalone evidence.

A local stylesheet-only import of Mantine 7.17.8 exposed 345 distinct `--mantine-` property names with no provider markup. A group of at least 12 distinct declarations clears controls with a small set of overrides, duplicates or bare value references. The collector identified both the CSS-only case and the custom prefix theme with 16 declarations. Independent theme copies can carry the same evidence, and CSSOM restrictions, inline styles or stripped style output can make this route unavailable. Custom component naming combined with disabled provider generation and absent readable CSS can still evade detection.

Recheck comparison: 14/14 positives and 0/14 false positives. The recheck snapshot retained 9/9 and 0/8. New cases passed at 5/5 and 0/6. The first author snapshot retained 4/4 and 0/5. Focused catalog passed 9 positive and 11 negative fixtures. Static JSON showed only the expected secondary jsDelivr finding. All five live Mantine variants were detected. PrimeReact, PrimeVue, PrimeNG and bare React produced no Mantine matches. Independent evaluation is still required.

The focused Chromium fixture harness also passed all markup fixtures. In a route fulfilled locally from the installed package, Chromium recorded a stylesheet with initiator `link` even after its element was removed. The Mantine 7.17.8 stylesheet activated `mantineStyles`. The run used the published CDN URL and blocked network egress.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/mantine.svg) adapted the [Mantine logo](https://github.com/mantinedev/mantine/blob/f2da0287bfcda19dcf7866f4d03a05d1ee7b49f7/docs/src/images/logo.svg), MIT, copyright 2021 Vitaly Rtishchev. This is the monochrome version of the mark shown on the [Mantine brand assets page](https://mantine.dev/about/). The Simple Icons path was optimized with SVGO, 732 to 707 bytes. The packaged credits contain the full [upstream MIT notice](https://github.com/mantinedev/mantine/blob/f2da0287bfcda19dcf7866f4d03a05d1ee7b49f7/LICENSE).

## Combined catalog check

The provider style needs content. Chromium rendered a 7.17.8 button, text input and badge with React 18.3.1. All three matched and four controls stayed clear. Removing stylesheet bodies preserved the button and text input findings but lost the badge. The reduced badge capture remains an acquisition miss.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 14/14 positives with no matches on 14 fixed controls. The added control stayed clear.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 14/14 positives and 0/15 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 1. Identifying evidence now includes `mantineThemeProperties`. Chromium read the Mantine 7.17.8 core stylesheet without provider markup. Its product-specific namespace qualified. Bulma 1.0.4 stayed clear.
